---
name: color-system
description: Build semantic color systems—roles, ramps, contrast, dark mode, psychology by category. Use when choosing palettes, fixing contrast, or the user mentions renk, color, palette, or theme colors.
---

# Color System

## Output a full palette
- primary / secondary / accent (CTA)
- bg / surface / elevated
- text primary / secondary / muted
- border / focus ring
- success / warning / error / info
- dark-mode counterparts

## Rules
1. One accent; restrain saturation for UI chrome
2. Semantic roles — never raw hex in features if tokens exist
3. WCAG AA: 4.5:1 body, 3:1 large/UI
4. Ban default AI purple/indigo glow clichés unless brand requires
5. State psychology rationale (trust/energy/calm/luxury) for the category
6. Tint borders/shadows to surface hue

Deliver CSS variables + hex table + contrast notes.
