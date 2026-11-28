import { NextResponse } from "next/server";
import { normalizeTargetUrl } from "@/app/api/grade-site/route";
import { LEAGUE_DIVISIONS } from "@/lib/cards";
import type { LeagueDivision } from "@/lib/types";

interface BirdDogNominationPayload {
  birdDogHandle?: unknown;
  projectName?: unknown;
  liveUrl?: unknown;
  division?: unknown;
  whySleeper?: unknown;
}

function cleanText(val: unknown): string {
  return typeof val === "string"
    ? val.replace(/[<>]/g, "").replace(/\s+/g, " ").trim()
    : "";
}

export async function POST(request: Request) {
  let payload: BirdDogNominationPayload;
  try {
    payload = (await request.json()) as BirdDogNominationPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for Bird Dog nomination." },
      { status: 400 }
    );
  }

  const birdDogHandle = cleanText(payload.birdDogHandle);
  const projectName = cleanText(payload.projectName);
  const rawUrl = cleanText(payload.liveUrl);
  const divisionRaw = cleanText(payload.division);
  const whySleeper = cleanText(payload.whySleeper);

  if (birdDogHandle.length < 2 || birdDogHandle.length > 40) {
    return NextResponse.json(
      { ok: false, error: "Enter your Bird Dog handle (2 to 40 characters)." },
      { status: 400 }
    );
  }

  if (projectName.length < 2 || projectName.length > 80) {
    return NextResponse.json(
      { ok: false, error: "Enter the nominated build name (2 to 80 characters)." },
      { status: 400 }
    );
  }

  const liveUrl = normalizeTargetUrl(rawUrl);
  if (!liveUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter a valid public https:// URL for the nominated build.",
      },
      { status: 400 }
    );
  }

  const division: LeagueDivision = LEAGUE_DIVISIONS.includes(
    divisionRaw as LeagueDivision
  )
    ? (divisionRaw as LeagueDivision)
    : "Enterprise and B2B SaaS";

  if (whySleeper.length < 10 || whySleeper.length > 320) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Explain why this sleeper build deserves an Unclaimed Rookie Card (10 to 320 characters).",
      },
      { status: 400 }
    );
  }

  const seed = Math.abs(
    Array.from(`${birdDogHandle}:${projectName}:${liveUrl}`).reduce(
      (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const nominationId = `BDG-2026-${String(1000 + (seed % 8999))}`;

  return NextResponse.json(
    {
      ok: true,
      nominationId,
      status: "unclaimed_rookie_card_draft_queued",
      birdDogHandle: birdDogHandle.startsWith("@")
        ? birdDogHandle
        : `@${birdDogHandle}`,
      projectName,
      liveUrl,
      division,
      whySleeper,
      nominatedAt: new Date().toISOString(),
      message: `Bird Dog nomination ${nominationId} logged — ${projectName} is queued for an Unclaimed Rookie Card audit.`,
    },
    { status: 201 }
  );
}
