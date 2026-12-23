# Progress

Updated: 2026-12-22

## Current status

- Grilling/planning session completed. All major product, data, architecture, and UX decisions agreed and captured in `docs/plan.md`.
- `docs/research-nepali-music.md` contains the reference-site, Nepali music, rights and retro-design research brief.
- The repo has migrated from Vite to a minimal Next.js App Router + TypeScript scaffold.
- A dataset review seed sheet now records nine song nominations across eight years; none is approved and none of those years has five evidence-complete candidates.
- Feature implementation has **not** started; the sourced 1980–2025 dataset remains incomplete and unapproved.

## Done

- [x] Product concept, year range 1980–2025, 5 songs/year, bilingual EN/NE, retro cassette/radio direction.
- [x] Audio strategy: Spotify embed primary + YouTube fallback, no hosted audio, optional `previewStartSec`.
- [x] Landing: dark retro tuner, no images, year cards with contiguous range selection, Play Now/Continue.
- [x] Year gameplay: 7s one-by-one auto-tour on first visit, skippable/replayable, individual play, one editable saved pick/year, free navigation, localStorage.
- [x] Results: your pick vs Community/Popular pick, match count, era breakdown, encoded share URL + copy summary.
- [x] Data standards: sourced popularity evidence, citations, user approval workflow.
- [x] DB: Neon + Drizzle live anonymous votes, device ID, threshold 5, Community vs Popular pick distinction.
- [x] Architecture/standards: Next.js App Router, strict TS, Tailwind v4 + shadcn, feature boundaries, SSG + server actions, testing, CI, Vercel.
- [x] Research brief completed: reference mechanics, Nepali music eras, metadata sources, rights and retro references.
- [x] Coding standards and architecture documents created.
- [x] Next.js migration scaffold created with `/en` and `/ne` static routes, typed dictionaries and quality tooling.
- [x] Vite starter application removed.
- [x] Handover docs and ADRs kept in the repository.
- [x] Dataset curation started in `docs/dataset-review.md`; supported nominations, evidence limitations, coverage queue, and open review decisions recorded.

## Next steps (in order)

1. Run and stabilize the migrated quality gates (format, lint, typecheck, unit and E2E).
2. Complete one minimal RTL unit test and the Playwright landing smoke test.
3. Phase 2: continue year-by-year research from `docs/dataset-review.md` until all 46 years have 5 candidates, verified year evidence, and cited popularity evidence. Keep preview IDs/artwork out until platform-term and rights questions are resolved.
4. Present the evidence-complete review sheet for user approval/swaps; only then create and validate `src/data/songs.json` and assign each year's `popularPickId`.
5. Phase 3: Neon + Drizzle schema/migrations, `.env.example`, vote server action/route and threshold aggregation.
6. Phase 4: implement features in slices (shell/tokens → landing → year gameplay → results/share → DB votes).
7. Phase 5: tests, accessibility/reduced-motion audit and Vercel deploy.

## Open questions / blockers

- Dataset approval remains required before feature implementation.
- Exact final era and genre taxonomy remain editorial choices to verify during dataset curation.
- Current source set is not sufficient for a complete or defensible 230-song shortlist; the review sheet intentionally marks coverage and popularity gaps instead of filling them with unverified guesses.
- The research brief's Spotify/YouTube preview assumptions conflict with the platform terms it cites; the audio product decision needs resolution before player IDs are populated.
- Need Neon account/`DATABASE_URL` before Phase 3 (user action).
- No analytics/tracking in v1 (deferred).
