import { NextResponse } from "next/server";
import { normalizeTargetUrl } from "@/app/api/grade-site/route";
import type { CoachingRole } from "@/lib/types";

const ALLOWED_ROLES = new Set<CoachingRole>([
  "Hitting Coach",
  "Pitching Coach",
  "Third Base Coach",
  "Bench Coach",
  "Sponsor Guest Pitching Coach",
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface CoachApplyPayload {
  name?: unknown;
  email?: unknown;
  role?: unknown;
  proofUrl?: unknown;
  bio?: unknown;
}

function cleanText(val: unknown): string {
  return typeof val === "string"
    ? val.replace(/[<>]/g, "").replace(/\s+/g, " ").trim()
    : "";
}

export async function POST(request: Request) {
  let payload: CoachApplyPayload;
  try {
    payload = (await request.json()) as CoachApplyPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload for coaching application." },
      { status: 400 }
    );
  }

  const name = cleanText(payload.name);
  const email = cleanText(payload.email);
  const role = cleanText(payload.role) as CoachingRole;
  const rawProofUrl = cleanText(payload.proofUrl);
  const bio = cleanText(payload.bio);

  if (name.length < 2 || name.length > 60) {
    return NextResponse.json(
      { ok: false, error: "Enter your full name (2 to 60 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid work email address." },
      { status: 400 }
    );
  }

  if (!ALLOWED_ROLES.has(role)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Select a valid ballpark coaching role (Hitting, Pitching, Third Base, Bench, or Sponsor Guest Pitching Coach).",
      },
      { status: 400 }
    );
  }

  const proofUrl = rawProofUrl ? normalizeTargetUrl(rawProofUrl) : null;
  if (rawProofUrl && !proofUrl) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enter a valid public https:// URL for your shipped portfolio or LinkedIn.",
      },
      { status: 400 }
    );
  }

  if (bio.length < 15 || bio.length > 400) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Share your coaching track record and shipped proof (15 to 400 characters).",
      },
      { status: 400 }
    );
  }

  const seed = Math.abs(
    Array.from(`${name}:${email}:${role}`).reduce(
      (acc, ch) => (acc * 37 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const applicationId = `CCH-2026-${String(1000 + (seed % 8999))}`;

  return NextResponse.json(
    {
      ok: true,
      applicationId,
      status: "coaching_staff_review",
      name,
      role,
      proofUrl,
      submittedAt: new Date().toISOString(),
      message: `Coaching Staff application ${applicationId} received for ${role}. The Commissioner's desk reviews staff credentials weekly.`,
    },
    { status: 201 }
  );
}
