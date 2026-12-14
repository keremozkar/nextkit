---
name: cli-design
description: Design CLIs—commands, flags, exit codes, help, color/TTY. Use when building developer CLIs.
---

# CLI Design

## Rules
- `verb noun` or git-style subcommands
- `--help` everywhere; examples in help
- Exit 0 success; non-zero classified
- Respect NO_COLOR / non-TTY
- Dry-run for destructive ops
