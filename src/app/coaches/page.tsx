import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, ClipboardList, Flame } from "lucide-react";
import { CoachApplyForm } from "@/components/CoachApplyForm";
import { JsonLd } from "@/components/JsonLd";
import { COACHING_ROLES } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, SEASON_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coaching Staff & Recruitment — Buntless Dugout",
  description:
    "Apply to join Buntless Coaching Staff: Hitting, Pitching, Third Base, Bench, and Sponsor Guest Pitching Coaches lifting builder 5-Tool scores.",
  alternates: {
    canonical: canonicalUrl("/coaches"),
  },
};

export default function CoachesPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={buildPageGraph({
          pathname: "/coaches",
          title: "Coaching Staff & Recruitment — Buntless Dugout",
          description:
            "Four specialized Buntless ballpark coaching roles plus Sponsor Guest Pitching Coaches during live 48-hour Derbies.",
        })}
      />

      {/* Hero */}
      <section className="rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-7 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
          <ClipboardList className="h-3.5 w-3.5 text-[#C63D2F]" />
          <span>{SEASON_LABEL} &middot; Dugout Coaching Staff</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-black text-[#1C2421] sm:text-5xl">
          Coaching Staff &amp; Recruitment
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4E5B55] sm:text-lg">
          Buntless coaches are operators who have shipped real software — not
          slide-deck theorists. Every verified coach earns a public{" "}
          <strong>Coach Card</strong> tracking Builders Coached, measurable Avg
          Score Lift, and Farm System Call-Ups.
        </p>
      </section>

      {/* 4 Ballpark Coaching Roles */}
      <section aria-labelledby="coaching-roles-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
            4 Core Dugout Specialties
          </p>
          <h2
            id="coaching-roles-heading"
            className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
          >
            Official Ballpark Coaching Roles
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {COACHING_ROLES.map((item) => (
            <article
              key={item.role}
              className="rounded-2xl border-2 border-[#DED4C0] bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#1F4E3D]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#1F4E3D] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#E2C374]">
                  {item.focus}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-black text-[#1C2421]">
                {item.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
                {item.tagline}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#DED4C0] pt-4">
                {item.responsibilities.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#1C2421]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Sponsor Guest Pitching Coaches Banner */}
      <section className="scoreboard-plate rounded-3xl border-2 border-[#C9A24B] p-6 text-[#FAF6EE] sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded bg-[#163A2D] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#E2C374] border border-[#C9A24B]/50">
              <Flame className="h-3.5 w-3.5 text-[#C63D2F]" />
              <span>Live 48-Hour Derby Bullpen</span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-black text-[#FAF6EE] sm:text-3xl">
              Sponsor Guest Pitching Coaches
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF6EE]/90">
              During live 48-hour Derbies, Official Gear Partners and Derby
              Sponsors can place staff engineers in the bullpen as Guest
              Pitching Coaches — helping entrants debug real production deploys
              on their frameworks, databases, and AI APIs.
            </p>
          </div>
          <Link
            href="/sponsors"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-lg bg-[#E2C374] px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-[#1C2421] transition hover:bg-[#FAF6EE]"
          >
            Sponsor Guest Coach Info &rarr;
          </Link>
        </div>
      </section>

      {/* Coach Card Preview + Apply to Coach Form */}
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Coach Card Preview */}
        <aside className="space-y-4">
          <div className="farm-border-triple-a rounded-3xl p-2.5">
            <div className="rounded-2xl border border-[#C9A24B] bg-[#FAF6EE] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded bg-[#1F4E3D] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E2C374]">
                    COACH CARD PREVIEW
                  </span>
                  <h2 className="mt-3 font-serif text-2xl font-black text-[#1C2421]">
                    Inaugural Staff Card
                  </h2>
                  <p className="font-mono text-xs font-semibold text-[#C63D2F]">
                    Pitching Coach &middot; Engineering &amp; Security
                  </p>
                </div>
                <span className="gold-foil-seal flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#FAF6EE] text-[#1C2421]">
                  <Award className="h-6 w-6" />
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#4E5B55]">
                Every accepted coach receives a live Coach Card automatically
                updated as mentored builders pass new 30-check scans and earn
                Farm System call-ups.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#6C7872]">
                    Builders Coached
                  </p>
                  <p className="mt-1 font-display text-2xl font-black text-[#1F4E3D] tabular-nums">
                    0
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#6C7872]">
                    Avg Score Lift
                  </p>
                  <p className="mt-1 font-display text-2xl font-black text-[#C63D2F] tabular-nums">
                    --
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#6C7872]">
                    Total Call-Ups
                  </p>
                  <p className="mt-1 font-display text-2xl font-black text-[#9B7727] tabular-nums">
                    0
                  </p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#DED4C0] pt-3 font-mono text-[11px] text-[#6C7872]">
                Inaugural Season 2026 &middot; Zero fabricated coaching stats —
                metrics begin accruing with Derby #1.
              </p>
            </div>
          </div>
        </aside>

        <CoachApplyForm />
      </div>
    </div>
  );
}
