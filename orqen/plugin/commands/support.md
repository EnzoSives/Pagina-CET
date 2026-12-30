---
description: Handle a new customer request as first-line support, answer the customer when possible, and otherwise escalate it to the analyst
argument-hint: <KEY>
allowed-tools: Bash(orqen:*), Read, Grep, Glob, Write, Skill, AskUserQuestion
---

Handle the customer request in `$ARGUMENTS` with the support person who invoked this command. Use the worq ID, or the ticket key if the incoming work has no worq ID yet. Do not ask for the person's name: orqen takes it from this machine (`git config user.name`). Only if the person asks to sign with another name, add `--person "<name>"` to `orqen support`. Work from the repository root and follow the customer request workflow in `orqen/AGENTS.md`.

## Rules

- **Talk to the person in their system language.** Run `orqen lang` once at the start (`es` = Spanish, `en` = English; the stage context also has it as `language`) and use it for every message, question, and option. Keep commands and paths as they are, and name stages as the app does («Conformidad», not `ACCEPTANCE`; the table is in "Working with the person" of `orqen/AGENTS.md`). Files and texts posted on the tickets follow their own rules.
- **Work with the person who invoked this command, and run every command yourself.** Never ask them to type an `orqen` command, a `/orqen:*` command, `/approve`, or a shell command. Before each decision that is theirs (see "Working with the person" in `orqen/AGENTS.md`), tell them what you are about to do and wait for their OK; steps that need no decision, just do and report. When in doubt, ask them (with `AskUserQuestion` when available: concrete options plus your recommendation); never assume what you can ask. After each step, report what you did and what you do next.
- Read-only on code and tickets (an MCP for the ticket tool, or `orqen search`). orqen posts the comment on the request. Do not edit code, tests, specs, or configuration.
- Leave Git operations and writes to `orqen/state/` and `orqen/worqs/` to orqen.
- Never promise dates, scope, or changes to the customer. Require the person's explicit approval of the outcome and of the exact text that reaches the customer.

## Steps

1. If the worq or ticket reference is missing, ask for it and stop.
2. Claim the request and load the stage instructions, context, and output schema:
   ```sh
   orqen support <KEY> --agent support
   ```
   If this fails, explain the reason to the person and stop.
3. Read the request and comments (`orqen comments <KEY>`: it lists the images the client attached as local files; open them with your file tool, they often are the request), then look for the answer on your own: similar requests, the documented behavior in `openspec/specs/`, and the code. Do not stop to ask the person while you search.
4. Choose the outcome following the stage guide: `resolved` when you can back an answer with evidence and the customer can follow it without the team changing anything; `escalate` when the team must change something or you found no evidence for an answer. Try to resolve first.
5. Bring the person one complete proposal: the outcome and why, what you checked, any assumption they should confirm, and the reply to the customer (or the escalation summary for the analyst, with the parts the stage guide lists). Adjust it until the person approves it.
6. Write the JSON output with `support_ok: true` and submit it:
   ```sh
   orqen complete <KEY> <output.json> --agent support
   ```
   Correct validation errors and retry until the command reports success.
7. Report the outcome and what happens next: a resolved request waits for the customer, who confirms or rejects it on the ticket (nothing for the person to type), and an escalated one goes to the analyst. If the person is also the analyst and wants to continue, follow `orqen/plugin/commands/analyze.md` yourself. Otherwise stop after completing support.

If you cannot proceed, run `orqen block <KEY> "<specific reason>"`.
