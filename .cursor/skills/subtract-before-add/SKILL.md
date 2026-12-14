---
name: subtract-before-add
description: Prefer deleting complexity and unused paths before adding features or abstractions. Use when a solution feels overbuilt, reviewing architecture, or the user says simplify or YAGNI.
---

# Subtract Before You Add

## Order
1. Delete dead code / flags / unused deps
2. Inline single-use abstractions
3. Collapse duplicate paths
4. Only then add the new piece

## Test
If removing a layer does not hurt clarity or reuse → remove it.
