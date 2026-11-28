export const SITE_NAME = "Buntless";
export const SITE_TAGLINE = "The Verified Builder & Startup Ranking League";
export const STUDIO_NAME = "Yellow Brick Foundry";
export const SEASON_LABEL = "Inaugural Season 2026";
export const DERBY_NAME = "Derby #1: The 48-Hour Slugfest";
export const DERBY_TARGET_ISO = "2026-12-18T18:00:00Z";
export const CONTACT_EMAIL = "frontoffice@buntless.com";
export const SPONSOR_BOOKING_URL =
  "https://calendar.app.google/xg5xigjLiMGcQn2X9";
export const BEEBOPALOOLA_PRICING_URL = "https://beebopaloola.com/pricing";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const withProto = vercelProd.startsWith("http")
      ? vercelProd
      : `https://${vercelProd}`;
    return withProto.replace(/\/+$/, "");
  }
  return "https://buntless.com";
}

export function canonicalUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") {
    return base;
  }
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${normalized.replace(/\/+$/, "")}`;
}
