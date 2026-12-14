---
name: loading-patterns
description: Loading UX—skeletons, progress, optimistic UI, timeouts. Use when async waits feel broken or spinner-spammy.
---

# Loading Patterns

## Rules
- Skeleton matching layout > generic spinner when structure known
- Show progress for >2s operations
- Optimistic UI only when rollback is safe
- Timeout + retry messaging
