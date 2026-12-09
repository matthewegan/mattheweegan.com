---
title: Review workspaces
category: Developer tools
position: 2
description: Reviewers can try a change from Bitbucket in a running app with its own test accounts and email inbox.
---

# Review workspaces

A review workspace runs a specific commit from a Bitbucket pull request. The app, database and test inbox run separately from the developer’s usual setup.

- Reviewers can sign in with a test account and open the website or admin app.
- Emails from the app go to the workspace inbox, including password reset links.
- Codex and Claude can review the same checkout. Review comments link back to the commit they checked.

## [Review report]{#when-a-check-didnt-run}

[Skipped checks]{#skipped-checks} appear in the report with the reason each one didn’t run, such as an out-of-date test database.
