---
name: openapi-docs
description: Generate and maintain OpenAPI/Swagger documentation aligned with real routes. Use when documenting APIs or adding interactive API docs.
---

# OpenAPI Docs

## Rules
- Spec matches running routes (paths, methods, status codes)
- Document auth schemes and error shapes
- Examples for happy path + one failure
- Version the API intentionally

Prefer generating from source of truth (Zod/tRPC/Nest decorators) over hand-drifting YAML.
