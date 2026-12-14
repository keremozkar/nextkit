---
name: dark-theme
description: Token-based light/dark theming with correct contrast and no missing mappings. Use when adding dark mode or fixing theme bugs.
---

# Dark Theme

## Rules
- Semantic tokens only (`--bg`, `--fg`, `--border`)
- Test both themes for every new surface
- Avoid pure `#000` / `#fff` extremes; use layered neutrals
- Tint shadows/borders to surface hue
- Charts/images need dark-specific variants when contrast fails
