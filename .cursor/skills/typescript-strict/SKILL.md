---
name: typescript-strict
description: Apply strict TypeScript conventions—narrow types, module boundaries, exhaustive unions, no any, testable patterns. Use when writing or reviewing TS/TSX, fixing type errors, or tightening typings.
---

# TypeScript Strict

## Rules
- `strict` mindset even if tsconfig is loose: no implicit `any`
- Prefer `unknown` + narrowing over `any`
- Discriminated unions > boolean flag soup
- Public APIs: explicit return types on exported functions
- Avoid `enum`; prefer `as const` objects + union types
- Validate at boundaries (I/O, query params); trust internals after narrow
- Never silence with `@ts-ignore` / `as any` without a one-line why

## React/Next
- Server vs Client boundaries typed; no leaking server-only types to client bundles
- Props: prefer interfaces for objects; compose with `&` or `Pick`/`Omit`
- Event handlers: use React types, not `Function`

## Checklist
- [ ] Exhaustive `switch` on unions
- [ ] Nullability intentional (`T | null` not optional everywhere)
- [ ] Errors typed or wrapped consistently
