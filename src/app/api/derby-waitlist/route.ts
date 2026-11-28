import { NextResponse } from "next/server";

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

  const passNumber = `SLG-${String(100 + (name.length * 17 + email.length * 13) % 899)}`;

  return NextResponse.json(
    {
      ok: true,
      passNumber,
      role,
      tier: tier || null,
      stack: stack || null,
      registeredAt: new Date().toISOString(),
      message: `Locker pass ${passNumber} reserved for Derby #1: The 48-Hour Slugfest.`,
    },
    { status: 201 }
  );
}
