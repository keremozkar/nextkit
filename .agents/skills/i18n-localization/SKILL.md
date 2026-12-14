---
name: i18n-localization
description: Internationalization and localization—i18n keys, locale routing, ICU messages, cultural UX. Use when adding languages or fixing locale bugs.
---

# i18n / Localization

## Rules
- Externalize user-facing strings; no concatenation of sentences
- Locale in URL or explicit preference; respect browser fallbacks
- Dates/numbers/currency via locale APIs
- Pseudo-loc to catch overflow
- Pair with `international-seo` for hreflang
