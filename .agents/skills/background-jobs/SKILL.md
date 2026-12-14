---
name: background-jobs
description: Background jobs and queues—retries, idempotency, dead letters, observability. Use for async work, emails, imports.
---

# Background Jobs

## Rules
- Idempotent handlers
- Exponential backoff + max attempts
- Dead-letter + alert
- Store job correlation IDs
- Don’t do heavy work on HTTP request threads
