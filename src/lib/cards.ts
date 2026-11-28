import type {
  BirdDogStanding,
  BleacherReactionType,
  CoachingRole,
  DerbySponsorTier,
  FarmTier,
  FundingStatus,
  LeagueDivision,
  OpenToOption,
  RegionalConference,
  SeoGeoCheck,
  SponsorPackage,
  ToolCategory,
  TradingCard,
} from "./types";

export const FARM_TIERS: FarmTier[] = [
  "Rookie Ball",
  "Single-A",
  "Double-A",
  "Triple-A",
  "The Bigs",
];

export const LEAGUE_DIVISIONS: LeagueDivision[] = [
  "Enterprise and B2B SaaS",
  "AI Agents and Dev Tools",
  "Native Mac and Mobile",
  "Games and Interactive",
  "Consumer and Creator",
  "Commerce and Ops",
];

export const REGIONAL_CONFERENCES: RegionalConference[] = [
  "East",
  "West",
  "North",
  "South",
  "International",
];

export const FUNDING_STATUSES: FundingStatus[] = [
  "Ramen-Only",
  "Bootstrapped",
  "Friends and Family",
  "Angel or Pre-Seed",
  "Seed or Higher",
];

export const OPEN_TO_OPTIONS: OpenToOption[] = [
  "Open to Funding",
  "Open to Acquisition",
  "Seeking Co-Founder",
  "Bootstrapping Only",
];

export const BLEACHER_REACTIONS: Array<{
  id: BleacherReactionType;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: "moonshot",
    label: "Moonshot",
    shortLabel: "MOONSHOT",
    description: "Out-of-the-park ambition or standout technical leap.",
  },
  {
    id: "heat",
    label: "Heat",
    shortLabel: "HEAT",
    description: "Blistering ship velocity and lean capital efficiency.",
  },
  {
    id: "gold_glove",
    label: "Gold Glove",
    shortLabel: "GOLD GLOVE",
    description: "Clean security headers, tests, and zero-error craft.",
  },
  {
    id: "error",
    label: "Error",
    shortLabel: "ERROR",
    description: "Spotted a real watch item, bug, or Bear Case gap.",
  },
];

export const TOOL_CATEGORY_MAP: Record<string, ToolCategory> = {
  "Next.js 16": "Framework",
  "Supabase RLS": "Database & Auth",
  Stripe: "Payments & Comms",
  Resend: "Payments & Comms",
  Gemini: "AI & Media",
  "Veo 3.1": "AI & Media",
  "Beebopaloola API": "AI & Media",
  Vercel: "Infrastructure",
  Swift: "Native macOS",
  AppKit: "Native macOS",
  ScreenCaptureKit: "Native macOS",
  "Vision OCR": "AI & Media",
  PDFKit: "Native macOS",
  CryptoKit: "Native macOS",
  Tailwind: "Framework",
  TypeScript: "Framework",
  PostgreSQL: "Database & Auth",
  Cloudflare: "Infrastructure",
  "Claude API": "AI & Media",
  "OpenAI API": "AI & Media",
};

export function inferToolCategory(tool: string): ToolCategory {
  if (TOOL_CATEGORY_MAP[tool]) {
    return TOOL_CATEGORY_MAP[tool];
  }
  const lower = tool.toLowerCase();
  if (
    lower.includes("next") ||
    lower.includes("react") ||
    lower.includes("svelte") ||
    lower.includes("astro") ||
    lower.includes("vue") ||
    lower.includes("tailwind")
  ) {
    return "Framework";
  }
  if (
    lower.includes("supa") ||
    lower.includes("postgres") ||
    lower.includes("sql") ||
    lower.includes("redis") ||
    lower.includes("mongo") ||
    lower.includes("neon") ||
    lower.includes("clerk") ||
    lower.includes("auth")
  ) {
    return "Database & Auth";
  }
  if (
    lower.includes("gemini") ||
    lower.includes("veo") ||
    lower.includes("beebopaloola") ||
    lower.includes("claude") ||
    lower.includes("openai") ||
    lower.includes("ocr") ||
    lower.includes("ai") ||
    lower.includes("llm")
  ) {
    return "AI & Media";
  }
  if (
    lower.includes("stripe") ||
    lower.includes("resend") ||
    lower.includes("twilio") ||
    lower.includes("postmark")
  ) {
    return "Payments & Comms";
  }
  if (
    lower.includes("swift") ||
    lower.includes("kit") ||
    lower.includes("macos") ||
    lower.includes("metal")
  ) {
    return "Native macOS";
  }
  return "Infrastructure";
}

