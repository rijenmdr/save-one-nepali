# Save One: Nepali Music — Shared Plan

**Status:** Agreed in a grilling/planning session on 2026-12-22. Implementation has not started.
**Working title:** Save One: Nepali Music (repo: `save-one`)
**Current phase:** Phase 2 provisional dataset prepared → DB → Features.

This document is the source of truth for product, data, architecture, and build-order decisions. Future sessions must read it first and update it (or add ADRs) when decisions change.

---

## 1. Vision & Scope

A public, non-commercial, bilingual (English/Nepali) web app inspired by `saveonegame.com/music`, focused on Nepali music.

Core loop: move through the timeline **1980–2025**, discover a curated shortlist of **5 candidate songs per year**, and **save one song per year**. Players can compare their picks against community/research popularity signals and share their results.

**v1 is public-ready** but intentionally lightweight:

- No accounts, no tracking/analytics, no cookies for analytics.
- No self-hosted or re-hosted audio files.
- Mobile-first, accessible, statically rendered content pages with a small server-side vote path.

**Out of scope for v1 (possible later):** share-card image download, analytics, accounts/leaderboards, rich social features, extra landing sections, more than 5–8 songs/year.

---

## 2. Product Experience

### 2.1 Landing page — `/{locale}`

Single simple dark retro "tuner panel" screen. No singer images/photos (dropped to stay simple).

- Deep ink/charcoal background, warm cream/amber type, subtle CRT grain, radio-dial accents.
- Logo/title and a one-line premise.
- **Year cards**: each year 1980–2025 is an individual card.
  - Default: all years selected.
  - Range selection is contiguous: click/tap a start card, then an end card (range highlighted). Clicking the same card selects a single year.
  - "All years" reset.
  - Each card has two distinct visual states: **selected for play** and **completed/saved pick** (e.g., inked cassette/stamp marker).
  - Play Now is disabled when no valid range is selected.
- Primary **Play now** CTA starts at the first selected year and continues through the last selected year.
- If saved progress exists, show **Continue** to resume.
- No era strip / "how it works" section for now; keep it simple.

### 2.2 Year page — `/{locale}/year/{year}`

- Free navigation: previous/next year controls plus a persistent retro timeline/tuner that jumps to any year. Chronological default start at 1980 (or first year of the selected range).
- Progress is visible and saved picks are preserved.
- **Auto-tour (first visit per year only):**
  - On entering a year (when not already toured), candidate songs reveal one-by-one with roughly **7 seconds of audio each** and visible progress, auto-advancing through the shortlist.
  - Tour is skippable at any time and replayable via a "Replay previews" button.
  - Revisits show the cards directly, with the replay option available.
  - Saving a pick is allowed at any point (during or after the tour).
  - Playback stops/switches when navigating to another year.
- **Autoplay fallback:** Browsers/embeds may block audio without a direct user gesture. Attempt to start from the Play Now click; if blocked, show a clear **"Tap to start preview"** control. Never leave a silent/broken tour.
- **Song cards:** all 5 candidates remain browsable after the tour; each has an individual **Play** button so any song can be played on demand via the official embed.
- **Saving:** one saved song per year, editable anytime (replacing the previous pick for that year). Saving commits immediately with a tactile confirmation and persists to `localStorage` for progress.
- Audio in a bottom "cassette deck" player; official embeds only (see §4).

### 2.3 Results page — `/{locale}/results`

- Results are scoped to the selected/played range.
- Year-by-year grid: **your pick** vs **Community pick** / **Popular pick**, with match indicators.
- Overall match count.
- Era breakdown.
- Sharing:
  - Compact encoded share URL: `/{locale}/results?p=…` (all picks encoded in query string; no backend needed).
  - Copyable text summary.
  - Downloadable retro share-card image is a later enhancement.
- Changing the selected range later never deletes saved picks; picks outside the active range stay stored and reappear when selected again.

### 2.4 Retro visual direction

- 1980s–90s Nepali cassette / radio / print aesthetic:
  - Warm paper/ink palette on dark backgrounds, cassette deck and radio-dial UI motifs, hand-painted signboard/Devanagari display type, subtle CRT grain.
  - Pixel/CRT details only as seasoning; avoid generic 8-bit arcade look.
- Tailwind CSS v4 tokens + bespoke CSS effects. Keep motion subtle and honor reduced motion.

### 2.5 Language & i18n

- Bilingual English/Nepali with a language toggle.
- Route-based locale: `/en/...` and `/ne/...`.
- `<html lang>` per locale.
- Devanagari song/artist names always shown; romanized forms stored too.
- Typed dictionaries (`src/i18n/en.ts`, `src/i18n/ne.ts`), read server-side via `getDictionary(locale)`. No runtime i18n library.
- Default locale for v1: English (`en`).

### 2.6 Accessibility & platform

- Mobile-first responsive web app.
- Keyboard-operable controls, visible focus states, WCAG AA contrast.
- `prefers-reduced-motion` disables CRT grain/scanline/cassette animations.
- Self-hosted fonts.
- No analytics/tracking in v1; add privacy-friendly analytics later only if requested.

