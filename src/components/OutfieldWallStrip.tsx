import Link from "next/link";
import { ArrowUpRight, Megaphone } from "lucide-react";

export function OutfieldWallStrip() {
  return (
    <section
      aria-labelledby="outfield-wall-heading"
      className="outfield-wall-surface overflow-hidden rounded-3xl border-2 border-[#C9A24B] p-6 text-[#FAF6EE] shadow-md sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF6EE]/20 pb-4">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2C374]">
            379 FT LEFT &middot; 420 FT CENTER &middot; 380 FT RIGHT
          </p>
          <h2
            id="outfield-wall-heading"
            className="mt-1 font-serif text-2xl font-black text-[#FAF6EE] sm:text-3xl"
          >
            The Painted Outfield Wall
          </h2>
        </div>

        <Link
          href="/sponsors"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#E2C374] bg-[#163A2D] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#E2C374] transition hover:bg-[#E2C374] hover:text-[#1C2421]"
        >
          <Megaphone className="h-4 w-4" />
          <span>Own the Outfield Wall</span>
        </Link>
      </div>

      {/* Vintage Hand-Painted Wall Plaques — Zero Unauthorized Third-Party Logos */}
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Left Field Open Slot */}
        <Link
          href="/sponsors"
          className="group flex min-h-[140px] flex-col justify-between rounded-xl border-2 border-dashed border-[#E2C374]/60 bg-[#163A2D]/75 p-4 transition hover:border-[#FAF6EE] hover:bg-[#163A2D]"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C374]">
            LEFT FIELD &middot; 310 FT
          </span>
          <div>
            <p className="font-display text-xl font-extrabold uppercase tracking-wide text-[#FAF6EE]">
              Open Outfield Wall Slot
            </p>
            <p className="mt-1 text-xs text-[#FAF6EE]/80">
              Reserve painted signage for your developer tool or studio.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#E2C374] group-hover:underline">
            View /sponsors &rarr;
          </span>
        </Link>

        {/* Center Field Plaque #1: Yellow Brick Foundry */}
        <a
          href="https://yellowbrickfoundry.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[140px] flex-col justify-between rounded-xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-4 text-[#1C2421] shadow-sm transition hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E2C374]">
              CENTER FIELD &middot; FOUNDING
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#1F4E3D]" />
          </div>
          <div>
            <p className="font-serif text-xl font-black leading-tight text-[#1C2421] group-hover:text-[#1F4E3D]">
              Yellow Brick Foundry
            </p>
            <p className="mt-1 text-xs text-[#4E5B55]">
              AI-Native Venture Foundry &middot; McKinney, TX
            </p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C63D2F]">
            Founding League Operator
          </span>
        </a>

        {/* Center Field Plaque #2: Beebopaloola */}
        <a
          href="https://beebopaloola.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[140px] flex-col justify-between rounded-xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-4 text-[#1C2421] shadow-sm transition hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#C63D2F] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
              CENTER FIELD &middot; OFFICIAL SCANNER
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#1F4E3D]" />
          </div>
          <div>
            <p className="font-serif text-xl font-black leading-tight text-[#1C2421] group-hover:text-[#1F4E3D]">
              Beebopaloola
            </p>
            <p className="mt-1 text-xs text-[#4E5B55]">
              Own the Answer &middot; Live 30-Check SEO &amp; GEO Engine
            </p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1F4E3D]">
            Official Reach Grader
          </span>
        </a>

        {/* Right Field Open Slot */}
        <Link
          href="/sponsors"
          className="group flex min-h-[140px] flex-col justify-between rounded-xl border-2 border-dashed border-[#E2C374]/60 bg-[#163A2D]/75 p-4 transition hover:border-[#FAF6EE] hover:bg-[#163A2D]"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C374]">
            RIGHT FIELD &middot; 302 FT
          </span>
          <div>
            <p className="font-display text-xl font-extrabold uppercase tracking-wide text-[#FAF6EE]">
              Open Outfield Wall Slot
            </p>
            <p className="mt-1 text-xs text-[#FAF6EE]/80">
              Put your infrastructure or AI model in front of shipping founders.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#E2C374] group-hover:underline">
            Claim Wall Plaque &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}
