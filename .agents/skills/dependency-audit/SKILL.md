---
name: dependency-audit
description: Audit and triage dependency vulnerabilities and supply-chain risk. Use for npm/pnpm audits, Dependabot, or adding packages.
---

# Dependency Audit

## Process
1. Run package audit / review Dependabot
2. Prefer minimal version that patches CVE cluster
3. Check whether vuln is reachable in our code
4. Lockfile parity; avoid surprise majors
5. Document accept-risk only with expiry
