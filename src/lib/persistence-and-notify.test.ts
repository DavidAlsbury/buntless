import type { SupabaseClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  GET as bleachersGet,
  POST as bleachersPost,
} from "@/app/api/bleachers/route";
import { POST as submissionsPost } from "@/app/api/submissions/route";
import { POST as derbyWaitlistPost } from "@/app/api/derby-waitlist/route";
import { POST as birdDogNominatePost } from "@/app/api/bird-dogs/nominate/route";
import { POST as coachesApplyPost } from "@/app/api/coaches/apply/route";
import { POST as ownersBoxApplyPost } from "@/app/api/owners-box/apply/route";
import { POST as pickEmPost } from "@/app/api/pick-em/route";
import { sendBuntlessAlert, setNotifyFetchForTests } from "./notify";
import {
  resetMemoryStoreForTests,
  setSupabaseClientForTests,
} from "./supabase";

afterEach(() => {
  setSupabaseClientForTests(null);
  setNotifyFetchForTests(null);
  resetMemoryStoreForTests();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function createMockSupabase() {
  const inserts: Array<{ table: string; payload: Record<string, unknown> }> =
    [];

  const client = {
    from: (table: string) => ({
      insert: async (payload: Record<string, unknown>) => {
        inserts.push({ table, payload });
        return { error: null };
      },
      select: () => ({
        eq: () => ({
          order: () => ({
            limit: async () => ({
              data: [
                {
                  id: "db-comment-1",
                  card_slug: "buntless",
                  author: "Live DB Fan",
                  handle: "@livedbfan",
                  reaction: "moonshot",
                  body: "Hydrated straight from Supabase!",
                  is_official_note: false,
                  created_at: "2026-11-28T20:00:00Z",
                },
              ],
              error: null,
            }),
          }),
          then: (
            resolve: (v: {
              data: Array<{ reaction: string }>;
              error: null;
            }) => void
          ) =>
            resolve({
              data: [{ reaction: "moonshot" }, { reaction: "heat" }],
              error: null,
            }),
        }),
      }),
    }),
  } as unknown as SupabaseClient;

  return { client, inserts };
}

describe("Supabase Persistence & GET/POST Bleachers Hydration", () => {
  it("persists Bleachers reactions and comments in deterministic memory fallback during Vitest", async () => {
    const beforeRes = await bleachersGet(
      new Request("https://buntless.com/api/bleachers?cardSlug=buntless")
    );
    const before = (await beforeRes.json()) as {
      ok: boolean;
      storage: string;
      reactions: { moonshot: number };
      comments: Array<{ body: string }>;
    };
    expect(before.ok).toBe(true);
    expect(before.storage).toBe("memory");
    const initialMoonshot = before.reactions.moonshot;

    await bleachersPost(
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
    await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          cardSlug: "buntless",
          author: "McKinney Fan",
          reaction: "heat",
          body: "Persisted across reloads cleanly!",
        }),
      })
    );

    const afterRes = await bleachersGet(
      new Request("https://buntless.com/api/bleachers?cardSlug=buntless")
    );
    const after = (await afterRes.json()) as {
      reactions: { moonshot: number };
      comments: Array<{ body: string }>;
    };
    expect(after.reactions.moonshot).toBe(initialMoonshot + 1);
    expect(
      after.comments.some((c) => c.body === "Persisted across reloads cleanly!")
    ).toBe(true);
  });

  it("writes to all 8 Supabase tables with exact columns when Supabase client is active", async () => {
    const { client, inserts } = createMockSupabase();
    setSupabaseClientForTests(client);

    await submissionsPost(
      new Request("https://buntless.com/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: "Pitch Clock Pro",
          builderName: "Dana Park",
          liveUrl: "https://example.com",
          category: "AI Agents and Dev Tools",
          fundingStatus: "Ramen-Only",
          outsideCapitalRaised: "$0",
          openTo: ["Open to Funding"],
          stackTools: ["Next.js 16", "Supabase RLS"],
          teamSize: 1,
          daysToShip: 3,
          hoursLogged: 22,
          burnUsd: 12,
          scanResult: {
            ok: true,
            scannedUrl: "https://example.com/",
            finalUrl: "https://example.com/",
            seoScore: 84,
            geoScore: 76,
            overallScore: 80,
            totalChecks: 30,
            passCount: 24,
            warnCount: 4,
            failCount: 2,
            pillars: [],
            checks: [],
            source: "beebopaloola-live",
          },
        }),
      })
    );

    await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "react",
          cardSlug: "buntless",
          reaction: "heat",
        }),
      })
    );

    await bleachersPost(
      new Request("https://buntless.com/api/bleachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          cardSlug: "buntless",
          author: "Scout One",
          reaction: "gold_glove",
          body: "RLS enabled and forced on every table.",
        }),
      })
    );

    await pickEmPost(
      new Request("https://buntless.com/api/pick-em", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictorName: "@bracket_ace",
          picks: ["beebopaloola", "buntless", "derby-1-wildcard-rookie"],
        }),
      })
    );

    await derbyWaitlistPost(
      new Request("https://buntless.com/api/derby-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Sam Chen",
          email: "sam@example.com",
          role: "builder",
          stack: "Next.js 16, Supabase",
        }),
      })
    );

    await birdDogNominatePost(
      new Request("https://buntless.com/api/bird-dogs/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birdDogHandle: "tx_birddog",
          projectName: "Sandlot SQL",
          liveUrl: "https://example.com",
          division: "AI Agents and Dev Tools",
          whySleeper: "Fast local-first Postgres viewer shipped solo under $20.",
        }),
      })
    );

    await coachesApplyPost(
      new Request("https://buntless.com/api/coaches/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Riley Grant",
          email: "riley@example.com",
          role: "Hitting Coach",
          bio: "Helped 20 B2B solo founders close their first $10k MRR.",
        }),
      })
    );

    await ownersBoxApplyPost(
      new Request("https://buntless.com/api/owners-box/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          franchiseName: "Lone Star Studio",
          principalName: "Chris Reed",
          email: "chris@example.com",
          focusDivision: "Enterprise and B2B SaaS",
          grantTier: "Walk-Off Grant ($2.5k–$10k)",
          thesis: "Backing lean capital-efficient builders out of Derby #1.",
        }),
      })
    );

    const tablesHit = inserts.map((i) => i.table);
    expect(tablesHit).toEqual([
      "buntless_submissions",
      "buntless_bleachers_reactions",
      "buntless_bleachers_comments",
      "buntless_pick_em_brackets",
      "buntless_derby_waitlist",
      "buntless_bird_dog_nominations",
      "buntless_coach_applications",
      "buntless_owners_box_leads",
    ]);

    const subPayload = inserts[0].payload;
    expect(subPayload.funding_status).toBe("Ramen-Only");
    expect(subPayload.outside_capital_raised).toBe("$0");
    expect(subPayload.seo_score).toBe(84);
    expect(subPayload.geo_score).toBe(76);

    // Also verify GET /api/bleachers reads from mocked Supabase
    const hydrated = await bleachersGet(
      new Request("https://buntless.com/api/bleachers?cardSlug=buntless")
    );
    const hydratedJson = (await hydrated.json()) as {
      storage: string;
      comments: Array<{ author: string }>;
    };
    expect(hydratedJson.storage).toBe("supabase");
    expect(hydratedJson.comments[0].author).toBe("Live DB Fan");
  });
});

