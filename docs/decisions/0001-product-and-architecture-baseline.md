# ADR-0001: Save One: Nepali Music — Product & Architecture Baseline

- **Status:** Accepted
- **Date:** 2026-12-22

## Context

The user wants to build an application similar to `https://saveonegame.com/music` but for Nepali music with a retro design, starting with data collection. A grilling session settled the product, data, and architecture decisions before implementation. This ADR records the baseline; detailed decisions live in `docs/plan.md`.

## Decisions

- **Product:** Bilingual (EN/NE), public, non-commercial web app "Save One: Nepali Music" covering 1980–2025; players save one curated Nepali song per year.
- **Landing:** Single dark retro tuner screen, no images, year cards supporting contiguous range selection, Play Now/Continue.
- **Gameplay:** 7-second sequential auto-tour per year (first visit, skippable/replayable), individual play via embeds, one editable pick per year, free year navigation, localStorage progress.
- **Results:** Year grid comparing player pick vs live Community pick / curated Popular pick, match count, era breakdown, encoded share URL + copy summary.
- **Audio:** Official Spotify embeds primary, YouTube fallback; no re-hosted audio; optional `previewStartSec`.
- **Data:** `src/data/songs.json` validated with Zod, accessed only through `src/lib/songs/`; 5 songs/year first pass; sourced popularity evidence and citations; user approves the dataset.
- **Popularity DB:** Neon serverless Postgres + Drizzle, minimal `votes` table unique on `(year, device_id)`, anonymous device ID in localStorage, threshold 5 votes before showing percentages, distinct Community vs Popular pick labels.
- **Architecture:** Next.js App Router + strict TypeScript + Tailwind v4 + themed shadcn/ui; feature-oriented dependency rule; SSG content + server-side vote endpoints; route-based locales with typed dictionaries; Vercel deployment; no analytics in v1.
- **Tooling:** ESLint/Prettier/pre-commit gates; Vitest/RTL + Playwright E2E in CI.
- **Process:** Documentation and session handover (`AGENTS.md`, `docs/coding-standards.md`, `docs/architecture.md`, `docs/progress.md`, ADRs) maintained every session; build order docs → scaffold → dataset approval → DB → features.

## Consequences

- Implementation must not begin feature code until standards/architecture docs exist and the dataset is approved.
- The Vite starter must be migrated to Next.js before feature work.
- External embeds and DB credentials are the main external dependencies; no audio is stored in the repo.
- Era names and genre taxonomy wait on `docs/research-nepali-music.md`.
