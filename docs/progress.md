# Progress

Updated: 2026-12-23

## Current status

- Grilling/planning session completed. All major product, data, architecture, and UX decisions agreed and captured in `docs/plan.md`.
- `docs/research-nepali-music.md` contains the reference-site, Nepali music, rights and retro-design research brief.
- The repo has migrated from Vite to a minimal Next.js App Router + TypeScript scaffold.
- Migrated quality gates are verified locally: format check, lint, typecheck, unit tests (including RTL), Playwright landing smoke test, and production build.
- The user approved `docs/research/dataset/user-nominations-1980-2026.md` as the current shortlist on 2026-12-23. It contains 229 named entries and six open slots across 1994, 1996, 1999, 2002 and 2008; its years, credits and genres remain unverified.
- Feature implementation has **not** started; the approved shortlist has not yet been converted into app data. The 2026 research does not extend the app's launch range.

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
- [x] Quality gates stabilized: generated test/build artifacts ignored, LF line endings enforced, stale Oxlint config removed, CI runs production build (ADR-0004).
- [x] Minimal RTL test added for the English landing page; Playwright landing smoke test passes.
- [x] 1980–1989 evidence-gap research completed in `docs/research/1980-1989-shortlist.md`; 1985 has the sole defensible seed (`Kahile Kahin`) and the remaining 49 slots remain unverified.
- [x] 2020–2025 first-pass evidence audit completed in `docs/research/2020-2025-shortlist.md`; 2024 has five press-backed nominations, while 2020–2023 and 2025 remain open rather than populated without primary or strong original-year evidence.
- [x] 2010–2019 first-pass evidence audit completed in `docs/research/2010-2019-shortlist.md`; it records defensible seeds and leaves unsupported slots open rather than inventing candidates.
- [x] 2000–2009 first-pass evidence audit completed in `docs/research/2000-2009-shortlist.md`; official Nepathya discography and reputable press provide a small set of seeds, while unsupported slots remain open rather than being filled with reissue/store/upload dates or guessed titles.
- [x] 1990–1999 evidence-gap research completed in `docs/research/1990-1999-shortlist.md`; named seeds are separated from unresolved slots and no reissue/upload/store dates are treated as original years.
- [x] User-provided nominations captured in `docs/research/dataset/user-nominations-1980-2026.md`, with uncertain years and credits, genre-review caveats, and open slots recorded separately from the evidence audits.
- [x] Removed the redundant dataset research README; the plan and review sheet retain the curation and approval instructions.
- [x] User approved the current shortlist as it stands, including its open slots and provisional details (ADR-0006).
- [x] Approved 1980–2025 shortlist converted to `src/data/songs.json` with 224 provisional entries and no invented replacements for six open slots.
- [x] Zod dataset schema, typed song accessors and validation tests added under `src/lib/songs/` (ADR-0007).

## Next steps (in order)

1. Correct factual and genre issues as they are found; assign `popularPickId` only when comparative evidence supports it.
2. Phase 3: Neon + Drizzle schema/migrations, `.env.example`, vote server action/route and threshold aggregation.
3. Phase 4: implement features in slices (shell/tokens → landing → year gameplay → results/share → DB votes/community picks).
4. Phase 5: tests, accessibility/reduced-motion audit and Vercel deploy.

## Open questions / blockers

- Exact final era and genre taxonomy remain editorial choices to verify during dataset curation.
- Six shortlist slots remain open; the user accepted the list as it stands. Review entries for folk classification, duplicate recordings and inaccurate AI-provided years or credits as corrections become available.
- Popularity and original-release evidence is incomplete; do not present provisional claims as verified or unsupported popularity picks as measured facts.
- The research brief's Spotify/YouTube preview assumptions conflict with the platform terms it cites; the audio product decision needs resolution before player IDs are populated.
- Need Neon account/`DATABASE_URL` before Phase 3 (user action).

- No analytics/tracking in v1 (deferred).
