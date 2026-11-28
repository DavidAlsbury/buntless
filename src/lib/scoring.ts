import { inferToolCategory } from "./cards";
import type {
  FarmTier,
  FiveToolGrades,
  FrontOfficeFilters,
  LiveScanResult,
  LockerToolStat,
  RookieDraftInput,
  RookiePreview,
  SortMetric,
  StageMilestone,
  TradingCard,
} from "./types";

export function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function calculateOverallScore(
  grades: Omit<FiveToolGrades, "overall">
): number {
  const sum =
    clampScore(grades.ship) +
    clampScore(grades.marketFit) +
    clampScore(grades.reach) +
    clampScore(grades.stage) +
    clampScore(grades.efficiency);
  return clampScore(sum / 5);
}

/**
 * Automatic 5-tier Farm System calculation combining 0-100 Overall Grade
 * with verified commercial/distribution milestones so pre-revenue builds
 * earn honest Farm rankings rather than inflated hype labels.
 */
export function calculateFarmTier(
  overall: number,
  stageMilestone: StageMilestone = "production_launch"
): FarmTier {
  const score = clampScore(overall);
  if (score >= 95 && stageMilestone === "scaled_revenue") {
    return "The Bigs";
  }
  if (
    score >= 92 &&
    (stageMilestone === "paid_revenue" || stageMilestone === "scaled_revenue")
  ) {
    return "Triple-A";
  }
  if (
    (score >= 90 && stageMilestone === "production_launch") ||
    (score >= 85 &&
      (stageMilestone === "paid_revenue" || stageMilestone === "scaled_revenue"))
  ) {
    return "Double-A";
  }
  if (score >= 80 && stageMilestone !== "prototype") {
    return "Single-A";
  }
  return "Rookie Ball";
}

export interface FarmTierVisual {
  tier: FarmTier;
  shortCode: string;
  finishLabel: string;
  outerBorderClass: string;
  badgeClass: string;
  promotionNote: string;
}

export function getFarmTierVisual(tier: FarmTier): FarmTierVisual {
  switch (tier) {
    case "The Bigs":
      return {
        tier,
        shortCode: "BIGS",
        finishLabel: "Diamond Holo",
        outerBorderClass: "farm-border-the-bigs",
        badgeClass: "farm-badge-the-bigs text-[#1C2421]",
        promotionNote: "95+ Overall with verified scaled revenue",
      };
    case "Triple-A":
      return {
        tier,
        shortCode: "AAA",
        finishLabel: "Brushed Gold Foil",
        outerBorderClass: "farm-border-triple-a",
        badgeClass: "gold-foil-seal text-[#1C2421]",
        promotionNote: "92+ Overall with verified paid conversions",
      };
    case "Double-A":
      return {
        tier,
        shortCode: "AA",
        finishLabel: "Silver Foil",
        outerBorderClass: "farm-border-double-a",
        badgeClass: "farm-badge-double-a text-[#1C2421]",
        promotionNote: "90+ Overall live production launch",
      };
    case "Single-A":
      return {
        tier,
        shortCode: "A",
        finishLabel: "Classic Green",
        outerBorderClass: "farm-border-single-a",
        badgeClass: "bg-[#1F4E3D] text-[#FAF6EE]",
        promotionNote: "80+ Overall verified shipping build",
      };
    case "Rookie Ball":
    default:
      return {
        tier: "Rookie Ball",
        shortCode: "RK",
        finishLabel: "Cream Cardstock",
        outerBorderClass: "farm-border-rookie",
        badgeClass:
          "bg-[#FAF6EE] text-[#1C2421] border border-[#C9BCA3]",
        promotionNote: "New entry or prototype awaiting full verification",
      };
  }
}

export function getGradeTier(overall: number): {
  label: string;
  badge: string;
  isGoldFoil: boolean;
} {
  if (overall >= 95) {
    return { label: "Gold Foil Pennant", badge: "ELITE 95+", isGoldFoil: true };
  }
  if (overall >= 90) {
    return { label: "First-Team League", badge: "90+ CLUB", isGoldFoil: true };
  }
  if (overall >= 85) {
    return {
      label: "Pennant Contender",
      badge: "VERIFIED 85+",
      isGoldFoil: false,
    };
  }
  if (overall >= 75) {
    return { label: "Opening Day Starter", badge: "STARTER", isGoldFoil: false };
  }
  return { label: "Sandlot Call-Up", badge: "ROOKIE", isGoldFoil: false };
}

