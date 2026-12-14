---
name: skill-author
description: Create or improve Cursor agent skills (SKILL.md) with strong descriptions, concise instructions, and progressive disclosure. Use when adding skills to this pool or the user asks to create a skill.
---

# Skill Author

## Location
Project: `.cursor/skills/<name>/SKILL.md` (mirror to `.agents/skills/`)

## Frontmatter
```yaml
---
name: lowercase-hyphen-name
description: WHAT + WHEN with trigger terms. Third person. ≤1024 chars.
---
```

## Body rules
- Under ~500 lines; link detail files one level deep
- Concise — agent is already smart
- Concrete checklists / templates
- Update `CATALOG.md` + `skills-router` when adding

Default `disable-model-invocation` only if the skill must be explicitly named.
