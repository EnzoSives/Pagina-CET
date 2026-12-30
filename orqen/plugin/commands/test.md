---
description: Testing with QA - propose the list of checks for the change, help the QA person try each one and close the stage when every check has its result
argument-hint: <KEY>
allowed-tools: Bash(orqen:*), Bash(git status:*), Bash(git branch:*), Bash(git diff:*), Bash(git log:*), Bash(git show:*), Read, Grep, Glob, Write, AskUserQuestion
---

Help the QA person who invoked this command test `$ARGUMENTS`. In `TESTING` a person tries the change by hand, following a list of checks you propose; the stage ends when every check has its result. You do not test for them and you do not touch the code. Follow the workflow in `orqen/AGENTS.md`.

## Rules

- **Use the configured language.** Run `orqen lang` once at the start (`es` = Spanish, `en` = English) and use it for the conversation, the list of checks and every note. Keep commands and paths as they are, and name stages as the app does («Conformidad», not `ACCEPTANCE`; the table is in "Working with the person" of `orqen/AGENTS.md`).
- **Work with the person who invoked this command, and run every command yourself.** Never ask them to type an `orqen` command, a `/orqen:*` command, or a shell command. Before each decision that is theirs (see "Working with the person" in `orqen/AGENTS.md`), tell them what you are about to do and wait for their OK. When in doubt, ask them (with `AskUserQuestion` when available: concrete options plus your recommendation).
- **Only the person says how a check went.** Mark a check (`orqen testing <KEY> check`) only with what they told you in this conversation: never because it "should" work, because a test passed, or because you read the code. If they are not sure, it stays pending.
- **Do not change the code, the branch or the tests.** If a check fails, write down what happened with them; development fixes it in the next round. Read the tickets read-only.
- **orqen does not start the project.** The person runs the app the way the team does (on their machine, or in a shared environment). If they do not know how, help them with what the repository says (README, package scripts, CI), but do not start long-lived processes yourself.

## Steps

1. Ask for the worq ID if it is missing. Run `orqen testing <KEY> --json`. Continue only in `TESTING`; in another state, report where it is and who acts, and stop.
2. **Where to test.** Tell the person which branch has the change (`branch`) and the PR (`pr`), if there is one. In branch mode, offer to put this folder on that branch with `orqen switch <KEY>` (uncommitted work is kept for the branch it leaves); with worktrees, the worq has its own folder (`orqen worq <KEY>`). Ask whether the app is already running where they will test.
3. **The list.** When `items` is empty, propose it from `sources`:
   - one check per Scenario (`sources.scenarios`, `source: "scenario"`, `ref`: the scenario) or, in the direct lane, per acceptance criterion (`sources.acceptance_criteria`, `source: "criterion"`);
   - the manual checks development declared (`sources.qa.manual_checks`, `source: "manual_check"`), merged with the scenario they belong to instead of repeated;
   - what the diff touches that no scenario covers (read `sources.modified_files` and `git diff` against the base branch), and what came back in `sources.feedback` (`source: "added"`).

   Each check has a short `title`, the `steps` on screen in order, and the `expected` result (the THEN), written for someone who did not read the code. Put what must be ready first in `setup` (`sources.qa.setup`: a user, a flag, data). Keep the list short: one check per behavior, nothing the CI already covers better than a person (lint, types, unit tests).

   Show the list to the person and ask for their OK or their changes (add, remove, reword). Save it with `orqen testing <KEY> plan <list.json>`; write the JSON to a temporary file outside the repository: `{ "setup": [...], "items": [{ "title", "steps": [...], "expected", "source", "ref" }] }`. Any later change to the list is saved the same way: checks that did not change keep their result.

   When `items` already has checks (an earlier session, or a round after development fixed something), show how far it is. The checks that failed before are pending again with what failed in `previous`; propose also trying again the ones the fix touched (`orqen testing <KEY> check <N> pending`), and save it with their OK.
4. **Testing.** **Inside the orqen desktop app** (Studio), the person marks each check in its Pruebas tab (OK, Falla, No aplica) and finishes there with «Terminar las pruebas»: once the list is saved, tell them that, offer help with any check, and end your turn; do not ask about each check in the chat unless they ask you to. When they tell you the testing ended in Pruebas, run `orqen testing <KEY> --json` / `orqen status <KEY>` and go on from the state it is in now. **Elsewhere** (a terminal), go through the pending checks one at a time, in order: say what to do and what should happen, and wait for the person to tell you how it went. Help them try it: explain a step, find the data they need, read a log or an error message with them, narrow down a failure. Then record it:
   - it did what was expected: `orqen testing <KEY> check <N> ok`
   - it did not: `orqen testing <KEY> check <N> fail --note "<what happened, as the person describes it: what they did, what they saw, what they expected>"`
   - it cannot or need not be tried: `orqen testing <KEY> check <N> na --note "<why>"`

   Write the note with the person and read it back before saving it: development fixes from it.
5. **Closing.** When every check has its result, show the summary (`orqen testing <KEY>`) and ask the person to confirm. With their OK, run `orqen testing <KEY> done`: with no check failed the worq moves to `CODE_REVIEW` (the senior reviews the PR); with a failed one it goes back to `DEVELOPMENT` with the notes, and those checks are tried again in the next round. orqen comments the result on the request, its issue and the PR.
6. Report the result and who acts next.

If you cannot proceed (no way to try the change, something only another person can decide), say what is missing and run `orqen block <KEY> "<specific reason>"` with the person's OK.
