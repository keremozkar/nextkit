---
name: sql-queries
description: Effective SQL—indexes, explain plans, avoiding N+1, safe migrations. Use when writing or tuning queries.
---

# SQL Queries

## Rules
- `EXPLAIN` hot paths
- Index for real filters/joins
- Select only needed columns
- Transactions for multi-step writes
- No string-concat SQL
