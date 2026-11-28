import { NextResponse } from "next/server";
import { sendBuntlessAlert } from "@/lib/notify";
import { persistDerbyWaitlist } from "@/lib/supabase";

interface WaitlistPayload {
  name?: unknown;
  email?: unknown;
  role?: unknown;
  stack?: unknown;
  tier?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: WaitlistPayload;
  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const role =
    body.role === "sponsor" || body.role === "scout" ? body.role : "builder";
  const stack = typeof body.stack === "string" ? body.stack.trim() : "";
  const tier = typeof body.tier === "string" ? body.tier.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Enter your full name or studio name." },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const seed = Math.abs(
    Array.from(`${name}:${email}:${Date.now()}`).reduce(
      (acc, ch) => (acc * 19 + ch.charCodeAt(0)) % 900,
      100
    )
  );
  const passNumber = `SLG-${String(100 + (seed % 899))}`;

  const [dbResult, alertResult] = await Promise.all([
    persistDerbyWaitlist({
      pass_number: passNumber,
      name,
      email,
      role,
      stack: stack || null,
      tier: tier || null,
    }),
    sendBuntlessAlert({
      category: "Derby Waitlist",
      subject: `[Buntless] Derby #1 Waitlist Signup: ${name} (${passNumber})`,
      headline: `New Derby #1 ${role} registration`,
      replyTo: email,
      fields: [
        { label: "Dugout Pass", value: passNumber },
        { label: "Name / Studio", value: name },
        { label: "Email", value: email },
        { label: "Role", value: role },
        { label: "Planned Stack", value: stack || "Not specified" },
        { label: "Sponsor Tier", value: tier || "N/A" },
      ],
    }),
  ]);

  return NextResponse.json(
    {
      ok: true,
      passNumber,
      role,
      tier: tier || null,
      stack: stack || null,
      storage: dbResult.storage,
      persisted: dbResult.persisted,
      alertSent: alertResult.sent,
      registeredAt: new Date().toISOString(),
      message: `Locker pass ${passNumber} reserved for Derby #1: The 48-Hour Slugfest.`,
    },
    { status: 201 }
  );
}
