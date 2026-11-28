import { NextResponse } from "next/server";
import { canonicalUrl, getSiteUrl, SITE_NAME, STUDIO_NAME } from "@/lib/site";

export async function GET() {
  const siteUrl = getSiteUrl();
  const manifest = {
    schema_version: "1.0",
    name: SITE_NAME,
    publisher: STUDIO_NAME,
    description:
      "Buntless verified startup & builder ranking league — public machine-readable endpoints for live 30-check SEO/GEO grading, Series 1 Founding Cards (#001–#005), Player Career Cards, Bird Dogs nominations, Coaching Staff, Owner's Box, The Bleachers, and Called Your Shot Pick Em.",
    homepage: siteUrl,
    llms_txt: canonicalUrl("/llms.txt"),
    llms_full_txt: canonicalUrl("/llms-full.txt"),
    players_page: canonicalUrl("/players"),
    bird_dogs_page: canonicalUrl("/bird-dogs"),
    coaches_page: canonicalUrl("/coaches"),
    owners_box_page: canonicalUrl("/owners-box"),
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
        name: "nominate_bird_dog_build",
        description:
          "Nominate a sleeper build as a Human Bird Dog to draft an Unclaimed Rookie Card.",
        method: "POST",
        endpoint: canonicalUrl("/api/bird-dogs/nominate"),
      },
      {
        name: "apply_coaching_staff",
        description:
          "Apply to join the Buntless Coaching Staff as Hitting, Pitching, Third Base, Bench, or Sponsor Guest Pitching Coach.",
        method: "POST",
        endpoint: canonicalUrl("/api/coaches/apply"),
      },
      {
        name: "apply_owners_box",
        description:
          "Submit a Franchise or VIP Skybox application for The Owner's Box.",
        method: "POST",
        endpoint: canonicalUrl("/api/owners-box/apply"),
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
