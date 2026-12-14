---
name: frontend-design
description: Distinctive production-grade UI that avoids generic AI aesthetics—intentional palette, typography, layout, motion, and copy. Use when building or reshaping interfaces, landing pages, dashboards, or any visual frontend work.
---

# Frontend Design

## Before code
State a brief design direction (aesthetic, audience, one bold choice). If it looks like a generic AI template, revise first.

## Hard bans
- Inter / Roboto / Arial as “premium” display
- Purple-on-white / indigo glow clichés
- Centered cookie-cutter heroes when asymmetry fits
- Cards wrapping every block
- Emoji as UI icons

## Do
- One accent; restrained saturation
- Expressive type pairing with clear hierarchy
- Real spacing rhythm (8px); generous section breathing
- Motion with purpose (2–3 orchestrated moments)
- Full interaction states: loading / empty / error / active

## Stack defaults (override if project differs)
React/Next + Tailwind; check `package.json` before adding deps. Prefer `min-h-[100dvh]` over `h-screen`.

For this repo’s stronger taste locks, also load `design-taste-frontend` or `high-end-visual-design`.
