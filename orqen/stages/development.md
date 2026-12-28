## Development (`DEVELOPMENT`)

> If `human_present` is `true`, run the commands yourself, tell the person what you are about to do, wait for their OK at each decision that is theirs, and ask them about any doubt (see "Working with the person" in orqen/AGENTS.md). If it is `false`, run `orqen block` for any doubt that changes the outcome.

Use the plan approved in Analysis without asking twice. If `previous_stages.ANALYSIS.plan_approved` is missing or the plan changes, get explicit approval before coding. The context includes the branch (`branch`), lane (`lane`), linked issue (`issue`), and tasks (`tasks`).

1. Read `previous_stages.ANALYSIS` and consult the worq's folder (`orqen/worqs/<worq>/`, in the context) for details.
   With `split.builds_on`, those worqs were developed before this one: use what they added instead of doing it again. If it is not in the branch, say so before coding. One with `elsewhere: true` was done in another project: ask the person whether it is available where you develop, and what it gives.
2. For `light` or `full`, follow OpenSpec's apply workflow using `openspec-apply-change`, `/opsx:apply`, or `openspec instructions apply --change <change> --json`. Read the proposal, design, specs, and tasks, and check off each completed task in `tasks.md`. `orqen complete` rejects incomplete tasks.
3. For `direct` (fast lane), its artifacts live in the worq, not in OpenSpec: implement `fast_lane.plan` (`orqen/worqs/<KEY>/round-N/fast-lane-plan.md`) in order and tick each task of `fast_lane.tasks` (`fast-lane-tasks.md`) as you finish it. Follow the repository conventions and its `AGENTS.md` and `CLAUDE.md`.
4. Write **unit tests** for the code you change and, where the project has them, **end-to-end tests for the Scenarios or acceptance criteria this change adds or modifies**. Name tests so their coverage is recognizable.
5. orqen does not start the project or run its tests. Run the tests of this change and the project's linters with the project's own commands (its README, package scripts, the CI configuration). If a test needs something running (a database, the app), ask the person how they run it (`human_present: true`) or block with the question (`human_present: false`); never start long-lived processes in the background. The CI of the PR runs the whole suite.
6. Address first what came back: the checks QA found failing (`previous_stages.TESTING`, each with its note) and a rejection in `human_feedback`.
7. Leave Git operations, OpenSpec archiving, and writes to `orqen/state/` and `orqen/worqs/` to orqen.
8. Fill `qa` in the output: in `TESTING` a QA person tries the change by hand, with a list of checks the testing agent starts from it. `setup`: what to prepare or know before testing (a user to create, a flag to turn on, data to load). `manual_checks`: for each Scenario or criterion, what to try on screen (`scenario`, `steps`, `expected`: the THEN). Write it as QA would need it, not as a summary of the code.
9. If an issue prevents progress, such as missing access or contradictory requirements, return `completed: false` with `blocker`.
