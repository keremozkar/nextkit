---
name: skills-router
description: Routes any task to the Nextkit local skills catalog (~179 skills spanning security, UI/UX, color, brainstorming, SEO/GEO/AEO, backend, marketing, agents). Use at task start or when the user mentions skill, yetenek, katalog, renk, brainstorm, SEO, GEO, AEO, AXO.
---

# Skills Router

## First

Open `.cursor/skills/CATALOG.md` → pick 1+2 skills → `Read` their `SKILL.md`.

**Do not web-search for skills** if the catalog already covers the domain. Gap → `skill-author`.

## Intent → skill (complete map)

### Meta / agents
`skills-router` · `skill-author` · `agent-orchestration` · `prompt-engineering` · `rag-patterns` · `llm-eval` · `pair-programming-brief` · `full-output-enforcement`

### Brainstorm / product thinking
`brainstorming` · `why-before-how` · `architect` · `estimation` · `user-journeys` · `research-brief` · `rfc-proposal`

### Color / type / layout
`color-system` · `typography-system` · `spacing-layout` · `iconography` · `illustration-direction` · `dark-theme`

### UX
`ux-research` · `ux-writing` · `wireframing` · `design-critique` · `heuristic-eval` · `form-ux` · `empty-states` · `loading-patterns` · `error-states-ux` · `onboarding-ux` · `navigation-ia` · `responsive-design` · `accessibility-audit`

### UI build
`frontend-design` · taste pack (`design-taste-frontend`, `high-end-visual-design`, `gpt-taste`, `minimalist-ui`, `industrial-brutalist-ui`) · `landing-page` · `dashboard-ui` · `mobile-ui` · `frontendjoe-patterns` · `shadcn-compose` · `image-to-code`

### Frontend eng
`react-patterns` · `component-api` · `tailwind-patterns` · `css-architecture` · `state-management` · `react-next-perf` · `web-performance`

### Backend
`api-design` · `graphql-api` · `database-schema` · `sql-queries` · `orm-migrations` · `caching-strategy` · `background-jobs` · `realtime-websocket` · `file-uploads` · `rate-limiting` · `webhook-design` · `error-handling` · `logging-standards`

### Security
`security-audit` · `threat-modeling` · `secure-coding` · `secrets-hygiene` · `dependency-audit` · `privacy-compliance` · `auth-sessions`

### SEO / GEO / AEO
`seo-audit` · `seo-technical` · `seo-onpage` · `seo-content` · `geo-optimization` · `aeo-optimization` · `ai-seo` · `llms-txt` · `entity-optimization`

### Marketing / growth
`copywriting` · `content-strategy` · `cro` · `paid-ads` · `launch-strategy` · `growth-loops` · `product-marketing`

### Quality / ship
`unslop` · `deslop` · `thermo-code-review` · `code-review-lite` · `blast-radius` · `review-and-ship` · `tdd-vertical-slice` · `visual-qa`

### Platform
`devops-ci` · `dockerize` · `cloudflare-workers` · `edge-caching` · `mcp-server` · `env-config`

## Rules
- ≤3 skills loaded  
- Design → include anti-slop UI skill  
- Risky → `blast-radius` or security skill  
- Catalog miss → add with `skill-author`, don’t freestyle a fake skill  
