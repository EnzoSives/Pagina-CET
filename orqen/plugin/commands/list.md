---
description: List worqs by role or stage, or show the senior's PR review queue
argument-hint: "[worqs | prs] [--stage STAGE]"
allowed-tools: Bash(orqen list:*), Bash(orqen lang:*), Bash(orqen status:*)
---

Show the person what is waiting in the orqen flow. `$ARGUMENTS` selects `worqs` (default) or `prs` and can include `--stage STAGE`. Work from the repository root. The CLI can apply decisions already recorded on the connected tickets and assign IDs to older worqs.

## Rules

- **Talk to the person in their system language.** Run `orqen lang` once at the start (`es` = Spanish, `en` = English) and use it for every message. Keep keys, commands and paths as they are, and name stages as the app does («Conformidad», not `ACCEPTANCE`; the table is in "Working with the person" of `orqen/AGENTS.md`).
- Only run `orqen lang`, `orqen list …`, and `orqen status …`. Never run `orqen take`, `support`, `analyze`, `complete`, `block`, or `release`, and never edit files.
- Report what orqen returns. Do not invent states, owners, or estimates.

## Steps

1. Run the list as JSON:
   - `worqs` (step 1, everyone): `orqen list worqs --json`. Each row includes its `worq` ID when assigned, `refs` for linked tickets and PRs, and its `role`, `state`, `next`, `takenBy`, and `since`.
   - For development (step 4): `orqen list worqs --stage DEVELOPMENT --json`. `returned` explains why a worq came back with changes.
   - `prs` (step 8, senior): `orqen list prs --json`. Requests in `CODE_REVIEW` with their PR, plus approved PRs in `DELIVERY` waiting for a person to merge them by hand (`merge: "pending"`; orqen never merges); `review.status` is `current` (there is a review on the last commit), `stale` (a later push left it old: review again), or `none`; `qa` is `approved` for full-lane requests (they reach `CODE_REVIEW` only after QA); `checks.ci` is `passing`, `failing`, `pending`, `none` or `unknown` (failing or pending check names in `checks.detail`), and `checks.conflicts` is true when the PR conflicts with the development branch: the senior cannot approve those yet.
   If the argument is something else, say which lists exist and stop.
2. Show it compactly:
   - `worqs`: group by role. Show the `worq` ID first, then its state, who has it taken and since when, and the first `next` command. For incoming work without a worq ID, use the ticket key from `refs`.
   - For development, include lane, estimated hours, and what has to be fixed when `returned` is set. Put free worqs that came back first.
   - `prs`: one line per PR: worq ID, lane, PR link, QA status, review status with its detail, and CI/conflicts (flag red CI or conflicts clearly).
   If the list is empty, say so in one line.
3. End with the command to run next for the person (the `next` command of the first free item in their list), for example `/orqen:analyze JSAT-14` or `/orqen:implement JSAT-33`. Do not run it.
