import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BeebopaloolaFixCallout } from "./BeebopaloolaFixCallout";
import { shouldShowBeebopaloolaFixCta } from "@/lib/scoring";

describe("BeebopaloolaFixCallout smart CTA", () => {
  it("evaluates the <90 threshold accurately across SEO, GEO, and null scores", () => {
    expect(shouldShowBeebopaloolaFixCta(89, 100)).toBe(true);
    expect(shouldShowBeebopaloolaFixCta(100, 89)).toBe(true);
    expect(shouldShowBeebopaloolaFixCta(72, 64)).toBe(true);
    expect(shouldShowBeebopaloolaFixCta(0, 0)).toBe(true);

    expect(shouldShowBeebopaloolaFixCta(90, 90)).toBe(false);
    expect(shouldShowBeebopaloolaFixCta(95, 92)).toBe(false);
    expect(shouldShowBeebopaloolaFixCta(100, 100)).toBe(false);
    expect(shouldShowBeebopaloolaFixCta(null, null)).toBe(false);
    expect(shouldShowBeebopaloolaFixCta(undefined, 80)).toBe(false);
  });

  it("renders the /submit callout with exact scores and both new-tab CTAs when below 90", () => {
    const html = renderToStaticMarkup(
      React.createElement(BeebopaloolaFixCallout, {
        seoScore: 78,
        geoScore: 62,
        variant: "submit",
      })
    );

    expect(html).toContain("Need a Call-Up on Reach?");
    expect(html).toContain("78/100 SEO");
    expect(html).toContain("62/100 GEO");
    expect(html).toContain("Fix My Score on Beebopaloola");
    expect(html).toContain("https://beebopaloola.com/pricing");
    expect(html).toContain("Book a 15-Min Walkthrough");
    expect(html).toContain("https://calendar.app.google/xg5xigjLiMGcQn2X9");
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("min-h-[44px]");
  });

  it("renders the /cards/[slug] dossier callout when either SEO or GEO is below 90", () => {
    const html = renderToStaticMarkup(
      React.createElement(BeebopaloolaFixCallout, {
        seoScore: 94,
        geoScore: 84,
        variant: "dossier",
      })
    );

    expect(html).toContain("Fix Your Score with Beebopaloola");
    expect(html).toContain("94/100 SEO");
    expect(html).toContain("84/100 GEO");
    expect(html).toContain("https://beebopaloola.com/pricing");
    expect(html).toContain("https://calendar.app.google/xg5xigjLiMGcQn2X9");
  });

  it("stays completely hidden when both SEO and GEO are 90 or higher", () => {
    const atNinety = renderToStaticMarkup(
      React.createElement(BeebopaloolaFixCallout, {
        seoScore: 90,
        geoScore: 90,
        variant: "submit",
      })
    );
    const atHundred = renderToStaticMarkup(
      React.createElement(BeebopaloolaFixCallout, {
        seoScore: 100,
        geoScore: 100,
        variant: "dossier",
      })
    );
    const nativeNull = renderToStaticMarkup(
      React.createElement(BeebopaloolaFixCallout, {
        seoScore: null,
        geoScore: null,
        variant: "dossier",
      })
    );

    expect(atNinety).toBe("");
    expect(atHundred).toBe("");
    expect(nativeNull).toBe("");
  });
});
