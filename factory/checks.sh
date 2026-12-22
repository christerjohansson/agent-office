#!/usr/bin/env bash
# Deterministic gate for Agent Office.
# Runs the repository's static validation. The gate script itself is protected:
# a job branch that modifies factory/**, .opencode/** or .github/** fails.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 factory/bin/validate.py
