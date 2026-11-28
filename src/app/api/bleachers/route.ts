import { NextResponse } from "next/server";
import { getCardBySlug } from "@/lib/cards";
import {
  loadPersistedBleachers,
  persistBleacherComment,
  persistBleacherReaction,
} from "@/lib/supabase";
import type { BleacherComment, BleacherReactionType } from "@/lib/types";

const ALLOWED_REACTIONS = new Set<BleacherReactionType>([
  "moonshot",
  "heat",
  "gold_glove",
  "error",
]);

interface BleacherPayload {
  action?: unknown;
  cardSlug?: unknown;
  reaction?: unknown;
  author?: unknown;
  body?: unknown;
}

function stripTags(value: string): string {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cardSlug = (searchParams.get("cardSlug") ?? "").trim();
  const card = getCardBySlug(cardSlug);

  if (!card) {
    return NextResponse.json(
      { ok: false, error: "Card not found on the Series 1 roster." },
      { status: 404 }
    );
  }

  const persisted = await loadPersistedBleachers(card.slug);

  const reactions: Record<BleacherReactionType, number> = {
    moonshot:
      card.bleachers.reactions.moonshot + persisted.reactionDeltas.moonshot,
    heat: card.bleachers.reactions.heat + persisted.reactionDeltas.heat,
    gold_glove:
      card.bleachers.reactions.gold_glove +
      persisted.reactionDeltas.gold_glove,
    error: card.bleachers.reactions.error + persisted.reactionDeltas.error,
  };

  // Deduplicate persisted comments against baseline official notes
  const persistedIds = new Set(persisted.comments.map((c) => c.id));
  const comments: BleacherComment[] = [
    ...persisted.comments,
    ...card.bleachers.comments.filter((c) => !persistedIds.has(c.id)),
  ];

  return NextResponse.json(
    {
      ok: true,
      cardSlug: card.slug,
      storage: persisted.storage,
      reactions,
      comments,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  let payload: BleacherPayload;
  try {
    payload = (await request.json()) as BleacherPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for The Bleachers." },
      { status: 400 }
    );
  }

  const cardSlug =
    typeof payload.cardSlug === "string" ? payload.cardSlug.trim() : "";
  const card = getCardBySlug(cardSlug);
  if (!card) {
    return NextResponse.json(
      { ok: false, error: "Card not found on the Series 1 roster." },
      { status: 404 }
    );
  }

  const reaction =
    typeof payload.reaction === "string"
      ? (payload.reaction.trim() as BleacherReactionType)
      : ("" as BleacherReactionType);

  if (!ALLOWED_REACTIONS.has(reaction)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Invalid reaction. Choose moonshot, heat, gold_glove, or error.",
      },
      { status: 400 }
    );
  }

  const action = payload.action === "react" ? "react" : "comment";

  if (action === "react") {
    const dbResult = await persistBleacherReaction(card.slug, reaction);
    return NextResponse.json(
      {
        ok: true,
        action: "react",
        cardSlug: card.slug,
        reaction,
        storage: dbResult.storage,
        persisted: dbResult.persisted,
        recordedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  }

  const author =
    typeof payload.author === "string" ? stripTags(payload.author) : "";
  const body = typeof payload.body === "string" ? stripTags(payload.body) : "";

  if (author.length < 2 || author.length > 40) {
    return NextResponse.json(
      { ok: false, error: "Name must be between 2 and 40 characters." },
      { status: 400 }
    );
  }
  if (body.length < 5 || body.length > 280) {
    return NextResponse.json(
      {
        ok: false,
        error: "Bleachers banter must be between 5 and 280 characters.",
      },
      { status: 400 }
    );
  }

  const handleSlug = author
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);

  const comment: BleacherComment = {
    id: `bl-${card.cardNumber}-${Date.now()}`,
    cardSlug: card.slug,
    author,
    handle: `@${handleSlug || "bleachers"}`,
    reaction,
    body,
    createdAt: new Date().toISOString(),
  };

  const dbResult = await persistBleacherComment(comment);

  return NextResponse.json(
    {
      ok: true,
      action: "comment",
      storage: dbResult.storage,
      persisted: dbResult.persisted,
      comment,
    },
    { status: 201 }
  );
}
