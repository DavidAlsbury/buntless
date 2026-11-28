import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2, ExternalLink, Megaphone, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { OutfieldWallStrip } from "@/components/OutfieldWallStrip";
import { SPONSOR_PACKAGES } from "@/lib/cards";
import { buildSponsorsGraph } from "@/lib/schema";
import {
  canonicalUrl,
  SEASON_LABEL,
  SPONSOR_BOOKING_URL,
  STUDIO_NAME,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Own the Outfield Wall — Buntless Sponsorships",
  description:
    "Sponsor Buntless Inaugural Season 2026: Outfield Wall Billboards, Derby Naming Rights, Official Gear Partner, Front Office Presenting Sponsor, and Series Pack Sponsor.",
  alternates: {
    canonical: canonicalUrl("/sponsors"),
  },
};

export default function SponsorsPage() {
  return (
    <div className="space-y-12">
      <JsonLd data={buildSponsorsGraph()} />

      {/* Editorial Daylight Hero */}
      <section className="rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-7 shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
              <Megaphone className="h-3.5 w-3.5 text-[#C63D2F]" />
              <span>{SEASON_LABEL} &middot; {STUDIO_NAME}</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-black leading-tight text-[#1C2421] sm:text-5xl">
              Own the Outfield Wall
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4E5B55] sm:text-lg">
              Sponsor a daylight, zero-tracker ballpark where real builders
              publish verified 0–100 5-Tool Box Scores, compete in 48-hour
              production Derbies, and disclose every framework, database, and AI
              model inside their Locker Bag.
            </p>
          </div>

          <a
            href={SPONSOR_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-sm transition hover:bg-[#A53024]"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Sponsor Call with David</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Live Preview of the Outfield Wall */}
      <OutfieldWallStrip />

      {/* All 5 Sponsorship Tiers */}
      <section aria-labelledby="sponsor-packages-heading" className="space-y-6">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
            5 Inaugural Season Sponsorship Tiers
          </p>
          <h2
            id="sponsor-packages-heading"
            className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
          >
            Ballpark Sponsorship Inventory
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPONSOR_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl border-2 p-6 shadow-xs ${
                pkg.featured
                  ? "border-[#C9A24B] bg-[#FAF6EE] ring-2 ring-[#C9A24B]/30"
                  : "border-[#DED4C0] bg-[#FFFFFF]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[#1F4E3D] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E2C374]">
                    {pkg.slotsLabel}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#6C7872]">
                    {pkg.cadence}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-black text-[#1C2421]">
                  {pkg.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#C63D2F]">
                  {pkg.placement}
                </p>

                <p className="mt-3 font-display text-3xl font-black text-[#1F4E3D]">
                  {pkg.priceLabel}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
                  {pkg.tagline}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#DED4C0] pt-4">
                  {pkg.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#1C2421]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={SPONSOR_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition ${
                  pkg.featured
                    ? "bg-[#C63D2F] text-[#FFFFFF] hover:bg-[#A53024]"
                    : "border-2 border-[#1F4E3D] bg-[#FFFFFF] text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Reserve {pkg.name}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial Independence Covenant */}
      <section className="rounded-2xl border border-[#C9A24B] bg-[#F2EBDC] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#1F4E3D]" />
            <div>
              <h2 className="font-serif text-xl font-black text-[#1C2421]">
                Zero Pay-to-Play Grading Firewall
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#4E5B55]">
                Sponsors own painted ballpark signage, Derby naming credit, and
                builder starter-kit drops — never 5-Tool scores or Farm System
                tiers. Every grade remains 100% deterministic and honest.
              </p>
            </div>
          </div>
          <Link
            href="/derby"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#1F4E3D] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] hover:bg-[#163A2D]"
          >
            Inspect Derby #1 Arena
          </Link>
        </div>
      </section>
    </div>
  );
}
