---
name: realtime-websocket
description: Realtime patterns—WebSockets/SSE, auth, reconnect, fan-out. Use for live updates, presence, chat.
---

# Realtime

## Rules
- Auth before subscribe
- Reconnect with backoff + resume cursor
- Prefer SSE for server→client-only streams
- Backpressure; don’t unbounded buffer
- Document event schemas
