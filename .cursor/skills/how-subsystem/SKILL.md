---
name: how-subsystem
description: Explain how a subsystem works and where new code should live before changing it. Use when onboarding to an area, before a feature in an unfamiliar module, or when the user asks how does X work.
---

# How (Subsystem)

## Map
1. Entry points (routes, UI, jobs, CLI)
2. Core types / schema
3. Call graph (who calls whom)
4. External deps (DB, APIs, queues)
5. Invariants & failure modes
6. **Where new code belongs**

## Output
Short tour + file pointers + recommended extension point. No drive-by refactors.
