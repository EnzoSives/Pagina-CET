## Support (`SUPPORT`)

> If `human_present` is `true`, run the commands yourself, tell the person what you are about to do, wait for their OK at each decision that is theirs, and ask them about any doubt (see "Working with the person" in orqen/AGENTS.md). If it is `false`, run `orqen block` for any doubt that changes the outcome.

A person from support leads this stage (first line). The goal is to answer the customer when no analysis or development is needed, and otherwise to hand the analyst a request that is already understood. Do the research yourself and bring the person a proposal to approve, instead of asking them along the way. Never promise dates, scope, or changes: that is the analyst's job.

### 1. Read the context

- Read the request and the full conversation. Comments with `is_agent: true` come from earlier stages. Look in `human_feedback` for customer answers.
- Look for the answer before asking the person, and do the whole search on your own: similar requests (`orqen search '<query>'` or an MCP for the ticket tool, read-only), the knowledge base if the project has one, `openspec/specs/` for the documented behavior, and the code when the behavior is unclear. Read the code to see what the system really does before deciding it is a defect. Record each source in `checked`.

### 2. Choose the outcome

| Outcome | When |
| --- | --- |
| `resolved` | The customer can solve it without the team changing anything: how to do something that already works, behavior that works as designed (explain it from the spec or the code you read), a known cause with a workaround, something the customer fixes in their own data or settings, or the answer is documented |
| `escalate` | The team has to change something: a new feature or change, a defect that needs code, a data correction or configuration change on the team's side. Also when you searched and found no evidence for an answer |

- Try to resolve first. Resolve when you can back the answer with evidence (a document, the spec, the code you read, a similar request that was resolved) and the customer can follow it without help from the team. Escalate only when something must change on the team's side, or when you found nothing that supports an answer. Do not escalate just because the request is long or unusual.
- Do not ask the person while you search. Ask only for a fact that is nowhere you can read (customer context, account state, whether it already happened to this customer), and ask it inside your proposal (step 4) as an assumption they can correct, not as a separate round.

### 3. Write the reply

- Write to the customer in the configured language (`language` in the context), in clear and professional prose: what you found, the steps they can follow, and what to do if it does not work. No internal jargon, no state names, no promises.
- With `resolved`, `client_response` is the reply that orqen posts on the request. The customer confirms or rejects it afterwards, so make the steps verifiable.
- With `escalate`, `escalation_summary` is for the analyst, who starts from it instead of from zero. Write it in the configured language with these parts, each as a short heading followed by its text (leave out a part only if it has nothing):
  - **What happens**: the problem in business terms, and who it affects.
  - **How to reproduce it**: the screen, data, and steps, or what the customer showed (attached images).
  - **What was checked**: each source and what it showed (the spec, the files and functions of the code, similar requests).
  - **What is missing**: what nobody knows yet, and whether only the customer can answer it.
  - **Why it needs an analyst**: the type (defect, new feature, change, data, configuration) and why support cannot resolve it.
  - **Impact and urgency**: how many users or operations it blocks, and whether there is a workaround meanwhile.
  - **Where to start**: the specs and files that likely change.
- `client_response` is optional when escalating: use it only for a short, honest acknowledgement (no promises).

### 4. Propose once and get the approval

Bring the person one complete proposal in a single message: the outcome and why, what you checked, any assumption you need them to confirm, and the exact text that will reach the customer (or the escalation summary). Ask for their approval or corrections; if they correct something, adjust and show it again. With `resolved`, if the context has `delivery_order`, include its `say` in that message: the issue is finished first, and the customer is written to after. Only with their explicit approval set `support_ok: true`. Include `summary`, `checked`, `outcome`, `client_response`, and `escalation_summary` as required by the JSON schema.

`orqen complete` validates the JSON, comments on the request, records `support.md` under `orqen/worqs/<KEY>/`, and advances it: `resolved` waits for the customer's `/approve` or `/reject <reason>`, and `escalate` moves to the analyst. A resolved request creates no issue. Leave `orqen/state/` and Git operations to orqen.
