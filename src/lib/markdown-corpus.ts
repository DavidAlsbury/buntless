import {
  DERBY_RULES,
  FARM_TIERS,
  GUIDE_RUBRIC,
  LEAGUE_DIVISIONS,
  REGIONAL_CONFERENCES,
  SERIES_1_CARDS,
  SPONSOR_PACKAGES,
} from "./cards";
import { computeLockerRoomStats } from "./scoring";
import {
  canonicalUrl,
  CONTACT_EMAIL,
  DERBY_NAME,
  DERBY_TARGET_ISO,
  getSiteUrl,
  SEASON_LABEL,
  SITE_NAME,
  SITE_TAGLINE,
  SPONSOR_BOOKING_URL,
  STUDIO_NAME,
} from "./site";

export function generateLlmsTxt(): string {
  const base = getSiteUrl();
  const cardLines = SERIES_1_CARDS.map(
    (c) =>
      `- [${c.name} (Card #${c.cardNumber})](${canonicalUrl(`/cards/${c.slug}`)}): ${c.farmTier} | ${c.division} | ${c.conference} Conference (${c.hometown}) — Overall ${c.grades.overall}/100 (Ship ${c.grades.ship}, Fit ${c.grades.marketFit}, Reach ${c.grades.reach}, Stage ${c.grades.stage}, Efficiency ${c.grades.efficiency}), Burn ${c.telemetry.burnDisplay}.`
  ).join("\n");

  return `# ${SITE_NAME} — ${SITE_TAGLINE}

> Built by ${STUDIO_NAME}. ${SITE_NAME} is a daylight vintage-ballpark verified startup and builder ranking league featuring a 5-tier Farm System (${FARM_TIERS.join(", ")}), 6 Divisions, 5 Regional Conferences, flippable 5-Tool collector trading cards, The Bleachers reactions & banter, live 30-check SEO & GEO auditing via Beebopaloola, 48-hour timed build sprints (${DERBY_NAME}) with free play-money Called Your Shot Pick Em, a dynamic Locker Room dev-tool leaderboard, the Front Office Moneyball VC discovery index, and Outfield Wall sponsorships.

## Core League Pages

- [Outfield Scoreboard (Home)](${base}): Series 1 Founding Cards, Outfield Wall sponsor strip, live Pitch Clock countdown, and filterable/sortable League Leaders table.
- [Submit a Build & Live Grader](${canonicalUrl("/submit")}): Run a live 30-check SEO & GEO scan via Beebopaloola and preview an instant Rookie Card.
- [The Slugfest Arena (/derby)](${canonicalUrl("/derby")}): ${DERBY_NAME} rules, free play-money Called Your Shot Pick Em bracket, sponsor ballpark tiers, and registration waitlist.
- [The Locker Room (/gear)](${canonicalUrl("/gear")}): Dynamic dev-tool leaderboard ranking frameworks, databases, and AI tools by average Build Score.
- [The Front Office (/front-office)](${canonicalUrl("/front-office")}): Moneyball VC and talent-hunter filter index with Farm Tier, Division, Conference, and burn filters.
- [Own the Outfield Wall (/sponsors)](${canonicalUrl("/sponsors")}): Sponsorship tiers (Outfield Wall Billboards, Derby Naming Rights, Official Gear Partner, Front Office Presenting Sponsor, Series Pack Sponsor) with direct booking calendar (${SPONSOR_BOOKING_URL}).

## Series 1 Founding Cards (${SEASON_LABEL})

${cardLines}

## Trust, Legal & Machine Interfaces

- [Full League Context Corpus](/llms-full.txt): ${canonicalUrl("/llms-full.txt")}
- [WebMCP Agent Discovery](/.well-known/webmcp.json): ${canonicalUrl("/.well-known/webmcp.json")}
- [About ${SITE_NAME}](${canonicalUrl("/about")})
- [Contact Front Office](${canonicalUrl("/contact")}) — ${CONTACT_EMAIL}
- [Privacy Policy](${canonicalUrl("/privacy")})
- [Terms of Use](${canonicalUrl("/terms")})
`;
}

