#!/bin/sh
# Ephemeral worker for one external-repository factory job (networth).
# Fresh clone -> factory pipeline in /workspace -> PR on GitHub -> exit.
# Nothing persists in this container; the PR/branch on origin is the sync.
set -eu

: "${TARGET_REPO:?TARGET_REPO required}"
: "${TARGET_ISSUE:?TARGET_ISSUE required}"
: "${GITHUB_TOKEN:?GITHUB_TOKEN required}"

export GH_TOKEN="$GITHUB_TOKEN"
export GH_REPO="$TARGET_REPO"
export OPENCODE_DISABLE_FILEWATCHER=1
export OPENCODE_FILEWATCHER_DISABLE=1

# Toolchain for networth (Node/npm + Python/pip) and factory scripts.
apk add --no-cache ca-certificates curl git github-cli jq bash python3 py3-pip nodejs npm icu-data-full >/dev/null

git config --global user.name "Agent Office"
git config --global user.email "agent-office@users.noreply.github.com"
git config --global --add safe.directory /workspace
gh auth setup-git

# Global OpenCode config from the agent-office knowledge base.
CFG=/root/.config/opencode
mkdir -p "$CFG"
cp -r /opt/agent-office/.opencode/agents "$CFG/agents"
cp -r /opt/agent-office/.opencode/skills "$CFG/skills"
cp -r /opt/agent-office/.opencode/commands "$CFG/commands"
cp /opt/agent-office/.opencode/opencode.json "$CFG/opencode.json"

# Fresh clone of the target repo (temporary codebase).
cd /workspace
git clone --quiet --branch main --single-branch "https://github.com/${TARGET_REPO}.git" .
# Keep the untracked toolkit and target profile out of git status/excludes.
printf '\n/factory/\n/AGENTS.md\n' >> /workspace/.git/info/exclude

cp /opt/agent-office/infra/worker/targets/networth/AGENTS.md /workspace/AGENTS.md

# Factory toolkit outside the tracked tree (state lives in factory/jobs).
mkdir -p /workspace/factory/jobs /workspace/factory/worktrees /workspace/factory/targets
cp -r /opt/agent-office/factory/bin /workspace/factory/bin
cp /opt/agent-office/factory/config.json /workspace/factory/config.json
cp /opt/agent-office/factory/checks.sh /workspace/factory/checks.sh
cp /opt/agent-office/infra/worker/targets/networth/check.sh /workspace/factory/targets/check.sh
chmod +x /workspace/factory/bin/* /workspace/factory/targets/check.sh
export FACTORY_CHECK_SCRIPT=/workspace/factory/targets/check.sh

# Headless local OpenCode server (no Pixel Office plugin in this worker).
PW="$(cat /proc/sys/kernel/random/uuid 2>/dev/null || echo 'worker-local-password')"
export OPENCODE_PASSWORD="$PW"
opencode serve --hostname 127.0.0.1 --port 4096 > /tmp/opencode-server.log 2>&1 &
SPID=$!

ready=0
i=0
while [ "$i" -lt 90 ]; do
  if curl -fsS -u "opencode:${OPENCODE_PASSWORD}" http://127.0.0.1:4096/api/info >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 1
  i=$((i + 1))
done
if [ "$ready" -ne 1 ]; then
  echo "worker: OpenCode server not ready" >&2
  tail -n 40 /tmp/opencode-server.log >&2 || true
  kill "$SPID" 2>/dev/null || true
  exit 1
fi

PROMPT="Load the factory-orchestration skill with the skill tool and process ONLY GitHub issue #${TARGET_ISSUE} in ${TARGET_REPO} as one factory job. The target repository is cloned at /workspace; the factory toolkit and job state live at /workspace/factory (untracked, never commit it). Read /workspace/AGENTS.md for this repository's stack, checks and rules. This is an external target-repo job: the gate runs /workspace/factory/targets/check.sh (FACTORY_CHECK_SCRIPT is set); tell QA to run that check script with the worktree as working directory. When the job reaches needs-human (PR ready for the human), is rejected, or needs-info, stop and print the final summary."

# Mirror this worker's agents into the agent-office Pixel Office (optional).
MIRROR_PID=""
if [ -n "${OFFICE_URL:-}" ] && [ -n "${PIXEL_OFFICE_TOKEN:-}" ] && [ -n "${OFFICE_PARENT_SESSION:-}" ]; then
  rm -f /tmp/mirror.ready
  OPENCODE_BASE="http://127.0.0.1:4096" node /opt/agent-office/infra/worker/mirror.mjs &
  MIRROR_PID=$!
  i=0
  while [ "$i" -lt 30 ] && [ ! -f /tmp/mirror.ready ]; do
    kill -0 "$MIRROR_PID" 2>/dev/null || break
    sleep 0.2
    i=$((i + 1))
  done
  echo "worker: Pixel Office mirror pid=${MIRROR_PID} ready=${i}"
fi

set +e
opencode --server http://127.0.0.1:4096 run --agent orchestrator "$PROMPT"
RC=$?
set -e
if [ -n "$MIRROR_PID" ]; then
  kill -TERM "$MIRROR_PID" 2>/dev/null || true
  wait "$MIRROR_PID" 2>/dev/null || true
fi
kill "$SPID" 2>/dev/null || true
wait "$SPID" 2>/dev/null || true
echo "worker: orchestrator run finished (exit ${RC})"
exit "$RC"
