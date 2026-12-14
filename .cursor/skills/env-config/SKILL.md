---
name: env-config
description: Environment configuration—12-factor env, typed config, per-stage values. Use when adding env vars or config modules.
---

# Env Config

## Rules
- All config via env; document in `.env.example`
- Fail fast on missing required vars
- Separate build-time vs runtime public vars
- Never commit secrets (`secrets-hygiene`)
