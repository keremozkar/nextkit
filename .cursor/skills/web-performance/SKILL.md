---
name: web-performance
description: Audit and improve web performance—Core Web Vitals, assets, rendering, caching. Use for speed issues, LCP/INP/CLS, or performance reviews.
---

# Web Performance

## Checklist
- LCP: hero image/font priority; avoid late discovery
- INP: break long tasks; defer non-critical JS
- CLS: sizes on media; reserve space for async UI
- Fonts: subset, `font-display`, preload critically
- JS: code-split; kill unused deps
- Cache: immutable hashed assets; sensible HTML cache

Prefer evidence (traces) over folklore.
