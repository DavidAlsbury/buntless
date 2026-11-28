import { NextResponse } from "next/server";
import { normalizeTargetUrl } from "@/app/api/grade-site/route";
import { FUNDING_STATUSES, OPEN_TO_OPTIONS } from "@/lib/cards";
import { estimateRookieCard } from "@/lib/scoring";
import type {
  FundingStatus,
  LiveScanResult,
  OpenToOption,
  RookieDraftInput,
} from "@/lib/types";

interface SubmissionPayload {
  projectName?: unknown;
  builderName?: unknown;
  builderEmail?: unknown;
  liveUrl?: unknown;
  category?: unknown;
  tagline?: unknown;
  fundingStatus?: unknown;
  outsideCapitalRaised?: unknown;
  openTo?: unknown;
  stackTools?: unknown;
  teamSize?: unknown;
  hoursLogged?: unknown;
  daysToShip?: unknown;
  burnUsd?: unknown;
  scanResult?: unknown;
}

export async function POST(request: Request) {
  let body: SubmissionPayload;
  try {
    body = (await request.json()) as SubmissionPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON submission payload." },
      { status: 400 }
    );
  }

  const projectName =
    typeof body.projectName === "string" ? body.projectName.trim() : "";
  const builderName =
    typeof body.builderName === "string" ? body.builderName.trim() : "";
  const liveUrlRaw =
    typeof body.liveUrl === "string" ? body.liveUrl.trim() : "";
  const category =
    typeof body.category === "string" && body.category.trim()
      ? body.category.trim()
      : "Enterprise and B2B SaaS";
  const tagline =
    typeof body.tagline === "string" ? body.tagline.trim() : "";

  if (projectName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Project name must be at least 2 characters." },
      { status: 400 }
    );
  }
  if (builderName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Builder name is required." },
      { status: 400 }
    );
  }

  const normalizedUrl = normalizeTargetUrl(liveUrlRaw);
  if (!normalizedUrl) {
    return NextResponse.json(
      { ok: false, error: "A valid public live URL is required." },
      { status: 400 }
    );
  }

  const stackTools = Array.isArray(body.stackTools)
    ? body.stackTools
        .filter((t): t is string => typeof t === "string")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 12)
    : [];

  if (stackTools.length === 0) {
    return NextResponse.json(
      { ok: false, error: "List at least one Locker Bag tool in your stack." },
      { status: 400 }
    );
  }

  const fundingRaw =
    typeof body.fundingStatus === "string" ? body.fundingStatus.trim() : "";
  const fundingStatus: FundingStatus = FUNDING_STATUSES.includes(
    fundingRaw as FundingStatus
  )
    ? (fundingRaw as FundingStatus)
    : "Bootstrapped";

  const outsideCapitalRaised =
    typeof body.outsideCapitalRaised === "string" &&
    body.outsideCapitalRaised.trim().length > 0
      ? body.outsideCapitalRaised.replace(/[<>]/g, "").trim().slice(0, 40)
      : "$0";

  const openToRaw = Array.isArray(body.openTo)
    ? body.openTo.filter(
        (v): v is OpenToOption =>
          typeof v === "string" &&
          OPEN_TO_OPTIONS.includes(v as OpenToOption)
      )
    : [];
  const openTo: OpenToOption[] =
    openToRaw.length > 0 ? Array.from(new Set(openToRaw)) : ["Bootstrapping Only"];

  const teamSize = Math.max(
    1,
    Math.min(50, Math.round(Number(body.teamSize ?? 1)))
  );
  const hoursLogged = Math.max(
    1,
    Math.min(5000, Math.round(Number(body.hoursLogged ?? 48)))
  );
  const daysToShip = Math.max(
    1,
    Math.min(365, Math.round(Number(body.daysToShip ?? 7)))
  );
  const burnUsd = Math.max(
    0,
    Math.min(500000, Math.round(Number(body.burnUsd ?? 0)))
  );

  const scan =
    body.scanResult &&
    typeof body.scanResult === "object" &&
    "ok" in body.scanResult &&
    (body.scanResult as LiveScanResult).ok
      ? (body.scanResult as LiveScanResult)
      : null;

  const draft: RookieDraftInput = {
    projectName,
    builderName,
    liveUrl: normalizedUrl,
    category,
    tagline,
    fundingStatus,
    outsideCapitalRaised,
    openTo,
    stackTools,
    teamSize,
    hoursLogged,
    daysToShip,
    burnUsd,
  };

  const preview = estimateRookieCard(draft, scan);
  const ticketSeed = Math.abs(
    Array.from(`${projectName}:${normalizedUrl}:${Date.now()}`).reduce(
      (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000,
      1000
    )
  );
  const queueId = `BTL-2026-${String(1000 + (ticketSeed % 8999))}`;

  return NextResponse.json(
    {
      ok: true,
      queueId,
      status: "queued_for_front_office_review",
      submittedAt: new Date().toISOString(),
      draft,
      preview,
      message: `${projectName} (${fundingStatus}, ${outsideCapitalRaised} raised) has been logged in the Inaugural Season 2026 review queue under ticket ${queueId}.`,
    },
    { status: 201 }
  );
}
