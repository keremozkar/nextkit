---
name: state-management
description: Client state strategy—local vs server cache vs URL vs global store. Use when choosing Redux/Zustand/React Query patterns.
---

# State Management

## Prefer
- Server state: query library (cache/invalidate)
- URL state: shareable filters
- Local UI state: useState
- Global only for true cross-tree session needs

Avoid duplicating server data in global stores.
