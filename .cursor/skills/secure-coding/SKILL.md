---
name: secure-coding
description: Secure-by-default coding patterns—validation, authz, output encoding, SSRF/path safety. Use while implementing sensitive code paths.
---

# Secure Coding

## Defaults
- Validate/parse at boundaries
- Authz on every sensitive action (not UI-only)
- Parameterized queries / ORM — no string-built SQL
- Encode output for HTML/URL contexts
- Allowlist redirects & URL fetches
- Least privilege file/network access
