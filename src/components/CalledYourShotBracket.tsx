"use client";

import { useState } from "react";
import { Award, CheckCircle2, Loader2, ShieldCheck, Trophy } from "lucide-react";
import { SERIES_1_CARDS } from "@/lib/cards";

interface ContenderOption {
  slug: string;
  name: string;
  meta: string;
}

const CONTENDERS: ContenderOption[] = [
  ...SERIES_1_CARDS.map((c) => ({
    slug: c.slug,
    name: `${c.name} (#${c.cardNumber})`,
    meta: `${c.farmTier} • OVR ${c.grades.overall}`,
  })),
  {
    slug: "derby-1-wildcard-rookie",
    name: "Derby #1 Wildcard Rookie (48h Sprint Winner)",
    meta: "Rookie Ball • Unannounced Contender",
  },
];

export function CalledYourShotBracket() {
  const [predictorName, setPredictorName] = useState("");
  const [firstPick, setFirstPick] = useState<string>(SERIES_1_CARDS[0].slug);
  const [secondPick, setSecondPick] = useState<string>(SERIES_1_CARDS[1].slug);
  const [thirdPick, setThirdPick] = useState<string>("derby-1-wildcard-rookie");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lockedBadge, setLockedBadge] = useState<{
    ticketId: string;
    predictorName: string;
    picks: string[];
  } | null>(null);

  const labelForSlug = (slug: string) =>
    CONTENDERS.find((c) => c.slug === slug)?.name ?? slug;

  const handleLockPicks = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const picks = [firstPick, secondPick, thirdPick];
    if (new Set(picks).size !== 3) {
      setError("Pick 3 distinct builds for 1st, 2nd, and 3rd place.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/pick-em", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ predictorName, picks }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        ticketId?: string;
        predictorName?: string;
        picks?: string[];
        error?: string;
      };
      if (!res.ok || !data.ok || !data.ticketId) {
        setError(data.error ?? "Unable to lock Pick Em bracket.");
      } else {
        setLockedBadge({
          ticketId: data.ticketId,
          predictorName: data.predictorName ?? predictorName,
          picks: data.picks ?? picks,
        });
      }
    } catch {
      setError("Network error validating Pick Em bracket.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="called-your-shot-heading"
      className="rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DED4C0] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4E3D]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1F4E3D]" />
            <span>100% Free Play-Money &middot; Zero Real-Money Betting</span>
          </div>
          <h2
            id="called-your-shot-heading"
            className="mt-3 font-serif text-3xl font-black text-[#1C2421]"
          >
            Called Your Shot &mdash; Derby #1 Pick Em Bracket
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E5B55]">
            Point to the center-field fence before the Pitch Clock hits zero.
            Pick your predicted Top 3 finishers for Derby #1 to mint a free{" "}
            <strong>Called Your Shot Predictor Badge</strong> — pure bragging
            rights, zero cash wagers.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Bracket Selector Form */}
        <form onSubmit={handleLockPicks} className="space-y-4">
          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Your Scout Handle or Name *
            </span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={40}
              value={predictorName}
              onChange={(e) => setPredictorName(e.target.value)}
              placeholder="e.g., @mckinney_scout"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </label>

          {[
            {
              rank: "1st Place — Pennant Winner",
              badge: "GOLD PICK",
              value: firstPick,
              onChange: setFirstPick,
            },
            {
              rank: "2nd Place — Runner-Up",
              badge: "SILVER PICK",
              value: secondPick,
              onChange: setSecondPick,
            },
            {
              rank: "3rd Place — Podium Finisher",
              badge: "BRONZE PICK",
              value: thirdPick,
              onChange: setThirdPick,
            },
          ].map((slot) => (
            <label key={slot.rank} className="block">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                  {slot.rank}
                </span>
                <span className="font-mono text-[10px] font-bold text-[#9B7727]">
                  {slot.badge}
                </span>
              </div>
              <select
                value={slot.value}
                onChange={(e) => slot.onChange(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm font-medium text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
              >
                {CONTENDERS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} — {c.meta}
                  </option>
                ))}
              </select>
            </label>
          ))}

          {error && (
            <p role="alert" className="text-sm font-semibold text-[#C63D2F]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-xs transition hover:bg-[#A53024] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Locking Free Bracket...</span>
              </>
            ) : (
              <>
                <Trophy className="h-4 w-4" />
                <span>Lock Free Top 3 &amp; Mint Predictor Badge</span>
              </>
            )}
          </button>
        </form>

        {/* Live Called Your Shot Predictor Badge Preview */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-6 shadow-inner">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-[#1F4E3D] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E2C374]">
                {lockedBadge
                  ? `LOCKED • ${lockedBadge.ticketId}`
                  : "LIVE BADGE PREVIEW"}
              </span>
              <span className="gold-foil-seal inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FAF6EE] text-[#1C2421]">
                <Award className="h-5 w-5" />
              </span>
            </div>

            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C63D2F]">
              Inaugural Season 2026 &middot; Derby #1
            </p>
            <h3 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
              Called Your Shot Predictor
            </h3>
            <p className="mt-1 font-mono text-xs font-semibold text-[#1F4E3D]">
              Scout:{" "}
              {lockedBadge?.predictorName ||
                predictorName.trim() ||
                "Your Handle"}
            </p>

            <ol className="mt-5 space-y-2.5">
              {(lockedBadge?.picks ?? [firstPick, secondPick, thirdPick]).map(
                (slug, idx) => (
                  <li
                    key={`${idx}-${slug}`}
                    className="flex items-center gap-3 rounded-lg border border-[#DED4C0] bg-[#FFFFFF] px-3.5 py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F4E3D] font-mono text-xs font-bold text-[#E2C374]">
                      #{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#1C2421]">
                      {labelForSlug(slug)}
                    </span>
                  </li>
                )
              )}
            </ol>
          </div>

          <div className="mt-5 border-t border-[#DED4C0] pt-3 text-xs text-[#4E5B55]">
            {lockedBadge ? (
              <p className="flex items-center gap-1.5 font-semibold text-[#1F4E3D]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Free play-money bracket verified! Zero real-money wagering.
                </span>
              </p>
            ) : (
              <p>
                Free play-money prediction badge — lock your Top 3 picks to
                generate your official Derby #1 ticket ID.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
