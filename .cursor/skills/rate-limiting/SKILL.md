---
name: rate-limiting
description: Rate limiting and abuse controls—token buckets, keys, UX for 429. Use for public APIs and auth endpoints.
---

# Rate Limiting

## Rules
- Key by user + IP appropriately
- Stricter on auth/password reset
- Return Retry-After; don’t leak existence
- Combine with CAPTCHA/WAF when abused
