import Link from "next/link";
import { SERIES_1_CARDS } from "@/lib/cards";
import { CONTACT_EMAIL, SEASON_LABEL, SITE_NAME, STUDIO_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-4 border-[#1F4E3D] bg-[#F2EBDC] text-[#1C2421]">
      <div className="stitch-divider" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
              {SEASON_LABEL}
            </p>
            <p className="font-serif text-2xl font-black text-[#1C2421]">
              {SITE_NAME}
            </p>
            <p className="text-sm leading-relaxed text-[#4E5B55]">
              The vintage-ballpark verified startup and builder ranking league.
              Zero hype press releases. Live 30-check SEO &amp; GEO grading,
              honest Bear Cases, and Moneyball capital efficiency built by{" "}
              <a
                href="https://yellowbrickfoundry.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#C63D2F]"
              >
                {STUDIO_NAME}
              </a>
              .
            </p>
            <p className="font-mono text-xs text-[#4E5B55]">
              Front Office: {CONTACT_EMAIL}
            </p>
          </div>

          {/* League Navigation */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
              Ballpark Directory
            </h2>
            <ul className="mt-3 space-y-0.5">
              {[
                { href: "/", label: "Outfield Scoreboard" },
                { href: "/players", label: "Player Career Cards" },
                { href: "/submit", label: "Live Grader & Submit" },
                { href: "/derby", label: "Derby #1: The 48-Hour Slugfest" },
                { href: "/gear", label: "The Locker Room Leaderboard" },
                { href: "/bird-dogs", label: "Buntless Bird Dogs" },
                { href: "/coaches", label: "Coaching Staff" },
                { href: "/owners-box", label: "The Owner's Box" },
                { href: "/front-office", label: "The Front Office VC Index" },
                { href: "/sponsors", label: "Own the Outfield Wall" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#1C2421] transition hover:text-[#C63D2F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Series 1 Cards */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
              Series 1 Founding Cards
            </h2>
            <ul className="mt-3 space-y-0.5">
              {SERIES_1_CARDS.map((card) => (
                <li key={card.slug}>
                  <Link
                    href={`/cards/${card.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#1C2421] transition hover:text-[#C63D2F]"
                  >
                    <span className="font-mono text-xs font-bold text-[#9B7727]">
                      #{card.cardNumber}
                    </span>
                    <span>{card.name}</span>
                    <span className="font-mono text-xs text-[#1F4E3D]">
                      ({card.farmTier})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Machine Interfaces */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
              League Trust &amp; GEO
            </h2>
            <ul className="mt-3 space-y-0.5">
              {[
                { href: "/about", label: "About & 4-Agent Crew" },
                { href: "/contact", label: "Contact Front Office" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Use" },
                { href: "/llms.txt", label: "/llms.txt AI Manifest" },
                { href: "/sitemap.xml", label: "XML Sitemap" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#1C2421] transition hover:text-[#C63D2F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#C9BCA3] pt-6 text-xs text-[#4E5B55] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {SITE_NAME} &mdash; Built by {STUDIO_NAME}. South
            Conference &middot; McKinney, TX. All Series 1 metrics verified
            honestly with zero fabricated startups.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#1F4E3D]">
            Powered by Beebopaloola 30-Check Scanner
          </p>
        </div>
      </div>
    </footer>
  );
}
