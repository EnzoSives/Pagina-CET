---
description: Close a delivered request (ACCEPTANCE) without waiting for the client's reply
argument-hint: <KEY> [reason]
allowed-tools: Bash(orqen:*), AskUserQuestion
---

Use the worq ID or a linked ticket reference in `$ARGUMENTS`, and the reason if it is there. If the key is missing, ask the person for it.

1. Run `orqen status <KEY>` and check that the request is in `ACCEPTANCE` (delivered, waiting for the client's reply). If it is in another state, tell the person where it is and stop: `orqen accept` only closes a delivered request. A request waiting in another gate is decided there; one that should not be delivered is cancelled with `orqen cancel`.
2. Get the reason from the person if `$ARGUMENTS` does not have it: why it is closed without the client's reply, in one line (for example "the client confirmed by phone", "the client approved on SIS-3", "no reply after a week"). Do not invent it.
3. Show the person what will happen and get their OK: the request moves to `CLOSED` and its tickets close (the request and the issue); the client gets a public comment saying the request is done and to open a new one if something does not work; the reason stays as an internal note and in the record. If they want to see it first, run `orqen accept <KEY> --reason "<reason>" --dry-run`.
4. With their OK, run `orqen accept <KEY> --reason "<reason>"` from the repository root, passing the reason as a single, safely quoted argument. Report the result. If it was a mistake, `orqen undo <KEY> --reason "<why>"` takes it back to `ACCEPTANCE`.
5. If the request is now `CLOSED`, follow the README step of `orqen/AGENTS.md` (ask once whether to generate the client's README; no is the default).
