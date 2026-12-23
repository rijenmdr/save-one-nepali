# AGENTS.md — Save One: Nepali Music

This file is auto-read by coding agents. Read these docs before doing anything:

1. `docs/plan.md` — agreed product/data/architecture plan (source of truth)
2. `docs/progress.md` — current status, next steps, open questions
3. `docs/coding-standards.md` — coding conventions (once created)
4. `docs/architecture.md` — detailed architecture (once created)
5. `docs/research-nepali-music.md` — research brief (once available)
6. `docs/decisions/` — ADRs for settled decisions

## Current phase

Planning complete (2026-12-22). Implementation has **not** started. Research brief pending, then Phase 1 (docs + Next.js/Tailwind/shadcn migration/tooling/CI), then Phase 2 dataset approval, Phase 3 DB, Phase 4 features.

See `docs/plan.md` §8 for the full build order.

## Non-negotiables

- **Stack:** Next.js App Router + React 19 + strict TypeScript. Migrate off Vite starter before building features.
- **UI:** Tailwind CSS v4 + shadcn/ui primitives (re-themed via CSS variables) + bespoke retro CSS. No other UI library.
- **No feature code before** coding standards/architecture docs exist and the dataset is approved.
- **Do not self-host or re-host audio.** Spotify embeds primary, YouTube fallback; embed/links only.
- **Never import `src/data/songs.json` directly in components** — go through `src/lib/songs/` typed accessors; dataset is Zod-validated.
- **Dependency rule:** `src/app → src/features/* → src/components/ui + src/lib`; features never import from each other.
- **Server Components by default**; Client Components only at interactive leaves. No global state library.
- **Bilingual:** route locales `/en` and `/ne`, typed dictionaries, no runtime i18n library.
- **Accessibility:** mobile-first, keyboard operable, WCAG AA, honor `prefers-reduced-motion`.
- **Privacy:** anonymous random device ID only for votes; no accounts, no IP storage, no analytics/tracking in v1.
- **DB:** Neon Postgres + Drizzle; `votes` table unique on `(year, device_id)`; server-side only; show percentages only above threshold.
- **Handover rule:** every work session must end by updating `docs/progress.md` and adding an ADR under `docs/decisions/` for any settled decision. Keep `docs/plan.md` in sync when plans change.
- **Quality gates:** ESLint + Prettier + strict TS + pre-commit hook (lint, typecheck, tests) + tests in CI. Do not bypass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
