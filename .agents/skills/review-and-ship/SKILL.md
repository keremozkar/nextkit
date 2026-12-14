---
name: review-and-ship
description: Review local changes for correctness and risk, then prepare a clean PR. Use when finishing a feature, shipping, or the user says review and ship.
---

# Review and Ship

## Checklist
- [ ] Diff matches intent (no drive-by)
- [ ] Types/tests/lint green (or noted why not)
- [ ] Security-sensitive paths checked
- [ ] Docs/changelog if user-facing
- [ ] PR title conventional; body has summary + test plan

## Then
Create/update PR with clear test plan. Do not force-push protected branches.
