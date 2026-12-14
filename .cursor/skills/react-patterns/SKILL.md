---
name: react-patterns
description: Modern React patterns—server/client boundaries, effects discipline, composition. Use for React/Next implementation quality.
---

# React Patterns

## Rules
- Server Components default in Next; isolate client islands
- Effects for sync with external systems — not derived state
- Prefer composition to prop-drilling sprawl
- Keys stable; lists virtualized when long
- Don’t memoize by default without evidence (unless project requires)
