---
description: Renamed to /orqen:test (QA tries the change with the list of checks the agent proposes)
argument-hint: <KEY>
allowed-tools: Bash(orqen:*), Bash(git status:*), Bash(git branch:*), Bash(git diff:*), Bash(git log:*), Bash(git show:*), Read, Grep, Glob, Write, AskUserQuestion
---

This command was renamed to `/orqen:test`: the QA review (QA_REVIEW) no longer exists, and QA tries the change in `TESTING` with a list of checks. Tell the person in one line (in their system language: run `orqen lang`) that from now on it is `/orqen:test $ARGUMENTS`, then read `orqen/plugin/commands/test.md` and follow it with `$ARGUMENTS` as the key.