---

## 3. Audio & External Content

- **Hybrid source strategy:**
  - Primary: official **Spotify Embeds** (`open.spotify.com/embed/track/{id}`), controllable through the Spotify iFrame API (play/pause/resume/seek, events).
  - Fallback: official **YouTube** embed (video ID).
  - Each song stores both IDs/URLs where available, plus cover-art URL.
- **No re-hosted audio/MP3s in the repo.** Non-commercial use does not remove copyright; embeds/links only.
- The embedded player is third-party styled; our retro cassette/radio chrome wraps around it. Do not attempt to skin or circumvent the embed.
- **Preview offsets:** optional `previewStartSec` per song so the 7-second auto-tour can start at a memorable point; default `0` when absent.
- Cover art: stored external URLs (e.g., Spotify artwork), not downloaded into the repo.

---

## 4. Dataset & Curation

### 4.1 Storage & access

- Raw data lives in `src/data/songs.json`.
- Validated with Zod via a script/test.
- Components must **not** import the JSON directly — all reads go through typed query functions in `src/lib/songs/` (filter by year/era, lookups, etc.).
- Also produce a CSV or readable review sheet for user approval.

### 4.2 Song schema (target)

Each song entry should include:

- `id` / slug
- `year` (1980–2025)
- `era` (era id defined from research)
- `title`: `{ ne, roman }`
- `artist`: `{ ne, roman }`
- `album`
- `genres`: array of tags from a controlled vocabulary
- `blurb`: `{ en, ne }` — one-line bilingual description
- `spotifyId` / `spotifyUrl` (nullable)
- `youtubeId`
- `coverUrl`
- `citations[]` — source URLs used to verify facts
- `popularityEvidence[]` — cited popularity signals (e.g., YouTube views, verifiable charts/streams, Wikipedia/news mentions; Google/search-interest signals allowed)
- `previewStartSec` (optional, number; default 0)

Per-year metadata:

- `popularPickId` — curated popular pick derived from cited popularity evidence, clearly labeled as a curated/editorial pick, not live community votes.
- Era definitions/chapter metadata (from research).

### 4.3 Curation standard

- The user approved the current shortlist as it stands on 2026-12-23, including six open slots and provisional metadata. Five songs per year remains a target, not a condition for proceeding; uncertain facts and popularity must not be presented as verified. See ADR-0006.
- Discovery drafts may use provisional Google AI and user-provided nominations, including research leads for 2026, without treating them as verified facts or changing the 1980-2025 launch range. Exclude Nepali lok geet from the candidate shortlist; review borderline genre classifications. See ADR-0005.
- 5 candidate songs per year for 1980–2025 first pass (~230 entries), expandable to 8 later.
- Selection driven by **popularity** (user directive) using a documented blend of public signals:
  - YouTube view counts as a primary proxy, especially for pre-streaming eras.
  - Verifiable chart/streaming data where it exists.
  - Cited Wikipedia/news mentions and Google/search-interest signals.
  - Older years may include documented cultural-impact picks when hard numbers are missing.
- Record available citations and popularity evidence honestly; leave missing evidence unresolved until it can be supplied.
- The approved shortlist may be corrected or supplemented later without treating the existing provisional metadata as verified.

### 4.4 Research-dependent items (pending `docs/research-nepali-music.md`)

- Culturally meaningful era boundaries and names (not hardcoded decades; data keyed 1980–2025).
- Controlled genre-tag vocabulary for Nepali music.
- Reliable metadata/embed sources and coverage for older Nepali songs.
- Reference-site mechanics details (if research reveals useful specifics).

---

## 5. Community Votes & Popularity Database

The DB exists to handle **live, anonymous community popularity**.

### 5.1 Stack

- **Neon serverless Postgres + Drizzle ORM** (typed schema, checked-in migrations).
- `DATABASE_URL` in `.env.local` (ignored); `.env.example` committed.
- DB credentials stay server-side only; browser never connects to Postgres directly.

### 5.2 Vote model

- Anonymous random **device ID** generated and stored in `localStorage` (no accounts, no IP storage).
- One row per `(year, device_id)` — unique constraint.
- Changing a pick updates (upserts) the same row.
- Minimal table: `votes(id, year, song_id, device_id, created_at, updated_at)` plus aggregate counts grouped by `(year, song_id)`.
- No profiles or raw vote history.

### 5.3 Display rules

- **Community pick** = live DB aggregate top pick.
- **Popular pick** = curated research-backed pick from dataset.
- Show percentages/community ranking only after a minimum threshold (e.g., **5 votes** per year); below threshold show a "Be the first" state. Curated Popular pick acts as fallback when below threshold.
- The two labels must stay distinct and honest: live "Community pick" vs curated "Popular pick".

### 5.4 Rendering with DB

- Year/content pages remain statically generated for speed/SEO.
- Vote submission goes through Next.js server actions/route handlers.
- Result aggregates are fetched dynamically/short-cached; no DB queries from the client.
- Keep API routes/server actions available for future community features.

---

## 6. Architecture & Coding Standards

### 6.1 Stack

