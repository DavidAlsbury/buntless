import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, CONTACT_EMAIL, STUDIO_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Buntless privacy policy covering public URL grading via Beebopaloola, builder submission telemetry, and Derby #1 waitlist registrations.",
  alternates: {
    canonical: canonicalUrl("/privacy"),
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <JsonLd
        data={buildPageGraph({
          pathname: "/privacy",
          title: "Privacy Policy — Buntless",
          description:
            "How Buntless handles builder submissions, public URL scans, and Derby waitlist emails.",
        })}
      />

      <article className="space-y-5 rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
          Effective November 28, 2026 &middot; {STUDIO_NAME}
        </p>
        <h1 className="font-serif text-3xl font-black text-[#1C2421]">
          Privacy Policy
        </h1>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          Buntless collects only the information builders and scouts intentionally
          submit through our Live Grader, Rookie Card review queue, and Derby #1
          waitlist forms. We do not run invasive third-party advertising trackers
          or sell user email lists.
        </p>
        <h2 className="font-serif text-xl font-bold text-[#1C2421]">
          Public URL Scanning
        </h2>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          When you request a live 30-check SEO &amp; GEO scan on{" "}
          <span className="font-mono">/submit</span>, Buntless forwards the
          public URL you provide to Beebopaloola&apos;s public audit endpoint (
          <span className="font-mono">beebopaloola.com/api/public/rate-site</span>
          ) to inspect publicly accessible HTTP headers, sitemaps, and metadata.
        </p>
        <h2 className="font-serif text-xl font-bold text-[#1C2421]">
          Data Requests
        </h2>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          To update or remove a builder submission or waitlist entry, email{" "}
          <span className="font-mono text-[#1F4E3D]">{CONTACT_EMAIL}</span>.
        </p>
      </article>
    </div>
  );
}
