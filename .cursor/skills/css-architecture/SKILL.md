---
name: css-architecture
description: CSS architecture—tokens, layers, specificity discipline, cascade strategy. Use when organizing styles beyond ad-hoc utilities.
---

# CSS Architecture

## Prefer
- Design tokens → semantic classes/utilities
- Low specificity; avoid `!important`
- Clear layering (reset → tokens → base → components → utilities)
- Colocate component styles or consistent utility policy — pick one system
