#!/bin/sh
# External target-repo dispatcher (runs inside the agent-office container).
#
# For each open `factory` issue in christerjohansson/networth:
#   - starts one ephemeral worker stack (networth-job-<n>) via Dockhand API
#   - creates a lightweight Pixel Office presence session (child session with
#     the networth-worker agent) so the worker is visible as an agent
# Cleanup: when an issue is no longer queued and its worker container has
# stopped, the worker stack and presence session are removed.
set -eu

[ -n "${DOCKHAND_TOKEN:-}" ] || exit 0
[ -n "${GITHUB_TOKEN:-}" ] || exit 0
[ -n "${OPENCODE_PASSWORD:-}" ] || exit 0

DH="${DOCKHAND_URL:-http://192.168.0.100:3866}"
DH="${DH%/}"
OC="http://127.0.0.1:${OPENCODE_PORT:-4096}"
OC_AUTH="opencode:${OPENCODE_PASSWORD}"
REPO="christerjohansson/networth"
TEMPLATE="/workspace/infra/worker/compose.tmpl"
STATE_DIR="/root/.local/share/agent-office/networth"
mkdir -p "$STATE_DIR"

[ -f "$TEMPLATE" ] || { echo "dispatch: missing $TEMPLATE"; exit 0; }

DH_AUTH="Authorization: Bearer ${DOCKHAND_TOKEN}"

issues=$(GH_TOKEN="$GITHUB_TOKEN" gh issue list -R "$REPO" --label factory --state open --limit 50 --json number --jq '.[].number' 2>/dev/null || true)
stacks=$(curl -fsS -H "$DH_AUTH" "$DH/api/stacks?env=1" 2>/dev/null || echo '[]')
containers=$(curl -fsS -H "$DH_AUTH" "$DH/api/containers?env=1" 2>/dev/null || echo '[]')
queued=" $(printf '%s' "$issues" | tr '\n' ' ') "

ensure_presence() {
  n="$1"
  f="$STATE_DIR/issue-$n.session"
  [ -s "$f" ] && return 0
  pf="$STATE_DIR/parent.session"
  parent=""
  [ -s "$pf" ] && parent=$(cat "$pf")
  if [ -z "$parent" ] || ! curl -fsS -u "$OC_AUTH" "$OC/api/session/$parent" >/dev/null 2>&1; then
    resp=$(curl -sS -u "$OC_AUTH" -H 'Content-Type: application/json' -X POST "$OC/api/session" \
      -d '{"agent":"orchestrator","title":"Networth - externa jobb"}' 2>/dev/null || true)
    parent=$(printf '%s' "$resp" | jq -r '.data.id // empty' 2>/dev/null || true)
    [ -n "$parent" ] && printf '%s\n' "$parent" > "$pf"
  fi
  if [ -z "$parent" ]; then
    echo "dispatch: could not create/find parent session for Networth presence"
    return 0
  fi
  resp=$(curl -sS -u "$OC_AUTH" -H 'Content-Type: application/json' -X POST "$OC/api/session" \
    -d "{\"parentID\":\"${parent}\",\"agent\":\"networth-worker\",\"title\":\"Networth #${n} - worker\"}" 2>/dev/null || true)
  child=$(printf '%s' "$resp" | jq -r '.data.id // empty' 2>/dev/null || true)
  if [ -n "$child" ]; then
    printf '%s\n' "$child" > "$f"
    echo "dispatch: Pixel Office presence for issue #$n created ($child)"
  else
    echo "dispatch: could not create presence session for #$n: $resp"
  fi
}

remove_presence() {
  n="$1"
  f="$STATE_DIR/issue-$n.session"
  if [ -s "$f" ]; then
    sid=$(cat "$f")
    [ -n "$sid" ] && curl -sS -u "$OC_AUTH" -X DELETE "$OC/api/session/$sid" >/dev/null 2>&1 || true
    rm -f "$f"
    echo "dispatch: Pixel Office presence for issue #$n removed"
  fi
}

