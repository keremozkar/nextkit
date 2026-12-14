---
name: tailwind-patterns
description: Tailwind best practices—tokens via theme, @apply sparingly, responsive/variant patterns, v3 vs v4 awareness. Use for Tailwind UI work.
---

# Tailwind Patterns

## Rules
- Check Tailwind major version before syntax
- Extend theme for repeated values; don’t invent random hex utilities everywhere
- `@apply` only for true repeated component primitives
- Prefer `gap` + grid/flex; avoid magic calc widths
- Dark mode via tokens/classes consistently
