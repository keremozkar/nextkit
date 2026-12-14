---
name: secrets-hygiene
description: Keep secrets out of git, logs, client bundles, and prompts. Use when adding keys, reviewing leaks, or env setup.
---

# Secrets Hygiene

## Rules
- Never commit `.env` with real secrets
- Rotate if exposed in chat/logs/PRs
- Server-only env for private keys
- Redact in logging & error reports
- Prefer secret managers in prod
