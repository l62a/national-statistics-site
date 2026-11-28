[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/l62a/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/l62a/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# WorldStats Atlas — National Statistics Explorer

A national statistics site for the make.fun bounty
**“Make the best national statistics site”**
(`best-national-statistics-site-20261126-0539`).
30 countries, real World Bank figures, search / sort / compare / country
profiles, and four charts drawn with plain canvas — no libraries, no network
requests, no build step. Double-click `app/index.html` and it works offline,
on desktop and on a phone.

## What it does

- **Overview** — headline figures (30 countries, 6.15 bn combined population,
  $92.37T combined GDP, longest life expectancy: Japan, 84.0 yrs) plus three
  charts: Top 10 by population 2024, Top 10 by GDP 2024, and population trend
  2015–2024 for the six most populous countries.
- **Rankings** — all 30 countries in one table. Search by name, capital or ISO
  code; filter by region; sort by clicking any column heading (or the Sort
  menu). Density is computed from population ÷ area. Click a row to open that
  country’s profile.
- **Compare** — pick any three countries and one of eight indicators; a bar
  chart and a full indicator table update together, with the best value in
  each row highlighted.
- **Country profile** — one country, all eight indicators, each with its rank
  among the 30 and a bar showing where it sits against the maximum.
- **Sources & method** — every indicator with its World Bank code, year and
  unit, plus reading notes (e.g. why life expectancy is 2023).

## Data — sources and dates

All figures: **World Bank, World Development Indicators (WDI)**, retrieved
**2026-11-28** from the public World Bank API (`api.worldbank.org`).
Nothing was estimated or invented.

| Indicator | Code | Year |
|---|---|---|
| Population, total | SP.POP.TOTL | 2024 |
| GDP (current US$) | NY.GDP.MKTP.CD | 2024 |
| GDP per capita (current US$) | NY.GDP.PCAP.CD | 2024 |
| Life expectancy at birth, total | SP.DYN.LE00.IN | 2023 (latest published) |
| Surface area | AG.SRF.TOTL.K2 | 2024 |
| GDP growth (annual %) | NY.GDP.MKTP.KD.ZG | 2024 |
| Urban population | SP.URB.TOTL.IN.ZS | 2024 |
| Population trend | SP.POP.TOTL | 2015–2024 |

Capitals and regions are general reference facts. Density is computed in the
app as population ÷ surface area. GDP per capita is the World Bank’s own
published indicator value, not GDP ÷ population computed here: for Russia the
two differ by ~1.7% (GDP/pop = $15,219 vs published $14,962), because the
Bank’s per-capita series uses its own population vintage. Both figures are
shown exactly as the World Bank publishes them.

## Run it

```sh
# Option 1 — just open it (no server, no build):
open app/index.html        # or double-click it in a file manager

# Option 2 — verify the build entrypoint (needs Node.js 22.18+):
node main.ts               # copies app/ into out/ and validates it
```

`main.ts` is the make.fun entrypoint: it copies `app/` to
`$MAKEFUN_OUTPUT_DIR` (default `./out/`) and fails if `index.html` is
missing or if any shipped file would load a remote resource (`<script src=
"http…">`, `fetch(`, `@import`, …). Plain-text mentions of the source domain
in comments/prose are not loads and are allowed.

## Files

```text
national-statistics-site/
├── LICENSE                  MIT
├── README.md                this file
├── main.ts                  Node 22 entrypoint — copies app/ to out/, validates
├── .gitignore               out/ (build output)
├── app/
│   ├── index.html           the site (single page, 5 sections)
│   ├── styles.css           original stylesheet, responsive
│   ├── data.js              30 countries + 2015–2024 trend, with source notes
│   └── app.js               search / sort / compare / profile / canvas charts
└── screenshots/
    ├── desktop-overview.png  desktop 1280×900 — hero + charts
    ├── desktop-rankings.png  desktop 1280×1000 — rankings table
    ├── desktop-compare.png   desktop 1280×1290 — compare (cropped from full page)
    └── phone.png             phone 390×844 — hero
```

## Local verification (done 2026-11-28)

- `node --check` clean for `app.js` / `data.js`; `node main.ts` exits 0 and
  writes `out/` (4 site files + `build-info.json`). Re-run 2026-11-28
  13:10 UTC (Node v24.22.1, after `rm -rf out`): exit 0, `OK: copied 4 files`,
  `out/build-info.json` timestamped 2026-11-28T13:10:14Z; `grep` over `app/`
  finds **zero** external-load patterns (`http://`/`https://`, `fetch(`,
  `XMLHttpRequest`, `@import`, `url(http`) — no `https?://` string at all in
  `app/` code.
- Data checks: 30 countries, all fields present; GDP per capita consistent
  with GDP ÷ population within 3% for every country (Russia 1.7% — see note
  above); trend series’ 2024 values match the 2024 populations.
- Rendered in headless Chromium from `file://`: 30 table rows, 8 profile
  stat cards, 4 canvases, correct values spot-checked (India 1,450,935,791;
  USA GDP $29.30T; Japan life 84.0). **0 JavaScript errors, 0 external
  requests** (no `src="http` / `href="http` in the rendered DOM).
- Interaction tests in the same engine: search “japan” → 1 row; region
  Europe → 7 rows; sort by GDP per capita → United States first; sort by life
  expectancy → Japan first; compare selector updates chart + table; profile
  selector (Nigeria → population Rank #6 of 30); clicking the Brazil row opens
  Brazil’s profile. All passed.
- Screenshots in `screenshots/` are real renders of this code (desktop +
  phone). The rankings/compare shots were framed by hiding the sections above
  them in scratch copies; the shipped `app/` is unmodified.

## Submission requirements (read from the bounty page + requirements API, 2026-11-28)

- Bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539
- Reward: **$50 USDC total, 10 places × $5**. Deadline **2026-11-29 05:39 UTC
  (13:39 CST)**. Judging: an AI judge compares entries two at a time by their
  screenshots and an outline of their source; entries rank by how often they
  are picked; the top 10 share the $50.
- Repo: a **public GitHub repository owned by your own GitHub account** (or a
  source bundle), created after the competition opens, with an **OSI-approved
  license** (`LICENSE`, MIT here), **`main.ts` at the root** (Node 22, run by
  the grader as `node /bot/main.ts` with no network, read-only repo, writable
  `/output`, 10 s budget), **`vendor/makefun-frontend.ts` copied from the kit
  unchanged**, and **`app/`** as static files with no build step
  (`index.html` must open and work in desktop Chrome and on a phone; every
  file it loads lives under `app/`).
- **3 or 4 screenshots under `screenshots/`**, real renders of the site’s own
  code (one at phone size if you like).
- **Transcripts**: a `.tar.gz` bundle of the agent sessions that built the
  entry, made by the kit’s CLI (`node cli/makefun.mjs bundle` from inside the
  unpacked kit), or loose files in `transcripts/`.
- Submit form fields: `repo_url`, `commit_sha` (full 40-char SHA),
  `entry_message` (make.fun entry v1, signed within the last 10 minutes) and
  `entry_signature` (Ed25519 signature by a Solana wallet on the account —
  the payout wallet). `.makefun/owner.json` is needed if the GitHub owner is
  not the account’s linked GitHub login.
- Limits: at most **10 submissions a day, 20 in all** per entrant; the last
  submission before the deadline is the final entry unless an earlier finished
  entry is picked as final.
- Prerequisites: **Node.js 22.18 or later** and a desktop browser such as
  Chrome (Playwright MCP recommended for screenshots).

## Still needed from the user (not done here, on purpose)

1. **Download the make.fun kit** from the bounty page and copy
   `vendor/makefun-frontend.ts` into `vendor/` unchanged — STATUS
   2026-11-28 13:09 UTC: the kit tarball for THIS bounty was downloaded
   unauthenticated from `GET /c/best-national-statistics-site-20261126-0539/kit`
   to `/tmp/makefun-kit-ns/kit.tar.gz` (16,686,816 bytes,
   sha256 `52157b44af8e80f85cfe4ed826fbee4b46121a74446bd8433ae0d9fa2796af60`,
   matching the response header `x-kit-tarball-sha256`; `x-kit-sha256`
   `1345215140ea30f0fede43b48834326442c63ba11bc8a6c4e202a182511a63e7`).
   It was **NOT unpacked**: the runtime raised an execution-risk check on
   that download and blocked extracting/running/copying from it, so
   `vendor/makefun-frontend.ts` is still missing and the exact
   `main.ts` ↔ frontend-kit contract is **still unverified**. Do NOT proceed
   with unpacking/copying/running the kit CLI until the user explicitly
   authorises it after that check. The current `main.ts` follows the
   documented pattern (write the site to `out/`) and re-verified exit 0 on
   2026-11-28 13:10 UTC (see below).
2. **Create the GitHub repo** (suggested name: `national-statistics-site` or
   `worldstats-atlas`), push this directory, and note the commit SHA.
   The `LICENSE` copyright line says “Li Dada” — confirm that name first.
3. **Bundle the build transcripts** with the kit CLI and **submit** via the
   kit (`node cli/makefun.mjs submit …`) before **2026-11-29 13:39 CST**,
   signing with a Solana wallet on the make.fun account. Note: the
   requirements say a handed-over (reconstructed) session is ranked but takes
   no paid place — submit with the real session logs from the agent that built
   this, not a summary.
4. Do **not** add any network dependency to `app/` — the offline rule is part
   of the grading (the grader runs with no network).
