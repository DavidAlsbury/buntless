import { NextResponse } from "next/server";
import { canonicalUrl, getSiteUrl, SITE_NAME, STUDIO_NAME } from "@/lib/site";

export async function GET() {
  const siteUrl = getSiteUrl();
  const manifest = {
    schema_version: "1.0",
    name: SITE_NAME,
    publisher: STUDIO_NAME,
    description:
      "Buntless verified startup & builder ranking league — public machine-readable endpoints for live 30-check SEO/GEO grading, Series 1 Founding Cards, The Bleachers reactions, Called Your Shot Pick Em, and Derby #1 registration.",
    homepage: siteUrl,
    llms_txt: canonicalUrl("/llms.txt"),
    llms_full_txt: canonicalUrl("/llms-full.txt"),
    sponsors_page: canonicalUrl("/sponsors"),
    markdown_negotiation: true,
    tools: [
      {
        name: "grade_site",
        description:
          "Run a live 30-check SEO & GEO scan via Beebopaloola and compute a Buntless Rookie Card grade preview.",
        method: "POST",
        endpoint: canonicalUrl("/api/grade-site"),
        input_schema: {
          type: "object",
          required: ["url"],
          properties: {
            url: {
              type: "string",
              description: "Public https:// URL of the product to grade.",
            },
          },
        },
      },
      {
        name: "submit_rookie_card",
        description:
          "Submit a verified project build with Locker Bag stack and telemetry into the Buntless Front Office review queue.",
        method: "POST",
        endpoint: canonicalUrl("/api/submissions"),
      },
      {
        name: "post_bleachers_reaction",
        description:
          "Submit a verified reaction (moonshot, heat, gold_glove, error) or banter comment on a Series 1 Card Dossier.",
        method: "POST",
        endpoint: canonicalUrl("/api/bleachers"),
      },
      {
        name: "lock_called_your_shot_bracket",
        description:
          "Lock a free play-money Top 3 Derby #1 prediction bracket (zero real-money betting).",
        method: "POST",
        endpoint: canonicalUrl("/api/pick-em"),
      },
      {
        name: "register_derby_waitlist",
        description:
          "Reserve a builder or sponsor slot for Derby #1: The 48-Hour Slugfest.",
        method: "POST",
        endpoint: canonicalUrl("/api/derby-waitlist"),
      },
    ],
  };

  return NextResponse.json(manifest, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
