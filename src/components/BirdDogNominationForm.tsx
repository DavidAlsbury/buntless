"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { LEAGUE_DIVISIONS } from "@/lib/cards";
import type { LeagueDivision } from "@/lib/types";

export function BirdDogNominationForm() {
  const [birdDogHandle, setBirdDogHandle] = useState("");
  const [projectName, setProjectName] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [division, setDivision] = useState<LeagueDivision>(
    "Enterprise and B2B SaaS"
  );
  const [whySleeper, setWhySleeper] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    nominationId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setReceipt(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bird-dogs/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birdDogHandle,
          projectName,
          liveUrl,
          division,
          whySleeper,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        nominationId?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to log Bird Dog nomination.");
      } else {
        setReceipt({
          nominationId: data.nominationId ?? "BDG-2026-0001",
          message:
            data.message ?? "Nomination queued for an Unclaimed Rookie Card.",
        });
        setProjectName("");
        setLiveUrl("");
        setWhySleeper("");
      }
    } catch {
      setError("Network error submitting Bird Dog nomination.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm"
    >
      <div>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C63D2F]">
          Human Bird Dog Intake &middot; Unclaimed Rookie Cards
        </p>
        <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
          Nominate a Sleeper Build
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Your Bird Dog Handle *
          </span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={40}
            value={birdDogHandle}
            onChange={(e) => setBirdDogHandle(e.target.value)}
            placeholder="e.g., @texas_birddog"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Sleeper Build Name *
          </span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="e.g., FastShip CLI"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Live Production URL *
          </span>
          <input
            type="url"
            required
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://sleeperbuild.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            League Division
          </span>
          <select
            value={division}
            onChange={(e) => setDivision(e.target.value as LeagueDivision)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {LEAGUE_DIVISIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
          Why This Build Deserves an Unclaimed Rookie Card *
        </span>
        <textarea
          required
          rows={3}
          minLength={10}
          maxLength={320}
          value={whySleeper}
          onChange={(e) => setWhySleeper(e.target.value)}
          placeholder="Call out real shipping proof, lean burn, crisp architecture, or standout traction..."
          className="mt-1.5 w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm font-semibold text-[#C63D2F]">
          {error}
        </p>
      )}

      {receipt && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border-2 border-[#1F4E3D] bg-[#FAF6EE] p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4E3D]" />
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Bird Dog Docket {receipt.nominationId}
            </p>
            <p className="mt-0.5 text-sm text-[#1C2421]">{receipt.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#A53024] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Logging Bird Dog Nomination...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Nominate Build for Unclaimed Rookie Card</span>
          </>
        )}
      </button>
    </form>
  );
}
