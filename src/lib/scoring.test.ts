import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BALLPARK_AGENT_CREW,
  COACHING_ROLES,
  FARM_TIERS,
  FUNDING_STATUSES,
  LEAGUE_DIVISIONS,
  OPEN_TO_OPTIONS,
  REGIONAL_CONFERENCES,
  SERIES_1_CARDS,
  SPONSOR_PACKAGES,
} from "./cards";
import {
  calculateFarmTier,
  calculateOverallScore,
  clampScore,
  computeFranchiseStandings,
  computeLockerRoomStats,
  computePlayerArchetypeBadges,
  computePlayerCareers,
  estimateRookieCard,
  filterFrontOfficeCards,
  getFarmTierVisual,
  getGradeTier,
  getPlayerCareerBySlug,
  sortLeagueLeaders,
} from "./scoring";
import { SPONSOR_BOOKING_URL } from "./site";
import type { LiveScanResult, TradingCard } from "./types";

function collectSourceFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (
      /\.(ts|tsx|css)$/.test(entry.name) &&
      !entry.name.endsWith(".test.ts")
    ) {
      results.push(full);
    }
  }
  return results;
}

describe("Buntless 5-Tool Scoring Engine, Card #005 & Farm System", () => {
  it("matches exact verified Overall scores and automatic Farm Tiers across all 5 Series 1 cards", () => {
    expect(SERIES_1_CARDS).toHaveLength(5);
    for (const card of SERIES_1_CARDS) {
      const computedOverall = calculateOverallScore({
        ship: card.grades.ship,
        marketFit: card.grades.marketFit,
        reach: card.grades.reach,
        stage: card.grades.stage,
        efficiency: card.grades.efficiency,
      });
      expect(computedOverall).toBe(card.grades.overall);
      expect(calculateFarmTier(card.grades.overall, card.stageMilestone)).toBe(
        card.farmTier
      );
      expect(card.conference).toBe("South");
      expect(card.hometown).toBe("McKinney, TX");
    }

    const bySlug = Object.fromEntries(SERIES_1_CARDS.map((c) => [c.slug, c]));
    expect(bySlug["beebopaloola"].farmTier).toBe("Double-A");
    expect(bySlug["beebopaloola"].fundingStatus).toBe("Bootstrapped");
    expect(bySlug["yellow-brick-foundry"].farmTier).toBe("Double-A");
    expect(bySlug["yellow-brick-foundry"].fundingStatus).toBe("Bootstrapped");
    expect(bySlug["brickshot-v2"].farmTier).toBe("Single-A");
    expect(bySlug["brickshot-v2"].division).toBe("Native Mac and Mobile");
    expect(bySlug["brickshot-v2"].fundingStatus).toBe("Ramen-Only");
    expect(bySlug["brickpdf-v1"].farmTier).toBe("Single-A");
    expect(bySlug["brickpdf-v1"].division).toBe("Native Mac and Mobile");
    expect(bySlug["brickpdf-v1"].fundingStatus).toBe("Ramen-Only");

    // Card #005 Buntless — The Commissioner's Meta Card
    const meta = bySlug["buntless"];
    expect(meta.fundingStatus).toBe("Ramen-Only");
    for (const card of SERIES_1_CARDS) {
      expect(card.outsideCapitalRaised).toBe("$0");
      expect(card.openTo.length).toBeGreaterThanOrEqual(1);
    }
    expect(FUNDING_STATUSES).toEqual([
      "Ramen-Only",
      "Bootstrapped",
      "Friends and Family",
      "Angel or Pre-Seed",
      "Seed or Higher",
    ]);
    expect(OPEN_TO_OPTIONS).toEqual([
      "Open to Funding",
      "Open to Acquisition",
      "Seeking Co-Founder",
      "Bootstrapping Only",
    ]);
    expect(meta.cardNumber).toBe("005");
    expect(meta.liveUrl).toBe("https://buntless.com");
    expect(meta.farmTier).toBe("Single-A");
    expect(meta.division).toBe("Consumer and Creator");
    expect(meta.grades).toEqual({
      ship: 94,
      marketFit: 86,
      reach: 100,
      stage: 92,
      efficiency: 99,
      overall: 94,
    });
    expect(meta.telemetry.burnUsd).toBe(13.19);
    expect(meta.telemetry.burnDisplay).toBe("$13.19");
    expect(meta.telemetry.testsSummary).toBe("22/22 passing");
    expect(meta.telemetry.seoScore).toBe(100);
    expect(meta.telemetry.geoScore).toBe(100);
    expect(meta.lockerBag).toEqual([
      "Next.js 16",
      "Vercel",
      "Beebopaloola API",
      "Gemini",
    ]);
    expect(meta.bearCase).toContain("first 25 external builders");
  });

  it("rolls up Player Career Cards automatically with Career Build WAR and Archetype badges", () => {
    const careers = computePlayerCareers(SERIES_1_CARDS);
    expect(careers).toHaveLength(1);

    const david = getPlayerCareerBySlug(SERIES_1_CARDS, "david-alsbury");
    expect(david).toBeDefined();
    expect(david?.shippedGp).toBe(5);
    expect(david?.careerAvgScore).toBe(91.4);
    expect(david?.careerBuildWar).toBeGreaterThan(14);
    expect(david?.peakFarmTier).toBe("Double-A");
    expect(david?.durabilityPct).toBe(100);

    const badgeNames = david?.archetypeBadges.map((b) => b.badge) ?? [];
    expect(badgeNames).toEqual([
      "Two-Way Player",
      "Heavy Hitter",
      "Gold Glove",
      "Speedster",
    ]);

    // Verify deterministic thresholds reject badges when scores fall below cutoff
    const lowCard: TradingCard = {
      ...SERIES_1_CARDS[0],
      grades: {
        ship: 80,
        marketFit: 82,
        reach: 75,
        stage: 78,
        efficiency: 88,
        overall: 81,
      },
    };
    expect(computePlayerArchetypeBadges([lowCard])).toEqual([]);
  });

  it("computes live Franchise Pennant Standings with Yellow Brick Foundry #1 across all 5 cards", () => {
    const standings = computeFranchiseStandings(SERIES_1_CARDS);
    expect(standings).toHaveLength(1);
    expect(standings[0].rank).toBe(1);
    expect(standings[0].name).toBe("Yellow Brick Foundry");
    expect(standings[0].rosterCount).toBe(5);
    expect(standings[0].avgScore).toBe(91.4);
    expect(standings[0].teamBuildWar).toBeGreaterThan(14);
  });

  it("calculates all 5 Farm System tiers accurately with distinct visual border classes", () => {
    expect(FARM_TIERS).toEqual([
      "Rookie Ball",
      "Single-A",
      "Double-A",
      "Triple-A",
      "The Bigs",
    ]);

    expect(calculateFarmTier(74, "prototype")).toBe("Rookie Ball");
    expect(calculateFarmTier(86, "verified_build")).toBe("Single-A");
    expect(calculateFarmTier(95, "production_launch")).toBe("Double-A");
    expect(calculateFarmTier(93, "paid_revenue")).toBe("Triple-A");
    expect(calculateFarmTier(96, "scaled_revenue")).toBe("The Bigs");

    const borderClasses = new Set(
      FARM_TIERS.map((t) => getFarmTierVisual(t).outerBorderClass)
    );
    expect(borderClasses.size).toBe(5);
  });

  it("defines all 6 Divisions, 5 Conferences, 4 Coaching Roles, and 4 Ballpark Crew Agents", () => {
    expect(LEAGUE_DIVISIONS).toHaveLength(6);
    expect(REGIONAL_CONFERENCES).toHaveLength(5);
    expect(COACHING_ROLES.map((r) => r.role)).toEqual([
      "Hitting Coach",
      "Pitching Coach",
      "Third Base Coach",
      "Bench Coach",
    ]);
    expect(BALLPARK_AGENT_CREW.map((a) => a.name)).toEqual([
      "The Umpire Agent",
      "The Booth Announcer Agent",
      "The Front Office Agent",
      "The GM Agent",
    ]);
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

    const byMarketFit = sortLeagueLeaders(SERIES_1_CARDS, "marketFit", "desc");
    expect(byMarketFit[0].slug).toBe("beebopaloola");

    const byStageAsc = sortLeagueLeaders(SERIES_1_CARDS, "stage", "asc");
    expect(byStageAsc[0].slug).toBe("brickpdf-v1");
  });

  it("computes dynamic Locker Room leaderboard stats including Card #005 tools", () => {
    const stats = computeLockerRoomStats(SERIES_1_CARDS);
    const nextjs = stats.find((s) => s.tool === "Next.js 16");
    expect(nextjs?.cardCount).toBe(3);
    expect(nextjs?.avgOverall).toBe(95);

    const beebopApi = stats.find((s) => s.tool === "Beebopaloola API");
    expect(beebopApi?.cardCount).toBe(1);
    expect(beebopApi?.avgOverall).toBe(94);

    for (let i = 1; i < stats.length; i++) {
      expect(stats[i - 1].avgOverall).toBeGreaterThanOrEqual(
        stats[i].avgOverall
      );
    }
  });

  it("filters Front Office roster across Moneyball toggles, Farm Tier, Division, Conference, and Funding Status", () => {
    const doubleA = filterFrontOfficeCards(SERIES_1_CARDS, {
      twoWayBuilders: true,
      soloFounders: true,
      under500Burn: true,
      ninetyPlusOverall: true,
      openToSeedOrAcquisition: true,
      farmTier: "Double-A",
      division: "All",
      conference: "South",
      fundingStatus: "Bootstrapped",
      ramenOrBootstrappedOnly: true,
      query: "",
    });
    expect(doubleA.map((c) => c.slug)).toEqual([
      "beebopaloola",
      "yellow-brick-foundry",
    ]);

    const ramenOnly = filterFrontOfficeCards(SERIES_1_CARDS, {
      twoWayBuilders: false,
      soloFounders: false,
      under500Burn: false,
      ninetyPlusOverall: false,
      openToSeedOrAcquisition: false,
      farmTier: "All",
      division: "All",
      conference: "All",
      fundingStatus: "Ramen-Only",
      query: "",
    });
    expect(ramenOnly.map((c) => c.slug)).toEqual([
      "brickshot-v2",
      "brickpdf-v1",
      "buntless",
    ]);

    const consumerCreator = filterFrontOfficeCards(SERIES_1_CARDS, {
      twoWayBuilders: false,
      soloFounders: false,
      under500Burn: true,
      ninetyPlusOverall: true,
      openToSeedOrAcquisition: false,
      farmTier: "Single-A",
      division: "Consumer and Creator",
      conference: "South",
      fundingStatus: "All",
      query: "",
    });
    expect(consumerCreator.map((c) => c.slug)).toEqual(["buntless"]);
  });

  it("estimates Rookie Card grades and Farm Tier accurately using a live Beebopaloola scan", () => {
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
        category: "Enterprise and B2B SaaS",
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
    expect(preview.farmTier).toBe("Single-A");
  });

  it("exposes all 5 official sponsorship tiers wired to David's Google Calendar booking URL", () => {
    expect(SPONSOR_BOOKING_URL).toBe(
      "https://calendar.app.google/xg5xigjLiMGcQn2X9"
    );
    expect(SPONSOR_PACKAGES).toHaveLength(5);
  });
});

describe("Buntless Design System & IP Guardrails", () => {
  const srcRoot = path.resolve(process.cwd(), "src");
  const files = collectSourceFiles(srcRoot);

  it("contains zero dark-blue or navy Tailwind color classes anywhere in src/", () => {
    const forbiddenColorPattern =
      /\b(bg|text|border|ring|from|to|via)-(blue|indigo|sky|navy)\b|\bnavy\b/i;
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
