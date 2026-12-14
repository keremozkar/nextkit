---
name: systematic-debug
description: Structured debugging—reproduce, isolate, hypothesize, verify. Use for stubborn bugs, production issues, or when flailing with random fixes.
---

# Systematic Debug

## Loop
1. **Reproduce** — minimal steps + expected vs actual
2. **Isolate** — bisect layer (UI / API / DB / env)
3. **Hypothesize** — one falsifiable theory
4. **Instrument** — targeted logs/assertions
5. **Verify** — fix + regression check

## Tools
Binary search, git bisect, eliminate variables, compare working/broken.

## Ban
Shotgun changes; multiple hypotheses at once.