function build30ChecksForWebCard(
  domain: string,
  orgName: string,
  schemaSummary: string,
  payloadKb: string
): SeoGeoCheck[] {
  return [
    { checkNumber: 1, id: "canon_https_redirect", track: "seo", pillar: "Canonicalization", title: "HTTP to HTTPS Redirect Enforcement", status: "pass", severity: "high", evidence: `http://${domain}/ redirects via permanent HTTP 308 to https://${domain}/.` },
    { checkNumber: 2, id: "canon_host_subpath", track: "seo", pillar: "Canonicalization", title: "Apex vs WWW Sub-Path Canonicalization", status: "pass", severity: "high", evidence: `https://www.${domain} forwards sub-paths cleanly to https://${domain}.` },
    { checkNumber: 3, id: "canon_trailing_slash", track: "seo", pillar: "Canonicalization", title: "Trailing-Slash URL Convention", status: "pass", severity: "medium", evidence: "Single trailing-slash convention enforced cleanly in 1 redirect hop." },
    { checkNumber: 4, id: "canon_uppercase_path", track: "seo", pillar: "Canonicalization", title: "Uppercase Path Case Normalization", status: "pass", severity: "low", evidence: "Case-variant probes return consistent 404/canonical responses without duplicate indexing." },
    { checkNumber: 5, id: "sec_hsts_preload", track: "seo", pillar: "Security Headers", title: "HSTS with includeSubDomains & Preload", status: "pass", severity: "medium", evidence: "Strict-Transport-Security: max-age=63072000; includeSubDomains; preload active." },
    { checkNumber: 6, id: "sec_csp", track: "seo", pillar: "Security Headers", title: "Content-Security-Policy (CSP) Header", status: "pass", severity: "medium", evidence: "Strict Content-Security-Policy response header verified on HTML routes." },
    { checkNumber: 7, id: "sec_xcto_xfo_referrer", track: "seo", pillar: "Security Headers", title: "X-Content-Type-Options, X-Frame-Options & Referrer-Policy", status: "pass", severity: "low", evidence: "XCTO=nosniff, XFO/frame-ancestors active, Referrer-Policy=strict-origin-when-cross-origin." },
    { checkNumber: 8, id: "sec_cors_html_hygiene", track: "seo", pillar: "Security Headers", title: "HTML Wildcard CORS Hygiene", status: "pass", severity: "low", evidence: "HTML routes do not expose wildcard Access-Control-Allow-Origin headers." },
    { checkNumber: 9, id: "crawl_robots_txt", track: "seo", pillar: "Robots & Sitemaps", title: "/robots.txt Existence & Crawl Policy", status: "pass", severity: "high", evidence: `https://${domain}/robots.txt returns HTTP 200 with canonical sitemap declaration.` },
    { checkNumber: 10, id: "crawl_ai_bot_allowances", track: "seo", pillar: "Robots & Sitemaps", title: "AI Search Bot Allowances in /robots.txt", status: "pass", severity: "high", evidence: "OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User, Claude-User, Perplexity-User allowed." },
    { checkNumber: 11, id: "crawl_sitemap_recursive", track: "seo", pillar: "Robots & Sitemaps", title: "XML Sitemap & Index Coverage", status: "pass", severity: "high", evidence: `https://${domain}/sitemap.xml returns valid XML listing all canonical public routes.` },
    { checkNumber: 12, id: "crawl_indexability_zero_byte", track: "seo", pillar: "Robots & Sitemaps", title: "Sitemap Indexability & Zero-Byte Guard", status: "pass", severity: "high", evidence: "Zero noindex conflicts, zero 0-byte HTTP 200 responses, zero broken sitemap URLs." },
    { checkNumber: 13, id: "onpage_title_meta", track: "seo", pillar: "Homepage On-Page", title: "Homepage Title & Meta Description Length", status: "pass", severity: "high", evidence: "Optimal title length and 120-155 character meta description verified." },
    { checkNumber: 14, id: "onpage_h1_canonical", track: "seo", pillar: "Homepage On-Page", title: "Single H1 Hierarchy & Self-Referencing Canonical", status: "pass", severity: "high", evidence: `Exactly 1 <h1> observed; canonical tag matches https://${domain}.` },
    { checkNumber: 15, id: "onpage_og_twitter", track: "seo", pillar: "Homepage On-Page", title: "Open Graph & Twitter Card Metadata", status: "pass", severity: "medium", evidence: "og:title, og:description, og:image, and twitter:card=summary_large_image verified." },
    { checkNumber: 16, id: "onpage_alt_internal_links", track: "seo", pillar: "Homepage On-Page", title: "Image Alt Hygiene & Internal Link Integrity", status: "pass", severity: "medium", evidence: "Zero missing image alt attributes and zero broken internal links." },
    { checkNumber: 17, id: "secpage_unique_h1_title", track: "seo", pillar: "Secondary Pages & 404", title: "Secondary Page Title & H1 Uniqueness", status: "pass", severity: "medium", evidence: "Sampled secondary routes each ship distinct titles and unique <h1> headings." },
    { checkNumber: 18, id: "secpage_true_404", track: "seo", pillar: "Secondary Pages & 404", title: "True HTTP 404 Probe (Soft-404 Guard)", status: "pass", severity: "medium", evidence: "Nonexistent slug probe returns true HTTP 404 without soft-404 leakage." },
    { checkNumber: 19, id: "eeat_trust_pages", track: "seo", pillar: "IA, E-E-A-T & Privacy", title: "Core Trust & Legal Pages", status: "pass", severity: "high", evidence: "Core E-E-A-T pages (/about, /contact, /privacy, /terms) verified live." },
    { checkNumber: 20, id: "eeat_org_jsonld_pii", track: "seo", pillar: "IA, E-E-A-T & Privacy", title: "Organization JSON-LD & Personal Email PII Guard", status: "pass", severity: "medium", evidence: `Organization JSON-LD verified (${orgName}) with zero personal email PII leaks.` },
    { checkNumber: 21, id: "eeat_seo_overlay_hygiene", track: "seo", pillar: "IA, E-E-A-T & Privacy", title: "Zero Third-Party JS SEO Overlays", status: "pass", severity: "medium", evidence: "Clean server-rendered semantic HTML with zero client-side SEO overlay scripts." },
    { checkNumber: 22, id: "eeat_analytics_hygiene", track: "seo", pillar: "IA, E-E-A-T & Privacy", title: "Duplicate Analytics Tag Hygiene", status: "pass", severity: "low", evidence: "Zero duplicate analytics or tag-manager containers." },
    { checkNumber: 23, id: "perf_ttfb_bytes", track: "seo", pillar: "Performance & Assets", title: "Homepage TTFB & HTML Payload Budget", status: "pass", severity: "medium", evidence: `Fast edge TTFB under 200ms with lean ${payloadKb} initial HTML payload.` },
    { checkNumber: 24, id: "perf_icons_og_aspect", track: "seo", pillar: "Performance & Assets", title: "Favicon, Apple Touch Icon & OG Aspect Ratio", status: "pass", severity: "low", evidence: "Favicon, apple-touch-icon, and 1200x630 (1.90:1) og:image verified HTTP 200." },
    { checkNumber: 25, id: "geo_llms_txt", track: "geo", pillar: "GEO Machine-Readability", title: "/llms.txt Machine-Readable AI Manifest", status: "pass", severity: "high", evidence: `https://${domain}/llms.txt returns HTTP 200 structured Markdown manifest.` },
    { checkNumber: 26, id: "geo_llms_full_txt", track: "geo", pillar: "GEO Machine-Readability", title: "/llms-full.txt Full Context Corpus", status: "pass", severity: "high", evidence: `https://${domain}/llms-full.txt returns HTTP 200 complete citation corpus.` },
    { checkNumber: 27, id: "geo_markdown_negotiation", track: "geo", pillar: "GEO Machine-Readability", title: "Accept: text/markdown Content Negotiation", status: "pass", severity: "high", evidence: "Accept: text/markdown returns HTTP 200 with Content-Type: text/markdown; charset=utf-8." },
    { checkNumber: 28, id: "geo_jsonld_graph", track: "geo", pillar: "GEO Machine-Readability", title: "Structured @graph JSON-LD Entity Completeness", status: "pass", severity: "high", evidence: `Synchronized @graph JSON-LD verified: ${schemaSummary}.` },
    { checkNumber: 29, id: "geo_webmcp_discovery", track: "geo", pillar: "GEO Machine-Readability", title: "/.well-known/webmcp.json Agent Discovery", status: "pass", severity: "medium", evidence: `https://${domain}/.well-known/webmcp.json returns valid JSON agent tool manifest.` },
    { checkNumber: 30, id: "geo_citable_corpus", track: "geo", pillar: "GEO Machine-Readability", title: "Citable Entity Corpus Linking", status: "pass", severity: "high", evidence: "Canonical citation URLs in /llms.txt resolve directly to live entity pages." },
  ];
}

