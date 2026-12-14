---
title: SSO Nextgen
category: Identity systems
position: 3
description: Single sign-on for The St. James apps, with email codes, account recovery and guest Wi-Fi access.
---

# SSO Nextgen

I built SSO Nextgen for the apps at The St. James. It uses Nuxt and OpenID Connect and keeps the accounts from the previous NestJS service.

## [Account access]{#what-has-to-survive-a-migration}

- [Sign in]{#sign-in-checks} with a password or a one-time code sent by email.
- Recover a forgotten username or reset a password.
- Review the access an app requests before granting permission.
- Sign in to guest Wi-Fi and accept the network terms.

## Connecting an AI assistant

When a staff member connects an assistant, SSO sends their account roles to the [MCP server](/work/mcp-gateway#tool-access). The server uses those roles to decide which tools the assistant can call.

::project-diagram{name="sso-mcp" alt="SSO Nextgen passes the staff member’s roles to MCP. Everyone on staff can read reporting guides. Only staff with permission can use the Redshift and HubSpot tools."}
::
