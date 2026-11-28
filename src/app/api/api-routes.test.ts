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
    expect(normalizeTargetUrl("https://yellowbrickfoundry.com/about")).toBe(
      "https://yellowbrickfoundry.com/about"
    );
    expect(normalizeTargetUrl("http://localhost:3000")).toBeNull();
    expect(normalizeTargetUrl("http://127.0.0.1/admin")).toBeNull();
    expect(normalizeTargetUrl("http://192.168.1.10")).toBeNull();
    expect(normalizeTargetUrl("javascript:alert(1)")).toBeNull();
  });

  it("rejects invalid URL payloads with HTTP 400", async () => {
    const req = new Request("https://buntless.com/api/grade-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "http://localhost:3000" }),
    });
    const res = await gradeSitePost(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok: boolean };
    expect(data.ok).toBe(false);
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
          pillars: [
            {
              key: "geo_readiness",
              label: "GEO Machine-Readability",
              track: "geo",
              score: 100,
              pass_count: 6,
              warn_count: 0,
              fail_count: 0,
              total_checks: 6,
            },
          ],
          checks: [
            {
              check_number: 25,
              id: "geo_llms_txt",
              track: "geo",
              pillar_label: "GEO Machine-Readability",
              title: "/llms.txt Machine-Readable AI Manifest",
              status: "pass",
              severity: "high",
              evidence: "HTTP 200 verified",
            },
          ],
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
    expect(data.checks).toHaveLength(1);
  });
});

describe("/api/submissions", () => {
  it("validates required fields and returns 400 on incomplete draft", async () => {
    const req = new Request("https://buntless.com/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectName: "X" }),
    });
    const res = await submissionsPost(req);
    expect(res.status).toBe(400);
  });

  it("queues a valid submission and returns Rookie Card preview", async () => {
    const req = new Request("https://buntless.com/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectName: "Dugout Metrics",
        builderName: "Jordan Lee",
        liveUrl: "https://example.com",
        category: "AI Agents and Dev Tools",
        tagline: "Zero-config build telemetry for small engineering teams.",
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
      preview: { grades: { overall: number }; farmTier: string };
    };
    expect(data.ok).toBe(true);
    expect(data.queueId).toMatch(/^BTL-2026-\d{4}$/);
    expect(data.preview.grades.overall).toBeGreaterThan(70);
    expect(data.preview.farmTier).toBe("Rookie Ball");
  });
});

describe("/api/bleachers", () => {
  it("accepts valid Moonshot/Heat/Gold Glove/Error reactions and banter comments", async () => {
    const reactReq = new Request("https://buntless.com/api/bleachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "react",
        cardSlug: "beebopaloola",
        reaction: "moonshot",
      }),
    });
    const reactRes = await bleachersPost(reactReq);
    expect(reactRes.status).toBe(200);

    const commentReq = new Request("https://buntless.com/api/bleachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "comment",
        cardSlug: "beebopaloola",
        author: "Taylor Brooks",
        reaction: "gold_glove",
        body: "Clean 30/30 live scan and transparent Bear Case — true Moneyball craft.",
      }),
    });
    const commentRes = await bleachersPost(commentReq);
    expect(commentRes.status).toBe(201);
    const commentData = (await commentRes.json()) as {
      ok: boolean;
      comment: { author: string; reaction: string };
    };
    expect(commentData.ok).toBe(true);
    expect(commentData.comment.author).toBe("Taylor Brooks");
    expect(commentData.comment.reaction).toBe("gold_glove");
  });

  it("rejects invalid reaction types, unknown cards, and short banter", async () => {
    const badReaction = await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "react",
          cardSlug: "beebopaloola",
          reaction: "invalid_type",
        }),
      })
    );
    expect(badReaction.status).toBe(400);

    const unknownCard = await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "react",
          cardSlug: "does-not-exist",
          reaction: "heat",
        }),
      })
    );
    expect(unknownCard.status).toBe(404);

    const shortBanter = await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          cardSlug: "beebopaloola",
          author: "Bo",
          reaction: "error",
          body: "Hi",
        }),
      })
    );
    expect(shortBanter.status).toBe(400);
  });
});

describe("/api/pick-em (Called Your Shot)", () => {
  it("validates 3 distinct free play-money Derby #1 picks and rejects duplicates", async () => {
    const validRes = await pickEmPost(
      new Request("https://buntless.com/api/pick-em", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictorName: "@south_scout",
          picks: [
            "beebopaloola",
            "yellow-brick-foundry",
            "derby-1-wildcard-rookie",
          ],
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

    const dupRes = await pickEmPost(
      new Request("https://buntless.com/api/pick-em", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictorName: "@south_scout",
          picks: ["beebopaloola", "beebopaloola", "brickshot-v2"],
        }),
      })
    );
    expect(dupRes.status).toBe(400);
  });
});

describe("/api/derby-waitlist", () => {
  it("registers a valid builder pass for Derby #1", async () => {
    const req = new Request("https://buntless.com/api/derby-waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Casey Morgan",
        email: "casey@example.com",
        role: "builder",
        stack: "Next.js 16, Supabase RLS",
      }),
    });
    const res = await derbyWaitlistPost(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; passNumber: string };
    expect(data.ok).toBe(true);
    expect(data.passNumber).toMatch(/^SLG-\d{3}$/);
  });
});

describe("GEO Machine Endpoints & Sitemap", () => {
  it("includes /sponsors, Farm System, and booking link across /llms.txt, /llms-full.txt, /sitemap.xml, and webmcp.json", async () => {
    const llms = await llmsTxtGet();
    expect(llms.status).toBe(200);
    const llmsBody = await llms.text();
    expect(llmsBody).toContain("/sponsors");
    expect(llmsBody).toContain("Double-A");
    expect(llmsBody).toContain("McKinney, TX");

    const full = await llmsFullTxtGet();
    expect(full.status).toBe(200);
    const fullBody = await full.text();
    expect(fullBody).toContain("Own the Outfield Wall");
    expect(fullBody).toContain(
      "https://calendar.app.google/xg5xigjLiMGcQn2X9"
    );

    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((u) => u.endsWith("/sponsors"))).toBe(true);

    const mcp = await webMcpGet();
    expect(mcp.status).toBe(200);
    const mcpJson = (await mcp.json()) as { tools: unknown[] };
    expect(mcpJson.tools.length).toBeGreaterThanOrEqual(5);
  });
});
