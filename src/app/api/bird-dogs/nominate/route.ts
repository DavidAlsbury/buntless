import { NextResponse } from "next/server";
import { normalizeTargetUrl } from "@/app/api/grade-site/route";
import { LEAGUE_DIVISIONS } from "@/lib/cards";
import { sendBuntlessAlert } from "@/lib/notify";
import { persistBirdDogNomination } from "@/lib/supabase";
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
      {
        ok: false,
        error: "Enter the nominated build name (2 to 80 characters).",
      },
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

  const normalizedHandle = birdDogHandle.startsWith("@")
    ? birdDogHandle
    : `@${birdDogHandle}`;

  const seed = Math.abs(
    Array.from(`${normalizedHandle}:${projectName}:${Date.now()}`).reduce(
      (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const nominationId = `BDG-2026-${String(1000 + (seed % 8999))}`;
  const status = "unclaimed_rookie_card_draft_queued";

  const [dbResult, alertResult] = await Promise.all([
    persistBirdDogNomination({
      nomination_id: nominationId,
      bird_dog_handle: normalizedHandle,
      project_name: projectName,
      live_url: liveUrl,
      division,
      why_sleeper: whySleeper,
      status,
    }),
    sendBuntlessAlert({
      category: "Bird Dog Nomination",
      subject: `[Buntless] Bird Dog Nomination: ${projectName} (${nominationId})`,
      headline: `${normalizedHandle} nominated ${projectName}`,
      fields: [
        { label: "Nomination ID", value: nominationId },
        { label: "Bird Dog Handle", value: normalizedHandle },
        { label: "Sleeper Build", value: projectName },
        { label: "Live URL", value: liveUrl },
        { label: "Division", value: division },
        { label: "Sleeper Notes", value: whySleeper },
      ],
    }),
  ]);

  return NextResponse.json(
    {
      ok: true,
      nominationId,
      status,
      birdDogHandle: normalizedHandle,
      projectName,
      liveUrl,
      division,
      whySleeper,
      storage: dbResult.storage,
      persisted: dbResult.persisted,
      alertSent: alertResult.sent,
      nominatedAt: new Date().toISOString(),
      message: `Bird Dog nomination ${nominationId} logged — ${projectName} is queued for an Unclaimed Rookie Card audit.`,
    },
    { status: 201 }
  );
}
