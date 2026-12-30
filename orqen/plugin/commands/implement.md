---
description: Implement a request using its OpenSpec change or the approved direct-lane plan, then open its integration PR
argument-hint: <KEY>
allowed-tools: Bash(orqen:*), Bash(openspec:*), Bash(npm:*), Bash(npx:*), Bash, Read, Grep, Glob, Write, Edit, Skill, AskUserQuestion
---

Implement the worq identified by `$ARGUMENTS` from the repository root. Orqen accepts its ID or a linked ticket as a reference. Follow the development stage in `orqen/AGENTS.md`.

## Rules

- **Talk to the person in their system language.** Run `orqen lang` once at the start (`es` = Spanish, `en` = English; the stage context also has it as `language`) and use it for every message, question, and option. Keep commands and paths as they are, and name stages as the app does («Conformidad», not `ACCEPTANCE`; the table is in "Working with the person" of `orqen/AGENTS.md`). Files and texts posted on the tickets follow their own rules.
- **Work with the person who invoked this command, and run every command yourself.** Never ask them to type an `orqen` command, a `/orqen:*` command, `/approve`, or a shell command. Before each decision that is theirs (see "Working with the person" in `orqen/AGENTS.md`), tell them what you are about to do and wait for their OK; steps that need no decision, just do and report. When in doubt, ask them (with `AskUserQuestion` when available: concrete options plus your recommendation); never assume what you can ask. After each step, report what you did and what you do next.
- **`orqen swarm` only for a complex change.** The stage context has `implementation` (`swarm`, `reason`, `pending_tasks`, `hours`): orqen decides it from the size of the work (`workflow.swarm`). When `implementation.swarm` is true, use `orqen swarm` internally as step 4 says; when it is false, the change is small and you implement it yourself (no swarm, no task file). Either way: do not ask the person to run anything, announce the engine, or request a separate approval for choosing it. Discuss the scope, plan, decisions and results in normal terms. Capture the swarm's JSON output instead of forwarding worker logs. Never silently replace a failed swarm run with manual implementation.
- Read the tickets read-only. orqen posts comments and moves the tickets.
- Leave Git operations, branch changes, OpenSpec archiving, and writes to `orqen/state/`, `orqen/worqs/`, and orqen configuration to orqen.
- Follow the approved scope, specifications or plan, and acceptance criteria. Ask the user or block the request if you need a decision to proceed.
- **orqen does not start the project or run its tests.** Run the tests of this change the way the project runs them (its README, package scripts, CI configuration). If a test needs something running (a database, the app), ask the person how they run it; never start long-lived processes in the background.
- **Testing is QA's.** When development closes, the request moves to `TESTING`, where a QA person tries the change with a list of checks the testing agent proposes (`/orqen:test`). The list starts from what you declare in `qa` (step 5): write it with care.
- Stop once the PR is open (step 6), or when the person decides to stop earlier.

## Steps

1. Ask for the worq ID if it is missing.
2. Run `orqen status <KEY>`. If it is unknown, explain that it is not a request of this repository and stop. Claim work only in `DEVELOPMENT` for a development request; in `TESTING` without a PR, go straight to step 6. Otherwise:
   - `TESTING`: QA is trying the change (`/orqen:test <KEY>`); offer to open the PR if it has none.
   - `ANALYSIS` or `WAITING_CLIENT`: Explain that analysis must finish first.
   - `EXECUTION` or `VERIFICATION`: Explain that the request follows the operational workflow.
   - `BLOCKED`: Report the reason from the status history.
   - For any other stage, report it and explain how to proceed with `orqen take <KEY>`.
3. Claim the stage, which prepares the branch and prints instructions, context, and the output schema:
   ```sh
   orqen take <KEY> --agent implementer
   ```
   If this fails, report the reason and stop.
   If the context has `base_worktree`, the agents' work goes in the worq's base worktree: edit, build and run tests (and `orqen swarm`) only in `base_worktree.dir`, never in the person's checkout (`base_worktree.review_in`), and do not commit in either. The person reviews the result in their own checkout, uncommitted (step 5).
   If the context has a `resume` section, a previous attempt at this stage was cut short: tell the person what it left (`why`, `uncommitted_files`, the tasks already ticked) and continue from there instead of starting over. In step 4 your plan covers only what is still missing.
