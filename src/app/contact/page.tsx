import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, CONTACT_EMAIL, STUDIO_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Front Office",
  description:
    "Reach the Buntless Front Office at Yellow Brick Foundry for card verification inquiries, Derby #1 dev-tool sponsorships, and VC scout introductions.",
  alternates: {
    canonical: canonicalUrl("/contact"),
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <JsonLd
        data={buildPageGraph({
          pathname: "/contact",
          title: "Contact Front Office — Buntless",
          description:
            "Contact channels for Buntless card verification, Derby #1 partnerships, and Front Office scouting.",
        })}
      />

      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
          {STUDIO_NAME} &middot; League Operations
        </p>
        <h1 className="mt-2 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
          Contact the Front Office
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4E5B55]">
          For verified card telemetry audits, Derby #1 dev-tool sponsorships, or
          Front Office investor introductions, reach the Buntless desk directly.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Front Office Desk
            </p>
            <p className="mt-2 font-mono text-sm font-bold text-[#1C2421]">
              {CONTACT_EMAIL}
            </p>
            <p className="mt-1 text-xs text-[#4E5B55]">
              Verification queue, corrections, press &amp; Derby #1 sponsorships.
            </p>
          </div>

          <div className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
              Builder Intake
            </p>
            <p className="mt-2 text-sm font-semibold text-[#1C2421]">
              Self-Serve Live Grader
            </p>
            <Link
              href="/submit"
              className="mt-2 inline-flex min-h-[44px] items-center font-mono text-xs font-bold uppercase text-[#C63D2F] underline underline-offset-4"
            >
              Launch /submit Live Grader &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
