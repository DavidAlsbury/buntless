import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-8 text-center shadow-sm sm:p-12">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C63D2F]">
        Error 404 &middot; Foul Ball Out of Play
      </p>
      <h1 className="mt-3 font-serif text-4xl font-black text-[#1C2421]">
        That Page Isn&apos;t on the Scoreboard
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[#4E5B55]">
        The card dossier or ballpark route you requested does not exist in
        Inaugural Season 2026. Return to the Outfield Scoreboard to inspect
        verified Series 1 cards.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md bg-[#1F4E3D] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D]"
        >
          Back to Outfield Scoreboard
        </Link>
        <Link
          href="/submit"
          className="inline-flex min-h-[44px] items-center rounded-md border-2 border-[#C63D2F] bg-[#FFFFFF] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#C63D2F] transition hover:bg-[#C63D2F] hover:text-[#FFFFFF]"
        >
          Grade a Live URL
        </Link>
      </div>
    </section>
  );
}
