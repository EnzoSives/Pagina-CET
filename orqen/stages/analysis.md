## Analysis (`ANALYSIS`)

> If `human_present` is `true`, run the commands yourself, tell the person what you are about to do, wait for their OK at each decision that is theirs, and ask them about any doubt (see "Working with the person" in orqen/AGENTS.md). If it is `false`, run `orqen block` for any doubt that changes the outcome.

A human analyst leads this stage. Use the `orqen:grilling` skill when available, or interview the analyst as described below. Obtain their explicit approval before advancing, gathering what they must approve into as few messages as possible.

### 1. Read the context

- Read the request and the full conversation. Comments with `is_agent: true` come from previous rounds. If `previous_stages.SUPPORT` exists, support already looked at this request: start from its `escalation_summary` and `checked` instead of repeating the work. Look in `human_feedback` for customer answers or the rejection that started this round.
- Read tickets, comments, links, and similar requests read-only (an MCP for the ticket tool, or `orqen search '<query>'`). orqen handles ticket writes.
- Read the current specs using `openspec list --specs` and `openspec show <capability>`. Read the implementation where necessary. Ask the analyst only about information you cannot obtain from the repository or the ticket.

### 2. Interview the analyst

- Ask one question at a time, or up to three if inseparable. Include your recommended answer and reasoning so the analyst can confirm or correct it.
- Cover business goals, scope and exclusions, roles and permissions, current and desired behavior, edge cases, data and integrations, non-functional requirements, operational alternatives, and risks.
- Follow up on decisions that affect the design. Record assumptions explicitly.
- Put up to five questions only the customer can answer in `open_questions` and set `ready: false`. The request moves to `WAITING_CLIENT` until the customer responds.
- Record each decision in `decisions` as a question and answer.

**Is it really several things?** Propose splitting the request when it holds two or more changes that can be built, tested and merged separately (unrelated screens or modules, a base that is useful by itself and what goes on top, or work that goes in another project). Work in another project always goes in its own part: this worq only changes this repository. Do not split by layers (database, backend, screen of the same change), nor what one developer finishes in one small PR: each part costs its own analysis, PR, QA and review. With `split` in the context it was already split: analyze only what stays in this worq (`original_keeps` for the original, its own description for a part) and leave `other_parts` out of scope. A part (`split.part_of`) cannot be split again: what the client asked for is in `split.client_request` (and its comments and images, with `orqen comments <split.part_of>`); a question only the client can answer goes with `orqen ask`, which writes it on the original's ticket, never in `open_questions` (the client does not read the part's issue). With `split.earlier_round`, the client rejected the delivery: analyze what they rejected even if one of the `other_parts` did it, and it can be split again.

### 3. Propose the analysis, the lane and the plan together

Ask for as few approvals as possible: bring the analyst **one proposal in a single message** with everything they must decide, instead of asking for the analysis, the lane and the plan one after another.

- **The analysis**: the proposed work, out-of-scope items, risks, and observable acceptance criteria in the configured language. Use Dado/Cuando/Entonces for Spanish and Given/When/Then for English.
- **The lane** you recommend and why (the table below). **The lane comes before anything about branches**: `operational` changes no files, so it has no branch and no PR.
- **The plan**, for `operational`, `direct` and `hotfix`: the steps for operational work, or the implementation plan with the detail of step 4.

- **The split**, only when you recommend one: what stays in this worq, the title and scope of each other part, and which ones need another merged first, with the reason. The rest of the proposal (criteria, lane, plan) is then only for what stays. Say that the client is answered once, when all the parts are finished. Without it, do not mention splitting.

If the analyst approves the split, run it before `orqen lane` and `orqen complete`: `orqen split <KEY> <parts.json> --agent analyst` with `{"keep": "<what stays>", "parts": [{"title": "…", "description": "<what to do, why, and what the client said about it>", "project": "<the project it goes in>"}]}`. Ask the analyst which project when you are not sure. Write each description so that whoever takes it understands it without this conversation; when two parts have to fit together (an API and the screen that calls it), write in both exactly what one gives the other. When a part builds on the code of another, add `"after": ["<title of the other>"]` to it (`"keep"` for what stays), and `"keep_after": ["<title>"]` when what stays builds on a part: its development waits until those are merged, and orqen brings their code to its branch (between projects it only waits for the issue to be closed). Use it only for a real need of code, not for a preferred order: it stops working on them at the same time. Each part is only an issue of the team, linked to the request: tell the analyst its key and its project, because it starts when someone takes it from that project (Tareas in Orqen Studio) and is analyzed there. Do not take it yourself. If they reject it, analyze the request whole. If one part fails to be created, run the same command again: the ones that exist are not repeated. The operational lane tells the client without waiting for the parts, so what stays must be a development, or the analyst agrees to `orqen split <KEY> --no-wait`.

