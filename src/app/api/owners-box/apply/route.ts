import { NextResponse } from "next/server";
import { LEAGUE_DIVISIONS } from "@/lib/cards";
import type { LeagueDivision } from "@/lib/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface OwnersBoxApplyPayload {
  franchiseName?: unknown;
  principalName?: unknown;
  email?: unknown;
  focusDivision?: unknown;
  grantTier?: unknown;
  thesis?: unknown;
}

function cleanText(val: unknown): string {
  return typeof val === "string"
    ? val.replace(/[<>]/g, "").replace(/\s+/g, " ").trim()
    : "";
}

export async function POST(request: Request) {
  let payload: OwnersBoxApplyPayload;
  try {
    payload = (await request.json()) as OwnersBoxApplyPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for Owner's Box application." },
      { status: 400 }
    );
  }

  const franchiseName = cleanText(payload.franchiseName);
  const principalName = cleanText(payload.principalName);
  const email = cleanText(payload.email);
  const focusDivisionRaw = cleanText(payload.focusDivision);
  const grantTier = cleanText(payload.grantTier) || "Walk-Off Grant ($2.5k–$10k)";
  const thesis = cleanText(payload.thesis);

  if (franchiseName.length < 2 || franchiseName.length > 80) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter your Franchise, Studio, or Fund name (2 to 80 characters).",
      },
      { status: 400 }
    );
  }

  if (principalName.length < 2 || principalName.length > 60) {
    return NextResponse.json(
      { ok: false, error: "Enter the Managing Owner or Principal name." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid work email address." },
      { status: 400 }
    );
  }

  const focusDivision: LeagueDivision | "All Divisions" =
    LEAGUE_DIVISIONS.includes(focusDivisionRaw as LeagueDivision)
      ? (focusDivisionRaw as LeagueDivision)
      : "All Divisions";

  if (thesis.length < 15 || thesis.length > 400) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Describe your Franchise or Owner's Box mandate (15 to 400 characters).",
      },
      { status: 400 }
    );
  }

  const seed = Math.abs(
    Array.from(`${franchiseName}:${principalName}:${email}`).reduce(
      (acc, ch) => (acc * 29 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const applicationId = `OWN-2026-${String(1000 + (seed % 8999))}`;

  return NextResponse.json(
    {
      ok: true,
      applicationId,
      status: "owners_box_review",
      franchiseName,
      principalName,
      focusDivision,
      grantTier,
      submittedAt: new Date().toISOString(),
      message: `Owner's Box Franchise application ${applicationId} logged for ${franchiseName}.`,
    },
    { status: 201 }
  );
}
