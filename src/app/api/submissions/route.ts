import { NextResponse } from "next/server";
import { normalizeTargetUrl } from "@/app/api/grade-site/route";
import { FUNDING_STATUSES, OPEN_TO_OPTIONS } from "@/lib/cards";
import { sendBuntlessAlert } from "@/lib/notify";
import { estimateRookieCard } from "@/lib/scoring";
import { persistBuildSubmission } from "@/lib/supabase";
import type {
  FundingStatus,
  LeagueDivision,
  LiveScanResult,
  OpenToOption,
  RegionalConference,
  RookieDraftInput,
} from "@/lib/types";

interface SubmissionPayload {
  projectName?: unknown;
  builderName?: unknown;
  builderEmail?: unknown;
  liveUrl?: unknown;
  category?: unknown;
  division?: unknown;
  conference?: unknown;
  hometown?: unknown;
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
  const division =
    typeof body.division === "string" && body.division.trim()
      ? (body.division.trim() as LeagueDivision)
      : undefined;
  const conference =
    typeof body.conference === "string" && body.conference.trim()
      ? (body.conference.trim() as RegionalConference)
      : undefined;
  const hometown =
    typeof body.hometown === "string" && body.hometown.trim()
      ? body.hometown.trim().slice(0, 80)
      : undefined;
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
          typeof v === "string" && OPEN_TO_OPTIONS.includes(v as OpenToOption)
      )
    : [];
  const openTo: OpenToOption[] =
    openToRaw.length > 0
      ? Array.from(new Set(openToRaw))
      : ["Bootstrapping Only"];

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
    division,
    conference,
    hometown,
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

  const [dbResult, alertResult] = await Promise.all([
    persistBuildSubmission({
      queue_id: queueId,
      project_name: projectName,
      builder_name: builderName,
      live_url: normalizedUrl,
      category,
      division: division ?? null,
      conference: conference ?? null,
      hometown: hometown ?? null,
      tagline: tagline || null,
      funding_status: fundingStatus,
      outside_capital_raised: outsideCapitalRaised,
      open_to: openTo,
      stack_tools: stackTools,
      team_size: teamSize,
      days_to_ship: daysToShip,
      hours_logged: hoursLogged,
      burn_usd: burnUsd,
      seo_score: scan ? scan.seoScore : null,
      geo_score: scan ? scan.geoScore : null,
      estimated_overall: preview.grades.overall,
      estimated_farm_tier: preview.farmTier,
    }),
    sendBuntlessAlert({
      category: "Build Submission",
      subject: `[Buntless] New Build Submission: ${projectName} (${queueId})`,
      headline: `${projectName} submitted by ${builderName}`,
      fields: [
        { label: "Queue Ticket", value: queueId },
        { label: "Project & URL", value: `${projectName} — ${normalizedUrl}` },
        { label: "Builder", value: builderName },
        {
          label: "Funding & Runway",
          value: `${fundingStatus} (${outsideCapitalRaised} raised) · Open to: ${openTo.join(", ")}`,
        },
        {
          label: "Telemetry",
          value: `Team ${teamSize}, ${daysToShip}d, ${hoursLogged}h, $${burnUsd} burn`,
        },
        {
          label: "Live SEO / GEO",
          value: scan ? `${scan.seoScore}/100 SEO · ${scan.geoScore}/100 GEO` : "Not scanned yet",
        },
        {
          label: "Projected Grade",
          value: `OVR ${preview.grades.overall} (${preview.farmTier})`,
        },
        { label: "Locker Bag", value: stackTools.join(", ") },
      ],
    }),
  ]);

  return NextResponse.json(
    {
      ok: true,
      queueId,
      status: "queued_for_front_office_review",
      submittedAt: new Date().toISOString(),
      storage: dbResult.storage,
      persisted: dbResult.persisted,
      alertSent: alertResult.sent,
      draft,
      preview,
      message: `${projectName} (${fundingStatus}, ${outsideCapitalRaised} raised) has been logged in the Inaugural Season 2026 review queue under ticket ${queueId}.`,
    },
    { status: 201 }
  );
}
