---
name: fix-root-cause
description: Trace recurring bugs or hotfixes to their true source before patching again. Use when a bug returns, a hotfix only masks symptoms, or the user says root cause.
---

# Fix Root Causes

## Protocol
1. Reproduce reliably
2. Write the failing assertion / observed fact
3. Bisect / binary search the cause
4. Name the invariant that was violated
5. Fix the invariant (schema, type, guard, design)
6. Add a regression test
7. Remove the symptom-only patch if obsolete

## Ban
Silent catch, retry-without-understanding, “just add null check” as the only fix when data should not be null.
