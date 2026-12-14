---
name: security-audit
description: Systematic security review for OWASP risks, secrets, authz flaws, and unsafe patterns. Use for security reviews, pre-release audits, or sensitive feature changes.
---

# Security Audit

## Focus
- Injection (SQL/NoSQL/command/XSS)
- Authn/authz & IDOR
- Secrets in repo/logs/client bundles
- CSRF, CORS, cookie flags
- SSRF, path traversal, file upload
- Dependency CVEs on touched surface

## Output
Findings with severity, exploit scenario, and concrete fix. Authorized testing only — no attack playbooks for third-party systems.
