---
title: SSO Nextgen
category: Identity systems
position: 3
description: Single sign-on for The St. James apps, with email codes, account recovery and guest Wi-Fi access.
---

# SSO Nextgen

I built SSO Nextgen for the apps at The St. James. It uses Nuxt and OpenID Connect and keeps the accounts from the previous NestJS service.

The [MCP server](/work/mcp-gateway) uses the same sign-in. SSO passes along the staff member’s roles so the server can decide which tools their AI assistant can use.

## [Account access]{#what-has-to-survive-a-migration}

- [Sign in]{#sign-in-checks} with a password or a one-time code sent by email.
- Recover a forgotten username or reset a password.
- Review the access an app requests before granting permission.
- Sign in to guest Wi-Fi and accept the network terms.