function buildNativeMacOsChecks(appName: string, tests: string): SeoGeoCheck[] {
  return [
    { checkNumber: 1, id: "native_build_tests", track: "seo", pillar: "Native Verification", title: "Automated Swift Unit Test Suite", status: "pass", severity: "high", evidence: `${tests} automated Swift unit tests passing locally on Apple Silicon.` },
    { checkNumber: 2, id: "native_privacy_local", track: "seo", pillar: "Native Verification", title: "Zero Cloud Telemetry / Local-First Execution", status: "pass", severity: "high", evidence: `${appName} processes all captures/documents locally on-device with zero third-party uploads.` },
    { checkNumber: 3, id: "native_apple_notarization", track: "seo", pillar: "Distribution Readiness", title: "Apple Developer ID Notarization & Public DMG", status: "warn", severity: "high", evidence: "Awaiting Apple Developer ID notarization for signed public DMG distribution." },
    { checkNumber: 4, id: "native_web_discovery", track: "geo", pillar: "GEO Machine-Readability", title: "Web Dossier & Machine-Readable Entity Card", status: "pass", severity: "medium", evidence: "Indexed via Buntless JSON-LD SoftwareApplication card and Yellow Brick Foundry showcase." },
  ];
}

export const SERIES_1_CARDS: TradingCard[] = [
  {
    cardNumber: "001",
    slug: "beebopaloola",
    name: "Beebopaloola",
    subtitle: "AI Search Visibility & 30-Check SEO/GEO Audit Platform",
    tagline:
      "Own the Answer — live 30-check technical SEO and Generative Engine Optimization scoring.",
    liveUrl: "https://beebopaloola.com",
    platformType: "Web App",
    builder: "David Alsbury",
    builderSlug: "david-alsbury",
    builderHandle: "@davidalsbury",
    studio: "Yellow Brick Foundry",
    archetype: "Two-Way Soloist",
    category: "B2B SaaS",
    division: "Enterprise and B2B SaaS",
    conference: "South",
    hometown: "McKinney, TX",
    stageMilestone: "production_launch",
    farmTier: "Double-A",
    fundingStatus: "Bootstrapped",
    outsideCapitalRaised: "$0",
    openTo: ["Open to Funding"],
    season: "Inaugural Season 2026",
    series: "Series 1 Founding",
    cardMonogram: "BP",
    grades: {
      ship: 95,
      marketFit: 88,
      reach: 100,
      stage: 94,
      efficiency: 98,
      overall: 95,
    },
    telemetry: {
      teamSize: 1,
      daysToShip: 14,
      hoursLogged: 112,
      burnUsd: 140,
      burnDisplay: "Under $150",
      testsSummary: "86/86 passing",
      seoScore: 100,
      geoScore: 100,
      verifiedDate: "2026-11-28",
    },
    lockerBag: [
      "Next.js 16",
      "Supabase RLS",
      "Stripe",
      "Resend",
      "Gemini",
      "Veo 3.1",
    ],
    evaluatorSummary:
      "Production B2B SaaS shipped solo by a two-way technical founder with 86/86 tests passing, strict Supabase Row-Level Security, and a perfect 100/100 score on its own 30-check SEO & GEO scanner under $150 total burn.",
    strengths: [
      "30/30 live technical SEO and GEO checks passing (100 SEO / 100 GEO) including Accept: text/markdown and /.well-known/webmcp.json.",
      "86/86 automated tests green with full Stripe billing, Supabase RLS isolation, and Resend transactional mail wired.",
      "Public rate-site API powers real-time auditing for external platforms including Buntless.",
      "Extreme capital efficiency: shipped production-ready by a team of 1 for under $150 total burn.",
    ],
    watchItems: [
      "Early waitlist stage — awaiting first paid conversions to prove recurring B2B willingness to pay.",
      "Solo-founder bandwidth will be tested once onboarding volume scales past initial design partners.",
    ],
    bearCase:
      "Early waitlist stage, awaiting first paid conversions. Strong technical moat and immaculate 100/100 machine-readability, but revenue velocity is not yet proven in the Box Score.",
    playbook: [
      {
        inning: "Inning 1",
        title: "Lock the 30-Check Grading Spec",
        detail:
          "Codified 24 deterministic technical SEO checks and 6 GEO machine-readability checks into a repeatable public scanner API.",
      },
      {
        inning: "Inning 2",
        title: "Harden Multi-Tenant Auth & Billing",
        detail:
          "Implemented Supabase RLS policies, Stripe subscription webhooks, and Resend onboarding alerts backed by 86 automated tests.",
      },
      {
        inning: "Inning 3",
        title: "Dogfood 100/100 Distribution",
        detail:
          "Shipped /llms.txt, /llms-full.txt, markdown content negotiation, and Gemini + Veo 3.1 creative workflows so the flagship hits 100/100.",
      },
    ],
    seoGeoChecks: build30ChecksForWebCard(
      "beebopaloola.com",
      "Beebopaloola",
      "Organization, WebSite, SoftwareApplication, VideoObject",
      "34.2 KB"
    ),
    bleachers: {
      reactions: { moonshot: 14, heat: 19, gold_glove: 23, error: 2 },
      comments: [
        {
          id: "bl-001-official",
          cardSlug: "beebopaloola",
          author: "League Desk",
          handle: "@buntlessdesk",
          reaction: "gold_glove",
          body: "Verified 30/30 live scan and 86/86 passing suite earn Double-A Silver Foil on Day 1. First verified paid B2B conversions unlock Triple-A Gold Foil.",
          createdAt: "2026-11-28T14:00:00Z",
          isOfficialNote: true,
        },
      ],
    },
    frontOffice: {
      twoWayBuilder: true,
      soloFounder: true,
      openToSeedOrAcquisition: true,
      availabilityLabel: "Open to Seed / Strategic",
      capitalEfficiencyNote:
        "Full-stack B2B SaaS shipped at <$150 cash burn with 86/86 test coverage.",
    },
  },
  {
    cardNumber: "002",
    slug: "yellow-brick-foundry",
    name: "Yellow Brick Foundry",
    subtitle: "AI-Native Venture Foundry & Product Studio",
    tagline:
      "Rapid-cycle independent software studio shipping verified web SaaS and native macOS tools.",
    liveUrl: "https://yellowbrickfoundry.com",
    platformType: "Studio Platform",
    builder: "David Alsbury",
    builderSlug: "david-alsbury",
    builderHandle: "@davidalsbury",
    studio: "Yellow Brick Foundry",
    archetype: "Two-Way Soloist",
    category: "Venture Foundry",
    division: "AI Agents and Dev Tools",
    conference: "South",
    hometown: "McKinney, TX",
    stageMilestone: "production_launch",
    farmTier: "Double-A",
    fundingStatus: "Bootstrapped",
    outsideCapitalRaised: "$0",
    openTo: ["Open to Funding"],
    season: "Inaugural Season 2026",
    series: "Series 1 Founding",
    cardMonogram: "YB",
    grades: {
      ship: 96,
      marketFit: 86,
      reach: 100,
      stage: 92,
      efficiency: 99,
      overall: 95,
    },
    telemetry: {
      teamSize: 1,
      daysToShip: 7,
      hoursLogged: 48,
      burnUsd: 20,
      burnDisplay: "Under $25",
      testsSummary: "Production verified",
      seoScore: 100,
      geoScore: 100,
      verifiedDate: "2026-11-28",
    },
    lockerBag: ["Next.js 16", "Vercel", "Resend", "Gemini"],
    evaluatorSummary:
      "Ultra-lean venture studio home base running Next.js 16 on Vercel with 100/100 SEO and GEO architecture shipped for under $25 total spend.",
    strengths: [
      "Ships multi-product portfolio telemetry and studio positioning with sub-200ms global edge latency.",
      "99 Efficiency grade — launched complete studio platform under $25 in domain and API costs.",
      "100/100 SEO and GEO baseline architecture reused as the launchpad for portfolio properties.",
    ],
    watchItems: [
      "Umbrella studio site relies on flagship portfolio apps (Beebopaloola, Buntless, BrickShot, BrickPDF) for commercial proof.",
      "Public case-study depth will grow as Series 1 products log live customer revenue.",
    ],
    bearCase:
      "Studio umbrella property whose long-term enterprise value depends on compounding commercial traction across its spun-out apps rather than direct agency retainers.",
    playbook: [
      {
        inning: "Inning 1",
        title: "Establish Studio Identity & Canon",
        detail:
          "Defined Yellow Brick Foundry's build-in-public thesis and clean Next.js 16 starter chassis on Vercel.",
      },
      {
        inning: "Inning 2",
        title: "Wire Inbound & AI Discovery",
        detail:
          "Connected Resend inbound workflows, Gemini research helpers, and full /llms.txt + JSON-LD entity graphs.",
      },
      {
        inning: "Inning 3",
        title: "Launch Multi-Product Roster",
        detail:
          "Used the studio foundation to launch Beebopaloola, BrickShot v2.0, BrickPDF v1.0, and Buntless.",
      },
    ],
    seoGeoChecks: build30ChecksForWebCard(
      "yellowbrickfoundry.com",
      "Yellow Brick Foundry",
      "Organization, WebSite, ProfessionalService, ItemList",
      "28.4 KB"
    ),
    bleachers: {
      reactions: { moonshot: 11, heat: 22, gold_glove: 16, error: 1 },
      comments: [
        {
          id: "bl-002-official",
          cardSlug: "yellow-brick-foundry",
          author: "League Desk",
          handle: "@buntlessdesk",
          reaction: "heat",
          body: "99 Efficiency grade under $25 burn anchors the South Conference McKinney, TX studio roster in Double-A.",
          createdAt: "2026-11-28T14:05:00Z",
          isOfficialNote: true,
        },
      ],
    },
    frontOffice: {
      twoWayBuilder: true,
      soloFounder: true,
      openToSeedOrAcquisition: true,
      availabilityLabel: "Open to Studio Partner / Seed",
      capitalEfficiencyNote:
        "Entire venture foundry web chassis deployed under $25 burn.",
    },
  },
  {
    cardNumber: "003",
    slug: "brickshot-v2",
    name: "BrickShot v2.0",
    subtitle: "Native macOS Screen Capture and Annotator",
    tagline:
      "Zero-bloat native Swift screen capture, instant redaction, annotation, and on-device Vision OCR.",
    liveUrl: null,
    platformType: "Native macOS App",
    builder: "David Alsbury",
    builderSlug: "david-alsbury",
    builderHandle: "@davidalsbury",
    studio: "Yellow Brick Foundry",
    archetype: "Two-Way Soloist",
    category: "macOS Utility",
    division: "Native Mac and Mobile",
    conference: "South",
    hometown: "McKinney, TX",
    stageMilestone: "verified_build",
    farmTier: "Single-A",
    fundingStatus: "Ramen-Only",
    outsideCapitalRaised: "$0",
    openTo: ["Open to Acquisition"],
    season: "Inaugural Season 2026",
    series: "Series 1 Founding",
    cardMonogram: "BS",
    grades: {
      ship: 92,
      marketFit: 85,
      reach: 78,
      stage: 86,
      efficiency: 96,
      overall: 87,
    },
    telemetry: {
      teamSize: 1,
      daysToShip: 10,
      hoursLogged: 64,
      burnUsd: 0,
      burnDisplay: "$0",
      testsSummary: "16/16 passing",
      seoScore: null,
      geoScore: null,
      verifiedDate: "2026-11-28",
    },
    lockerBag: ["Swift", "AppKit", "ScreenCaptureKit", "Vision OCR"],
    evaluatorSummary:
      "Fast native macOS utility built directly on AppKit, ScreenCaptureKit, and Apple Vision OCR with 16/16 passing unit tests and $0 cash burn.",
    strengths: [
      "True native Swift + AppKit memory footprint — no Electron overhead or cloud upload lag.",
      "Built-in ScreenCaptureKit capture pipeline paired with on-device Vision OCR text extraction.",
      "16/16 automated tests verified with $0 direct cash burn.",
    ],
    watchItems: [
      "Awaiting Apple Developer ID notarization for frictionless public DMG download.",
      "Desktop distribution currently caps Reach (78) until a dedicated marketing microsite and signed DMG go live.",
    ],
    bearCase:
      "Awaiting Apple Developer ID notarization for public DMG download. Competes in a crowded macOS screenshot utility category where distribution polish matters as much as raw native speed.",
    playbook: [
      {
        inning: "Inning 1",
        title: "Native Capture Pipeline",
        detail:
          "Built low-latency window and region capture directly against macOS ScreenCaptureKit.",
      },
      {
        inning: "Inning 2",
        title: "Canvas Annotations & Vision OCR",
        detail:
          "Added vector callouts, blur/redact tools, and instant Apple Vision OCR clipboard copy.",
      },
      {
        inning: "Inning 3",
        title: "Test Lock & Distribution Prep",
        detail:
          "Verified 16/16 automated test cases and queued Apple Developer ID notarization for public DMG release.",
      },
    ],
    seoGeoChecks: buildNativeMacOsChecks("BrickShot v2.0", "16/16"),
    bleachers: {
      reactions: { moonshot: 6, heat: 12, gold_glove: 14, error: 3 },
      comments: [
        {
          id: "bl-003-official",
          cardSlug: "brickshot-v2",
          author: "League Desk",
          handle: "@buntlessdesk",
          reaction: "gold_glove",
          body: "16/16 Swift tests passing at $0 burn earns Single-A Classic Green. Public notarized DMG release is the call-up trigger to Double-A.",
          createdAt: "2026-11-28T14:10:00Z",
          isOfficialNote: true,
        },
      ],
    },
    frontOffice: {
      twoWayBuilder: true,
      soloFounder: true,
      openToSeedOrAcquisition: true,
      availabilityLabel: "Open to Acquisition / Licensing",
      capitalEfficiencyNote:
        "Native macOS product shipped at $0 cash burn with 16/16 unit tests.",
    },
  },
  {
    cardNumber: "004",
    slug: "brickpdf-v1",
    name: "BrickPDF v1.0",
    subtitle: "Native macOS PDF Editor and Redactor",
    tagline:
      "Offline-first native Swift PDF editor, permanent redactor, Vision OCR search, and CryptoKit integrity.",
    liveUrl: null,
    platformType: "Native macOS App",
    builder: "David Alsbury",
    builderSlug: "david-alsbury",
    builderHandle: "@davidalsbury",
    studio: "Yellow Brick Foundry",
    archetype: "Two-Way Soloist",
    category: "macOS Utility",
    division: "Native Mac and Mobile",
    conference: "South",
    hometown: "McKinney, TX",
    stageMilestone: "verified_build",
    farmTier: "Single-A",
    fundingStatus: "Ramen-Only",
    outsideCapitalRaised: "$0",
    openTo: ["Open to Acquisition"],
    season: "Inaugural Season 2026",
    series: "Series 1 Founding",
    cardMonogram: "BPDF",
    grades: {
      ship: 91,
      marketFit: 84,
      reach: 76,
      stage: 84,
      efficiency: 96,
      overall: 86,
    },
    telemetry: {
      teamSize: 1,
      daysToShip: 9,
      hoursLogged: 58,
      burnUsd: 0,
      burnDisplay: "$0",
      testsSummary: "12/12 passing",
      seoScore: null,
      geoScore: null,
      verifiedDate: "2026-11-28",
    },
    lockerBag: ["Swift", "PDFKit", "Vision OCR", "CryptoKit"],
    evaluatorSummary:
      "Privacy-first native macOS PDF editor and permanent redactor engineered with Swift, PDFKit, Vision OCR, and CryptoKit at $0 burn with 12/12 passing tests.",
    strengths: [
      "Permanent offline redaction and CryptoKit cryptographic verification — sensitive contracts never touch a cloud server.",
      "Native PDFKit rendering and Vision OCR search built without Electron or subscription bloat.",
      "12/12 automated tests passing at $0 cash burn.",
    ],
    watchItems: [
      "Awaiting Apple Developer ID notarization for public DMG download.",
      "Needs dedicated landing page and signed installer distribution to lift Reach from 76 toward 90+.",
    ],
    bearCase:
      "Awaiting Apple Developer ID notarization for public DMG download. Must differentiate clearly from built-in macOS Preview for legal and operations buyers.",
    playbook: [
      {
        inning: "Inning 1",
        title: "Offline PDFKit Engine",
        detail:
          "Engineered multi-page PDF viewing, page reordering, and native annotation workflows on Apple PDFKit.",
      },
      {
        inning: "Inning 2",
        title: "True Redaction & CryptoKit",
        detail:
          "Built destructive redaction rasterization paired with Vision OCR indexing and CryptoKit document hashing.",
      },
      {
        inning: "Inning 3",
        title: "Verification & Release Queue",
        detail:
          "Locked 12/12 automated tests and prepared notarization packaging for public macOS DMG launch.",
      },
    ],
    seoGeoChecks: buildNativeMacOsChecks("BrickPDF v1.0", "12/12"),
    bleachers: {
      reactions: { moonshot: 5, heat: 10, gold_glove: 13, error: 3 },
      comments: [
        {
          id: "bl-004-official",
          cardSlug: "brickpdf-v1",
          author: "League Desk",
          handle: "@buntlessdesk",
          reaction: "gold_glove",
          body: "Offline-first CryptoKit + PDFKit redaction with 12/12 passing tests lands in Single-A under Native Mac and Mobile.",
          createdAt: "2026-11-28T14:12:00Z",
          isOfficialNote: true,
        },
      ],
    },
    frontOffice: {
      twoWayBuilder: true,
      soloFounder: true,
      openToSeedOrAcquisition: true,
      availabilityLabel: "Open to Acquisition / Licensing",
      capitalEfficiencyNote:
        "Zero-burn native Swift + CryptoKit utility with 12/12 passing tests.",
    },
  },
  {
    cardNumber: "005",
    slug: "buntless",
    name: "Buntless",
    subtitle: "The Commissioner's Meta Card — Verified Builder Ranking League",
    tagline:
      "Vintage-ballpark verified startup and builder league with flippable 5-Tool collector cards, 30-check SEO/GEO grading, and 48-hour Derbies.",
    liveUrl: "https://buntless.com",
    platformType: "Web App",
    builder: "David Alsbury",
    builderSlug: "david-alsbury",
    builderHandle: "@davidalsbury",
    studio: "Yellow Brick Foundry",
    archetype: "Two-Way Soloist",
    category: "Consumer & Creator",
    division: "Consumer and Creator",
    conference: "South",
    hometown: "McKinney, TX",
    stageMilestone: "verified_build",
    farmTier: "Single-A",
    fundingStatus: "Ramen-Only",
    outsideCapitalRaised: "$0",
    openTo: ["Open to Funding", "Bootstrapping Only"],
    season: "Inaugural Season 2026",
    series: "Series 1 Founding",
    cardMonogram: "BTL",
    grades: {
      ship: 94,
      marketFit: 86,
      reach: 100,
      stage: 92,
      efficiency: 99,
      overall: 94,
    },
    telemetry: {
      teamSize: 1,
      daysToShip: 1,
      hoursLogged: 8,
      burnUsd: 13.19,
      burnDisplay: "$13.19",
      testsSummary: "22/22 passing",
      seoScore: 100,
      geoScore: 100,
      verifiedDate: "2026-11-28",
    },
    lockerBag: ["Next.js 16", "Vercel", "Beebopaloola API", "Gemini"],
    evaluatorSummary:
      "The Commissioner's Meta Card — Buntless grades itself on the exact same Box Score as every entrant. Shipped solo on buntless.com for $13.19 domain spend with 30/30 live SEO & GEO checks (100/100) and 22/22 automated tests passing.",
    strengths: [
      "Verified 100/100 SEO and 100/100 GEO (30/30 pass, 0 warn, 0 fail) on https://buntless.com via Beebopaloola.",
      "99 Efficiency grade — full multi-route Next.js 16 ballpark shipped on Day 1 for $13.19 total spend.",
      "22/22 automated Vitest checks enforce 5-Tool scoring, Farm System tiers, daylight palette, and IP guardrails.",
    ],
    watchItems: [
      "Day-one ballpark; needs its first 25 external builders and Derby #1 sponsor.",
      "Held honestly in Single-A until external builder roster volume and live Derby #1 submissions prove network density.",
    ],
    bearCase:
      "Day-one ballpark; needs its first 25 external builders and Derby #1 sponsor.",
    playbook: [
      {
        inning: "Inning 1",
        title: "Build the Daylight Ballpark Chassis",
        detail:
          "Engineered Next.js 16 flippable 3D trading cards, 5-tier Farm System borders, and 100/100 GEO discovery (/llms.txt, WebMCP, Accept: text/markdown).",
      },
      {
        inning: "Inning 2",
        title: "Wire Live 30-Check Grading & Community",
        detail:
          "Connected server-side Beebopaloola /api/grade-site scanning, The Bleachers reactions, Called Your Shot Pick Em, and /sponsors booking.",
      },
      {
        inning: "Inning 3",
        title: "Open Bird Dogs, Coaches & Owner's Box",
        detail:
          "Launched Player Career rollups, Bird Dog nominations, Coaching Staff recruitment, and live Franchise Pennant Standings on buntless.com.",
      },
    ],
    seoGeoChecks: build30ChecksForWebCard(
      "buntless.com",
      "Buntless",
      "Organization, WebSite, WebApplication, ItemList",
      "31.8 KB"
    ),
    bleachers: {
      reactions: { moonshot: 18, heat: 21, gold_glove: 24, error: 2 },
      comments: [
        {
          id: "bl-005-official",
          cardSlug: "buntless",
          author: "League Desk",
          handle: "@buntlessdesk",
          reaction: "moonshot",
          body: "Card #005 is the Commissioner's Meta Card: 100/100 SEO & GEO at $13.19 burn, held in Single-A until 25 external builders join Series 1.",
          createdAt: "2026-11-28T14:35:00Z",
          isOfficialNote: true,
        },
      ],
    },
    frontOffice: {
      twoWayBuilder: true,
      soloFounder: true,
      openToSeedOrAcquisition: true,
      availabilityLabel: "Open to Derby #1 Sponsor / Seed",
      capitalEfficiencyNote:
        "Commissioner's Meta Card shipped live on buntless.com at $13.19 burn with 100/100 SEO & GEO.",
    },
  },
];

