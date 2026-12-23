# ADR-0003: Next.js Migration Baseline

- **Status:** Accepted
- **Date:** 2026-12-22

## Context

The repository began as a Vite + React starter. The agreed architecture requires Next.js App Router, strict TypeScript, static locale routes and server-side vote endpoints.

## Decision

Migrate the starter to Next.js 16 App Router with React 19 and strict TypeScript. Use Tailwind CSS v4, themed shadcn-oriented primitives, ESLint flat config, Prettier, Vitest/RTL, Playwright and Husky quality gates.

Keep only a minimal bilingual scaffold until the sourced dataset is approved. The `/en` and `/ne` routes are static; `/` redirects to `/en`.

## Consequences

- Vite files and the Vite starter application are removed.
- Product feature code remains blocked until dataset approval.
- CI validates formatting, lint, types, unit tests and the Playwright happy-path scaffold.
