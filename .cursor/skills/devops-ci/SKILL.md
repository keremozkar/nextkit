---
name: devops-ci
description: Set up CI/CD pipelines with lint, typecheck, test, and deploy gates. Use when adding GitHub Actions/GitLab CI or fixing pipelines.
---

# DevOps CI

## Baseline
- Install → lint → typecheck → unit → (e2e if present) → build
- Cache deps; pin action versions
- Fail fast on secrets scanning when available
- Deploy only from protected branches
- Upload artifacts/logs for failures

Keep pipelines readable; prefer composable reusable workflows.