export function generateLlmsFullTxt(): string {
  const lockerStats = computeLockerRoomStats(SERIES_1_CARDS);

  const rubricSection = GUIDE_RUBRIC.map(
    (r) => `- **${r.tool} (${r.weight})**: ${r.summary} Signals: ${r.signals}`
  ).join("\n");

  const cardSections = SERIES_1_CARDS.map(
    (c) => `### Card #${c.cardNumber} — ${c.name}
- Canonical Dossier: ${canonicalUrl(`/cards/${c.slug}`)}
- Live URL: ${c.liveUrl ?? "Native macOS Desktop Application"}
- Builder & Studio: ${c.builder} (${c.archetype}), ${c.studio}
- Farm System Tier: ${c.farmTier}
- Division: ${c.division}
- Conference & Hometown: ${c.conference} Conference (${c.hometown})
- 5-Tool Grades (0-100): Overall ${c.grades.overall} | Ship ${c.grades.ship} | Market Fit ${c.grades.marketFit} | Reach ${c.grades.reach} | Stage ${c.grades.stage} | Efficiency ${c.grades.efficiency}
- Verified Box Score: Team ${c.telemetry.teamSize} | Days ${c.telemetry.daysToShip} | Hours ${c.telemetry.hoursLogged} | Burn ${c.telemetry.burnDisplay} | Tests ${c.telemetry.testsSummary}${c.telemetry.seoScore !== null ? ` | SEO ${c.telemetry.seoScore}/100 | GEO ${c.telemetry.geoScore}/100` : ""}
- The Locker Bag: ${c.lockerBag.join(", ")}
- AI Evaluator Summary: ${c.evaluatorSummary}
- Honest Watch Item / Bear Case: ${c.bearCase}
- Front Office Status: ${c.frontOffice.availabilityLabel}`
  ).join("\n\n");

  const gearLines = lockerStats
    .map(
      (g) =>
        `- ${g.tool} (${g.category}): Avg Overall ${g.avgOverall}, Avg Ship ${g.avgShip}, Avg Efficiency ${g.avgEfficiency}, Cards: ${g.cardCount} (Top: ${g.topCardName})`
    )
    .join("\n");

  const sponsorLines = SPONSOR_PACKAGES.map(
    (s) => `- **${s.name}** (${s.priceLabel}, ${s.slotsLabel}): ${s.tagline}`
  ).join("\n");

  const ruleLines = DERBY_RULES.map(
    (r) => `${r.number}. **${r.title}**: ${r.description}`
  ).join("\n");

  return `${generateLlmsTxt()}

---

## Farm System, Divisions & Regional Conferences

- **5-Tier Farm System**: ${FARM_TIERS.join(" → ")} (Rookie Ball in cream cardstock, Single-A in classic green, Double-A in silver foil, Triple-A in brushed gold foil, The Bigs in diamond holo).
- **6 League Divisions**: ${LEAGUE_DIVISIONS.join(" | ")}
- **5 Regional Conferences**: ${REGIONAL_CONFERENCES.join(" | ")}

---

## 0-100 5-Tool Grading Rubric

Every Buntless card is scored 0 to 100 across five equally weighted tools and averaged into the official Overall Grade. No pay-to-play boosts, no fabricated startups, and every card prints an honest Bear Case watch list.

${rubricSection}

---

## Verified Series 1 Founding Roster — Full Dossiers

${cardSections}

---

## The Locker Room — Dynamic Stack Leaderboard

${gearLines}

---

## Own the Outfield Wall — Official Sponsorship Tiers (${canonicalUrl("/sponsors")})

Direct Booking Calendar: ${SPONSOR_BOOKING_URL}

${sponsorLines}

---

## ${DERBY_NAME} (${SEASON_LABEL})

Target Opening Pitch: ${DERBY_TARGET_ISO}
Includes free play-money Called Your Shot Pick Em bracket (zero real-money betting).

${ruleLines}

---

## Public API & Agent Endpoints

- \`POST ${canonicalUrl("/api/grade-site")}\`: Proxies live 30-check SEO & GEO auditing through https://beebopaloola.com/api/public/rate-site.
- \`POST ${canonicalUrl("/api/submissions")}\`: Validates and queues a builder's Rookie Card submission for Front Office verification.
- \`POST ${canonicalUrl("/api/bleachers")}\`: Validates Bleachers reactions (Moonshot, Heat, Gold Glove, Error) and banter comments on Card Dossiers.
- \`POST ${canonicalUrl("/api/pick-em")}\`: Validates free play-money Called Your Shot Top 3 Derby #1 bracket predictions.
- \`POST ${canonicalUrl("/api/derby-waitlist")}\`: Registers a builder, sponsor, or scout for ${DERBY_NAME}.
- \`GET ${canonicalUrl("/.well-known/webmcp.json")}\`: Machine-readable WebMCP tool discovery manifest.
`;
}

export function generateRouteMarkdown(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean.startsWith("/cards/")) {
    const slug = clean.slice("/cards/".length);
    const card = SERIES_1_CARDS.find((c) => c.slug === slug);
    if (card) {
      return `# ${card.name} — Buntless Card #${card.cardNumber}

> ${card.tagline}

- **Dossier URL**: ${canonicalUrl(`/cards/${card.slug}`)}
- **Builder**: ${card.builder} (${card.archetype}) — ${card.studio}
- **Farm System Tier**: ${card.farmTier}
- **Division**: ${card.division}
- **Conference**: ${card.conference} Conference (${card.hometown})
- **Live URL**: ${card.liveUrl ?? "Native macOS App"}
- **Overall Grade**: ${card.grades.overall}/100
- **5-Tool Breakdown**: Ship ${card.grades.ship} | Market Fit ${card.grades.marketFit} | Reach ${card.grades.reach} | Stage ${card.grades.stage} | Efficiency ${card.grades.efficiency}
- **Verified Box Score**: Team ${card.telemetry.teamSize}, ${card.telemetry.daysToShip} days, ${card.telemetry.hoursLogged} hours, Burn ${card.telemetry.burnDisplay}, Tests ${card.telemetry.testsSummary}
- **The Locker Bag**: ${card.lockerBag.join(", ")}

## AI Evaluator Report
${card.evaluatorSummary}

## Verified Strengths
${card.strengths.map((s) => `- ${s}`).join("\n")}

## Honest Watch Items (Bear Case)
${card.watchItems.map((w) => `- ${w}`).join("\n")}

**Bear Case Summary:** ${card.bearCase}
`;
    }
  }
  return generateLlmsTxt();
}
