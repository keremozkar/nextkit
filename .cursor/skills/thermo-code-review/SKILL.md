---
name: thermo-code-review
description: Extremely strict maintainability audit that surfaces deep structural issues instead of nits. Use for ambitious code review, pre-merge quality gates, or when the user wants thermo-nuclear / ruthless review.
---

# Thermo Code Review

## Severity
- **P0** Ship-blocker (correctness, security, data loss)
- **P1** Structural (wrong boundary, leaky abstraction, untestable)
- **P2** Maintainability (complexity, naming, duplication)
- **P3** Nit (style) — mention sparingly

## Audit axes
1. Correctness & edge cases
2. API / module boundaries
3. Failure modes & idempotency
4. Performance hot paths
5. Security (authz, injection, secrets)
6. Testability of the change
7. Blast radius outside the diff

## Output format
```
## Verdict: APPROVE | REQUEST CHANGES | BLOCK
## P0/P1 findings
- [file:line] issue → concrete fix
## Structural recommendations
## What is already strong
```

Do not rubber-stamp. Prefer fewer, deeper findings.
