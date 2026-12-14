---
name: logging-standards
description: Structured logging standards—levels, correlation IDs, PII redaction. Use when adding logs or fixing noisy logs.
---

# Logging Standards

## Rules
- Structured JSON when platform allows
- correlation/request IDs
- Levels: error/warn/info/debug used honestly
- Redact secrets & PII
- Log outcomes, not every line of happy path
