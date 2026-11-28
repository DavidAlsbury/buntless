import { NextResponse } from "next/server";
import { SERIES_1_CARDS } from "@/lib/cards";
import { persistPickEmBracket } from "@/lib/supabase";

const VALID_CONTENDERS = new Set<string>([
  ...SERIES_1_CARDS.map((c) => c.slug),
  "derby-1-wildcard-rookie",
]);

interface PickEmPayload {
  predictorName?: unknown;
  picks?: unknown;
}

export async function POST(request: Request) {
  let payload: PickEmPayload;
  try {
    payload = (await request.json()) as PickEmPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for Called Your Shot Pick Em." },
      { status: 400 }
    );
  }

  const predictorName =
    typeof payload.predictorName === "string"
      ? payload.predictorName.replace(/[<>]/g, "").trim()
      : "";

  if (predictorName.length < 2 || predictorName.length > 40) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter a predictor name or handle (2 to 40 characters).",
      },
      { status: 400 }
    );
  }

  const rawPicks = Array.isArray(payload.picks)
    ? payload.picks.filter((p): p is string => typeof p === "string")
    : [];

  if (rawPicks.length !== 3) {
    return NextResponse.json(
      {
        ok: false,
        error: "Pick exactly 3 distinct builds for your Derby #1 Top 3 bracket.",
      },
      { status: 400 }
    );
  }

  const uniquePicks = new Set(rawPicks);
  if (uniquePicks.size !== 3) {
    return NextResponse.json(
      {
        ok: false,
        error: "Your 1st, 2nd, and 3rd place picks must be 3 different builds.",
      },
      { status: 400 }
    );
  }

  for (const slug of rawPicks) {
    if (!VALID_CONTENDERS.has(slug)) {
      return NextResponse.json(
        { ok: false, error: `Unknown Derby #1 contender: ${slug}.` },
        { status: 400 }
      );
    }
  }

  const seed = Math.abs(
    Array.from(`${predictorName}:${rawPicks.join(",")}:${Date.now()}`).reduce(
      (acc, ch) => (acc * 33 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const ticketId = `CYS-2026-${String(1000 + (seed % 8999))}`;

  const dbResult = await persistPickEmBracket({
    ticket_id: ticketId,
    predictor_name: predictorName,
    pick_first: rawPicks[0],
    pick_second: rawPicks[1],
    pick_third: rawPicks[2],
    real_money_wagering: false,
  });

  return NextResponse.json(
    {
      ok: true,
      ticketId,
      badgeTitle: "Called Your Shot — Derby #1 Predictor",
      predictorName,
      picks: rawPicks,
      realMoneyWagering: false,
      storage: dbResult.storage,
      persisted: dbResult.persisted,
      lockedAt: new Date().toISOString(),
    },
    { status: 201 }
  );
}
