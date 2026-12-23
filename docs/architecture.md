# Architecture

## Summary

Save One: Nepali Music is a statically rendered Next.js App Router application with a small server-side vote path. The app is bilingual, mobile-first and intentionally avoids accounts, analytics and self-hosted audio.

## Route structure

- `/{locale}` — landing and year-range selection
- `/{locale}/year/{year}` — yearly candidates, preview/tour, playback and saved pick
- `/{locale}/results` — range-scoped saved picks and community/popularity comparison

Supported locales are `en` and `ne`. Static routes use `generateStaticParams` for locales and 1980–2025 years.

## Source layout

```text
src/
  app/                 Route entry points and route layouts
  components/ui/       shadcn primitives and shared presentation primitives
  features/
    game/              Range selection and local progress behavior
    player/            Embed/player orchestration
    timeline/          Year navigation and era presentation
    results/           Encoding and results comparison
  i18n/                Typed dictionaries
  lib/
    songs/             Zod-backed song accessors
    progress/          Versioned localStorage model
    share/             Result encoding/decoding
  data/
    songs.json         Approved dataset (not imported by components)
  db/                  Drizzle schema and server-only database modules
```

## Dependency rule

```text
src/app -> src/features/* -> src/components/ui + src/lib
```

Features do not import other features. Shared UI and library modules remain below features. Route components compose features and do not own domain logic.

## Rendering

- Landing, year and results content are Server Components or statically prerendered where possible.
- Interactive controls are small Client Components at leaves.
- Embedded audio runs only in the player feature; the rest of the page remains server-renderable.
- Vote submission and aggregate reads occur in server actions or route handlers, never directly in the browser.

## Dataset

The raw data is `src/data/songs.json`. A Zod schema validates it during build/tests and a typed accessor module exposes:

- lookup by song ID
- lookup/listing by year
- era filtering
- popular-pick lookup

Components never import JSON directly.

## Local progress

A versioned Zod-validated object stores one editable pick per year and toured-year state. The store lives behind a typed module and does not use a global state library.

Planned key:

```text
saveone:v1:picks
```

Changing a range does not delete saved picks. Invalid stored values fall back safely.

## Community votes

Neon Postgres is accessed through Drizzle only from server code.

The minimal vote row is keyed uniquely by `(year, device_id)`. Submitting a replacement updates the existing row. A random device ID is stored in localStorage; no account or IP profile is retained.

Aggregates are grouped by `(year, song_id)`. Percentages remain hidden below five votes for a year. The live community top pick and the curated popular pick remain separate in the UI and data model.

## i18n

Typed dictionaries live in `src/i18n/en.ts` and `src/i18n/ne.ts`. Locale is route-derived. There is no runtime i18n package.

Song titles and artist names contain both Devanagari and roman forms. The UI dictionary provides English/Nepali labels and status text.

## External content

- Primary player: Spotify embed, where a Spotify track ID exists
- Fallback player: YouTube embed
- No MP3, WAV or cover files are hosted by this repository
- External cover URLs and embed IDs are data fields, not runtime fetch dependencies

## Quality and deployment

- Prettier and ESLint enforce formatting and static quality.
- Strict TypeScript checks the application and test code.
- Vitest and RTL cover schemas, pure logic and component behavior.
- Playwright covers play → save → result navigation.
- GitHub Actions runs quality gates in CI.
- Vercel hosts static content; server actions/routes handle votes.
