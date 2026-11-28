import { NextResponse } from "next/server";
import type { LiveScanResult, SeoGeoCheck, SeoGeoPillar } from "@/lib/types";

const BEEBOPALOOLA_ENDPOINT = "https://beebopaloola.com/api/public/rate-site";

interface RawBeebopaloolaPillar {
  key?: string;
  label?: string;
  track?: "seo" | "geo";
  score?: number;
  pass_count?: number;
  warn_count?: number;
  fail_count?: number;
  total_checks?: number;
}

interface RawBeebopaloolaCheck {
  check_number?: number;
  id?: string;
  track?: "seo" | "geo";
  pillar?: string;
  pillar_label?: string;
  title?: string;
  status?: "pass" | "warn" | "fail";
  severity?: "high" | "medium" | "low";
  evidence?: string;
}

interface RawBeebopaloolaResponse {
  ok?: boolean;
  error?: string;
  scanned_url?: string;
  final_url?: string;
  seo_score?: number;
  geo_score?: number;
  overall_score?: number;
  total_checks?: number;
  pass_count?: number;
  warn_count?: number;
  fail_count?: number;
  pillars?: RawBeebopaloolaPillar[];
  checks?: RawBeebopaloolaCheck[];
}

export function normalizeTargetUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === "localhost" ||
      host.endsWith(".local") ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      !host.includes(".")
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function mapBeebopaloolaResponse(
  raw: RawBeebopaloolaResponse,
  requestedUrl: string
): LiveScanResult {
  const pillars: SeoGeoPillar[] = Array.isArray(raw.pillars)
    ? raw.pillars.map((p, idx) => ({
        key: p.key ?? `pillar-${idx}`,
        label: p.label ?? "Pillar",
        track: p.track === "geo" ? "geo" : "seo",
        score: Math.round(Number(p.score ?? 0)),
        passCount: Number(p.pass_count ?? 0),
        warnCount: Number(p.warn_count ?? 0),
        failCount: Number(p.fail_count ?? 0),
        totalChecks: Number(p.total_checks ?? 0),
      }))
    : [];

  const checks: SeoGeoCheck[] = Array.isArray(raw.checks)
    ? raw.checks.map((c, idx) => ({
        checkNumber: Number(c.check_number ?? idx + 1),
        id: c.id ?? `check-${idx + 1}`,
        track: c.track === "geo" ? "geo" : "seo",
        pillar: c.pillar_label ?? c.pillar ?? "General",
        title: c.title ?? `Check #${idx + 1}`,
        status:
          c.status === "pass" || c.status === "warn" || c.status === "fail"
            ? c.status
            : "warn",
        severity:
          c.severity === "high" ||
          c.severity === "medium" ||
          c.severity === "low"
            ? c.severity
            : "medium",
        evidence: c.evidence ?? "",
      }))
    : [];

  return {
    ok: Boolean(raw.ok),
    scannedUrl: raw.scanned_url ?? requestedUrl,
    finalUrl: raw.final_url ?? requestedUrl,
    seoScore: Math.round(Number(raw.seo_score ?? 0)),
    geoScore: Math.round(Number(raw.geo_score ?? 0)),
    overallScore: Math.round(Number(raw.overall_score ?? 0)),
    totalChecks: Number(raw.total_checks ?? checks.length),
    passCount: Number(raw.pass_count ?? 0),
    warnCount: Number(raw.warn_count ?? 0),
    failCount: Number(raw.fail_count ?? 0),
    pillars,
    checks,
    source: "beebopaloola-live",
    error: raw.error,
  };
}

export async function POST(request: Request) {
  let body: { url?: unknown };
  try {
    body = (await request.json()) as { url?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload. Provide { url }." },
      { status: 400 }
    );
  }

  const rawUrl = typeof body.url === "string" ? body.url : "";
  const normalizedUrl = normalizeTargetUrl(rawUrl);
  if (!normalizedUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter a valid public https:// URL (for example, https://example.com).",
      },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const upstream = await fetch(BEEBOPALOOLA_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "Buntless-Grader/1.0 (+https://buntless.vercel.app)",
      },
      body: JSON.stringify({ url: normalizedUrl }),
      signal: controller.signal,
      cache: "no-store",
    });

    clearTimeout(timeout);

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Live scanner returned HTTP ${upstream.status}. Verify the target URL is reachable and try again.`,
        },
        { status: 502 }
      );
    }

    const raw = (await upstream.json()) as RawBeebopaloolaResponse;
    const mapped = mapBeebopaloolaResponse(raw, normalizedUrl);
    if (!mapped.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            mapped.error ??
            "The live 30-check scanner could not complete an audit for this URL.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(mapped, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    clearTimeout(timeout);
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        ok: false,
        error: isAbort
          ? "Live 30-check scan timed out after 25 seconds. Please retry."
          : "Unable to reach the live Beebopaloola grading service right now.",
      },
      { status: 504 }
    );
  }
}
