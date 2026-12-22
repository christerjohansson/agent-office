#!/bin/sh
# Scheduled triage tick. Run from the container; exits quietly when there is
# nothing to do. Calls the running OpenCode server as the orchestrator.
set -eu
cd /workspace

[ -n "${GITHUB_TOKEN:-}" ] || exit 0
export GH_TOKEN="$GITHUB_TOKEN"

count=$(gh issue list --label factory --state open --limit 100 --json number --jq 'length' 2>/dev/null || echo 0)
[ "${count:-0}" -gt 0 ] || exit 0

echo "triage: ${count} open factory issue(s)"
opencode --server "http://127.0.0.1:${OPENCODE_PORT:-4096}" run --agent orchestrator \
  "Load the factory-orchestration skill with the skill tool and run the factory queue now. There are ${count} open GitHub issue(s) labeled factory. Process them one at a time, following the pipeline and returning a pull request to the human."
