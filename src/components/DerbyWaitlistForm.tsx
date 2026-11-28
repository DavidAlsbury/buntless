"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function DerbyWaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"builder" | "sponsor" | "scout">("builder");
  const [stack, setStack] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    passNumber: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setReceipt(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/derby-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, stack }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        passNumber?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to register right now.");
      } else {
        setReceipt({
          passNumber: data.passNumber ?? "SLG-101",
          message: data.message ?? "Waitlist pass reserved.",
        });
        setName("");
        setEmail("");
        setStack("");
      }
    } catch {
      setError("Network error submitting waitlist registration.");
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
          Inaugural Season 2026 &middot; Roster Registration
        </p>
        <h3 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
          Claim Your Dugout Pass for Derby #1
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: "builder", label: "Builder" },
            { id: "sponsor", label: "Dev Sponsor" },
            { id: "scout", label: "VC Scout" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRole(item.id)}
            className={`min-h-[44px] rounded-md font-display text-xs font-bold uppercase tracking-wider transition ${
              role === item.id
                ? "bg-[#1F4E3D] text-[#FAF6EE]"
                : "border border-[#C9BCA3] bg-[#FAF6EE] text-[#1C2421] hover:border-[#1F4E3D]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Name or Studio *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or company"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421]"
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
            placeholder="builder@studio.com"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421]"
          />
        </label>
      </div>

      <label className="block">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
          Planned Locker Bag Stack (Optional)
        </span>
        <input
          type="text"
          value={stack}
          onChange={(e) => setStack(e.target.value)}
          placeholder="e.g., Next.js 16, Supabase RLS, Gemini, Stripe"
          className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421]"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-[#C63D2F]">
          {error}
        </p>
      )}

      {receipt && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border-2 border-[#1F4E3D] bg-[#FAF6EE] p-3.5"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4E3D]" />
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Pass {receipt.passNumber} Confirmed
            </p>
            <p className="text-sm text-[#1C2421]">{receipt.message}</p>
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
            <span>Reserving Dugout Pass...</span>
          </>
        ) : (
          <span>Join Derby #1 Waitlist</span>
        )}
      </button>
    </form>
  );
}
