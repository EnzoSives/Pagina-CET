#!/bin/sh
# Starts the dev environment: the Quasar dev server of pagina-cet on the port orqen assigns to this worktree.
# orqen passes PORT / ORQEN_PORT_DEV (9000 when free, otherwise the next free one) and waits for dev.url to answer.
set -e
PORT="${ORQEN_PORT_DEV:-${PORT:-9000}}"
mkdir -p orqen/state/logs
nohup npx quasar dev --port "$PORT" > orqen/state/logs/quasar-dev.log 2>&1 &
echo "$!" > orqen/state/dev.pid
echo "orqen: quasar dev starting on port $PORT"
