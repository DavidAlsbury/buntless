import { ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { shouldShowBeebopaloolaFixCta } from "@/lib/scoring";
import { BEEBOPALOOLA_PRICING_URL, SPONSOR_BOOKING_URL } from "@/lib/site";

interface BeebopaloolaFixCalloutProps {
  seoScore: number | null | undefined;
  geoScore: number | null | undefined;
  variant?: "submit" | "dossier";
  className?: string;
}

export function BeebopaloolaFixCallout({
  seoScore,
  geoScore,
  variant = "submit",
  className = "",
}: BeebopaloolaFixCalloutProps) {
  if (!shouldShowBeebopaloolaFixCta(seoScore, geoScore)) {
    return null;
  }

  const seo = Math.round(seoScore as number);
  const geo = Math.round(geoScore as number);
  const isDossier = variant === "dossier";

  return (
    <aside
      aria-label={
        isDossier ? "Fix Your Score with Beebopaloola" : "Need a Call-Up on Reach?"
      }
      className={`rounded-2xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-5 shadow-sm ring-1 ring-[#1F4E3D]/15 ${className}`.trim()}
    >
      <div className="flex items-start gap-3">
        <span className="gold-foil-seal mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1F4E3D]/30 text-[#1C2421]">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
              Reach Upgrade &middot; Beebopaloola 30-Check Engine
            </p>
            <span className="rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-[10px] font-bold text-[#E2C374] tabular-nums">
              SEO {seo} &middot; GEO {geo}
            </span>
          </div>

          <h3 className="mt-1.5 font-serif text-xl font-black text-[#1C2421]">
            {isDossier
              ? "Fix Your Score with Beebopaloola"
              : "Need a Call-Up on Reach?"}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B55]">
            Your site scored{" "}
            <strong className="font-mono text-[#1C2421]">{seo}/100 SEO</strong>{" "}
            and{" "}
            <strong className="font-mono text-[#1C2421]">{geo}/100 GEO</strong>{" "}
            &mdash; fixing AI-readability is the fastest way to boost your Reach
            grade and unlock a Farm System call-up.
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={BEEBOPALOOLA_PRICING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#1F4E3D] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] shadow-xs transition hover:bg-[#163A2D]"
            >
              <span>Fix My Score on Beebopaloola</span>
              <ArrowUpRight className="h-4 w-4 text-[#E2C374]" />
            </a>

            <a
              href={SPONSOR_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border-2 border-[#C9A24B] bg-[#FFFFFF] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#1F4E3D] transition hover:border-[#1F4E3D] hover:bg-[#F2EBDC]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#9B7727]" />
              <span>Book a 15-Min Walkthrough</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