export function sortLeagueLeaders(
  cards: TradingCard[],
  sortBy: SortMetric = "overall",
  direction: "desc" | "asc" = "desc"
): TradingCard[] {
  const multiplier = direction === "desc" ? -1 : 1;
  return [...cards].sort((a, b) => {
    const diff = (a.grades[sortBy] - b.grades[sortBy]) * multiplier;
    if (diff !== 0) return diff;
    const overallDiff = (a.grades.overall - b.grades.overall) * -1;
    if (overallDiff !== 0) return overallDiff;
    return a.cardNumber.localeCompare(b.cardNumber);
  });
}

export function slugifyTool(tool: string): string {
  return tool
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function computeLockerRoomStats(cards: TradingCard[]): LockerToolStat[] {
  const map = new Map<
    string,
    {
      tool: string;
      cards: TradingCard[];
    }
  >();

  for (const card of cards) {
    const seenOnCard = new Set<string>();
    for (const rawTool of card.lockerBag) {
      const tool = rawTool.trim();
      if (!tool || seenOnCard.has(tool)) continue;
      seenOnCard.add(tool);
      const existing = map.get(tool);
      if (existing) {
        existing.cards.push(card);
      } else {
        map.set(tool, { tool, cards: [card] });
      }
    }
  }

  const stats: LockerToolStat[] = [];
  for (const { tool, cards: toolCards } of map.values()) {
    const count = toolCards.length;
    const avgOverall = Math.round(
      toolCards.reduce((sum, c) => sum + c.grades.overall, 0) / count
    );
    const avgShip = Math.round(
      toolCards.reduce((sum, c) => sum + c.grades.ship, 0) / count
    );
    const avgEfficiency = Math.round(
      toolCards.reduce((sum, c) => sum + c.grades.efficiency, 0) / count
    );
    const sorted = [...toolCards].sort(
      (a, b) => b.grades.overall - a.grades.overall
    );
    const topCard = sorted[0];

    stats.push({
      tool,
      slug: slugifyTool(tool),
      category: inferToolCategory(tool),
      cardCount: count,
      avgOverall,
      avgShip,
      avgEfficiency,
      topCardName: topCard.name,
      topCardSlug: topCard.slug,
      cards: sorted.map((c) => ({
        slug: c.slug,
        name: c.name,
        cardNumber: c.cardNumber,
        overall: c.grades.overall,
      })),
    });
  }

  return stats.sort((a, b) => {
    if (b.avgOverall !== a.avgOverall) return b.avgOverall - a.avgOverall;
    if (b.cardCount !== a.cardCount) return b.cardCount - a.cardCount;
    if (b.avgEfficiency !== a.avgEfficiency)
      return b.avgEfficiency - a.avgEfficiency;
    return a.tool.localeCompare(b.tool);
  });
}

export function filterFrontOfficeCards(
  cards: TradingCard[],
  filters: FrontOfficeFilters
): TradingCard[] {
  const q = filters.query.trim().toLowerCase();

  return cards.filter((card) => {
    if (filters.twoWayBuilders && !card.frontOffice.twoWayBuilder) return false;
    if (filters.soloFounders && !card.frontOffice.soloFounder) return false;
    if (filters.under500Burn && card.telemetry.burnUsd >= 500) return false;
    if (filters.ninetyPlusOverall && card.grades.overall < 90) return false;
    if (
      filters.openToSeedOrAcquisition &&
      !card.frontOffice.openToSeedOrAcquisition
    ) {
      return false;
    }
    if (filters.farmTier !== "All" && card.farmTier !== filters.farmTier) {
      return false;
    }
    if (filters.division !== "All" && card.division !== filters.division) {
      return false;
    }
    if (
      filters.conference !== "All" &&
      card.conference !== filters.conference
    ) {
      return false;
    }
    if (q) {
      const haystack = [
        card.name,
        card.subtitle,
        card.builder,
        card.studio,
        card.category,
        card.division,
        card.conference,
        card.hometown,
        card.farmTier,
        card.archetype,
        ...card.lockerBag,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function estimateRookieCard(
  input: RookieDraftInput,
  scan: LiveScanResult | null
): RookiePreview {
  const teamSize = Math.max(1, Math.round(input.teamSize || 1));
  const hoursLogged = Math.max(1, Math.round(input.hoursLogged || 24));
  const burnUsd = Math.max(0, Math.round(input.burnUsd || 0));
  const stackCount = input.stackTools.filter((t) => t.trim().length > 0).length;

  const reach = scan?.ok
    ? clampScore((scan.seoScore + scan.geoScore) / 2)
    : 72;

  let efficiency = 98;
  if (burnUsd > 5000) efficiency -= 24;
  else if (burnUsd > 1000) efficiency -= 15;
  else if (burnUsd > 500) efficiency -= 9;
  else if (burnUsd > 150) efficiency -= 4;
  else if (burnUsd > 25) efficiency -= 2;

  if (teamSize > 5) efficiency -= 14;
  else if (teamSize > 2) efficiency -= 7;
  else if (teamSize === 2) efficiency -= 3;

  if (hoursLogged > 400) efficiency -= 6;
  efficiency = clampScore(efficiency);

  const passRatio =
    scan && scan.totalChecks > 0 ? scan.passCount / scan.totalChecks : 0.72;
  const ship = clampScore(
    74 + passRatio * 18 + Math.min(stackCount, 5) * 1.4
  );

  const stage = scan?.ok
    ? clampScore(68 + scan.seoScore * 0.24 + (scan.failCount === 0 ? 5 : 0))
    : 74;

  const marketFit = clampScore(
    76 +
      (input.tagline && input.tagline.trim().length >= 20 ? 5 : 0) +
      (scan?.ok && scan.geoScore >= 85 ? 5 : 0)
  );

  const overall = calculateOverallScore({
    ship,
    marketFit,
    reach,
    stage,
    efficiency,
  });

  const farmTier = calculateFarmTier(
    overall,
    scan?.ok ? "verified_build" : "prototype"
  );
  const tier = getGradeTier(overall);
  const archetype =
    teamSize === 1
      ? "Two-Way Soloist"
      : teamSize <= 3
        ? "Small-Ball Battery"
        : "Full Dugout Squad";

  const strengths: string[] = [];
  if (scan?.ok) {
    strengths.push(
      `Live 30-check Beebopaloola audit completed: ${scan.seoScore} SEO / ${scan.geoScore} GEO (${scan.passCount}/${scan.totalChecks} checks passing).`
    );
  }
  if (burnUsd < 500) {
    strengths.push(
      `Lean Moneyball burn profile ($${burnUsd.toLocaleString()} total spend across a ${teamSize}-person roster).`
    );
  }
  if (stackCount >= 3) {
    strengths.push(
      `Transparent Locker Bag disclosure (${input.stackTools.slice(0, 5).join(", ")}).`
    );
  }
  if (strengths.length === 0) {
    strengths.push("Live URL submitted for automated Rookie Card verification.");
  }

  const watchItems: string[] = [];
  if (scan?.ok && scan.failCount > 0) {
    watchItems.push(
      `${scan.failCount} failing technical SEO/GEO check(s) detected on live scan — fixing these immediately lifts Reach and Stage.`
    );
  }
  if (scan?.ok && scan.warnCount > 0) {
    watchItems.push(
      `${scan.warnCount} warning check(s) flagged on the live 30-check audit.`
    );
  }
  watchItems.push(
    "Rookie Card preview awaits League review-queue verification of telemetry, test count, and live customer traction."
  );

  const bearCase =
    scan?.ok && scan.failCount > 0
      ? `Preliminary Rookie preview flags ${scan.failCount} failing technical check(s) on ${scan.finalUrl}; commercial retention and test depth remain unverified until Front Office review.`
      : "Preliminary Rookie preview has not yet completed human Front Office telemetry verification or paid-conversion auditing.";

  return {
    grades: {
      ship,
      marketFit,
      reach,
      stage,
      efficiency,
      overall,
    },
    farmTier,
    tierLabel: tier.label,
    archetype,
    strengths,
    watchItems,
    bearCase,
  };
}
