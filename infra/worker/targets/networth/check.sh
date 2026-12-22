#!/usr/bin/env bash
# Gate check for the external target repo christerjohansson/networth.
# Run from the job's worktree root (factory/bin/gate does this when
# FACTORY_CHECK_SCRIPT points here).
set -euo pipefail

echo "== Networth checks: frontend (npm ci, typecheck, test, build) =="
(
  cd frontend
  npm ci --no-audit --no-fund
  npm run typecheck
  npm test
  npm run build
)

echo "== Networth checks: backend (venv, editable install, pytest) =="
if [ ! -x .venv/bin/python ]; then
  python3 -m venv .venv
fi
./.venv/bin/python -m pip install --quiet --disable-pip-version-check --no-input -e "./backend[dev]"
(
  cd backend
  ../.venv/bin/python -m pytest -q
)
