---
name: deslop
description: Automatically clean AI-generated code of unnecessary comments, defensive over-engineering, type casts, and nested logic before merging. Use after unslop, when polishing a PR, or when the user says deslop or clean this up.
---

# Deslop

## Pass order
1. **Comments** — keep only non-obvious why; delete what/how
2. **Casts** — replace `as`/`any` with real types
3. **Nesting** — early returns; flatten conditionals
4. **Dead code** — unused imports, params, branches
5. **Naming** — shorten vague names (`data`, `temp`, `handler2`)

## Heuristics
- If a function is only called once and <15 lines → inline
- If a comment restates the next line → delete comment
- If error handling adds no recovery → simplify or remove
- Prefer stdlib / existing helpers over new micro-utils

## Output
Return a tighter diff. Do not expand scope.
