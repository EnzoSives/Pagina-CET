---
description: No longer exists - orqen does not start the project or run its tests
allowed-tools: Bash(orqen lang:*)
---

Tell the person in one or two lines (in their system language: run `orqen lang`) that `/orqen:env` no longer exists: orqen does not start the project or run its tests. Each developer starts the project the way the team does (README, package scripts, CI), the agents run the tests with the project's own commands, the CI of the PR runs the whole suite, and QA tries the change in `TESTING` with `/orqen:test <KEY>`. Then stop.