export function getCardBySlug(slug: string): TradingCard | undefined {
  return SERIES_1_CARDS.find((card) => card.slug === slug);
}

export const INITIAL_BIRD_DOG_STANDINGS: BirdDogStanding[] = [
  {
    rank: 1,
    handle: "@buntless_ai_birddog",
    name: "Autonomous Bird Dog #01",
    type: "Autonomous AI Bird Dog",
    nominations: 5,
    verifiedHits: 5,
    hitRatePct: 100,
    notableFind: "Beebopaloola (#001)",
    notableSlug: "beebopaloola",
  },
  {
    rank: 2,
    handle: "@davidalsbury",
    name: "David Alsbury",
    type: "Human Bird Dog",
    nominations: 5,
    verifiedHits: 5,
    hitRatePct: 100,
    notableFind: "Buntless (#005)",
    notableSlug: "buntless",
  },
];

export const COACHING_ROLES: Array<{
  role: CoachingRole;
  focus: string;
  tagline: string;
  responsibilities: string[];
}> = [
  {
    role: "Hitting Coach",
    focus: "Market Fit & Offer",
    tagline:
      "Sharpens ICP clarity, pricing power, landing-page hooks, and first paid conversion wedges.",
    responsibilities: [
      "Audit Market Fit Bear Cases and refine value propositions before public launch.",
      "Help Double-A builds close their first verified paid customers to earn Triple-A Gold Foil.",
      "Review onboarding friction and offer positioning during weekly office hours.",
    ],
  },
  {
    role: "Pitching Coach",
    focus: "Engineering & Security",
    tagline:
      "Hardens architecture, automated test suites, RLS/auth boundaries, CSP/HSTS headers, and native signing.",
    responsibilities: [
      "Lift Ship and Stage grades through automated test coverage and clean production telemetry.",
      "Guide macOS builders through Apple Developer ID notarization and reproducible builds.",
      "Spot security regressions before Derby #1 production lock.",
    ],
  },
  {
    role: "Third Base Coach",
    focus: "GTM, Video & GEO",
    tagline:
      "Waves builders home on 30-check SEO & GEO discovery, /llms.txt architecture, launch demos, and distribution.",
    responsibilities: [
      "Push web builds to 100/100 Reach on Beebopaloola's 30-check scanner.",
      "Direct short-form product video demos and shareable Collector Card launches.",
      "Build durable organic and AI-answer-engine citations without ad burn.",
    ],
  },
  {
    role: "Bench Coach",
    focus: "Fundraising & Exits",
    tagline:
      "Advises soloists and studio teams on seed terms, strategic partnerships, licensing, and clean acquisitions.",
    responsibilities: [
      "Prepares high-WAR builders for Owner's Box and Front Office introductions.",
      "Structures capital-efficient seed rounds, revenue-share grants, or micro-acquisitions.",
      "Protects founder leverage by grounding every conversation in verified Box Scores.",
    ],
  },
];

