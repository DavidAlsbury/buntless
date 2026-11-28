"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { CoachingRole } from "@/lib/types";

const ROLE_OPTIONS: CoachingRole[] = [
  "Hitting Coach",
  "Pitching Coach",
  "Third Base Coach",
  "Bench Coach",
  "Sponsor Guest Pitching Coach",
];

export function CoachApplyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<CoachingRole>("Pitching Coach");
  const [proofUrl, setProofUrl] = useState("");
  const [bio, setBio] = useState("");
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
      const res = await fetch("/api/coaches/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, proofUrl, bio }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        applicationId?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to submit coaching application.");
      } else {
        setReceipt({
          applicationId: data.applicationId ?? "CCH-2026-0001",
          message: data.message ?? "Coaching Staff application logged.",
        });
        setName("");
        setEmail("");
        setProofUrl("");
        setBio("");
      }
    } catch {
      setError("Network error submitting Coaching Staff application.");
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
          Inaugural Season 2026 &middot; Staff Recruitment
        </p>
        <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
          Apply to Join the Coaching Staff
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Full Name *
          </span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Work Email *
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="coach@studio.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Coaching Role *
          </span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as CoachingRole)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Shipped Proof URL (Optional)
          </span>
          <input
            type="url"
            value={proofUrl}
            onChange={(e) => setProofUrl(e.target.value)}
            placeholder="https://yoursite.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
          Coaching Track Record &amp; Shipped Proof *
        </span>
        <textarea
          required
          rows={3}
          minLength={15}
          maxLength={400}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="What have you shipped, secured, launched, or exited — and which 5-Tool score do you lift best?"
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
              Staff Docket {receipt.applicationId}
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
            <span>Submitting Staff Application...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Apply to Coach</span>
          </>
        )}
      </button>
    </form>
  );
}
