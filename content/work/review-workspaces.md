---
title: Review workspaces
category: Developer tools
position: 2
description: Reviewers can try a pull request in a running app with its own test accounts and email inbox.
---

# Review workspaces

A review workspace runs a specific commit from a pull request. It has its own copy of the app, a test database and an inbox.

::project-diagram{name="review-workspace" alt="A pull request commit opens in its own workspace. Reviewers can run the app and check its email. Code review findings link back to the same commit."}
::

Reviewers can sign in to the website or admin app with a test account. To try a password reset, they can request a link, open the email in the workspace inbox and sign in with the new password.

## [Review report]{#when-a-check-didnt-run}

Codex and Claude can review the same checkout. Review comments link back to the commit they checked. The report lists [skipped checks]{#skipped-checks} and why they didn’t run, such as an out-of-date test database.
