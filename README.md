# Buntless

Vintage-ballpark verified startup & builder ranking league, flippable collector trading cards, timed 48-hour build contests, Locker Room stack leaderboards, and Front Office Moneyball VC discovery index — built by **Yellow Brick Foundry**.

## Core Routes

- `/` — **The Outfield Scoreboard**: Mechanical Inaugural Season 2026 strip, live Pitch Clock countdown, Series 1 interactive 3D flippable trading cards, and sortable League Leaders table.
- `/cards/[slug]` — **Card Dossier**: Full flippable 3D card, HTML canvas PNG card exporter, 0–100 5-Tool breakdown, telemetry, clickable Locker Bag badges, 30-check SEO & GEO breakdown, Ship Playbook, and honest Bear Case.
- `/submit` — **Live Grader & Submit**: Calls `https://beebopaloola.com/api/public/rate-site` server-side via `/api/grade-site` to score any live URL across 30 SEO & GEO checks and instantly preview a Rookie Card.
- `/derby` — **The Slugfest Arena**: Live Pitch Clock countdown, Derby #1 48-hour sprint rules, dev-tool sponsor ballpark tiers, and registration waitlist.
- `/gear` — **The Locker Room**: Dynamic League-wide dev-tool leaderboard computed from all verified cards.
- `/front-office` — **The Front Office**: Moneyball VC & talent-hunter filter view (Two-Way Builders, Solo Founders, Under $500 Burn, 90+ Overall, Open to Seed or Acquisition).

## Development & Verification

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
```