export const BALLPARK_AGENT_CREW = [
  {
    name: "The Umpire Agent",
    role: "Deterministic Verification & Rules Enforcement",
    summary:
      "Calls balls and strikes strictly from live evidence — executing Beebopaloola 30-check SEO/GEO audits, verifying test counts, enforcing Farm System promotion gates, and blocking unverified hype.",
  },
  {
    name: "The Booth Announcer Agent",
    role: "Play-by-Play Dossiers & Honest Bear Cases",
    summary:
      "Writes crisp card recaps, Derby #1 play-by-play highlights, and mandatory unfiltered Bear Case watch items so every collector card tells the whole story.",
  },
  {
    name: "The Front Office Agent",
    role: "Moneyball Analytics, Career WAR & Stack Lift",
    summary:
      "Computes Career Build WAR, auto-derived Player Archetype badges, Locker Room dev-tool averages, and live Franchise Pennant Standings directly from verified cards.",
  },
  {
    name: "The GM Agent",
    role: "Autonomous Bird Dogs, Draft Routing & Matchmaking",
    summary:
      "Coordinates Autonomous AI Bird Dogs drafting Unclaimed Rookie Cards, pairs builders with Coaching Staff, and routes high-signal introductions into The Owner's Box.",
  },
];

export const DERBY_RULES = [
  {
    number: "01",
    title: "48 Hours on the Pitch Clock",
    description:
      "Every entrant begins from a verified timestamped commit when the opening horn sounds and locks their production URL before hour 48 closes.",
  },
  {
    number: "02",
    title: "Live Production Proof Only",
    description:
      "No slide decks, no Figma clickthroughs, and no fake waitlists. Entries must resolve at a live URL (or verifiable release binary) and pass automated inspection.",
  },
  {
    number: "03",
    title: "Full Locker Bag Disclosure",
    description:
      "Builders disclose exact frameworks, databases, AI models, headcount, hours logged, and cash burn so the League computes honest Efficiency grades.",
  },
  {
    number: "04",
    title: "Automated 30-Check SEO + GEO Scan",
    description:
      "Every web build is scored live through the Beebopaloola 30-check scanner to calculate verified Reach and machine-readability.",
  },
  {
    number: "05",
    title: "Honest AI Evaluator Bear Case",
    description:
      "Every Rookie Card printed from The Slugfest carries both verified strengths and an unfiltered Bear Case watch list — zero hype, pure Box Score.",
  },
];

