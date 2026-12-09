---
title: Approach
description: How coding agents, reporting guides and browser tests fit into a change.
---

# How I work

[Before writing a query,]{#start-with-a-real-question} I ask whoever runs the report which records count. For [The St. James MCP](/work/mcp-gateway), those answers go into the reporting guides the assistant can read.

[For migrations,]{#find-out-what-has-to-keep-working} I check which apps depend on the service and where to test them. The [sign-in service](/work/sso-nextgen) also handles Wi-Fi access, so the test plan includes signing in on the guest network.

[During review,]{#review-the-change-where-it-runs} a coding agent can check the diff while I try the same commit in [a running copy of the app](/work/review-workspaces).
