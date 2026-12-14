---
name: design-system
description: Enforce a coherent design system—tokens, type scale, spacing, components, dark mode, interaction states. Use when creating or extending a design system or when UI inconsistency appears.
---

# Design System

## Tokens
- Color: bg/fg/muted/accent/danger — semantic names
- Type: display / title / body / mono — limited scale
- Space: 4/8/12/16/24/32/48/64
- Radius & elevation: few steps, tinted shadows

## Components
- Compose primitives; avoid one-off snowflakes
- Document variants (size, intent, state)
- 5 states where interactive: default/hover/focus/active/disabled + loading

## Rules
No raw hex in feature UI if tokens exist. Extend tokens instead of hardcoding.
