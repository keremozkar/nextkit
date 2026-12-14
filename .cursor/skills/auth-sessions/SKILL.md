---
name: auth-sessions
description: Implement authentication and sessions—OAuth, Auth.js/NextAuth, protected routes, secure cookies. Use when adding login, sessions, or route protection.
---

# Auth & Sessions

## Rules
- Prefer battle-tested libraries (Auth.js, Clerk, etc.) already in stack
- HttpOnly Secure SameSite cookies for session tokens
- CSRF strategy for cookie sessions
- Explicit authz checks on server — never UI-only
- Redirect/callback URLs allowlisted
- Document env vars; never commit secrets

Map to existing project auth before inventing a new scheme.
