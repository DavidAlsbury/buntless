"use client";

import { useEffect, useState } from "react";
import {
  AlertOctagon,
  Award,
  Flame,
  MessageSquare,
  Rocket,
  Send,
} from "lucide-react";
import { BLEACHER_REACTIONS } from "@/lib/cards";
import type { BleacherComment, BleacherReactionType } from "@/lib/types";

interface BleachersSectionProps {
  cardSlug: string;
  cardName: string;
  initialReactions: Record<BleacherReactionType, number>;
  initialComments: BleacherComment[];
}

function ReactionIcon({ type }: { type: BleacherReactionType }) {
  switch (type) {
    case "moonshot":
      return <Rocket className="h-4 w-4" />;
    case "heat":
      return <Flame className="h-4 w-4" />;
    case "gold_glove":
      return <Award className="h-4 w-4" />;
    case "error":
      return <AlertOctagon className="h-4 w-4" />;
  }
}

export function BleachersSection({
  cardSlug,
  cardName,
  initialReactions,
  initialComments,
}: BleachersSectionProps) {
  const [counts, setCounts] =
    useState<Record<BleacherReactionType, number>>(initialReactions);
  const [voted, setVoted] = useState<
    Partial<Record<BleacherReactionType, boolean>>
  >({});
  const [comments, setComments] = useState<BleacherComment[]>(initialComments);
  const [author, setAuthor] = useState("");
  const [selectedReaction, setSelectedReaction] =
    useState<BleacherReactionType>("heat");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Hydrate persisted Supabase reaction counts and comments across page reloads
  useEffect(() => {
    let active = true;
    fetch(`/api/bleachers?cardSlug=${encodeURIComponent(cardSlug)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            ok?: boolean;
            reactions?: Record<BleacherReactionType, number>;
            comments?: BleacherComment[];
          } | null
        ) => {
          if (!active || !data?.ok) return;
          if (data.reactions) setCounts(data.reactions);
          if (Array.isArray(data.comments)) setComments(data.comments);
        }
      )
      .catch(() => {
        // Retain static baseline gracefully if offline
      });
    return () => {
      active = false;
    };
  }, [cardSlug]);

  const handleReact = async (reaction: BleacherReactionType) => {
    if (voted[reaction]) return;
    setError(null);

    // Instant optimistic update
    setVoted((prev) => ({ ...prev, [reaction]: true }));
    setCounts((prev) => ({ ...prev, [reaction]: prev[reaction] + 1 }));

    try {
      const res = await fetch("/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "react", cardSlug, reaction }),
      });
      if (!res.ok) {
        // Rollback on failure
        setVoted((prev) => ({ ...prev, [reaction]: false }));
        setCounts((prev) => ({ ...prev, [reaction]: prev[reaction] - 1 }));
      }
    } catch {
      setVoted((prev) => ({ ...prev, [reaction]: false }));
      setCounts((prev) => ({ ...prev, [reaction]: prev[reaction] - 1 }));
    }
  };

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    const trimmedAuthor = author.trim();
    const trimmedBody = body.trim();
    if (trimmedAuthor.length < 2) {
      setError("Enter your name or handle (at least 2 characters).");
      return;
    }
    if (trimmedBody.length < 5) {
      setError("Write at least 5 characters of Bleachers banter.");
      return;
    }

    const optimisticId = `optimistic-${Date.now()}`;
    const optimisticComment: BleacherComment = {
      id: optimisticId,
      cardSlug,
      author: trimmedAuthor,
      handle: `@${trimmedAuthor.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18) || "fan"}`,
      reaction: selectedReaction,
      body: trimmedBody,
      createdAt: new Date().toISOString(),
    };

    // Instant optimistic insert
    setComments((prev) => [optimisticComment, ...prev]);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          cardSlug,
          author: trimmedAuthor,
          reaction: selectedReaction,
          body: trimmedBody,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        comment?: BleacherComment;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.comment) {
        setComments((prev) => prev.filter((c) => c.id !== optimisticId));
        setError(data.error ?? "Server rejected banter entry.");
      } else {
        setComments((prev) =>
          prev.map((c) => (c.id === optimisticId ? data.comment! : c))
        );
        setBody("");
        setStatusMessage("Posted to The Bleachers.");
      }
    } catch {
      setComments((prev) => prev.filter((c) => c.id !== optimisticId));
      setError("Network error posting to The Bleachers. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="bleachers-heading"
      className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DED4C0] pb-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
            The Bleachers &middot; Ballpark Reactions &amp; Banter
          </p>
          <h2
            id="bleachers-heading"
            className="mt-1 font-serif text-2xl font-black text-[#1C2421]"
          >
            Scout Calls on {cardName}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded bg-[#FAF6EE] px-3 py-1 font-mono text-xs font-bold text-[#1F4E3D] border border-[#DED4C0]">
          <MessageSquare className="h-3.5 w-3.5" />
          {comments.length} Note{comments.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* 4 Baseball Reaction Strip */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BLEACHER_REACTIONS.map((item) => {
          const active = Boolean(voted[item.id]);
          const isError = item.id === "error";
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleReact(item.id)}
              title={item.description}
              className={`flex min-h-[56px] flex-col items-start justify-between rounded-xl border-2 p-3 text-left transition ${
                active
                  ? isError
                    ? "border-[#C63D2F] bg-[#C63D2F] text-[#FFFFFF]"
                    : "border-[#1F4E3D] bg-[#1F4E3D] text-[#FAF6EE]"
                  : "border-[#DED4C0] bg-[#FAF6EE] text-[#1C2421] hover:border-[#1F4E3D]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={
                    active
                      ? isError
                        ? "text-[#FFFFFF]"
                        : "text-[#E2C374]"
                      : isError
                        ? "text-[#C63D2F]"
                        : "text-[#1F4E3D]"
                  }
                >
                  <ReactionIcon type={item.id} />
                </span>
                <span className="font-mono text-base font-extrabold tabular-nums">
                  {counts[item.id]}
                </span>
              </div>
              <span className="mt-1.5 font-display text-xs font-bold uppercase tracking-wider">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Comment Composer */}
      <form
        onSubmit={handlePostComment}
        className="mt-6 space-y-4 rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-4"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
              Your Name or Handle *
            </span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={40}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g., Sam Rivera"
              className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
              Call from the Bleachers
            </span>
            <select
              value={selectedReaction}
              onChange={(e) =>
                setSelectedReaction(e.target.value as BleacherReactionType)
              }
              className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
            >
              {BLEACHER_REACTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label} — {r.description}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
            Bleachers Banter (5–280 chars) *
          </span>
          <textarea
            required
            rows={2}
            minLength={5}
            maxLength={280}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={`Drop an honest take on ${cardName} — ship velocity, stack choices, or Bear Case watch items...`}
            className="mt-1 w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
          />
        </label>

        {error && (
          <p role="alert" className="text-xs font-semibold text-[#C63D2F]">
            {error}
          </p>
        )}
        {statusMessage && (
          <p role="status" className="text-xs font-semibold text-[#1F4E3D]">
            {statusMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#6C7872]">
            {body.length}/280 characters &middot; Server-validated
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1F4E3D] px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D] disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? "Posting..." : "Post to Bleachers"}</span>
          </button>
        </div>
      </form>

      {/* Banter Feed */}
      <ul className="mt-5 space-y-3">
        {comments.map((comment) => {
          const badge = BLEACHER_REACTIONS.find(
            (r) => r.id === comment.reaction
          );
          return (
            <li
              key={comment.id}
              className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-sm font-bold text-[#1C2421]">
                    {comment.author}
                  </span>
                  <span className="font-mono text-xs text-[#6C7872]">
                    {comment.handle}
                  </span>
                  {comment.isOfficialNote && (
                    <span className="rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#E2C374]">
                      Official Desk
                    </span>
                  )}
                </div>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    comment.reaction === "error"
                      ? "bg-[#C63D2F] text-[#FFFFFF]"
                      : "border border-[#C9A24B] bg-[#FFFFFF] text-[#1F4E3D]"
                  }`}
                >
                  {badge?.shortLabel ?? comment.reaction}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#1C2421]">
                {comment.body}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
