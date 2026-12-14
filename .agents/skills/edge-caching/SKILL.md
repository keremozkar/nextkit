---
name: edge-caching
description: Edge/CDN caching policies—cache keys, TTL, purge, HTML vs asset strategy. Use for Cloudflare/Fastly/Vercel edge.
---

# Edge Caching

## Rules
- Hash immutable assets long TTL
- HTML: short TTL or on-demand revalidate
- Vary on auth/cookie carefully
- Explicit purge on publish
