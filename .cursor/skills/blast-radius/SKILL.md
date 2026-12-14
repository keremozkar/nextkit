---
name: blast-radius
description: Find what a change could break outside its diff and prove key safety facts by running real checks. Use before merging risky changes, refactors, shared utils, schema edits, or public API changes.
---

# Blast Radius

## Steps
1. List changed symbols/files
2. Find callers/importers (graph or grep)
3. Identify shared contracts (types, API, CSS tokens, env)
4. Name failure scenarios
5. Run the smallest proofs (typecheck, unit, smoke, affected e2e)

## Report
```
## Direct impact
## Transitive callers
## Contracts at risk
## Proofs run / results
## Residual risk
```
