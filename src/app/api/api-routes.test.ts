import { afterEach, describe, expect, it, vi } from "vitest";
import {
  mapBeebopaloolaResponse,
  normalizeTargetUrl,
  POST as gradeSitePost,
} from "./grade-site/route";
import { POST as submissionsPost } from "./submissions/route";
import { POST as derbyWaitlistPost } from "./derby-waitlist/route";
import { POST as bleachersPost } from "./bleachers/route";
import { POST as pickEmPost } from "./pick-em/route";
import { POST as birdDogNominatePost } from "./bird-dogs/nominate/route";
import { POST as coachesApplyPost } from "./coaches/apply/route";
import { POST as ownersBoxApplyPost } from "./owners-box/apply/route";
import { GET as llmsTxtGet } from "@/app/llms.txt/route";
import { GET as llmsFullTxtGet } from "@/app/llms-full.txt/route";
import { GET as webMcpGet } from "@/app/.well-known/webmcp.json/route";
import sitemap from "@/app/sitemap";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("/api/grade-site", () => {
  it("normalizes valid public URLs and blocks private/localhost targets", () => {
    expect(normalizeTargetUrl("beebopaloola.com")).toBe(
      "https://beebopaloola.com/"
    );
    expect(normalizeTargetUrl("http://localhost:3000")).toBeNull();
    expect(normalizeTargetUrl("http://127.0.0.1/admin")).toBeNull();
    expect(normalizeTargetUrl("javascript:alert(1)")).toBeNull();
  });

  it("proxies live Beebopaloola responses cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          scanned_url: "https://beebopaloola.com/",
          final_url: "https://beebopaloola.com/",
          seo_score: 100,
          geo_score: 100,
          overall_score: 100,
          total_checks: 30,
          pass_count: 30,
          warn_count: 0,
          fail_count: 0,
          pillars: [],
          checks: [],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const req = new Request("https://buntless.com/api/grade-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "https://beebopaloola.com" }),
    });
    const res = await gradeSitePost(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as ReturnType<
      typeof mapBeebopaloolaResponse
    >;
    expect(data.ok).toBe(true);
    expect(data.seoScore).toBe(100);
    expect(data.geoScore).toBe(100);
  });
});

describe("/api/submissions", () => {
  it("queues a valid submission with Funding Status and returns Rookie Card preview", async () => {
    const req = new Request("https://buntless.com/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectName: "Dugout Metrics",
        builderName: "Jordan Lee",
        liveUrl: "https://example.com",
        category: "AI Agents and Dev Tools",
        tagline: "Zero-config build telemetry for small engineering teams.",
        fundingStatus: "Ramen-Only",
        outsideCapitalRaised: "$0",
        openTo: ["Open to Funding", "Seeking Co-Founder"],
        stackTools: ["Next.js 16", "Vercel", "Gemini"],
        teamSize: 1,
        daysToShip: 4,
        hoursLogged: 36,
        burnUsd: 15,
      }),
    });
    const res = await submissionsPost(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      ok: boolean;
      queueId: string;
      draft: {
        fundingStatus: string;
        outsideCapitalRaised: string;
        openTo: string[];
      };
    };
    expect(data.ok).toBe(true);
    expect(data.queueId).toMatch(/^BTL-2026-\d{4}$/);
    expect(data.draft.fundingStatus).toBe("Ramen-Only");
    expect(data.draft.outsideCapitalRaised).toBe("$0");
    expect(data.draft.openTo).toEqual(["Open to Funding", "Seeking Co-Founder"]);
  });
});

describe("/api/bleachers", () => {
  it("accepts valid reactions and comments on Card #005 Buntless", async () => {
    const reactRes = await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "react",
          cardSlug: "buntless",
          reaction: "moonshot",
        }),
      })
    );
    expect(reactRes.status).toBe(200);

    const commentRes = await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          cardSlug: "buntless",
          author: "Taylor Brooks",
          reaction: "gold_glove",
          body: "Grading itself honestly in Single-A sets the right standard.",
        }),
      })
    );
    expect(commentRes.status).toBe(201);
  });
});

describe("/api/pick-em", () => {
  it("validates 3 distinct free play-money Derby #1 picks including Card #005", async () => {
    const validRes = await pickEmPost(
      new Request("https://buntless.com/api/pick-em", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictorName: "@south_birddog",
          picks: ["beebopaloola", "buntless", "derby-1-wildcard-rookie"],
        }),
      })
    );
    expect(validRes.status).toBe(201);
    const data = (await validRes.json()) as {
      ok: boolean;
      ticketId: string;
      realMoneyWagering: boolean;
    };
    expect(data.ok).toBe(true);
    expect(data.ticketId).toMatch(/^CYS-2026-\d{4}$/);
    expect(data.realMoneyWagering).toBe(false);
  });
});

