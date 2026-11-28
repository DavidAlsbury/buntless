import { SERIES_1_CARDS } from "./cards";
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
import type { TradingCard } from "./types";

export function buildOrganizationNodes() {
  const siteUrl = getSiteUrl();
  return [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      alternateName: `${SITE_NAME} by ${STUDIO_NAME}`,
      url: siteUrl,
      logo: `${siteUrl}/opengraph-image`,
      email: CONTACT_EMAIL,
      parentOrganization: {
        "@type": "Organization",
        name: STUDIO_NAME,
        url: "https://yellowbrickfoundry.com",
      },
      sameAs: [
        "https://yellowbrickfoundry.com",
        "https://beebopaloola.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: `${SITE_NAME} — ${SITE_TAGLINE}`,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#webapp`,
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      creator: { "@id": `${siteUrl}/#organization` },
      description:
        "Vintage-ballpark verified startup and builder ranking league featuring flippable 5-Tool trading cards, 48-hour build sprints, Locker Room stack leaderboards, and Front Office VC discovery.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];
}

export function buildPageGraph(options: {
  pathname: string;
  title: string;
  description: string;
  extraNodes?: Record<string, unknown>[];
}) {
  const siteUrl = getSiteUrl();
  const url = canonicalUrl(options.pathname);
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildOrganizationNodes(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: options.title,
        description: options.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
      },
      ...(options.extraNodes ?? []),
    ],
  };
}

export function buildHomeGraph() {
  const siteUrl = getSiteUrl();
  return buildPageGraph({
    pathname: "/",
    title: `${SITE_NAME} — Verified Startup & Builder Ranking League`,
    description:
      "Vintage-ballpark verified startup and builder ranking league with flippable 5-Tool collector cards, live 30-check SEO & GEO grades, 48-hour build sprints, and Moneyball VC discovery.",
    extraNodes: [
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#series-1-roster`,
        name: "Buntless Series 1 Founding Cards",
        numberOfItems: SERIES_1_CARDS.length,
        itemListElement: SERIES_1_CARDS.map((card, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${card.name} (#${card.cardNumber})`,
          url: canonicalUrl(`/cards/${card.slug}`),
        })),
      },
    ],
  });
}

export function buildCardGraph(card: TradingCard) {
  const url = canonicalUrl(`/cards/${card.slug}`);
  return buildPageGraph({
    pathname: `/cards/${card.slug}`,
    title: `${card.name} (#${card.cardNumber}) — Buntless Verified Card Dossier`,
    description: `${card.name} by ${card.builder}: Overall ${card.grades.overall}/100 (Ship ${card.grades.ship}, Market Fit ${card.grades.marketFit}, Reach ${card.grades.reach}, Stage ${card.grades.stage}, Efficiency ${card.grades.efficiency}).`,
    extraNodes: [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: card.name,
        description: card.evaluatorSummary,
        applicationCategory: card.category,
        operatingSystem:
          card.platformType === "Native macOS App" ? "macOS" : "Web",
        url: card.liveUrl ?? url,
        author: {
          "@type": "Person",
          name: card.builder,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: card.grades.overall,
          bestRating: 100,
          worstRating: 0,
          ratingCount: 5,
        },
      },
    ],
  });
}

export function buildDerbyGraph() {
  const url = canonicalUrl("/derby");
  return buildPageGraph({
    pathname: "/derby",
    title: `${DERBY_NAME} — Buntless Timed Build Arena`,
    description:
      "Compete in 48-hour live production build sprints on the Pitch Clock. Verified URLs, disclosed Locker Bags, automated 30-check SEO/GEO grading, and permanent Rookie Cards.",
    extraNodes: [
      {
        "@type": "Event",
        "@id": `${url}#derby-1`,
        name: `${DERBY_NAME} (${SEASON_LABEL})`,
        startDate: DERBY_TARGET_ISO,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "VirtualLocation",
          url,
        },
        organizer: {
          "@id": `${getSiteUrl()}/#organization`,
        },
      },
    ],
  });
}

export function buildGearGraph() {
  const url = canonicalUrl("/gear");
  const stats = computeLockerRoomStats(SERIES_1_CARDS);
  return buildPageGraph({
    pathname: "/gear",
    title: "The Locker Room — Verified Dev-Tool & Stack Leaderboard | Buntless",
    description:
      "League-wide dev-tool leaderboard computed dynamically from verified Buntless cards, ranking frameworks, databases, and AI tools by average Build Score.",
    extraNodes: [
      {
        "@type": "Dataset",
        "@id": `${url}#locker-dataset`,
        name: "Buntless Locker Room Dev-Tool Build Score Index",
        description:
          "Aggregate 5-Tool Build Scores across verified frameworks, databases, AI APIs, and native SDKs.",
        variableMeasured: [
          "Average Overall Build Score",
          "Average Ship Score",
          "Average Efficiency Score",
          "Verified Card Count",
        ],
        keywords: stats.slice(0, 8).map((s) => s.tool),
      },
    ],
  });
}
