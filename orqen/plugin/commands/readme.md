---
description: Write the README for the client of a finished worq (title, summary in the client's words, request key), or adjust it
argument-hint: <KEY> [what to change]
allowed-tools: Bash(orqen:*), Bash(git:*), Bash(gh:*), Read, Grep, Glob
---

Write the note the client receives with the new version: what changed, in the client's language, never technical. `$ARGUMENTS` has the worq's key and, maybe, what the person wants changed in the current text.

## Rules

- **Talk to the person in their system language** (`orqen lang`); the README itself goes in the language of the request (the client's).
- The README is **only for the client**: no class, table, endpoint, branch or file names; no "refactor", "fix", "PR". Say what the person using the system will notice and what they no longer have to do.
- Never invent: everything comes from the worq (request, analysis, spec, PR, conversation with the client). If something is not clear, say so to the person instead of guessing.
- Do not publish it: the person reviews it in Studio's README tab (or with `orqen readme <KEY> publish`) and confirms.

## Steps

1. Read the worq: `orqen readme <KEY> --json` (current text, the request key, state), `orqen worq <KEY> --json`, `orqen comments <KEY>`, its analysis and spec (use the folder shown by `orqen worq <KEY>` and `orqen spec <KEY> --json`) and, if there is one, the PR (`gh pr view <url>`).
2. Write it with exactly this format (three paragraphs, nothing else):

   ```
   Título: <Empresa> - <qué cambió, en pocas palabras>

   Resumen: <a partir de esta versión …: qué hace ahora el sistema y, si aplica, qué se hacía antes a mano o qué problema deja de pasar. Dos a cuatro oraciones, en lenguaje del cliente.>

   Referencia: <KEY del pedido>.
   ```

   `<Empresa> - ` goes only when the change is for a company (the client of the request); otherwise the title alone. The last line is `Referencia:` and the key of the **client's request** the work is linked to (`request` in `orqen readme <KEY> --json`; for an issue, the request it belongs to), followed by a period. Example:

   ```
   Título: Telpin y Tortuguitas - Desasignación de dispositivos al dar de baja un servicio en plataforma Minerva10

   Resumen: a partir de esta versión, antes de realizar la baja de un servicio en la plataforma Minerva10, el JSAT realiza la desvinculación automática de cada dispositivo de ese servicio. Esto antes debían hacerlo manualmente los responsables de la plataforma.

   Referencia: REC-3558.
   ```

3. If `$ARGUMENTS` asks for changes, start from the current text and change only that.
4. Save it: write the text to a temporary file and run `orqen readme <KEY> save <file>` (or pipe it to `orqen readme <KEY> save -`). Show the person the final text and tell them to review it in the README tab and press "Confirmar y finalizar".
