import { DERBY_RULES, GUIDE_RUBRIC, SERIES_1_CARDS } from "./cards";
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
  STUDIO_NAME,
} from "./site";

export function generateLlmsTxt(): string {
  const base = getSiteUrl();
  const cardLines = SERIES_1_CARDS.map(
    (c) =>
      `- [${c.name} (Card #${c.cardNumber})](${canonicalUrl(`/cards/${c.slug}`)}): ${c.category} by ${c.builder} (${c.studio}) — Overall ${c.grades.overall}/100 (Ship ${c.grades.ship}, Fit ${c.grades.marketFit}, Reach ${c.grades.reach}, Stage ${c.grades.stage}, Efficiency ${c.grades.efficiency}), Burn ${c.telemetry.burnDisplay}.`
  ).join("\n");

  return `# ${SITE_NAME} — ${SITE_TAGLINE}

> Built by ${STUDIO_NAME}. ${SITE_NAME} is a daylight vintage-ballpark verified startup and builder ranking league featuring flippable 5-Tool collector trading cards, live 30-check SEO & GEO auditing via Beebopaloola, 48-hour timed build sprints (${DERBY_NAME}), a dynamic Locker Room dev-tool leaderboard, and the Front Office Moneyball VC discovery index.

## Core League Pages

- [Outfield Scoreboard (Home)](${base}): Series 1 Founding Cards, live Pitch Clock countdown, and sortable League Leaders table.
- [Submit a Build & Live Grader](${canonicalUrl("/submit")}): Run a live 30-check SEO & GEO scan via Beebopaloola and preview an instant Rookie Card.
- [The Slugfest Arena (/derby)](${canonicalUrl("/derby")}): ${DERBY_NAME} rules, 48-hour sprint format, sponsor ballpark tiers, and registration waitlist.
- [The Locker Room (/gear)](${canonicalUrl("/gear")}): Dynamic dev-tool leaderboard ranking frameworks, databases, and AI tools by average Build Score.
- [The Front Office (/front-office)](${canonicalUrl("/front-office")}): Moneyball VC and talent-hunter filter index (Two-Way Builders, Solo Founders, Under $500 Burn, 90+ Overall, Open to Seed/Acquisition).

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
- Category: ${c.category} (${c.platformType})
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

  const ruleLines = DERBY_RULES.map(
    (r) => `${r.number}. **${r.title}**: ${r.description}`
  ).join("\n");

  return `${generateLlmsTxt()}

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

## ${DERBY_NAME} (${SEASON_LABEL})

Target Opening Pitch: ${DERBY_TARGET_ISO}

${ruleLines}

---

## Public API & Agent Endpoints

- \`POST ${canonicalUrl("/api/grade-site")}\`: Proxies live 30-check SEO & GEO auditing through https://beebopaloola.com/api/public/rate-site and returns normalized pillars, checks, and Rookie Card grade estimates.
- \`POST ${canonicalUrl("/api/submissions")}\`: Validates and queues a builder's Rookie Card submission for Front Office verification.
- \`POST ${canonicalUrl("/api/derby-waitlist")}\`: Registers a builder or sponsor for ${DERBY_NAME}.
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
- **Category**: ${card.category} (${card.platformType})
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
