---
name: caching-strategy
description: Design caching—HTTP, CDN, Redis/app cache, invalidation. Use for performance or stampede issues.
---

# Caching Strategy

## Choose layer
Browser/CDN · edge · app memory · Redis · DB

## Rules
- Define TTL + invalidation key explicitly
- Cache keys include variant dimensions
- Stampede protection for hot keys
- Never cache personalized/private data on shared CDN without Vary/auth
