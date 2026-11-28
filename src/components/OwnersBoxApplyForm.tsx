"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { LEAGUE_DIVISIONS } from "@/lib/cards";

const GRANT_TIERS = [
  "Walk-Off Grant ($2.5k–$10k)",
  "Pre-Seed / Seed Check ($25k–$250k)",
  "Venture Studio Franchise Seat",
  "Strategic Acquisition Desk",
];

export function OwnersBoxApplyForm() {
  const [franchiseName, setFranchiseName] = useState("");
  const [principalName, setPrincipalName] = useState("");
  const [email, setEmail] = useState("");
  const [focusDivision, setFocusDivision] = useState<string>("All Divisions");
  const [grantTier, setGrantTier] = useState<string>(GRANT_TIERS[0]);
  const [thesis, setThesis] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    applicationId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setReceipt(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/owners-box/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          franchiseName,
          principalName,
          email,
          focusDivision,
          grantTier,
          thesis,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        applicationId?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to submit Franchise Application.");
      } else {
        setReceipt({
          applicationId: data.applicationId ?? "OWN-2026-0001",
          message: data.message ?? "Franchise application received.",
        });
        setFranchiseName("");
        setPrincipalName("");
        setEmail("");
        setThesis("");
      }
    } catch {
      setError("Network error submitting Franchise Application.");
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
          Franchise &amp; VIP Skybox Application
        </p>
        <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
          Apply for The Owner&apos;s Box
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Franchise, Fund, or Studio Name *
          </span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={franchiseName}
            onChange={(e) => setFranchiseName(e.target.value)}
            placeholder="e.g., Red River Seed Partners"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Managing Owner / Principal *
          </span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={60}
            value={principalName}
            onChange={(e) => setPrincipalName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Work Email *
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="owner@fund.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Target Division
          </span>
          <select
            value={focusDivision}
            onChange={(e) => setFocusDivision(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option value="All Divisions">All 6 Divisions</option>
            {LEAGUE_DIVISIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Walk-Off Grant / Check Tier
          </span>
          <select
            value={grantTier}
            onChange={(e) => setGrantTier(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {GRANT_TIERS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
          Franchise Mandate &amp; Builder Criteria *
        </span>
        <textarea
          required
          rows={3}
          minLength={15}
          maxLength={400}
          value={thesis}
          onChange={(e) => setThesis(e.target.value)}
          placeholder="What Farm Tiers, Divisions, or Derby #1 Walk-Off Grants are you looking to back?"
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
              Franchise Application {receipt.applicationId}
            </p>
            <p className="mt-0.5 text-sm text-[#1C2421]">{receipt.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F4E3D] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Franchise Application...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Franchise Application</span>
          </>
        )}
      </button>
    </form>
  );
}
