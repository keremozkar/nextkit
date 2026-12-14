---
name: e2e-playwright
description: Author and maintain Playwright end-to-end tests with resilient locators and CI-friendly setup. Use when adding E2E coverage or debugging flaky browser tests.
---

# Playwright E2E

## Rules
- Prefer `getByRole` / label locators
- Avoid brittle CSS/xpath
- Isolate test data; no dependence on uncleared state
- Deterministic waits (locator assertions), not fixed sleeps
- Page objects only when reuse is real

## Scope
Critical user journeys first — auth, checkout, core create/edit.
