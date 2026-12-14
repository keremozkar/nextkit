---
name: accessibility-audit
description: Audit UI accessibility—names, roles, keyboard, focus, contrast, ARIA. Use for a11y reviews, WCAG fixes, or when shipping interactive UI.
---

# Accessibility Audit

## Checks
- Every control has an accessible name
- Focus order matches visual order; visible focus
- Keyboard: no keyboard traps; Escape closes dialogs
- Contrast AA for text/UI
- Images: meaningful alt or empty alt for decorative
- Live regions for async status when needed
- Don’t replace semantics with ARIA unless necessary

## Method
Use browser aria snapshot + keyboard pass + contrast check.
