---
name: orm-migrations
description: Safe ORM migrations—expand/contract, zero-downtime, rollbacks. Use for Prisma/Drizzle/Django/Rails schema changes.
---

# ORM Migrations

## Rules
- Expand → migrate data → contract
- Avoid destructive changes without backup plan
- Lock awareness on large tables
- Never edit applied migrations in prod history