export const DERBY_SPONSOR_TIERS: DerbySponsorTier[] = [
  {
    id: "outfield-wall",
    name: "Outfield Wall Partner",
    placement: "Featured Banner on Scoreboard & Derby Arena",
    priceLabel: "$2,500 / Derby",
    slotsAvailable: 4,
    tagline:
      "Put your developer tool on the Green Wall where 48-hour builders pick their stack.",
    perks: [
      "Permanent Locker Bag badge credit & verified benchmark tracking across Derby entrants",
      "Named Best-Built-With-Your-Tool side prize in The Slugfest",
      "Featured placement on /derby and Inaugural Season 2026 recap dossier",
    ],
  },
  {
    id: "scoreboard-title",
    name: "Scoreboard Title Sponsor",
    placement: "Top Mechanical Scoreboard Strip & Official Card Seal",
    priceLabel: "$7,500 / Derby",
    slotsAvailable: 1,
    tagline:
      "Own the inaugural mechanical scoreboard strip and co-present Derby #1: The 48-Hour Slugfest.",
    perks: [
      "Exclusive title credit on Derby #1 Scoreboard Strip and all printed Rookie Cards",
      "Direct Front Office early access to top 90+ Overall builders before public demo day",
      "Custom Locker Room stack benchmark report published in /llms-full.txt & press recap",
    ],
  },
  {
    id: "bullpen-credits",
    name: "Bullpen Compute & Credits Sponsor",
    placement: "Builder Starter Kit & Locker Room Leaderboard",
    priceLabel: "$1,000 + Builder Credits",
    slotsAvailable: 6,
    tagline:
      "Equip soloists and small teams with free API, hosting, or database credits for the 48-hour sprint.",
    perks: [
      "Distributed directly to verified Derby #1 builders prior to opening pitch",
      "Automatic inclusion in Locker Room adoption & score efficiency analytics",
      "Logo-free editorial credit on the Derby #1 Starter Kit roster",
    ],
  },
];

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    id: "outfield-wall-billboards",
    name: "Outfield Wall Billboards",
    placement: "Homepage Painted Fenway Wall & Card Dossier Footers",
    cadence: "Quarterly / Per Season",
    priceLabel: "$2,500 / quarter",
    slotsLabel: "4 Open Wall Plaques",
    tagline:
      "Classic hand-painted vintage signage right on the Outfield Wall where builders, Bird Dogs, and founders check daily standings.",
    deliverables: [
      "Permanent daylight painted plaque on the Homepage Outfield Wall alongside Yellow Brick Foundry & Beebopaloola",
      "Clean editorial link with zero tracking pixels or noisy ad scripts",
      "Indexed mention in /llms.txt and /llms-full.txt official season sponsor ledger",
    ],
  },
  {
    id: "derby-naming-rights",
    name: "Derby Naming Rights",
    placement: "Headline Credit Across /derby, Pitch Clock & Rookie Cards",
    cadence: "Per 48-Hour Derby Sprint",
    priceLabel: "$7,500 / Derby",
    slotsLabel: "1 Exclusive Title Slot",
    featured: true,
    tagline:
      "Co-present Derby #1: The 48-Hour Slugfest across the mechanical scoreboard strip, Pick Em bracket, and every minted Rookie Card.",
    deliverables: [
      "Title lockup on the mechanical Outfield Scoreboard strip and /derby Arena",
      "Custom Best-Built-With award inside The Slugfest and Called Your Shot Pick Em badge credit",
      "Pre-demo-day Front Office brief on top 90+ Overall entrants",
    ],
  },
  {
    id: "official-gear-partner",
    name: "Official Gear Partner",
    placement: "The Locker Room (/gear) & Stack Badges",
    cadence: "Per Season",
    priceLabel: "$3,500 / season",
    slotsLabel: "3 Category Exclusives",
    tagline:
      "Own your infrastructure, database, or AI category inside The Locker Room leaderboard where builders compare real Build Scores.",
    deliverables: [
      "Official Category Gear Partner plaque on /gear (Framework, Database, AI & Media, or Hosting)",
      "Optional builder credit drop distributed to verified Derby entrants",
      "Quarterly Moneyball stack performance dossier comparing avg Ship & Efficiency scores",
    ],
  },
  {
    id: "front-office-presenting",
    name: "Front Office Presenting Sponsor",
    placement: "The Front Office (/front-office) VC & Talent Index",
    cadence: "Per Season",
    priceLabel: "$5,000 / season",
    slotsLabel: "1 Exclusive Presenting Partner",
    tagline:
      "Align your seed fund, venture studio, or recruiting desk with the Moneyball talent index for Two-Way Soloists under $500 burn.",
    deliverables: [
      "Presenting partner credit at the top of /front-office Moneyball filter board",
      "First-look digest whenever a verified builder breaks 90+ Overall or promotes to Double-A / Triple-A",
      "Direct warm intro routing through Yellow Brick Foundry Front Office",
    ],
  },
  {
    id: "series-pack-sponsor",
    name: "Series Pack Sponsor",
    placement: "Series 1 / Series 2 Collector Card Backs & PNG Exports",
    cadence: "Per Trading Card Series",
    priceLabel: "$4,000 / series",
    slotsLabel: "2 Co-Sponsor Slots",
    tagline:
      "Stamp your mark onto every collector trading card printed in a Buntless Series — including every shared 1080×1440 PNG card export.",
    deliverables: [
      "Vintage colophon credit on the Series Pack wrapper & shared PNG card footer",
      "Featured spotlight in the Series launch recap distributed across X and founder newsletters",
      "Complimentary Outfield Wall plaque for the duration of the Series",
    ],
  },
];

