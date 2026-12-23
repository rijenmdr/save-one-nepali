# ADR-0007: Install Provisional App Dataset

- **Status:** Accepted
- **Date:** 2026-12-23

## Decision

Convert the approved 1980–2025 shortlist into `src/data/songs.json` as provisional app data. The data contains 224 named nominations, preserving the six open slots with no invented replacements.

Unknown credits, original years, genres and popularity evidence remain explicit or marked `unknown`; no song receives a popularity ranking or `popularPickId`. External player IDs and artwork remain excluded until rights and platform-term decisions are resolved.

Typed Zod accessors are the only application read path for the dataset.

## Consequences

- Feature work can build against a stable typed song model while factual curation continues.
- The app must support incomplete year lists and must not present provisional blurb, genre or popularity text as verified fact.
- Existing evidence audits and the approved shortlist remain correction sources.