One explicit approval of that proposal covers the analysis, the lane and, when the plan was in it, the plan (`analyst_ok: true` and `plan_approved: true`). If the analyst corrects any part, revise it and show the whole proposal again. For `light` and `full` the plan comes from the spec's tasks, so there are two approvals: this one (analysis and lane), and the spec with its plan (see step 4).

Only after a development lane is approved (`direct`, `light`, `full`) and with `work_type.ask: true`, ask about urgency following `work_type.how` in plain words; never for `operational` or `hotfix`, or if the choice is already recorded.

| Lane | When | Output |
| --- | --- | --- |
| Operational (`operational`, with `route: operational`) | A data correction, SQL script, restart, or configuration change | No branch or spec. A person approves and applies the steps, followed by verification |
| Direct (`direct`) | One component, roughly four hours or less, low risk, no contract change | An ordered plan and acceptance criteria |
| Hotfix (`hotfix`) | An emergency in production that cannot wait for the next release of the development branch | Like direct: an ordered plan and acceptance criteria. The worq's branch starts from the project's hotfix branch (`workflow.hotfix_branch`) and its PR goes there. It goes through every stage |
| Lightweight (`light`) | One or two capabilities, roughly two days or less, no architectural decisions | A proposal, spec deltas, a short design, and tasks |
| Full (`full`) | Broader scope, migrations, integrations, security, billing, or architectural risk | A complete proposal, specs, design, and tasks |

When unsure, recommend the more rigorous lane and explain why. Propose `hotfix` only for a real emergency, and only when the project has a hotfix branch. If the worq was created as an emergency change (`"hotfix": true` in its record, `state.json` in the worq's folder), propose `hotfix` unless the analysis shows it is not an emergency. Once the analyst approves, set `analyst_ok: true`.

The worq has no branch until its lane is decided: it is born then, from the development branch or, for `hotfix`, from the hotfix branch. Until then orqen keeps the files of this stage in the worq's shared record.

### 4. The implementation plan and the output

- For `light` or `full`, once the analysis and lane are approved, run `orqen lane <KEY> <lane>` and write the OpenSpec artifacts. orqen prepares the branch and commits the spec. Then show the spec and the plan from its tasks together, with the detail below, for the second and last approval.
- The implementation plan must let a developer start without reading the whole repository. Read the code to write it:
  - **Each step**: the files and the functions, components or tables it touches, what changes in them, and its estimate in hours, for example `src/invoices/export.ts · exportInvoices(): add the invoice number column (1h)`.
  - **Order**: what must come first (a migration before the code that uses it, a shared change before its callers).
  - **Tests**: which tests to add or change and what each one checks, and which existing suites must keep passing.
  - **Risks and undo**: what could break, how to notice it, and how to undo the change (data or migrations included).
  - **Assumptions** you made about the code or the data.
- Wait in ANALYSIS until the plan is approved. If the person requests changes, revise it and ask again. Only set `plan_approved: true` after explicit approval of a proposal that showed this plan; an approval of a proposal without the plan does not count. Until then, do not submit the output or start coding. The plan is not a customer question.
- For `direct` and `hotfix`, put each step in `plan` with its files and hours as above (the tests as steps too), and the risks in `risks`.
- What you write goes on the worq's issue. Do not refer to the production environment nor to an installation ("production database", "producción de <customer>"): name the system, the screen or the tables.
- Include `summary`, `type`, `acceptance_criteria`, `affected_capabilities`, `decisions`, `risks`, and `open_questions` as required by the JSON schema.
- Set `ready: true` and `analyst_ok: true` and provide `route`, `lane`, and `lane_rationale` once confirmed. For operational work, use `route: "operational"` and `lane: "operational"`.
- For direct and hotfix development, include the ordered `plan` and `estimated_hours`. For a spec change, include `spec` with its assigned `change`, `summary`, and `assumptions`.

`orqen complete` validates the JSON and any spec and task estimates, then uses the issue already linked to the request or creates one (if configured), leaves the analysis there and not on the request, records the analysis in `orqen/worqs/<KEY>/`, and advances the request. Leave `orqen/state/` and Git operations to orqen.