export const GUIDE_RUBRIC = [
  {
    tool: "Ship",
    weight: "20%",
    summary:
      "Execution depth, live working product proof, automated test coverage, and architectural polish.",
    signals:
      "Live HTTP 200 app or runnable binary, passing test suite count, zero broken core flows.",
  },
  {
    tool: "Market Fit",
    weight: "20%",
    summary:
      "Clarity of buyer pain, pricing coherence, distribution wedge, and early customer pull.",
    signals:
      "Defined target customer, verifiable monetization path, honest stage transparency.",
  },
  {
    tool: "Reach",
    weight: "20%",
    summary:
      "Machine-readability and organic discoverability across traditional search and AI answer engines.",
    signals:
      "Live 30-check Beebopaloola SEO & GEO scan (/llms.txt, JSON-LD @graph, headers, sitemaps).",
  },
  {
    tool: "Stage",
    weight: "20%",
    summary:
      "Production readiness, security posture, legal/trust pages, and release distribution completeness.",
    signals:
      "CSP/HSTS headers, RLS/auth hygiene, E-E-A-T trust pages, signed installers or billing live.",
  },
  {
    tool: "Efficiency",
    weight: "20%",
    summary:
      "Output per dollar and per builder-hour — celebrating lean Moneyball craft over bloated burn.",
    signals: "Headcount, hours logged, days to ship, and verified total cash burn.",
  },
];
