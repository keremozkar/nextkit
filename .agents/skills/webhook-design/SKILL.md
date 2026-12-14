---
name: webhook-design
description: Design webhooks—signatures, retries, idempotency, event versioning. Use for outbound/inbound webhook APIs.
---

# Webhook Design

## Rules
- HMAC signatures + timestamp skew window
- Idempotent consumers
- At-least-once delivery assumed
- Version event payloads
- Document retry schedule
