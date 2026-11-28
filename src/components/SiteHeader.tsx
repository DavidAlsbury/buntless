"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import { BuntlessGuideDrawer } from "./BuntlessGuideDrawer";
import { PitchClock } from "./PitchClock";
import { DERBY_NAME, SEASON_LABEL, SITE_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Scoreboard" },
  { href: "/players", label: "Players" },
  { href: "/derby", label: "Derby" },
  { href: "/gear", label: "Gear" },
  { href: "/bird-dogs", label: "Bird Dogs" },
  { href: "/coaches", label: "Coaches" },
  { href: "/owners-box", label: "Owner's Box" },
  { href: "/front-office", label: "Front Office" },
  { href: "/sponsors", label: "Sponsors" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [guideOpen, setGuideOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-[#1F4E3D] bg-[#FAF6EE]/95 backdrop-blur-sm">
        {/* Top Green-and-Cream Mechanical Scoreboard Strip */}
        <div className="scoreboard-plate border-b-2 border-[#C9A24B] text-[#FAF6EE]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#C9A24B]/70 bg-[#163A2D] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E2C374]">
                <span
                  className="h-2 w-2 rounded-full bg-[#C63D2F]"
                  aria-hidden="true"
                />
                {SEASON_LABEL}
              </span>
              <span className="hidden font-display text-sm font-semibold uppercase tracking-wider text-[#FAF6EE]/90 md:inline">
                Pitch Clock &rarr; {DERBY_NAME}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PitchClock variant="compact" />
              <Link
                href="/submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#C63D2F] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] shadow-xs transition hover:bg-[#A53024]"
              >
                Submit a Build
              </Link>
            </div>
          </div>
        </div>

        {/* Main Daylight Navigation Bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5"
          >
            <span
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-[#1F4E3D] bg-[#FFFFFF] shadow-xs transition group-hover:border-[#C63D2F]"
              aria-hidden="true"
            >
              <span className="h-4 w-4 rotate-45 border-2 border-[#C63D2F] bg-[#FAF6EE]" />
              <span className="absolute font-display text-xs font-black text-[#1F4E3D]">
                B
              </span>
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-lg font-black leading-none tracking-tight text-[#1C2421]">
                {SITE_NAME}
              </span>
              <span className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
                Yellow Brick Foundry
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary League navigation"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-2.5 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? "bg-[#1F4E3D] text-[#FAF6EE]"
                      : "text-[#1C2421] hover:bg-[#F2EBDC] hover:text-[#1F4E3D]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Guide Drawer Trigger & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border-2 border-[#1F4E3D] bg-[#FFFFFF] px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#1F4E3D] transition hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
            >
              <BookOpen className="h-4 w-4" />
              <span>Buntless Guide</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] xl:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile League navigation"
            className="border-t border-[#DED4C0] bg-[#FAF6EE] px-4 py-3 xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {[...NAV_LINKS, { href: "/submit", label: "Live Grader" }].map(
                (item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-md px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider ${
                        active
                          ? "bg-[#1F4E3D] text-[#FAF6EE]"
                          : "border border-[#DED4C0] bg-[#FFFFFF] text-[#1C2421]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }
              )}
            </div>
          </nav>
        )}
      </header>

      <BuntlessGuideDrawer
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
      />
    </>
  );
}
