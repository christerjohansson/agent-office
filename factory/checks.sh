#!/usr/bin/env bash
# Deterministic gate for Agent Office.
# 1) Static validation of skills, agents, configs and the patched office plugin.
# 2) Executable project checks under scripts/checks/*.sh (in name order).
# The gate script itself is protected: a job branch that modifies factory/**,
# .opencode/** or .github/** fails.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 factory/bin/validate.py
shopt -s nullglob
checks=(scripts/checks/*.sh)
if [ ${#checks[@]} -gt 0 ]; then
  for f in "${checks[@]}"; do
    echo "== running $f"
    bash "$f"
  done
else
  echo "checks: no project checks in scripts/checks/ (only repository validation)"
fi