start_worker() {
  n="$1"
  name="networth-job-$n"
  compose=$(sed "s/__ISSUE__/$n/g" "$TEMPLATE")
  payload=$(jq -n --arg name "$name" --arg compose "$compose" --arg gt "$GITHUB_TOKEN" --arg ock "${OPENCODE_API_KEY:-}" --arg ork "${OPENROUTER_API_KEY:-}" \
    '{name:$name, compose:$compose, start:true, pull:false, forceRecreate:true,
      envVars: (
        [{key:"GITHUB_TOKEN", value:$gt, isSecret:true}] +
        (if $ock != "" then [{key:"OPENCODE_API_KEY", value:$ock, isSecret:true}] else [] end) +
        (if $ork != "" then [{key:"OPENROUTER_API_KEY", value:$ork, isSecret:true}] else [] end)
      )}')
  resp=$(curl -sS -H "$DH_AUTH" -H 'Content-Type: application/json' -X POST "$DH/api/stacks?env=1" -d "$payload" 2>/dev/null || true)
  job=$(printf '%s' "$resp" | jq -r '.jobId // empty' 2>/dev/null || true)
  if [ -z "$job" ]; then
    echo "dispatch: could not create $name: $resp"
    return 1
  fi
  echo "dispatch: creating $name (Dockhand job $job)"
  i=0
  status=""
  ok="false"
  while [ "$i" -lt 45 ]; do
    jr=$(curl -sS -H "$DH_AUTH" "$DH/api/jobs/$job" 2>/dev/null || true)
    status=$(printf '%s' "$jr" | jq -r '.status // empty' 2>/dev/null || true)
    case "$status" in
      done|error|failed) break ;;
    esac
    sleep 2
    i=$((i + 1))
  done
  ok=$(printf '%s' "$jr" | jq -r '.result.success // false' 2>/dev/null || true)
  echo "dispatch: $name deploy status=$status success=$ok"
  [ "$ok" = "true" ]
}

# 1) Make sure every queued networth issue has a worker stack and is visible in Pixel Office.
for n in $issues; do
  name="networth-job-$n"
  exists=$(printf '%s' "$stacks" | jq -r --arg n "$name" '[.[] | select(.name == $n)] | length' 2>/dev/null || echo 0)
  if [ "$exists" = "0" ]; then
    if start_worker "$n"; then
      ensure_presence "$n"
    fi
  else
    st=$(printf '%s' "$stacks" | jq -r --arg n "$name" '[.[] | select(.name == $n)][0].status // ""' 2>/dev/null || echo "")
    if [ "$st" = "running" ]; then
      ensure_presence "$n"
    fi
  fi
done

# 2) Cleanup: worker stacks whose issue is no longer queued and whose container has stopped.
for name in $(printf '%s' "$stacks" | jq -r '.[] | select(.name | test("^networth-job-[0-9]+$")) | .name' 2>/dev/null || true); do
  n=${name#networth-job-}
  case "$queued" in
    *" $n "*) continue ;;
  esac
  cstate=$(printf '%s' "$containers" | jq -r --arg n "$name" '[.[] | select(.name == $n)][0].state // "missing"' 2>/dev/null || echo "missing")
  if [ "$cstate" != "running" ]; then
    echo "dispatch: cleaning up $name (issue #$n not queued, container=$cstate)"
    curl -sS -H "$DH_AUTH" -X DELETE "$DH/api/stacks/$name?env=1&volumes=true&force=true" >/dev/null 2>&1 || true
    remove_presence "$n"
  fi
done

# 3) Orphan presence sessions (stack already gone, issue not queued).
for f in "$STATE_DIR"/issue-*.session; do
  [ -e "$f" ] || continue
  n=${f##*/issue-}
  n=${n%.session}
  case "$queued" in
    *" $n "*) continue ;;
  esac
  exists=$(printf '%s' "$stacks" | jq -r --arg n "networth-job-$n" '[.[] | select(.name == $n)] | length' 2>/dev/null || echo 0)
  if [ "$exists" = "0" ]; then
    remove_presence "$n"
  fi
done
