---
name: tdd-vertical-slice
description: Vertical-slice TDD for agents—one failing test, one implementation, repeat. Prevents over-engineering. Use when adding behavior with tests, or the user asks for TDD.
---

# TDD Vertical Slice

## Loop
1. Write **one** failing test for the next user-visible behavior
2. Implement the **minimum** to pass
3. Refactor with tests green
4. Repeat

## Rules
- No speculative helpers
- Test behavior, not private implementation
- Prefer integration/slice tests at boundaries when unit tests would mock everything
