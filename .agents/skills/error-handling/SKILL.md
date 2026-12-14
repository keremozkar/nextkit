---
name: error-handling
description: Consistent error handling—typed errors, mapping to HTTP, user vs log detail. Use when standardizing failures.
---

# Error Handling

## Rules
- Domain errors typed; map at edge to HTTP
- Users get actionable messages; logs get detail + IDs
- Don’t swallow; don’t leak stack traces to clients
- Idempotent retries only when safe
