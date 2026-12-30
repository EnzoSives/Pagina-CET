## Delivery (`DELIVERY`)

> If `human_present` is `true`, run the commands yourself, tell the person what you are about to do, wait for their OK at each decision that is theirs, and ask them about any doubt (see "Working with the person" in orqen/AGENTS.md). If it is `false`, run `orqen block` for any doubt that changes the outcome.

For the lightweight and full lanes, orqen has archived the change and merged its deltas into `openspec/specs/`. The context identifies the archived change in `openspec.dir`. For the direct lane, refer to `orqen/worqs/<KEY>/` and `previous_stages.ANALYSIS`.

1. Read the development summary in `previous_stages` and any archived proposal, specs, and tasks.
2. In `release_notes`, give the team technical release notes covering changes, migrations, flags, and risks.
3. In `client_message`, summarize the delivered work and exclusions in the configured language (`language` in the context).
   If the context has `split`, the request was divided and this is the only message the client gets: cover what each of `split.other_parts` with `delivered: true` did too (`changes_summary`, `acceptance_criteria`, or `issue_comments` when it was done in another project), and say plainly what was left out (the cancelled ones) or is still in progress. Before writing it, ask the person whether the parts were tried together and, for those of another project, whether they are already available to the client: a closed issue only says the code was merged. Ask too when a part has no summary. Do not mention worqs or parts to the client.
4. In `validation_steps`, give the customer concrete validation steps derived from the scenarios or acceptance criteria.
5. If the context has `delivery_order`, tell the person its `say` in the same message where you show them the text for the client and ask for their OK: the issue is finished first, and the client is written to after. `orqen complete` does both in that order; then report what it printed.
6. Leave repository files as they are.
