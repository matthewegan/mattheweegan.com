---
title: The St. James MCP
category: AI & data
position: 1
description: Staff sign in with their St. James account. Their role determines which Redshift and HubSpot tools their AI assistant can use.
---

# The St. James MCP

Staff at The St. James sign in through [SSO Nextgen](/work/sso-nextgen) to connect an AI assistant to the Model Context Protocol (MCP) server.

## Tool access

Any staff member can ask which tables track sports registrations. To count this week’s registrations, the assistant also needs permission to query Redshift.

::project-diagram{name="sso-mcp" alt="SSO Nextgen passes the staff member’s roles to MCP. Everyone on staff can read reporting guides. Only staff with permission can use the Redshift and HubSpot tools."}
::

Staff with access to live data can use two sets of tools.

- The Amazon Redshift tools list tables, show column definitions and run SQL queries.
- The HubSpot tools find contacts, look up deals by pipeline and pull campaign details.

## [Reporting guides]{#choosing-the-source}

[The data dictionary]{#the-data-dictionary} covers reports such as daily cash receipts and sports registrations. Each guide explains which tables to use, what the fields mean and which older sources to skip.
