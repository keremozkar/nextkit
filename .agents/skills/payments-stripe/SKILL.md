---
name: payments-stripe
description: Integrate Stripe checkout, subscriptions, webhooks, and customer portal safely. Use for payments, billing, or subscription work.
---

# Payments (Stripe)

## Rules
- Prices/products from Stripe Dashboard or IaC — not hardcoding secrets
- Webhooks: verify signatures; idempotent handlers
- Never trust client for amount/plan
- Customer portal for self-serve billing changes
- Test mode first; document webhook events handled

## Minimal flow
Checkout Session → success/cancel URLs → webhook fulfills entitlement.