describe("Resend Notification Triggers", () => {
  it("delivers structured Resend alerts to dalsbury@icloud.com across all 5 lead events", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test_mock_key");
    vi.stubEnv("BUNTLESS_NOTIFY_FROM", "Buntless <noreply@yellowbrickfoundry.com>");

    const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
    const mockFetch: typeof fetch = async (input, init) => {
      calls.push({
        url: String(input),
        body: JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>,
      });
      return new Response(JSON.stringify({ id: `email_${calls.length}` }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    setNotifyFetchForTests(mockFetch);

    await submissionsPost(
      new Request("https://buntless.com/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: "Notify Build",
          builderName: "Jamie Cole",
          liveUrl: "https://example.com",
          fundingStatus: "Bootstrapped",
          outsideCapitalRaised: "$0",
          openTo: ["Open to Funding"],
          stackTools: ["Next.js 16"],
          teamSize: 1,
          daysToShip: 2,
          hoursLogged: 16,
          burnUsd: 0,
        }),
      })
    );

    await derbyWaitlistPost(
      new Request("https://buntless.com/api/derby-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Derby Builder",
          email: "builder@example.com",
          role: "builder",
        }),
      })
    );

    await birdDogNominatePost(
      new Request("https://buntless.com/api/bird-dogs/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birdDogHandle: "@dog_scout",
          projectName: "Sleeper Tool",
          liveUrl: "https://example.com",
          whySleeper: "Incredible shipping velocity and clean native UX.",
        }),
      })
    );

    await coachesApplyPost(
      new Request("https://buntless.com/api/coaches/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Coach Taylor",
          email: "coach@example.com",
          role: "Pitching Coach",
          bio: "Hardened production security headers and RLS across 30+ apps.",
        }),
      })
    );

    await ownersBoxApplyPost(
      new Request("https://buntless.com/api/owners-box/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          franchiseName: "Foundry Capital",
          principalName: "Pat Quinn",
          email: "pat@example.com",
          thesis: "Sponsoring Derby Walk-Off Grants and backing Two-Way Soloists.",
        }),
      })
    );

    expect(calls).toHaveLength(5);
    for (const call of calls) {
      expect(call.url).toBe("https://api.resend.com/emails");
      expect(call.body.from).toBe("Buntless <noreply@yellowbrickfoundry.com>");
      expect(call.body.to).toEqual(["dalsbury@icloud.com"]);
      expect(String(call.body.subject)).toContain("[Buntless]");
    }
  });

  it("handles missing API key gracefully without throwing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const res = await sendBuntlessAlert(
      {
        category: "Build Submission",
        subject: "Test",
        headline: "Test",
        fields: [{ label: "A", value: "B" }],
      },
      { fetchImpl: fetch }
    );
    expect(res.sent).toBe(false);
    expect(res.skipped).toBe(true);
    expect(res.reason).toBe("missing_resend_api_key");
  });
});
