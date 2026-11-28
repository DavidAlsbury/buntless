import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SERIES_1_CARDS } from "./cards";
import {
  calculateOverallScore,
  clampScore,
  computeLockerRoomStats,
  estimateRookieCard,
  filterFrontOfficeCards,
  getGradeTier,
  sortLeagueLeaders,
} from "./scoring";
import type { LiveScanResult } from "./types";

function collectSourceFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name) && !entry.name.endsWith(".test.ts")) {
      results.push(full);
    }
  }
  return results;
}

describe("Buntless 5-Tool Scoring Engine", () => {
  it("matches exact verified Overall scores across all 4 Series 1 cards", () => {
    expect(SERIES_1_CARDS).toHaveLength(4);
    for (const card of SERIES_1_CARDS) {
      const computed = calculateOverallScore({
        ship: card.grades.ship,
        marketFit: card.grades.marketFit,
        reach: card.grades.reach,
        stage: card.grades.stage,
        efficiency: card.grades.efficiency,
      });
      expect(computed).toBe(card.grades.overall);
    }
  });

  it("clamps invalid and out-of-range scores safely to 0-100", () => {
    expect(clampScore(-15)).toBe(0);
    expect(clampScore(142)).toBe(100);
    expect(clampScore(Number.NaN)).toBe(0);
    expect(clampScore(88.6)).toBe(89);
  });

  it("assigns brushed gold foil tier to 90+ cards and verified tier to 85-89 cards", () => {
    expect(getGradeTier(95).isGoldFoil).toBe(true);
    expect(getGradeTier(90).isGoldFoil).toBe(true);
    expect(getGradeTier(87).isGoldFoil).toBe(false);
    expect(getGradeTier(87).label).toBe("Pennant Contender");
  });

  it("sorts League Leaders by every 5-Tool metric", () => {
    const byEfficiency = sortLeagueLeaders(SERIES_1_CARDS, "efficiency", "desc");
    expect(byEfficiency[0].slug).toBe("yellow-brick-foundry");
    expect(byEfficiency[1].slug).toBe("beebopaloola");

    const byMarketFit = sortLeagueLeaders(SERIES_1_CARDS, "marketFit", "desc");
    expect(byMarketFit[0].slug).toBe("beebopaloola");

    const byStageAsc = sortLeagueLeaders(SERIES_1_CARDS, "stage", "asc");
    expect(byStageAsc[0].slug).toBe("brickpdf-v1");
  });

  it("computes dynamic Locker Room leaderboard stats from all listed cards", () => {
    const stats = computeLockerRoomStats(SERIES_1_CARDS);
    const nextjs = stats.find((s) => s.tool === "Next.js 16");
    expect(nextjs).toBeDefined();
    expect(nextjs?.cardCount).toBe(2);
    expect(nextjs?.avgOverall).toBe(95);

    const swift = stats.find((s) => s.tool === "Swift");
    expect(swift).toBeDefined();
    expect(swift?.cardCount).toBe(2);
    expect(swift?.avgOverall).toBe(87);

    // Top-ranked tools should be sorted descending by avgOverall
    for (let i = 1; i < stats.length; i++) {
      expect(stats[i - 1].avgOverall).toBeGreaterThanOrEqual(stats[i].avgOverall);
    }
  });

  it("filters Front Office roster across all Moneyball toggles", () => {
    const ninetyPlus = filterFrontOfficeCards(SERIES_1_CARDS, {
      twoWayBuilders: true,
      soloFounders: true,
      under500Burn: true,
      ninetyPlusOverall: true,
      openToSeedOrAcquisition: true,
      query: "",
    });
    expect(ninetyPlus.map((c) => c.slug)).toEqual([
      "beebopaloola",
      "yellow-brick-foundry",
    ]);

    const swiftOnly = filterFrontOfficeCards(SERIES_1_CARDS, {
      twoWayBuilders: false,
      soloFounders: false,
      under500Burn: false,
      ninetyPlusOverall: false,
      openToSeedOrAcquisition: false,
      query: "CryptoKit",
    });
    expect(swiftOnly.map((c) => c.slug)).toEqual(["brickpdf-v1"]);
  });

  it("estimates Rookie Card grades accurately using a live Beebopaloola scan", () => {
    const mockScan: LiveScanResult = {
      ok: true,
      scannedUrl: "https://example.com/",
      finalUrl: "https://example.com/",
      seoScore: 96,
      geoScore: 100,
      overallScore: 98,
      totalChecks: 30,
      passCount: 29,
      warnCount: 1,
      failCount: 0,
      pillars: [],
      checks: [],
      source: "beebopaloola-live",
    };

    const preview = estimateRookieCard(
      {
        projectName: "Sandlot Tracker",
        builderName: "Alex Rivera",
        liveUrl: "https://example.com",
        category: "B2B SaaS",
        tagline: "Fast verified telemetry for solo builders shipping weekly.",
        stackTools: ["Next.js 16", "Supabase RLS", "Stripe", "Resend"],
        teamSize: 1,
        hoursLogged: 42,
        daysToShip: 5,
        burnUsd: 25,
      },
      mockScan
    );

    expect(preview.grades.reach).toBe(98);
    expect(preview.grades.efficiency).toBeGreaterThanOrEqual(95);
    expect(preview.grades.overall).toBeGreaterThanOrEqual(90);
    expect(preview.archetype).toBe("Two-Way Soloist");
    expect(preview.bearCase.length).toBeGreaterThan(20);
  });
});

describe("Buntless Design System & IP Guardrails", () => {
  const srcRoot = path.resolve(process.cwd(), "src");
  const files = collectSourceFiles(srcRoot);

  it("contains zero dark-blue or navy Tailwind color classes anywhere in src/", () => {
    const forbiddenColorPattern = /\b(bg|text|border|ring|from|to|via)-(blue|indigo|sky|navy)\b|\bnavy\b/i;
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      expect(content, `Forbidden blue/navy token found in ${file}`).not.toMatch(
        forbiddenColorPattern
      );
    }
  });

  it("contains zero prohibited baseball league trademarks anywhere in src/", () => {
    const prohibitedTerms = [
      ["M", "LB"].join(""),
      ["Major", " League"].join(""),
      ["World", " Series"].join(""),
      ["All-Star", " Game"].join(""),
      ["Home Run", " Derby"].join(""),
    ];
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const term of prohibitedTerms) {
        const regex = new RegExp(`\\b${term}\\b`, "i");
        expect(content, `Prohibited term found in ${file}`).not.toMatch(regex);
      }
    }
  });
});
