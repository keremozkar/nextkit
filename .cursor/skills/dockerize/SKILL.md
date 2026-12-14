---
name: dockerize
description: Containerize apps with multi-stage Dockerfiles, compose, and .dockerignore. Use when adding Docker or fixing images.
---

# Dockerize

## Rules
- Multi-stage build; small runtime image
- Non-root user when practical
- `.dockerignore` excludes node_modules/.git
- Compose for local deps (db, redis)
- Healthcheck for long-running services
- No secrets in image layers
