#!/bin/sh
# Stops the dev environment: the Quasar dev server started by start-dev.sh (its process and the one listening on its port).
PORT="${ORQEN_PORT_DEV:-${PORT:-9000}}"
if [ -f orqen/state/dev.pid ]; then
  kill "$(cat orqen/state/dev.pid)" 2>/dev/null || true
  rm -f orqen/state/dev.pid
fi
# On Windows the node child keeps the port: stop only the process listening on this worktree's port.
if command -v netstat >/dev/null 2>&1 && command -v taskkill >/dev/null 2>&1; then
  for pid in $(netstat -ano | grep -E "[:.]$PORT[[:space:]].*LISTENING" | awk '{print $NF}' | sort -u); do
    taskkill //F //T //PID "$pid" >/dev/null 2>&1 || true
  done
fi
exit 0
