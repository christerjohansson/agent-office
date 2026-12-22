#!/usr/bin/env bash
# Offline gate check for projects/rise-ai-gothenburg-mcp.
# - creates or reuses an isolated gitignored venv at the project .venv
# - installs exact pinned dependencies from requirements*.txt
# - runs the fully offline pytest suite (upstream mocked via fixtures)
# Non-interactive, no secrets, non-zero exit on any failure.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$REPO_ROOT"

PROJECT="projects/rise-ai-gothenburg-mcp"
VENV="$PROJECT/.venv"
PYTHON="$VENV/bin/python"

if [ ! -x "$PYTHON" ]; then
  python3 -m venv --clear "$VENV"
fi

PIP_DISABLE_PIP_VERSION_CHECK=1 "$PYTHON" -m pip install --no-input --quiet \
  -r "$PROJECT/requirements.txt" \
  -r "$PROJECT/requirements-dev.txt"

export PYTHONPATH="$REPO_ROOT/$PROJECT${PYTHONPATH:+:$PYTHONPATH}"
exec "$PYTHON" -m pytest "$PROJECT/tests" -q