4. Follow the plan approved in Analysis (`previous_stages.ANALYSIS.plan_approved`). Start without asking again. For older worqs without that approval, or if the plan needs to change, show the proposed steps and tests and wait for explicit approval before coding. Report progress as you finish each task or group of tasks.
   Read `previous_stages.ANALYSIS` and the work record as needed. Address first what came back: the checks QA found failing (`previous_stages.TESTING`, with their notes) and the review feedback in `human_feedback`.
   - For `light` or `full`, use `openspec-apply-change`, `/opsx:apply`, or `openspec instructions apply --change <change> --json`. Read the proposal, design, specs, and tasks, then check off completed tasks in `tasks.md`.
   - For `direct` (fast lane), the plan and the tasks live in the worq: follow `fast_lane.plan` (`fast-lane-plan.md`) in order and tick each task in `fast_lane.tasks` (`fast-lane-tasks.md`, `- [x]`) as you finish it. Do not create OpenSpec artifacts for it.
   - Follow repository conventions and current specs. Write unit tests for the code you change and, where the project has them, e2e tests for each Scenario or acceptance criterion this change adds or modifies.
   - **Small change (`implementation.swarm` is false):** implement it yourself in this checkout, task by task in the plan's order, ticking each task as you finish it. Do not write a task file or run `orqen swarm`. Then go to the review bullet below. The next three bullets are only for a complex change.
   - **Complex change (`implementation.swarm` is true):** once the implementation plan is approved, write a temporary task file under the git-ignored `orqen/tmp/` of the current worktree. Include the ticket keys, the approved plan and acceptance criteria, lane, branch, OpenSpec change and file paths, relevant analysis, what QA found failing and review feedback, and repository rules (never connector tokens). Workers must stay within that scope, ask no questions themselves, leave workflow state and the tickets alone, and never invoke this slash command or another swarm recursively. They must report blockers instead of guessing.
   - (Complex change) Make sure the approved artifacts are committed on the request branch through orqen before launching; do not discard or commit unrelated edits. If pending changes prevent this, ask the person how to handle them.
   - (Complex change) Execute the implementation internally and capture its report:
     ```sh
     orqen swarm --file <temporary-task-file> --yes --json --apply
     ```
     This command plans and runs the implementation, verifies it, and integrates the result into the branch prepared by `orqen take`. The person can see what each worker is changing while it runs with `orqen swarm --status --diff`. Do not run the implementation yourself in parallel. If the command fails, the report has `ok: false`, or integration fails, do not advance the stage or claim success: inspect the report and ask the person about any decision needed. Keep partial work available for diagnosis.
   - Review the applied diff against the approved plan. For `light` or `full`, verify and check off the completed OpenSpec tasks; do not mark unfinished work complete. Run the tests of this change and the project's linters with the project's own commands; the CI of the PR runs the whole suite. Show only the implementation outcome, verification evidence and any decisions needed, without exposing internal orchestration details.
5. With `base_worktree`, first take the work to the person's branch: `orqen bring <KEY>`. It leaves the changes in `base_worktree.review_in` uncommitted, without commits or merges, so they can review them in their IDE (`git status` / `git diff`); tell them so. If it stops because the person changed some of those files there, show them which and ask how to proceed. If you change anything afterwards, do it in the base worktree and run `orqen bring <KEY>` again.
   Show the person a summary (what was implemented, tests and results, assumptions or deviations) and **ask for their OK to close the stage**. With their OK, write the JSON output and submit it. Fill `qa`: what QA must prepare before testing (`setup`: a user, a flag, data) and, for each Scenario or acceptance criterion, what to try by hand (`manual_checks`: the steps on screen and the expected result). The testing agent starts QA's list of checks from it.
   ```sh
   orqen complete <KEY> <output.json> --agent implementer
   ```
   Correct validation errors and retry until the command reports success. The request moves to `TESTING`.
6. **Open the integration PR**, so the CI runs while QA tests: tell the person in one line, and follow `orqen/plugin/commands/pr.md` yourself (do not ask them to run `/orqen:pr`).
7. Report the implementation, the tests you ran and their result, the PR, assumptions or deviations, and what comes next: QA tries the change (`/orqen:test <KEY>`).

If you cannot proceed, run `orqen block <KEY> "<specific reason>"`.
