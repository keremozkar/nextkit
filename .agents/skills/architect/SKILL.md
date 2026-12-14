---
name: architect
description: Shape system architecture before coding—modules, boundaries, data flows, tradeoffs, and phased delivery. Use for greenfield features, refactors, or when the user asks for architecture, design, or module plan.
---

# Architect

## Deliverable (before code)
1. **Context** — current system + goal
2. **Options** (2–3) with tradeoffs
3. **Decision** — chosen option + why
4. **Module map** — boundaries & ownership
5. **Data flow** — requests, events, persistence
6. **Phased plan** — smallest shippable slices
7. **Risks & open questions**

## Principles
- Separate before serializing shared state
- Make operations idempotent at boundaries
- Subtract before add — prefer fewer moving parts
- Encode invariants in types and schema, not comments

## Stop condition
Enough clarity that an implementer agent can execute phase 1 without inventing architecture.
