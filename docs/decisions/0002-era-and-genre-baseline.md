# ADR-0002: Era and Genre Baseline

- **Status:** Accepted
- **Date:** 2026-12-22

## Context

The research brief identifies broad historical eras but the product plan requires the dataset and UI to have stable identifiers for 1980–2025.

## Decision

Use stable era IDs rather than decade labels for dataset filtering:

- `cassette-rise`: 1980–1989
- `pop-expansion`: 1990–1999
- `digital-fm`: 2000–2009
- `youtube-indie`: 2010–2019
- `platform-native`: 2020–2025

Use this controlled starting genre vocabulary:

- `adhunik`
- `lok-geet`
- `lok-pop`
- `dohori`
- `tamang-selo`
- `filmi-geet`
- `pop`
- `rock`
- `metal`
- `nephop`
- `ghazal`
- `bhajan`
- `classical`
- `indie`

The exact era ranges remain editorially editable in data/architecture, but no UI should assume decade-only chapter names. `1980–2025` remains the locked launch scope.

## Consequences

- Schema and UI need an era ID plus bilingual era labels.
- A song may have multiple genre tags.
- Terms are controlled English identifiers; dictionaries supply localized labels.
- The taxonomy may expand after dataset review, but additions require an ADR or plan update.
