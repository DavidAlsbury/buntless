export type ToolCategory =
  | "Framework"
  | "Database & Auth"
  | "AI & Media"
  | "Payments & Comms"
  | "Infrastructure"
  | "Native macOS";

export type FarmTier =
  | "Rookie Ball"
  | "Single-A"
  | "Double-A"
  | "Triple-A"
  | "The Bigs";

export type StageMilestone =
  | "prototype"
  | "verified_build"
  | "production_launch"
  | "paid_revenue"
  | "scaled_revenue";

export type LeagueDivision =
  | "Enterprise and B2B SaaS"
  | "AI Agents and Dev Tools"
  | "Native Mac and Mobile"
  | "Games and Interactive"
  | "Consumer and Creator"
  | "Commerce and Ops";

export type RegionalConference =
  | "East"
  | "West"
  | "North"
  | "South"
  | "International";

export type BleacherReactionType =
  | "moonshot"
  | "heat"
  | "gold_glove"
  | "error";

export interface BleacherComment {
  id: string;
  cardSlug: string;
  author: string;
  handle: string;
  reaction: BleacherReactionType;
  body: string;
  createdAt: string;
  isOfficialNote?: boolean;
}

export interface FiveToolGrades {
  ship: number;
  marketFit: number;
  reach: number;
  stage: number;
  efficiency: number;
  overall: number;
}

export interface BuildTelemetry {
  teamSize: number;
  daysToShip: number;
  hoursLogged: number;
  burnUsd: number;
  burnDisplay: string;
  testsSummary: string;
  seoScore: number | null;
  geoScore: number | null;
  verifiedDate: string;
}

export interface SeoGeoCheck {
  checkNumber: number;
  id: string;
  track: "seo" | "geo";
  pillar: string;
  title: string;
  status: "pass" | "warn" | "fail" | "na";
  severity: "high" | "medium" | "low";
  evidence: string;
}

export interface SeoGeoPillar {
  key: string;
  label: string;
  track: "seo" | "geo";
  score: number;
  passCount: number;
  warnCount: number;
  failCount: number;
  totalChecks: number;
}

export interface LiveScanResult {
  ok: boolean;
  scannedUrl: string;
  finalUrl: string;
  seoScore: number;
  geoScore: number;
  overallScore: number;
  totalChecks: number;
  passCount: number;
  warnCount: number;
  failCount: number;
  pillars: SeoGeoPillar[];
  checks: SeoGeoCheck[];
  source: "beebopaloola-live" | "fallback";
  error?: string;
}

export interface PlaybookStep {
  inning: string;
  title: string;
  detail: string;
}

export interface TradingCard {
  cardNumber: string;
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  liveUrl: string | null;
  platformType: "Web App" | "Studio Platform" | "Native macOS App";
  builder: string;
  builderHandle: string;
  studio: string;
  archetype: string;
  category: string;
  division: LeagueDivision;
  conference: RegionalConference;
  hometown: string;
  stageMilestone: StageMilestone;
  farmTier: FarmTier;
  season: string;
  series: string;
  cardMonogram: string;
  grades: FiveToolGrades;
  telemetry: BuildTelemetry;
  lockerBag: string[];
  evaluatorSummary: string;
  strengths: string[];
  watchItems: string[];
  bearCase: string;
  playbook: PlaybookStep[];
  seoGeoChecks: SeoGeoCheck[];
  bleachers: {
    reactions: Record<BleacherReactionType, number>;
    comments: BleacherComment[];
  };
  frontOffice: {
    twoWayBuilder: boolean;
    soloFounder: boolean;
    openToSeedOrAcquisition: boolean;
    availabilityLabel: string;
    capitalEfficiencyNote: string;
  };
}

export type SortMetric =
  | "overall"
  | "ship"
  | "marketFit"
  | "reach"
  | "stage"
  | "efficiency";

export interface LockerToolStat {
  tool: string;
  slug: string;
  category: ToolCategory;
  cardCount: number;
  avgOverall: number;
  avgShip: number;
  avgEfficiency: number;
  topCardName: string;
  topCardSlug: string;
  cards: Array<{
    slug: string;
    name: string;
    cardNumber: string;
    overall: number;
  }>;
}

export interface FrontOfficeFilters {
  twoWayBuilders: boolean;
  soloFounders: boolean;
  under500Burn: boolean;
  ninetyPlusOverall: boolean;
  openToSeedOrAcquisition: boolean;
  farmTier: "All" | FarmTier;
  division: "All" | LeagueDivision;
  conference: "All" | RegionalConference;
  query: string;
}

export interface RookieDraftInput {
  projectName: string;
  builderName: string;
  liveUrl: string;
  category: string;
  division?: LeagueDivision;
  conference?: RegionalConference;
  hometown?: string;
  stackTools: string[];
  teamSize: number;
  hoursLogged: number;
  daysToShip: number;
  burnUsd: number;
  tagline?: string;
}

export interface RookiePreview {
  grades: FiveToolGrades;
  farmTier: FarmTier;
  tierLabel: string;
  archetype: string;
  strengths: string[];
  watchItems: string[];
  bearCase: string;
}

export interface DerbySponsorTier {
  id: string;
  name: string;
  placement: string;
  priceLabel: string;
  slotsAvailable: number;
  tagline: string;
  perks: string[];
}

export interface SponsorPackage {
  id: string;
  name: string;
  placement: string;
  cadence: string;
  priceLabel: string;
  slotsLabel: string;
  featured?: boolean;
  tagline: string;
  deliverables: string[];
}
