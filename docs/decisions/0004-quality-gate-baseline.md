# ADR-0004: Quality Gate Baseline

- **Status:** Accepted
- **Date:** 2026-12-23

## Context

The migrated scaffold passed lint, typecheck, unit and E2E tests, but a clean gate run was fragile:

- `test-results/.last-run.json` and `tsconfig.tsbuildinfo` were tracked generated files rewritten by every run.
- `next-env.d.ts` and other files could be checked out with CRLF on Windows, failing Prettier.
- A stale `.oxlintrc.json` remained from the removed Oxlint setup even though ESLint is authoritative.
- CI did not run the production build.

## Decision

- Treat generated artifacts as disposable: ignore `*.tsbuildinfo`, `test-results/`, `playwright-report/`, and `blob-report/`, and remove the previously tracked files from Git.
- Enforce LF line endings with `.gitattributes` (`* text=auto eol=lf`).
- Remove `.oxlintrc.json`; ESLint flat config remains the only linter.
- Run `npm run build` in CI after unit tests.
- Keep the minimal RTL test for the English landing page and the Playwright landing smoke test as the pre-feature test baseline.

## Consequences

- Local and CI gate runs no longer dirty the tree.
- The full documented gate set is format check, lint, typecheck, unit tests, E2E tests, and production build.
- Feature work remains blocked until the sourced dataset is approved.
