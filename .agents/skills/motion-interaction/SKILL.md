---
name: motion-interaction
description: Purposeful UI motion—micro-interactions, springs, scroll choreography, hardware-safe transforms. Use for animations, loaders, hover physics, GSAP/Framer Motion work.
---

# Motion & Interaction

## Principles
- Animate `transform`/`opacity` only
- Prefer springs over linear for UI chrome
- Stagger lists; don’t mount everything at once
- Respect `prefers-reduced-motion`

## Implementation
- Framer Motion: `layout` / `layoutId` for shared transitions; motion values outside React state for continuous tracking
- GSAP: ScrollTrigger with clear scrub/pin intent; kill on unmount
- CSS: custom properties for speed/color (`--uib-speed`)

## Ban
Animating `top/left/width/height`; infinite decorative noise without hierarchy.