describe("/api/bird-dogs/nominate", () => {
  it("validates and queues a sleeper build nomination for an Unclaimed Rookie Card", async () => {
    const res = await birdDogNominatePost(
      new Request("https://buntless.com/api/bird-dogs/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birdDogHandle: "mckinney_birddog",
          projectName: "FastShip CLI",
          liveUrl: "https://example.com",
          division: "AI Agents and Dev Tools",
          whySleeper:
            "Zero-dependency deployment tool shipping solo with full automated tests.",
        }),
      })
    );
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      ok: boolean;
      nominationId: string;
      birdDogHandle: string;
    };
    expect(data.ok).toBe(true);
    expect(data.nominationId).toMatch(/^BDG-2026-\d{4}$/);
    expect(data.birdDogHandle).toBe("@mckinney_birddog");

    const badRes = await birdDogNominatePost(
      new Request("https://buntless.com/api/bird-dogs/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birdDogHandle: "x",
          projectName: "No",
          liveUrl: "http://localhost:3000",
          whySleeper: "short",
        }),
      })
    );
    expect(badRes.status).toBe(400);
  });
});

describe("/api/coaches/apply", () => {
  it("validates coaching roles and queues Coaching Staff applications", async () => {
    const res = await coachesApplyPost(
      new Request("https://buntless.com/api/coaches/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Morgan Ellis",
          email: "morgan@example.com",
          role: "Pitching Coach",
          proofUrl: "https://example.com",
          bio: "Built production PostgreSQL RLS and Next.js systems for 12 years.",
        }),
      })
    );
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; applicationId: string };
    expect(data.ok).toBe(true);
    expect(data.applicationId).toMatch(/^CCH-2026-\d{4}$/);

    const badRole = await coachesApplyPost(
      new Request("https://buntless.com/api/coaches/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Morgan Ellis",
          email: "morgan@example.com",
          role: "Invalid Coach Role",
          bio: "Enough characters for bio validation check.",
        }),
      })
    );
    expect(badRole.status).toBe(400);
  });
});

describe("/api/owners-box/apply", () => {
  it("validates and queues Franchise & Owner's Box applications", async () => {
    const res = await ownersBoxApplyPost(
      new Request("https://buntless.com/api/owners-box/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          franchiseName: "Red River Seed",
          principalName: "Alex Carter",
          email: "alex@example.com",
          focusDivision: "Enterprise and B2B SaaS",
          grantTier: "Walk-Off Grant ($2.5k–$10k)",
          thesis:
            "Backing solo Two-Way founders with verified sub-$500 burn and 90+ Overall scores.",
        }),
      })
    );
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; applicationId: string };
    expect(data.ok).toBe(true);
    expect(data.applicationId).toMatch(/^OWN-2026-\d{4}$/);

    const badEmail = await ownersBoxApplyPost(
      new Request("https://buntless.com/api/owners-box/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          franchiseName: "Bad",
          principalName: "No",
          email: "not-an-email",
          thesis: "too short",
        }),
      })
    );
    expect(badEmail.status).toBe(400);
  });
});

describe("/api/derby-waitlist", () => {
  it("registers a valid builder pass for Derby #1", async () => {
    const res = await derbyWaitlistPost(
      new Request("https://buntless.com/api/derby-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Casey Morgan",
          email: "casey@example.com",
          role: "builder",
          stack: "Next.js 16, Supabase RLS",
        }),
      })
    );
    expect(res.status).toBe(201);
  });
});

describe("Phase 3 Discovery — Sitemap, llms.txt, llms-full.txt & WebMCP", () => {
  it("wires Card #005, /players, /bird-dogs, /coaches, /owners-box, and 4-Agent Crew", async () => {
    const llms = await llmsTxtGet();
    expect(llms.status).toBe(200);
    const llmsBody = await llms.text();
    for (const needle of [
      "/cards/buntless",
      "/players",
      "/players/david-alsbury",
      "/bird-dogs",
      "/coaches",
      "/owners-box",
      "/sponsors",
    ]) {
      expect(llmsBody).toContain(needle);
    }

    const full = await llmsFullTxtGet();
    expect(full.status).toBe(200);
    const fullBody = await full.text();
    expect(fullBody).toContain("The Umpire Agent");
    expect(fullBody).toContain("The Booth Announcer Agent");
    expect(fullBody).toContain("The Front Office Agent");
    expect(fullBody).toContain("The GM Agent");
    expect(fullBody).toContain("Franchise Pennant Standings");

    const urls = sitemap().map((e) => e.url);
    for (const suffix of [
      "/cards/buntless",
      "/players",
      "/players/david-alsbury",
      "/bird-dogs",
      "/coaches",
      "/owners-box",
      "/sponsors",
    ]) {
      expect(urls.some((u) => u.endsWith(suffix))).toBe(true);
    }

    const mcp = await webMcpGet();
    expect(mcp.status).toBe(200);
    const mcpJson = (await mcp.json()) as { tools: Array<{ name: string }> };
    const toolNames = mcpJson.tools.map((t) => t.name);
    expect(toolNames).toContain("nominate_bird_dog_build");
    expect(toolNames).toContain("apply_coaching_staff");
    expect(toolNames).toContain("apply_owners_box");
  });
});
