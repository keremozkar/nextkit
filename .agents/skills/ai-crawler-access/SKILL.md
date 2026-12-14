---
name: ai-crawler-access
description: Deliberate AI crawler policy—robots.txt, CDN/WAF, GPTBot/ClaudeBot/PerplexityBot, training vs search bots. Use when AI cannot read the site or for crawler strategy.
---

# AI Crawler Access

## Decide separately
- **Search/answer bots** (want citations) vs **training bots** (optional)

## Checklist
- robots.txt explicit Allow/Disallow per bot
- CDN/WAF not silently blocking AI UAs / IPs
- Critical answers in HTML
- Log verification of crawler hits
- Document the policy for legal/marketing alignment
