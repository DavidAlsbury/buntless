import { afterEach, describe, expect, it, vi } from "vitest";
import {
  mapBeebopaloolaResponse,
  normalizeTargetUrl,
  POST as gradeSitePost,
} from "./grade-site/route";
import { POST as submissionsPost } from "./submissions/route";
import { POST as derbyWaitlistPost } from "./derby-waitlist/route";
import { GET as llmsTxtGet } from "@/app/llms.txt/route";
import { GET as llmsFullTxtGet } from "@/app/llms-full.txt/route";
import { GET as webMcpGet } from "@/app/.well-known/webmcp.json/route";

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
    const req = new Request("https://buntless.vercel.app/api/grade-site", {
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

    const req = new Request("https://buntless.vercel.app/api/grade-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "https://beebopaloola.com" }),
    });
    const res = await gradeSitePost(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as ReturnType<typeof mapBeebopaloolaResponse>;
    expect(data.ok).toBe(true);
    expect(data.seoScore).toBe(100);
    expect(data.geoScore).toBe(100);
    expect(data.checks).toHaveLength(1);
  });
});

describe("/api/submissions", () => {
  it("validates required fields and returns 400 on incomplete draft", async () => {
    const req = new Request("https://buntless.vercel.app/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectName: "X" }),
    });
    const res = await submissionsPost(req);
    expect(res.status).toBe(400);
  });

  it("queues a valid submission and returns Rookie Card preview", async () => {
    const req = new Request("https://buntless.vercel.app/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectName: "Dugout Metrics",
        builderName: "Jordan Lee",
        liveUrl: "https://example.com",
        category: "Developer Tool",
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
      preview: { grades: { overall: number } };
    };
    expect(data.ok).toBe(true);
    expect(data.queueId).toMatch(/^BTL-2026-\d{4}$/);
    expect(data.preview.grades.overall).toBeGreaterThan(70);
  });
});

describe("/api/derby-waitlist", () => {
  it("registers a valid builder pass for Derby #1", async () => {
    const req = new Request("https://buntless.vercel.app/api/derby-waitlist", {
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

describe("GEO Machine Endpoints", () => {
  it("serves /llms.txt, /llms-full.txt, and /.well-known/webmcp.json cleanly", async () => {
    const llms = await llmsTxtGet();
    expect(llms.status).toBe(200);
    const llmsBody = await llms.text();
    expect(llmsBody).toContain("Beebopaloola");
    expect(llmsBody).toContain("/cards/beebopaloola");

    const full = await llmsFullTxtGet();
    expect(full.status).toBe(200);
    const fullBody = await full.text();
    expect(fullBody.length).toBeGreaterThan(2000);

    const mcp = await webMcpGet();
    expect(mcp.status).toBe(200);
    const mcpJson = (await mcp.json()) as { tools: unknown[] };
    expect(mcpJson.tools.length).toBeGreaterThanOrEqual(3);
  });
});
