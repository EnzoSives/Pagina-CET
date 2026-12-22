---
description: Analyze a customer request with the analyst, choose a lane, write a spec when needed, and create the linked issue (when the project has one)
argument-hint: <KEY>
allowed-tools: Bash(orqen:*), Read, Grep, Glob, Write, Edit, Skill, AskUserQuestion
---

Analyze the customer request in `$ARGUMENTS` with the analyst who invoked this command. Use the worq ID, or the ticket key if the incoming work has no worq ID yet. Do not ask for the analyst's name: orqen takes it from this machine (`git config user.name`). Only if the person asks to sign with another name, add `--analyst "<name>"` to `orqen analyze`. Work from the repository root and follow the customer request workflow in `orqen/AGENTS.md`.

## Rules

- **Talk to the person in their system language.** Run `orqen lang` once at the start (`es` = Spanish, `en` = English; the stage context also has it as `language`) and use it for every message, question, and option. Keep commands, state names, and paths as they are. Files and texts posted on the tickets follow their own rules.
- **Work with the person who invoked this command, and run every command yourself.** Never ask them to type an `orqen` command, a `/orqen:*` command, `/approve`, or a shell command. Before each decision that is theirs (see "Working with the person" in `orqen/AGENTS.md`), tell them what you are about to do and wait for their OK; steps that need no decision, just do and report. When in doubt, ask them (with `AskUserQuestion` when available: concrete options plus your recommendation); never assume what you can ask. After each step, report what you did and what you do next.
- Read the tickets read-only (an MCP for the ticket tool, or `orqen search`). orqen creates and links the issue and posts comments.
- Leave Git operations, OpenSpec archiving, and writes to `orqen/state/` and `orqen/worqs/` to orqen.
- Require the analyst's explicit approval of the analysis and lane. Record unknowns as open questions or labeled assumptions.

## Steps

1. If the worq or ticket reference is missing, ask for it and stop.
2. Claim the request and load the stage instructions, context, and output schema:
   ```sh
   orqen analyze <KEY> --agent analyst
   ```
   If this fails, explain the reason to the analyst and stop.
3. Read the request, comments (`orqen comments <KEY>`: the images the client attached come as local files; open them), repository specs, code, and relevant history. Load `orqen:grilling` and interview the analyst about decisions that remain open.
4. Once the analyst approves the analysis, propose `operational`, `direct`, `hotfix`, `light`, or `full` using the criteria in the stage guide, and ask the analyst to confirm. **The lane comes first**: it decides whether there are branches at all (`operational` changes no files: no branch, no PR).
5. Only after the analyst confirmed a development lane (`direct`, `light`, `full`) and only with `work_type.ask: true`, ask about urgency: follow `work_type.how` in plain words, without asking about branches. Never ask it for `operational` (no branch, no PR) or for `hotfix` (it already is one). How to ask:
   - **Inside the orqen desktop app:** end your message with one line `[work-type: dev | <why, in one sentence for the person>]` or `[work-type: hotfix | <why>]` with your recommendation, and no numbered options. The app shows the person both choices with yours marked as recommended, records their answer itself and tells you what they chose. Do not run `orqen hotfix` or `orqen base` for it; wait for the answer.
   - **Elsewhere:** ask with `AskUserQuestion` (Desarrollo / Hotfix, your recommendation first) and record the answer with `orqen hotfix <KEY> --asked` (hotfix) or `orqen hotfix <KEY> --off --asked` (development).
6. For `light` or `full`, run `orqen lane <KEY> <lane> --agent analyst` and write the spec with the analyst. The other lanes (`operational`, `direct`, `hotfix`) skip the spec. `hotfix` is for emergencies: its branch starts from the project's hotfix branch and its PR goes there.
7. For development, **stay in ANALYSIS**. Present the implementation plan (files, order, tests and assumptions) from the direct/hotfix plan or the OpenSpec tasks. Ask for approval or changes and end the turn. If the person requests changes, revise the plan and ask again. Do not write implementation code or run `orqen complete` while waiting. Only explicit approval of the current plan allows `plan_approved: true`. Choosing a lane or approving the scope does not count.
8. Write the JSON output and submit it:
   ```sh
   orqen complete <KEY> <output.json> --agent analyst
   ```
   Correct validation errors. If approval is missing, ask and wait before retrying.
9. Report the lane, the linked issue key (if any), record folder shown by `orqen worq <KEY>`, and next stage. Stop after completing analysis.

If you cannot proceed, run `orqen block <KEY> "<specific reason>"`.
