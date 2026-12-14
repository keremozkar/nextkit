---
name: database-schema
description: Design database schemas—tables, keys, indexes, constraints, migrations, ORM mapping. Use for new models or schema changes.
---

# Database Schema

## Rules
- Primary keys + explicit FKs
- Indexes for real query patterns
- Nullability intentional
- Migrations forward-only in prod discipline
- Soft delete only with a clear query policy
- Avoid unbounded TEXT lists when relational fits

Document rollback strategy for risky migrations.
