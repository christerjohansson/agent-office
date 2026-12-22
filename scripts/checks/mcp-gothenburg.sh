#!/usr/bin/env bash
# Gate check for projects/rise-ai-gothenburg-mcp.
# - creates/reuses an isolated venv and installs the exact pinned requirements
# - validates infra/dockhand/mcp-compose.yml parses as YAML
# - runs the hermetic pytest suite (no external network, no secrets)
# Non-interactive; exits non-zero on any failure.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
PROJECT="$REPO_ROOT/projects/rise-ai-gothenburg-mcp"
VENV="${TMPDIR:-/tmp}/agent-office-mcp-gothenburg-venv"
PYTHON="$VENV/bin/python"

if [ ! -x "$PYTHON" ]; then
  python3 -m venv --clear "$VENV"
fi

PIP_DISABLE_PIP_VERSION_CHECK=1 "$PYTHON" -m pip install --no-input --quiet \
  -r "$PROJECT/requirements-dev.txt"

# Validate the separate Dockhand compose file parses as YAML and looks like a stack.
"$PYTHON" - "$REPO_ROOT/infra/dockhand/mcp-compose.yml" <<'PY'
import sys
import yaml

path = sys.argv[1]
with open(path, encoding="utf-8") as handle:
    doc = yaml.safe_load(handle)
assert isinstance(doc, dict), f"{path}: top level must be a mapping"
services = doc.get("services")
assert isinstance(services, dict) and services, f"{path}: must define services"
for name, service in services.items():
    assert isinstance(service, dict), f"{path}: service {name} must be a mapping"
    assert "image" in service, f"{path}: service {name} must define image"
print(f"mcp-compose.yml: OK ({len(services)} service(s))")
PY

cd "$PROJECT"
export PYTHONPATH="$PROJECT${PYTHONPATH:+:$PYTHONPATH}"
exec "$PYTHON" -m pytest tests -q
