---
name: cloudflare-workers
description: Cloudflare Workers/Pages patterns—bindings, KV/D1/R2, routing, limits. Use for Workers or Pages Functions in this stack.
---

# Cloudflare Workers

## Rules
- Respect CPU/time limits; stream when possible
- Bindings via env; no secrets in source
- Prefer Wrangler config as source of truth
- Cache API / Cache-Control intentional
- Test with `wrangler dev` before deploy
