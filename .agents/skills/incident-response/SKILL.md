---
name: incident-response
description: Handle production incidents—triage severity, mitigate, communicate, blameless postmortem. Use for outages, data incidents, or SEV workflows.
---

# Incident Response

## Order
1. **Detect** — symptoms, scope, start time
2. **Triage** — SEV level + user impact
3. **Mitigate** — rollback, feature flag, traffic shed (prefer restore over perfect fix)
4. **Communicate** — status updates on a cadence
5. **Fix** — root cause after stability
6. **Postmortem** — timeline, factors, action items (blameless)

## Notes
Capture evidence (logs, dashboards, deploy ID) before it scrolls away.
