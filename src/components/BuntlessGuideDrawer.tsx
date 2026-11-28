"use client";

import { useEffect } from "react";
import Link from "next/link";
import { BookOpen, Bot, CheckCircle2, Flame, ShieldCheck, X } from "lucide-react";
import { BALLPARK_AGENT_CREW, DERBY_RULES, GUIDE_RUBRIC } from "@/lib/cards";

interface BuntlessGuideDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function BuntlessGuideDrawer({
  open,
  onClose,
}: BuntlessGuideDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C2421]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="buntless-guide-heading"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l-2 border-[#1F4E3D] bg-[#FAF6EE] text-[#1C2421] shadow-2xl">
        {/* Drawer Header */}
        <div className="scoreboard-plate sticky top-0 z-20 flex items-center justify-between border-b-2 border-[#C9A24B] px-6 py-4 text-[#FAF6EE]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B] bg-[#163A2D] text-[#E2C374]">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2C374]">
                Official League Rulebook
              </p>
              <h2
                id="buntless-guide-heading"
                className="font-serif text-xl font-bold tracking-tight text-[#FAF6EE]"
              >
                The Buntless Guide
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Buntless Guide"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#FAF6EE]/30 bg-[#163A2D] text-[#FAF6EE] transition hover:border-[#E2C374] hover:text-[#E2C374]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-8 p-6">
          {/* Section 1: 5-Tool Rubric */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#1F4E3D]" />
              <h3 className="font-serif text-lg font-bold text-[#1C2421]">
                1. The 0–100 5-Tool Grading Rubric
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-[#4E5B55]">
              Every product card in The League is graded across five equally
              weighted tools (20% each) and averaged into the official Overall
              Score. Cards promote across our 5-tier Farm System from Rookie
              Ball to The Bigs as milestones verify.
            </p>
            <div className="space-y-3">
              {GUIDE_RUBRIC.map((item) => (
                <div
                  key={item.tool}
                  className="rounded-lg border border-[#DED4C0] bg-[#FFFFFF] p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold uppercase tracking-wide text-[#1F4E3D]">
                      {item.tool}
                    </span>
                    <span className="rounded border border-[#C9A24B]/50 bg-[#FAF6EE] px-2 py-0.5 font-mono text-xs font-bold text-[#9B7727]">
                      Weight {item.weight}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#1C2421]">{item.summary}</p>
                  <p className="mt-1.5 font-mono text-xs text-[#4E5B55]">
                    Signals: {item.signals}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="stitch-divider" />

          {/* Section 2: 4-Agent Ballpark Crew */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Bot className="h-5 w-5 text-[#1F4E3D]" />
              <h3 className="font-serif text-lg font-bold text-[#1C2421]">
                2. The 4-Agent Ballpark Crew
              </h3>
            </div>
            <div className="space-y-2.5">
              {BALLPARK_AGENT_CREW.map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-lg border border-[#DED4C0] bg-[#FFFFFF] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-serif text-sm font-black text-[#1F4E3D]">
                      {agent.name}
                    </p>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#C63D2F]">
                      {agent.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E5B55]">
                    {agent.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="stitch-divider" />

          {/* Section 3: How AI & Live Specs Evaluate */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#1F4E3D]" />
              <h3 className="font-serif text-lg font-bold text-[#1C2421]">
                3. Live 30-Check Specs &amp; Honest Bear Cases
              </h3>
            </div>
            <div className="space-y-3 rounded-lg border border-[#DED4C0] bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#4E5B55]">
              <p>
                <strong className="text-[#1C2421]">Deterministic First:</strong>{" "}
                Every web build runs through Beebopaloola&apos;s live 30-check
                technical SEO &amp; GEO scanner before an AI Evaluator writes a
                single word.
              </p>
              <p>
                <strong className="text-[#1C2421]">Honest Bear Case Rule:</strong>{" "}
                Every card — including Card #005 Buntless itself — publishes a
                concrete Bear Case watch list alongside its verified strengths.
              </p>
            </div>
          </section>

          <div className="stitch-divider" />

          {/* Section 4: Derby Sprints */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Flame className="h-5 w-5 text-[#C63D2F]" />
              <h3 className="font-serif text-lg font-bold text-[#1C2421]">
                4. How Derby #1: The 48-Hour Slugfest Works
              </h3>
            </div>
            <ol className="space-y-2.5">
              {DERBY_RULES.map((rule) => (
                <li
                  key={rule.number}
                  className="flex gap-3 rounded-lg border border-[#DED4C0] bg-[#FFFFFF] p-3.5"
                >
                  <span className="font-mono text-xs font-bold text-[#C63D2F]">
                    {rule.number}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1C2421]">
                      {rule.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4E5B55]">
                      {rule.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/submit"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#C63D2F] px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#A53024]"
            >
              Grade &amp; Submit a Build
            </Link>
            <Link
              href="/bird-dogs"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md border-2 border-[#1F4E3D] bg-[#FFFFFF] px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#1F4E3D] transition hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
            >
              Meet Bird Dogs
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
