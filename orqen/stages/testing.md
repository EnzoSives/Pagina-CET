## Testing (`TESTING`)

> This stage is a person's: QA tries the change by hand. orqen does not run it unattended (`orqen cycle` skips it) and it is not claimed with `orqen take`. The agent only assists, with `/orqen:test <KEY>` (`orqen/plugin/commands/test.md`).

The change is on the request's branch and its PR is open, so the CI runs the automated tests in the meantime. QA starts the project the way the team does (their machine or a shared environment): orqen does not start it.

1. `orqen testing <KEY> --json` shows the list of checks (`items`, each with its `result`), what QA must prepare (`setup`) and the `sources` to write the list from: the Scenarios (`light`, `full`) or acceptance criteria (`direct`), the `qa` development declared (`setup`, `manual_checks`), the files the change touched and the feedback of earlier rounds.
2. With no list yet, propose one with the person: one check per behavior, each with a short `title`, the `steps` on screen and the `expected` result. Save it with `orqen testing <KEY> plan <list.json>`; a later change keeps the results of the checks that did not change.
3. Go through the checks with the person and record what they say: `orqen testing <KEY> check <N> ok`, `fail --note "<what happened>"`, or `na --note "<why>"`. Never mark a check without the person's word, and never from a test result. When the person gives a screenshot or a log of a check (above all of a failure), attach it: `orqen testing <KEY> attach <N> <file>`. It goes up with the worq's branch on `done`, never to the ticket, and development gets its path with the failure.
4. When every check has its result, `orqen testing <KEY> done` (with the person's OK): no check failed → `CODE_REVIEW`; one failed → back to `DEVELOPMENT` with the notes, and those checks are pending again in the next round.
5. Do not change code, tests or the branch in this stage.
