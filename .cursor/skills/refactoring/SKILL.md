---
name: refactoring
description: Safe refactoring—behavior-preserving steps, characterization tests, incremental PRs. Use when cleaning structure without feature change.
---

# Refactoring

## Rules
- Characterization tests first when coverage thin
- One transformation type per PR when possible
- Stay green; no drive-by features
- Delete dead code after move
