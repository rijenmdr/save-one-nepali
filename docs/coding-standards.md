# Coding Standards

## Scope

These conventions apply to the Next.js migration and all application code. The plan in `docs/plan.md` is authoritative.

## Stack

- Next.js App Router, React 19, strict TypeScript
- Tailwind CSS v4 with CSS variable design tokens
- shadcn/ui for accessible primitives only; bespoke retro components for product visuals
- Vitest + React Testing Library; Playwright for the happy-path E2E test
- ESLint flat config and Prettier

## TypeScript

- No plain JavaScript application files. JS configs may remain only where a tool requires them.
- `strict: true`; do not use `any`, `@ts-ignore`, or implicit unsafe casts.
- Prefer inferred types for local values and explicit types at module/public boundaries.
- Use Zod for untrusted and persisted external data.
- Keep pure domain logic in plain TypeScript modules.

## React and Next.js

- Server Components are the default.
- Use Client Components only for interactive leaves and add `'use client'` at the top.
- Do not introduce global state libraries.
- Locale, year, and share state belong in URLs or validated local state; no hidden singleton stores.
- Use `generateStaticParams` for locale and year routes.
- Never put database credentials or server-only modules in Client Components.

## Feature boundaries

- Allowed dependency flow: `src/app -> src/features/* -> src/components/ui + src/lib`.
- Features must not import another feature.
- Shared domain access lives in `src/lib`.
- UI primitives live in `src/components/ui`.
- Route files stay thin and compose feature components.

## Dataset

- `src/data/songs.json` is the only raw song-data source.
- Components must never import it directly.
- Reads use typed Zod-backed accessors in `src/lib/songs`.
- Every curation entry requires citations and popularity evidence before dataset approval.
- External audio and artwork remain embed/link-only; do not add re-hosted media.

## Styling and accessibility

- Mobile-first, WCAG AA, visible keyboard focus, semantic controls and labels.
- Use Tailwind utilities plus shared CSS variables and scoped CSS for bespoke motifs.
- No stock shadcn visual defaults: re-theme primitives through the design-token layer.
- Honor `prefers-reduced-motion` for grain, scanlines, cassette and dial animation.
- Do not use images for the landing page.

## State and storage

- Local progress is versioned (for example `saveone:v1:picks`) and validated with Zod.
- Invalid or obsolete stored data must fall back safely and be recoverable.
- Saved picks are never removed by changing the active year range.

## Testing

- Test pure logic and Zod schemas separately from UI rendering.
- Use RTL for interactive component behavior and accessibility-relevant output.
- Playwright covers one complete year play/save/result flow.
- Tests must not depend on live Spotify, YouTube or Neon services.

## Commands and quality gates

- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run test:e2e`
- `npm run build`
- Pre-commit runs formatting, lint, typecheck and tests.
- Do not bypass a failing pre-commit or CI gate.

## Documentation

- Update `docs/progress.md` before ending any work session.
- Add or update an ADR for a settled product or architecture decision.
- Keep `docs/plan.md` synchronized with changed plans.
