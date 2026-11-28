"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plus,
  Send,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { BeebopaloolaFixCallout } from "./BeebopaloolaFixCallout";
import { TradingCard3D } from "./TradingCard3D";
import {
  FUNDING_STATUSES,
  LEAGUE_DIVISIONS,
  OPEN_TO_OPTIONS,
  REGIONAL_CONFERENCES,
} from "@/lib/cards";
import { estimateRookieCard } from "@/lib/scoring";
import type {
  FundingStatus,
  LeagueDivision,
  LiveScanResult,
  OpenToOption,
  RegionalConference,
  TradingCard,
} from "@/lib/types";

const QUICK_TOOLS = [
  "Next.js 16",
  "Supabase RLS",
  "Vercel",
  "Stripe",
  "Resend",
  "Gemini",
  "Veo 3.1",
  "TypeScript",
  "Tailwind",
  "Swift",
  "PostgreSQL",
];

export function SubmitGraderClient() {
  const [projectName, setProjectName] = useState("");
  const [builderName, setBuilderName] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [division, setDivision] = useState<LeagueDivision>(
    "Enterprise and B2B SaaS"
  );
  const [conference, setConference] = useState<RegionalConference>("South");
  const [hometown, setHometown] = useState("McKinney, TX");
  const [fundingStatus, setFundingStatus] =
    useState<FundingStatus>("Bootstrapped");
  const [outsideCapitalRaised, setOutsideCapitalRaised] = useState("$0");
  const [openTo, setOpenTo] = useState<OpenToOption[]>(["Open to Funding"]);
  const [tagline, setTagline] = useState("");
  const [stackTools, setStackTools] = useState<string[]>([
    "Next.js 16",
    "Vercel",
  ]);
  const [toolInput, setToolInput] = useState("");
  const [teamSize, setTeamSize] = useState(1);
  const [daysToShip, setDaysToShip] = useState(7);
  const [hoursLogged, setHoursLogged] = useState(48);
  const [burnUsd, setBurnUsd] = useState(50);

  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<LiveScanResult | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [queueReceipt, setQueueReceipt] = useState<{
    queueId: string;
    message: string;
  } | null>(null);

  const rookiePreview = useMemo(
    () =>
      estimateRookieCard(
        {
          projectName: projectName || "Your Rookie Build",
          builderName: builderName || "Independent Builder",
          liveUrl: liveUrl || "https://example.com",
          category: division,
          division,
          conference,
          hometown,
          fundingStatus,
          outsideCapitalRaised,
          openTo,
          tagline,
          stackTools,
          teamSize,
          hoursLogged,
          daysToShip,
          burnUsd,
        },
        scanResult
      ),
    [
      projectName,
      builderName,
      liveUrl,
      division,
      conference,
      hometown,
      fundingStatus,
      outsideCapitalRaised,
      openTo,
      tagline,
      stackTools,
      teamSize,
      hoursLogged,
      daysToShip,
      burnUsd,
      scanResult,
    ]
  );

  const previewCard: TradingCard = useMemo(() => {
    const cleanName = projectName.trim() || "Rookie Entry";
    const monogram =
      cleanName
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("")
        .slice(0, 3) || "RK";

    return {
      cardNumber: "NEW",
      slug: "rookie-preview",
      name: cleanName,
      subtitle:
        tagline.trim() ||
        "Live Rookie Card preview generated from your telemetry and 30-check scan.",
      tagline: tagline.trim() || "Rookie Card submission preview",
      liveUrl: liveUrl.trim() || null,
      platformType: "Web App",
      builder: builderName.trim() || "Your Name",
      builderSlug: "rookie-builder",
      builderHandle: "@rookie",
      studio: "Independent",
      archetype: rookiePreview.archetype,
      category: division,
      division,
      conference,
      hometown: hometown.trim() || "Sandlot USA",
      stageMilestone: scanResult?.ok ? "verified_build" : "prototype",
      farmTier: rookiePreview.farmTier,
      fundingStatus,
      outsideCapitalRaised: outsideCapitalRaised.trim() || "$0",
      openTo: openTo.length > 0 ? openTo : ["Bootstrapping Only"],
      season: "Inaugural Season 2026",
      series: "Rookie Preview",
      cardMonogram: monogram,
      grades: rookiePreview.grades,
      telemetry: {
        teamSize,
        daysToShip,
        hoursLogged,
        burnUsd,
        burnDisplay: burnUsd === 0 ? "$0" : `$${burnUsd.toLocaleString()}`,
        testsSummary: scanResult
          ? `${scanResult.passCount}/${scanResult.totalChecks} scan`
          : "Pending review",
        seoScore: scanResult ? scanResult.seoScore : null,
        geoScore: scanResult ? scanResult.geoScore : null,
        verifiedDate: "2026-11-28",
      },
      lockerBag: stackTools.length > 0 ? stackTools : ["Custom Stack"],
      evaluatorSummary: rookiePreview.strengths.join(" "),
      strengths: rookiePreview.strengths,
      watchItems: rookiePreview.watchItems,
      bearCase: rookiePreview.bearCase,
      playbook: [],
      seoGeoChecks: scanResult?.checks ?? [],
      bleachers: {
        reactions: { moonshot: 0, heat: 0, gold_glove: 0, error: 0 },
        comments: [],
      },
      frontOffice: {
        twoWayBuilder: teamSize === 1,
        soloFounder: teamSize === 1,
        openToSeedOrAcquisition: true,
        availabilityLabel: "Pending Verification",
        capitalEfficiencyNote: `Burn $${burnUsd} across ${teamSize} builder(s).`,
      },
    };
  }, [
    projectName,
    tagline,
    liveUrl,
    builderName,
    rookiePreview,
    division,
    conference,
    hometown,
    fundingStatus,
    outsideCapitalRaised,
    openTo,
    teamSize,
    daysToShip,
    hoursLogged,
    burnUsd,
    scanResult,
    stackTools,
  ]);

  const addTool = (tool: string) => {
    const clean = tool.trim();
    if (!clean) return;
    if (stackTools.some((t) => t.toLowerCase() === clean.toLowerCase())) return;
    if (stackTools.length >= 12) return;
    setStackTools((prev) => [...prev, clean]);
    setToolInput("");
  };

  const removeTool = (tool: string) => {
    setStackTools((prev) => prev.filter((t) => t !== tool));
  };

  const toggleOpenTo = (option: OpenToOption) => {
    setOpenTo((prev) =>
      prev.includes(option)
        ? prev.length > 1
          ? prev.filter((item) => item !== option)
          : prev
        : [...prev, option]
    );
  };

  const handleRunLiveScan = async () => {
    setScanError(null);
    if (!liveUrl.trim()) {
      setScanError(
        "Enter a live public URL first (for example, https://beebopaloola.com)."
      );
      return;
    }
    setScanning(true);
    try {
      const res = await fetch("/api/grade-site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: liveUrl.trim() }),
      });
      const data = (await res.json()) as LiveScanResult & { error?: string };
      if (!res.ok || !data.ok) {
        setScanError(data.error ?? "Unable to complete live 30-check scan.");
        setScanResult(null);
      } else {
        setScanResult(data);
      }
    } catch {
      setScanError("Network error calling /api/grade-site. Please try again.");
    } finally {
      setScanning(false);
    }
  };

  const handleSubmitQueue = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setQueueReceipt(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName,
          builderName,
          liveUrl,
          category: division,
          division,
          conference,
          hometown,
          fundingStatus,
          outsideCapitalRaised,
          openTo,
          tagline,
          stackTools,
          teamSize,
          daysToShip,
          hoursLogged,
          burnUsd,
          scanResult,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        queueId?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubmitError(data.error ?? "Could not queue submission.");
      } else {
        setQueueReceipt({
          queueId: data.queueId ?? "BTL-2026-0001",
          message: data.message ?? "Submitted to the review queue.",
        });
      }
    } catch {
      setSubmitError("Network error submitting build to queue.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
      {/* Left: Builder Form & Live 30-Check Scanner */}
      <form
        onSubmit={handleSubmitQueue}
        className="space-y-6 rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm"
      >
        <div className="border-b border-[#DED4C0] pb-4">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C63D2F]">
            Step 1 &middot; Live Telemetry &amp; Beebopaloola Audit
          </p>
          <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
            Enter Your Build Box Score
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Project Name *
            </span>
            <input
              type="text"
              required
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Beebopaloola"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Builder Name *
            </span>
            <input
              type="text"
              required
              value={builderName}
              onChange={(e) => setBuilderName(e.target.value)}
              placeholder="e.g., David Alsbury"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </label>
        </div>

        {/* Live URL + Instant Beebopaloola Scan Trigger */}
        <div>
          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Live Production URL *
            </span>
            <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
              <input
                type="url"
                required
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://yourproduct.com"
                className="min-h-[44px] flex-1 rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleRunLiveScan}
                disabled={scanning}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#1F4E3D] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D] disabled:opacity-60"
              >
                {scanning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Scanning 30 Checks...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-[#E2C374]" />
                    <span>Run Live SEO &amp; GEO Scan</span>
                  </>
                )}
              </button>
            </div>
          </label>
          <p className="mt-1.5 text-xs text-[#4E5B55]">
            Calls{" "}
            <span className="font-mono text-[#1F4E3D]">
              beebopaloola.com/api/public/rate-site
            </span>{" "}
            server-side via <span className="font-mono">/api/grade-site</span> to
            pull your real 30-check SEO &amp; GEO score.
          </p>

          {scanError && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-lg border border-[#C63D2F] bg-[#FAF6EE] p-3 text-xs text-[#C63D2F]"
            >
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{scanError}</span>
            </div>
          )}
        </div>

        {/* Division, Conference & Hometown */}
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              League Division
            </span>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value as LeagueDivision)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            >
              {LEAGUE_DIVISIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Conference
            </span>
            <select
              value={conference}
              onChange={(e) =>
                setConference(e.target.value as RegionalConference)
              }
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            >
              {REGIONAL_CONFERENCES.map((c) => (
                <option key={c} value={c}>
                  {c} Conference
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Home City
            </span>
            <input
              type="text"
              value={hometown}
              onChange={(e) => setHometown(e.target.value)}
              placeholder="e.g., McKinney, TX"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </label>
        </div>

        <label className="block">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            One-Line Product Thesis
          </span>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="What does it ship and for whom?"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        {/* Funding & Runway Self-Describe Fields */}
        <div className="space-y-4 rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
            Funding &amp; Runway Self-Describe
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                Funding Status
              </span>
              <select
                aria-label="Funding Status"
                value={fundingStatus}
                onChange={(e) =>
                  setFundingStatus(e.target.value as FundingStatus)
                }
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
              >
                {FUNDING_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                Outside Capital Raised
              </span>
              <input
                type="text"
                value={outsideCapitalRaised}
                onChange={(e) => setOutsideCapitalRaised(e.target.value)}
                placeholder="$0"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3.5 py-2 font-mono text-sm font-bold text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
              />
            </label>
          </div>

          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              What You Are Open To
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {OPEN_TO_OPTIONS.map((option) => {
                const active = openTo.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleOpenTo(option)}
                    className={`min-h-[44px] rounded-md px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                      active
                        ? "bg-[#1F4E3D] text-[#FAF6EE]"
                        : "border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] hover:border-[#1F4E3D]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Build Telemetry */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
              Team Size
            </span>
            <input
              type="number"
              min={1}
              max={50}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value) || 1)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 font-mono text-sm font-bold text-[#1C2421]"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
              Days
            </span>
            <input
              type="number"
              min={1}
              max={365}
              value={daysToShip}
              onChange={(e) => setDaysToShip(Number(e.target.value) || 1)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 font-mono text-sm font-bold text-[#1C2421]"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
              Hours
            </span>
            <input
              type="number"
              min={1}
              max={5000}
              value={hoursLogged}
              onChange={(e) => setHoursLogged(Number(e.target.value) || 1)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 font-mono text-sm font-bold text-[#1C2421]"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C63D2F]">
              Cash Burn ($)
            </span>
            <input
              type="number"
              min={0}
              max={500000}
              value={burnUsd}
              onChange={(e) =>
                setBurnUsd(Math.max(0, Number(e.target.value) || 0))
              }
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 font-mono text-sm font-bold text-[#1C2421]"
            />
          </label>
        </div>

        {/* Locker Bag Stack Selector */}
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            The Locker Bag (Stack Tools)
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {stackTools.map((tool) => (
              <span
                key={tool}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#1F4E3D] bg-[#FAF6EE] px-3 py-1 font-mono text-xs font-bold text-[#1F4E3D]"
              >
                {tool}
                <button
                  type="button"
                  onClick={() => removeTool(tool)}
                  aria-label={`Remove ${tool}`}
                  className="rounded p-1 text-[#C63D2F] hover:bg-[#DED4C0]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={toolInput}
              onChange={(e) => setToolInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTool(toolInput);
                }
              }}
              placeholder="Add custom tool (e.g., Cloudflare, Prisma)..."
              className="min-h-[44px] flex-1 rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-2 text-sm text-[#1C2421]"
            />
            <button
              type="button"
              onClick={() => addTool(toolInput)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-md border-2 border-[#1F4E3D] bg-[#FFFFFF] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {QUICK_TOOLS.filter((t) => !stackTools.includes(t)).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => addTool(t)}
                className="min-h-[44px] rounded border border-[#DED4C0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#4E5B55] hover:border-[#1F4E3D] hover:text-[#1F4E3D]"
              >
                + {t}
              </button>
            ))}
          </div>
        </div>

        {/* Live 30-Check Scan Output Ledger */}
        {scanResult && (
          <div className="rounded-xl border-2 border-[#1F4E3D] bg-[#FAF6EE] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DED4C0] pb-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                  Live Beebopaloola 30-Check Scan Verified
                </p>
                <p className="font-mono text-xs text-[#4E5B55]">
                  {scanResult.finalUrl}
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-sm font-bold">
                <span className="rounded bg-[#1F4E3D] px-2.5 py-1 text-[#FAF6EE]">
                  SEO {scanResult.seoScore}
                </span>
                <span className="rounded bg-[#C9A24B] px-2.5 py-1 text-[#1C2421]">
                  GEO {scanResult.geoScore}
                </span>
              </div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {scanResult.pillars.map((p) => (
                <div
                  key={p.key}
                  className="flex items-center justify-between rounded border border-[#DED4C0] bg-[#FFFFFF] px-3 py-2 text-xs"
                >
                  <span className="font-medium text-[#1C2421]">{p.label}</span>
                  <span className="font-mono font-bold text-[#1F4E3D] tabular-nums">
                    {p.score}/100 ({p.passCount}/{p.totalChecks})
                  </span>
                </div>
              ))}
            </div>

            <details className="mt-3">
              <summary className="cursor-pointer py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                Inspect all {scanResult.checks.length} live checks (
                {scanResult.passCount} pass, {scanResult.warnCount} warn,{" "}
                {scanResult.failCount} fail)
              </summary>
              <ul className="mt-2 max-h-64 space-y-1.5 overflow-y-auto pr-1">
                {scanResult.checks.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-start gap-2 rounded border border-[#DED4C0] bg-[#FFFFFF] p-2 text-xs"
                  >
                    {c.status === "pass" ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F4E3D]" />
                    ) : c.status === "warn" ? (
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9B7727]" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C63D2F]" />
                    )}
                    <div>
                      <p className="font-semibold text-[#1C2421]">
                        #{c.checkNumber} {c.title}
                      </p>
                      <p className="text-[11px] text-[#4E5B55]">{c.evidence}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-[#C63D2F] bg-[#FAF6EE] p-3 text-sm text-[#C63D2F]"
          >
            {submitError}
          </div>
        )}

        {queueReceipt && (
          <div
            role="status"
            className="rounded-xl border-2 border-[#1F4E3D] bg-[#FAF6EE] p-4"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Front Office Queue Confirmed &middot; {queueReceipt.queueId}
            </p>
            <p className="mt-1 text-sm font-medium text-[#1C2421]">
              {queueReceipt.message}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-base font-bold uppercase tracking-wider text-[#FFFFFF] shadow-sm transition hover:bg-[#A53024] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Logging Rookie Card...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Rookie Card to Review Queue</span>
            </>
          )}
        </button>
      </form>

      {/* Right: Instant Interactive Flippable Rookie Card Preview */}
      <div className="space-y-4 lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
                Live Rookie Card Preview
              </p>
              <p className="text-xs text-[#4E5B55]">
                Click card to flip between front &amp; projected Box Score back
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded border border-[#1F4E3D]/30 bg-[#FAF6EE] px-2 py-1 font-mono text-[11px] font-bold text-[#1F4E3D]">
                {fundingStatus} ({outsideCapitalRaised.trim() || "$0"})
              </span>
              <span className="rounded border border-[#C9A24B] bg-[#FAF6EE] px-2.5 py-1 font-mono text-xs font-bold text-[#9B7727]">
                {rookiePreview.farmTier}
              </span>
            </div>
          </div>
        </div>

        <TradingCard3D card={previewCard} showDossierLink={false} />

        {scanResult && (
          <BeebopaloolaFixCallout
            seoScore={scanResult.seoScore}
            geoScore={scanResult.geoScore}
            variant="submit"
          />
        )}
      </div>
    </div>
  );
}
