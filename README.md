# Sports

A personal, installable sports scores app: live scores, standings, playoff
brackets, team pages, and news across 11 leagues, in a single static page
with no build step.

**Leagues:** College Football, Men's College Basketball, NFL, Premier
League, Champions League, Formula 1, Golf (PGA Tour + DP World Tour), NHL,
NBA, MLB, and IPL cricket. Plus combined "My Teams" and "Live" views built
from your pinned favorites.

## Features

- Scores / Standings / News views per league, with yesterday / today /
  tomorrow / custom-date navigation and All / Live / Final filters
- Pinned favorite teams and players, with a reorderable league tab bar
  (both persisted in `localStorage`)
- Full-screen team pages: scores, news, standings, stats, roster, and
  depth chart
- Player season-stats sheets and golfer scorecards
- Playoff brackets and Top 25 filtering for college football
- In-app news reader with gambling-ad filtering
- DraftKings odds pills, Reddit discussion links, and "watch" links that
  resolve a broadcast channel to the right streaming app
- Pull to refresh, search across teams/players/headlines, keyboard
  shortcuts (`/` to search, `Esc` to close)
- Installable PWA: home-screen icon, standalone display, and a service
  worker that caches the app shell for instant repeat loads and offline
  opening (live data is never cached)

## Data sources

- **Scores, standings, rankings, rosters, stats:** ESPN's public site API
  (`site.api.espn.com` / `site.web.api.espn.com`). Unofficial and keyless —
  if ESPN changes an endpoint, the affected view shows its error state
  until the URL is updated.
- **News:** per-league RSS feeds (CBS Sports, Yahoo Sports, BBC Sport,
  The Guardian, Sky Sports, ProFootballTalk, …) fetched through a small
  Cloudflare Worker proxy (`sportshub-news.sprinkle1996.workers.dev`) to
  work around CORS, merged with ESPN news.
- **Odds / discussion / video:** outbound links to DraftKings, Reddit,
  and YouTube/streaming apps. No keys required.

## How it works

Everything lives in three files — `index.html`, `styles.css`, `app.js` —
plus `manifest.json`, `icon.svg`, and `sw.js` for the PWA shell.

- **Config-driven leagues.** The `LEAGUES` array at the top of `app.js`
  defines each league: ESPN path, tab label, type (`team` or
  `leaderboard`), subreddit, extra query params, YouTube channels, and
  RSS feeds. Adding a league is a config entry, not new code paths.
- **Live updates.** A 30-second background refresh keeps today's scores
  current, and a 6-second "surgical" poller fingerprints each live game
  (score, status, drives/plays, key events, box-score stats, base
  runners, possession) and patches only the cards that actually changed.
- **State.** Favorites live under `sportsHubFavorites_v1` and tab order
  under `sportsHubLeagueOrder_v1` in `localStorage`.
- **Service worker.** `sw.js` caches only the app shell: navigations are
  network-first (new deploys appear immediately, cached shell is the
  offline fallback), static assets are stale-while-revalidate, and all
  cross-origin requests (ESPN, news Worker, logos) pass through
  untouched so scores are never stale.

## Running locally

Any static server works, e.g.:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` via `file://` mostly works for scores, but the
service worker and some fetches require `http(s)` or `localhost`.

## Deploying

Push to the default branch of any static host (GitHub Pages works out of
the box). When you change `app.js` or `styles.css`, bump the `?v=` query
in `index.html` so returning visitors pick up the new file immediately;
the service worker's stale-while-revalidate means a forgotten bump now
costs at most one extra reload instead of a stuck old version.

Optional: drop in PNG icons (`icon-192.png`, `icon-512.png`,
`apple-touch-icon.png`) and reference them from `manifest.json` /
`index.html` for the crispest home-screen icon on every platform. The
SVG icon covers modern browsers on its own.

## Roadmap

- Split `app.js` into ES modules (config, API, rendering, live polling,
  news, team page) — still no build step
- Replace inline `onclick` handlers and `window.__` globals with event
  delegation
- Cache last-good scoreboards and show "updated Xm ago" when a fetch
  fails; consider routing ESPN calls through the Cloudflare Worker as a
  short-TTL cache
- `prefers-reduced-motion` support and an accessibility pass
