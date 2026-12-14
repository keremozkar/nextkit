---
name: component-api
description: Design component APIs—props, variants, composition, a11y contracts. Use when building design-system components.
---

# Component API

## Rules
- Variants via explicit props (`intent`, `size`) not boolean explosion
- Compose children/slots over mega-props
- Forward refs; spread DOM props carefully
- Accessible by default
- Document breaking changes