- **Next.js App Router** + React 19, **strict TypeScript** (no plain JS app code).
- **Tailwind CSS v4** + **shadcn/ui** primitives re-themed via CSS variables/tokens; bespoke components/CSS for retro visuals. No other UI/component library.
- ESLint (flat config) + Prettier (replaces Oxlint).
- Pre-commit hook runs lint, typecheck, and tests. No bypassing gates.
- Vitest + React Testing Library for data schema validation and logic/components; Playwright for one E2E happy path ("play a year → save a song → see result"), run in CI.
- Deploy on Vercel. Pages statically rendered; no dynamic server needed except vote/data endpoints.

### 6.2 Pattern & boundaries

- Feature-oriented structure:
  - `src/app` — routes (Server Components by default)
  - `src/components/ui` — shadcn primitives (themed)
  - `src/features/<feature>` — domain logic/UI (`game`, `player`, `results`, `timeline`, etc.)
  - `src/lib` — utilities + typed data access (`src/lib/songs/`)
  - `src/data` — dataset JSON + schema
  - `src/i18n` — typed dictionaries
- One-way dependency rule: `src/app → src/features/* → src/components/ui + src/lib`. Features never import from each other. Shared primitives only flow upward from `components/ui` and `lib`.
- Client Components only at interactive leaves; server-first by default.
- No global state library. URL carries locale/year; game state via a small typed module/hook over versioned `localStorage` (e.g., `saveone:v1:picks`) validated with Zod. Pure game logic lives in plain TypeScript functions.
- shadcn used only for accessible behavior primitives (dialog, popover, tooltip, button, tabs), fully re-themed; custom visual set pieces built bespoke — avoid stock shadcn look.

### 6.3 Routing & i18n

- Locale-prefixed static routes:
  - `/{en|ne}`
  - `/{en|ne}/year/{year}` for 1980–2025
  - `/{en|ne}/results` (supports `?p=…` share encoding)
- `generateStaticParams` for locale/year routes.
- Typed dictionaries, no i18n runtime library.

### 6.4 Tooling, CI & deployment

- ESLint + Prettier + strict TS + pre-commit gate.
- GitHub Actions CI running lint/typecheck/unit/E2E.
- Vercel deployment; content SSG + server endpoints for votes.
- No analytics/tracking in v1.

---

## 7. Session Handover & Documentation Rules

Maintain these files:

- `AGENTS.md` — operating rules for agents; read docs first, update docs before ending.
- `docs/plan.md` — this shared plan (source of truth).
- `docs/coding-standards.md` — detailed conventions/tooling (to be written in phase 1).
- `docs/architecture.md` — detailed architecture (to be written in phase 1).
- `docs/progress.md` — done / next / open questions; updated every work session.
- `docs/decisions/ADR-*.md` — record each settled significant decision.
- `docs/research-nepali-music.md` — background research brief (from research agent).

**Hard rule:** every work session ends by updating `docs/progress.md` and adding an ADR for any settled decision, so another session can continue smoothly.

---

## 8. Build Order

1. **Phase 0 — Research:** finish `docs/research-nepali-music.md` (background agent).
2. **Phase 1 — Docs/scaffold:** write `AGENTS.md`, `docs/coding-standards.md`, `docs/architecture.md`, `docs/progress.md`, initial ADRs; migrate repo from Vite starter to Next.js App Router + TypeScript + Tailwind v4 + shadcn + ESLint/Prettier + CI. Remove unused Vite starter files/assets. No feature code before standards + data approval.
3. **Phase 2 — Dataset:** prepare `src/data/songs.json` from the approved shortlist for 1980–2025, including years with fewer than five songs; record uncertain details and available evidence without claiming verification. Resolve media rights before adding player assets.
4. **Phase 3 — DB:** Neon Postgres + Drizzle `votes` schema/migrations, env example, vote API/server action, threshold aggregation.
5. **Phase 4 — Features (vertical slices):** design tokens + shell → landing (year cards/range/Play Now) → year gameplay (auto-tour, deck player, save/edit, navigation) → results + share → DB votes/community picks.
6. **Phase 5 — Quality/launch:** tests (schema/logic/RTL/Playwright E2E), accessibility audit, reduced-motion check, Vercel deploy.

---

## 9. Locked Decisions Quick List

- Next.js App Router + strict TypeScript; migrate off Vite before features.
- Tailwind v4 + shadcn (themed); bespoke retro visuals.
- 1980–2025; user-approved shortlist, five songs/year target, with uncertain evidence clearly identified.
- Bilingual EN/NE with route locales.
- Spotify embeds primary + YouTube fallback; no hosted audio.
- Dark retro tuner landing, no images, year-card contiguous range.
- 7-second sequential auto-tour per year on first visit, skippable/replayable.
- One editable saved pick per year; localStorage; non-destructive range changes.
- Results with your pick vs Community/Popular pick, era breakdown, encoded share URL.
- Neon + Drizzle live anonymous votes (device ID, threshold 5), distinct Community vs Popular pick.
- No analytics v1; public, non-commercial.
- Docs/handover files updated at end of every session.
