#!/bin/sh
# Container entrypoint for Agent Office.
# Runs inside the OpenCode container after /workspace has been cloned/updated.
set -eu

HOME="${HOME:-/root}"
CFG="$HOME/.config/opencode"
PORT="${OPENCODE_PORT:-4096}"
OFFICE_PORT="${PIXEL_OFFICE_PORT:-4777}"

mkdir -p "$CFG/plugins" \
         "$HOME/.local/share/opencode" \
         "$HOME/.local/state/opencode" \
         "$HOME/.cache/opencode"

# Global OpenCode config (the project config lives in /workspace/.opencode/opencode.json).
if [ ! -f "$CFG/opencode.json" ]; then
  cat > "$CFG/opencode.json" <<EOF
{"model":"${OPENCODE_DEFAULT_MODEL:-opencode-go/glm-5.3}","autoupdate":false}
EOF
fi

# Pixel Office: our patched build from the repo (maps Agent Office roles).
if [ -f /workspace/infra/pixel-office/pixel-office.js ]; then
  cp /workspace/infra/pixel-office/pixel-office.js "$CFG/plugins/pixel-office.js"
else
  curl -fsSL -o "$CFG/plugins/pixel-office.js" \
    https://github.com/gingerthighs/opencode-pixel-office/releases/download/v0.1.0/pixel-office.js
fi

# Git identity and GitHub CLI auth for agents working in /workspace.
git config --global user.name "${GIT_AUTHOR_NAME:-Agent Office}"
git config --global user.email "${GIT_AUTHOR_EMAIL:-agent-office@users.noreply.github.com}"
git config --global --add safe.directory /workspace
if [ -n "${GITHUB_TOKEN:-}" ]; then
  export GH_TOKEN="$GITHUB_TOKEN"
  gh auth setup-git >/dev/null 2>&1 || true
fi

# Pixel Office settings file (environment variables take precedence too).
cat > "$CFG/pixel-office.json" <<EOF
{
  "host": "${PIXEL_OFFICE_HOST:-0.0.0.0}",
  "port": ${OFFICE_PORT},
  "token": "${PIXEL_OFFICE_TOKEN:-}"
}
EOF
chmod 0600 "$CFG/pixel-office.json" 2>/dev/null || true

if [ -z "${OPENCODE_PASSWORD:-}" ]; then
  echo "agent-office: OPENCODE_PASSWORD is required" >&2
  exit 1
fi
if [ -z "${PIXEL_OFFICE_TOKEN:-}" ]; then
  echo "agent-office: PIXEL_OFFICE_TOKEN is required" >&2
  exit 1
fi

# Scheduled triage: every TRIAGE_INTERVAL_SECONDS, if open `factory` issues exist,
# run the orchestrator's queue once. Serialized because `opencode run` blocks.
if [ -n "${GITHUB_TOKEN:-}" ]; then
  (
    sleep 45
    while true; do
      sh /workspace/infra/triage.sh || true
      sleep "${TRIAGE_INTERVAL_SECONDS:-900}"
    done
  ) &
fi

# Automatic dispatch of external target-repo jobs (networth).
if [ -n "${GITHUB_TOKEN:-}" ] && [ -n "${DOCKHAND_TOKEN:-}" ]; then
  (
    sleep 20
    while true; do
      sh /workspace/infra/dispatch.sh || true
      sleep "${DISPATCH_INTERVAL_SECONDS:-60}"
    done
  ) &
fi

echo "agent-office: OpenCode :$PORT, Pixel Office :$OFFICE_PORT, workspace /workspace"
exec opencode serve --hostname 0.0.0.0 --port "$PORT"
