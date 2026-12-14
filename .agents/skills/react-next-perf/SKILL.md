---
name: react-next-perf
description: React/Next performance—eliminate waterfalls, shrink bundles, optimize RSC/client boundaries, caching. Use for slow pages, CWV work, or Next.js optimization.
---

# React / Next Perf

## Attacks
1. Remove sequential await waterfalls — `Promise.all` / parallel fetch
2. Push client JS down — Server Components by default
3. Dynamic import heavy widgets
4. Cache aggressively at fetch/HTTP layer
5. Images: size, format, priority only on LCP
6. Avoid re-render thrash; measure before memoizing

## Measure
Lighthouse/CWV, React profiler, bundle analyzer — fix with evidence.
