"use client";

import { useEffect, useState } from "react";
import { DERBY_TARGET_ISO } from "@/lib/site";

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isLive: boolean;
}

function computeCountdown(targetMs: number, nowMs: number): CountdownState {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff === 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00", isLive: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    isLive: false,
  };
}

interface PitchClockProps {
  variant?: "compact" | "arena";
}

export function PitchClock({ variant = "compact" }: PitchClockProps) {
  const targetMs = Date.parse(DERBY_TARGET_ISO);
  // Deterministic SSR initial state to prevent hydration mismatch
  const [clock, setClock] = useState<CountdownState>(() =>
    computeCountdown(targetMs, Date.parse("2026-11-28T19:50:00Z"))
  );

  useEffect(() => {
    const tick = () => setClock(computeCountdown(targetMs, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (variant === "arena") {
    const units = [
      { label: "DAYS", value: clock.days },
      { label: "HRS", value: clock.hours },
      { label: "MIN", value: clock.minutes },
      { label: "SEC", value: clock.seconds },
    ];
    return (
      <div
        className="inline-flex flex-wrap items-center gap-2 sm:gap-3"
        aria-label="Pitch Clock countdown to Derby number 1"
      >
        {units.map((u) => (
          <div key={u.label} className="flex flex-col items-center">
            <div className="scoreboard-digit rounded-md border border-[#C9A24B]/40 px-3 py-2 font-mono text-2xl font-bold tracking-wider text-[#FAF6EE] tabular-nums sm:px-4 sm:py-2.5 sm:text-3xl">
              {u.value}
            </div>
            <span className="mt-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#E2C374]">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FAF6EE] tabular-nums sm:text-sm"
      aria-label="Live Pitch Clock countdown"
    >
      <span className="scoreboard-digit rounded border border-[#C9A24B]/40 px-1.5 py-0.5">
        {clock.days}d
      </span>
      <span className="text-[#E2C374]">:</span>
      <span className="scoreboard-digit rounded border border-[#C9A24B]/40 px-1.5 py-0.5">
        {clock.hours}h
      </span>
      <span className="text-[#E2C374]">:</span>
      <span className="scoreboard-digit rounded border border-[#C9A24B]/40 px-1.5 py-0.5">
        {clock.minutes}m
      </span>
      <span className="text-[#E2C374]">:</span>
      <span className="scoreboard-digit rounded border border-[#C9A24B]/40 px-1.5 py-0.5 text-[#E2C374]">
        {clock.seconds}s
      </span>
    </div>
  );
}
