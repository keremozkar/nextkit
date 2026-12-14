---
name: api-design
description: Design consistent HTTP/RPC APIs—resources, errors, versioning, pagination, idempotency. Use when adding endpoints or reshaping APIs.
---

# API Design

## Rules
- Noun resources; consistent path grammar
- Typed errors with stable codes
- Pagination cursor/limit for lists
- Idempotency keys for payments/side effects
- Authz per resource, not only per route
- Version deliberately; don’t break silently

Validate input at the edge; return actionable 4xx messages.
