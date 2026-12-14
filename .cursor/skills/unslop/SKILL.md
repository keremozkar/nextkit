---
name: unslop
description: Detect and remove AI slop from generated diffs before merge—verbose boilerplate, fake robustness, redundant abstractions, filler comments. Use when cleaning AI-generated code, reviewing agent output, or the user says unslop, slop, or cleanup the diff.
---

# Unslop

## Goal
Ship idiomatic code that looks human-written and project-native.

## Kill list
- Narrating comments (`// increment counter`, `// import react`)
- Try/catch that only rethrow or `console.log`
- Useless wrappers / indirection with one call site
- Over-generic helpers for a single use
- Defensive null checks that TypeScript already proves
- `as any` / `!` to silence errors instead of fixing types
- Placeholder TODOs left as if finished
- Duplicate utilities that already exist in the repo

## Process
1. Diff the change set
2. For each file: delete slop first, then simplify
3. Prefer deleting code over adding abstraction
4. Match neighboring file style (imports, naming, error handling)
5. Re-run typecheck/tests if present

## Done when
A senior reviewer would not guess an LLM wrote it.
