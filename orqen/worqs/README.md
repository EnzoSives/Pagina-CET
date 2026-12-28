# orqen/worqs

A **worq** is orqen's unit of work: what orqen carries for each request of the client (the request, its linked issue, the branch, the spec,
the PR and the record of every stage). It is identified by its ID (the project's prefix and a number, such as `JSAT-12`) and lives in a folder named after it, `JSAT-12/`; the key of the request (`SOP-1234`) is inside `state.json`. A worq of earlier versions keeps its folder named like its request.

The folder includes `state.json` (a snapshot of the whole worq, which orqen uses to recover it on another machine), `log.md`, and the
output of each stage by round (`round-1/analysis.md`, `support.md`, `devel-pr.md`, the reviews…). orqen writes it and commits it with the request branch.
While the worq has no branch (support, analysis) the same files wait in `orqen/state/worqs/JSAT-12/`, which git ignores.

`orqen worqs` lists the worqs on this machine and `orqen worq <KEY>` shows one.
