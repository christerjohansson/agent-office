#!/usr/bin/env node
// Mirror this worker's OpenCode agents/activity into the agent-office Pixel Office.
//
// The worker runs a private, headless OpenCode server (127.0.0.1:4096). This
// bridge subscribes to its local event stream and forwards store events to the
// agent-office Pixel Office ingest endpoint, authenticated with the office token:
//
//   worker orchestrator (root session)  -> the office room root session (Otto)
//   worker subagents (child sessions)   -> child agents in the room (Ella, Orla,
//                                          Fritz/Frieda, Rita, ... via the pe map)
//
// Session metadata is fetched from the local server so the agent name (role),
// title, parent and timestamps are always known before activity is forwarded.
// On exit every mirrored child session is deleted again so no ghosts remain.
//
// Environment:
//   OPENCODE_BASE            local OpenCode server (default http://127.0.0.1:4096)
//   OPENCODE_PASSWORD        basic-auth password (user: opencode)
//   OFFICE_URL               agent-office Pixel Office, e.g. http://192.168.0.100:4777
//   PIXEL_OFFICE_TOKEN       office token (Bearer auth for /api/ingest)
//   OFFICE_PARENT_SESSION    office room root session id (rooms root)
//   TARGET_ISSUE             issue number, used as title prefix
//
// The event mapping is adapted from infra/pixel-office/pixel-office.js (V2Mapper).

import { writeFileSync } from "node:fs";

const BASE = (process.env.OPENCODE_BASE ?? "http://127.0.0.1:4096").replace(/\/+$/, "");
const PW = process.env.OPENCODE_PASSWORD ?? "";
const AUTH = "Basic " + Buffer.from(`opencode:${PW}`).toString("base64");
const OFFICE = (process.env.OFFICE_URL ?? "").replace(/\/+$/, "");
const OFFICE_TOKEN = process.env.PIXEL_OFFICE_TOKEN ?? "";
const PARENT = process.env.OFFICE_PARENT_SESSION ?? "";
const JOB = process.env.TARGET_ISSUE ? `Networth #${process.env.TARGET_ISSUE}` : "";
const PREFIX = JOB ? `${JOB} \u00b7 ` : "";

if (!OFFICE || !OFFICE_TOKEN || !PARENT) {
  console.log("mirror: disabled (OFFICE_URL, PIXEL_OFFICE_TOKEN and OFFICE_PARENT_SESSION are required)");
  process.exit(0);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function log(msg) {
  console.log(`mirror: ${msg}`);
}
let lastLog = "";
let lastLogAt = 0;
function logThrottled(msg) {
  const now = Date.now();
  if (msg !== lastLog || now - lastLogAt > 30000) {
    lastLog = msg;
    lastLogAt = now;
    console.log(`mirror: ${msg}`);
  }
}

// ---------------------------------------------------------------------------
// Event mapping (subset of V2Mapper from pixel-office.js, v2 OpenCode events)
// ---------------------------------------------------------------------------
const isRec = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const str = (v) => (typeof v === "string" && v ? v : undefined);
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);
function payloadOf(ev) {
  if (isRec(ev.data)) return ev.data;
  if (isRec(ev.properties)) return ev.properties;
  return {};
}
function sessionInfo(p) {
  const id = str(p.sessionID) ?? str(p.id);
  if (!id) return;
  return {
    id,
    parentID: str(p.parentID),
    title: str(p.title),
    agent: str(p.agent),
    directory: str(p.directory) ?? str(p.location?.directory),
    time: isRec(p.time) ? p.time : undefined
  };
}

class Mapper {
  streams = new Map();
  toolNames = new Map();
  seq = 0;
  remember(id, name) {
    this.toolNames.set(id, name);
    if (this.toolNames.size > 2e3) this.toolNames.delete(this.toolNames.keys().next().value);
  }
  toolPart(sid, id, name, state) {
    const tool = name.toLowerCase() === "subagent" ? "task" : name;
    return {
      type: "message.part.updated",
      properties: { part: { id, callID: id, sessionID: sid, messageID: "v2", type: "tool", tool, state } }
    };
  }
  map(ev) {
    const type = str(ev.type) ?? "";
    const p = payloadOf(ev);
    const sid = str(p.sessionID) ?? str(p.form?.sessionID);
    const out = [];
    switch (type) {
      case "session.created":
      case "session.updated": {
        const info = sessionInfo(p);
        if (info) out.push({ type, properties: { info } });
        return out;
      }
      case "session.deleted":
        if (sid) out.push({ type, properties: { info: { id: sid } } });
        return out;
      case "session.execution.started":
        if (sid) out.push({ type: "session.status", properties: { sessionID: sid, status: { type: "busy" } } });
        return out;
      case "session.execution.failed":
        if (sid) out.push({ type: "session.error", properties: { sessionID: sid, error: p.error ?? { message: "execution failed" } } });
        if (sid) out.push({ type: "session.idle", properties: { sessionID: sid } });
        return out;
      case "session.execution.interrupted":
        if (sid) out.push({ type: "session.error", properties: { sessionID: sid, error: { name: "MessageAbortedError" } } });
        return out;
      case "session.execution.succeeded":
        if (sid) out.push({ type: "session.idle", properties: { sessionID: sid } });
        return out;
      case "session.agent.selected":
      case "session.step.started":
        if (sid && str(p.agent)) {
          out.push({ type: "message.updated", properties: { info: { id: `v2-agent:${sid}`, sessionID: sid, role: "user", agent: p.agent } } });
        }
        return out;
      case "session.usage.updated": {
        const t = isRec(p.tokens) ? p.tokens : undefined;
        if (!sid || !t) return out;
        out.push({
          type: "message.updated",
          properties: {
            info: {
              id: `v2-usage:${sid}`,
              sessionID: sid,
              role: "assistant",
              modelID: str(p.model?.id),
              cost: num(p.cost) ?? 0,
              tokens: { input: num(t.input) ?? 0, output: num(t.output) ?? 0, reasoning: num(t.reasoning) ?? 0 }
            }
          }
        });
        return out;
      }
      case "session.tool.input.started": {
        const id = str(p.id);
        if (!sid || !id) return out;
        const name = str(p.name) ?? "tool";
        this.remember(id, name);
        out.push(this.toolPart(sid, id, name, { status: "pending", input: {} }));
        return out;
      }
      case "session.tool.called": {
        const id = str(p.id);
        if (!sid || !id) return out;
        const name = str(p.name) ?? this.toolNames.get(id) ?? "tool";
        out.push(this.toolPart(sid, id, name, { status: "running", input: isRec(p.input) ? p.input : {} }));
        return out;
      }
      case "session.tool.success":
      case "session.tool.failed": {
        const id = str(p.id);
        if (!sid || !id) return out;
        const name = str(p.name) ?? this.toolNames.get(id) ?? "tool";
        const state =
          type === "session.tool.failed"
            ? { status: "error", input: {}, error: str(p.error?.message) ?? str(p.error) ?? "error" }
            : { status: "completed", input: {}, title: str(p.metadata?.title) ?? "" };
        out.push(this.toolPart(sid, id, name, state));
        return out;
      }
      case "permission.asked":
        if (sid) {
          out.push({
            type,
            properties: {
              sessionID: sid,
              id: str(p.id) ?? str(p.requestID),
              permission: str(p.permission) ?? str(p.action) ?? str(p.title),
              patterns: Array.isArray(p.patterns) ? p.patterns : Array.isArray(p.resources) ? p.resources : str(p.resource) ? [p.resource] : undefined
            }
          });
        }
        return out;
      case "permission.replied":
        if (sid) out.push({ type, properties: { sessionID: sid } });
        return out;
      case "form.created":
        if (sid && sid !== "global") {
          const field = p.form?.fields?.[0];
          const title = str(field?.description) ?? str(field?.title) ?? str(p.form?.title) ?? str(p.title) ?? "Question";
          const options = Array.isArray(field?.options) ? field.options.map((o) => str(o?.label) ?? str(o?.value) ?? String(o)) : undefined;
          out.push({ type: "question.asked", properties: { sessionID: sid, id: str(p.form?.id) ?? str(p.id), title, options } });
        }
        return out;
      case "form.replied":
      case "form.cancelled":
        if (sid && sid !== "global") out.push({ type: "question.replied", properties: { sessionID: sid } });
        return out;
    }
    const m = type.match(/^session\.(?:next\.)?(text|reasoning)\.(started|delta|ended)$/);
    if (m && sid) {
      const kind = m[1] === "text" ? "text" : "reasoning";
      const key = `${sid}:${kind}:${str(p.assistantMessageID) ?? ""}:${p.ordinal ?? str(p.partID) ?? ""}`;
      let s = this.streams.get(key);
      if (!s || m[2] === "started") {
        s = { id: `v2-${kind}-${++this.seq}`, text: "" };
        this.streams.set(key, s);
      }
      const chunk = str(p.delta) ?? (m[2] === "delta" ? str(p.text) : undefined);
      if (chunk) s.text += chunk;
      if (m[2] === "ended" && str(p.text)) s.text = p.text;
      const ended = m[2] === "ended";
      if (ended) this.streams.delete(key);
      if (s.text) {
        out.push({
          type: "message.part.updated",
          properties: {
            part: {
              id: s.id,
              sessionID: sid,
              messageID: "v2",
              type: kind,
              text: s.text,
              time: ended ? { start: 0, end: Date.now() } : { start: 0 }
            }
          }
        });
      }
      return out;
    }
    if (/todo/i.test(type) && sid && Array.isArray(p.todos)) {
      out.push({ type: "todo.updated", properties: { sessionID: sid, todos: p.todos } });
      return out;
    }
    if (isRec(ev.properties)) out.push({ type, properties: ev.properties });
    return out;
  }
}

// ---------------------------------------------------------------------------
// Outbox: ordered batches to the office /api/ingest
// ---------------------------------------------------------------------------
const outbox = [];
let flushing = false;
let stopDeadline = 0;

async function flushLoop() {
  if (flushing) return;
  flushing = true;
  let backoff = 400;
  try {
    while (outbox.length) {
      const batch = outbox.splice(0, 100);
      try {
        const res = await fetch(`${OFFICE}/api/ingest`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${OFFICE_TOKEN}`,
            "x-pixel-office": "ingest"
          },
          body: JSON.stringify({ events: batch }),
          signal: AbortSignal.timeout(10000)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        backoff = 400;
      } catch (err) {
        outbox.unshift(...batch);
        if (stopDeadline && Date.now() > stopDeadline) {
          log(`office unreachable, dropping ${outbox.length} events: ${String(err?.message ?? err)}`);
          outbox.length = 0;
          break;
        }
        logThrottled(`office ingest failed (${String(err?.message ?? err)}); retrying ${outbox.length} events`);
        await sleep(backoff);
        backoff = Math.min(backoff * 2, 5000);
      }
    }
  } finally {
    flushing = false;
  }
}
function enqueue(ev) {
  outbox.push(ev);
  if (!flushing) void flushLoop();
}

// ---------------------------------------------------------------------------
// Session state and rewriting
// ---------------------------------------------------------------------------
const mapper = new Mapper();
const sessions = new Map(); // worker session id -> raw session object
const roots = new Set(); // worker top-level sessions (orchestrator) -> office room root
const mirrored = new Set(); // forwarded child session ids
const sigById = new Map();
const childStatus = new Map(); // child session id -> "busy" | "idle" (from session times)
let rootBusy = false;
let parentStatus = "";

function isBusyTime(raw) {
  const t = raw?.time;
  return !!(t && t.busy && (!t.idle || t.busy > t.idle));
}

// The office room root (Otto) is busy while the worker orchestrator or any of
// its mirrored subagents is busy.
function updateParentStatus() {
  const anyBusy = rootBusy || [...childStatus.values()].some((s) => s === "busy");
  const want = anyBusy ? "busy" : "idle";
  if (want === parentStatus) return;
  parentStatus = want;
  enqueue({ type: "session.status", properties: { sessionID: PARENT, status: { type: want } } });
}

async function localApi(path, timeoutMs = 5000) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { authorization: AUTH, accept: "application/json" },
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  return j?.data ?? j;
}

function prefixedTitle(title) {
  const t = title || "subagent";
  return t.startsWith(PREFIX) ? t : `${PREFIX}${t}`;
}

function seeSession(raw) {
  if (!raw?.id) return;
  sessions.set(raw.id, raw);
  const parentID = raw.parentID || "";
  const busy = isBusyTime(raw);
  if (!parentID) {
    roots.add(raw.id);
    if (rootBusy !== busy) {
      rootBusy = busy;
      updateParentStatus();
    }
    return;
  }
  // Child of the worker orchestrator (root) hangs under the office room root;
  // nested subagents keep their worker parent (which is itself remapped).
  const mappedParent = !sessions.has(parentID) || roots.has(parentID) ? PARENT : parentID;
  const info = {
    id: raw.id,
    parentID: mappedParent,
    title: prefixedTitle(raw.title),
    agent: raw.agent,
    directory: raw.directory ?? raw.location?.directory,
    time: raw.time
  };
  const sig = JSON.stringify([info.parentID, info.title, info.agent, info.directory]);
  const first = !mirrored.has(raw.id);
  if (sigById.get(raw.id) !== sig) {
    sigById.set(raw.id, sig);
    mirrored.add(raw.id);
    enqueue({ type: first ? "session.created" : "session.updated", properties: { info } });
  }
  // Reflect running/finished subagents from the session timestamps (covers
  // activity from before the bridge connected and missed status events).
  const st = busy ? "busy" : "idle";
  if (mirrored.has(raw.id) && childStatus.get(raw.id) !== st) {
    childStatus.set(raw.id, st);
    enqueue({ type: "session.status", properties: { sessionID: raw.id, status: { type: st } } });
    updateParentStatus();
  }
}

const loading = new Map();
async function ensureSession(id) {
  if (!id) return false;
  if (sessions.has(id)) return true;
  if (loading.has(id)) return loading.get(id);
  const p = (async () => {
    try {
      const raw = await localApi(`/api/session/${encodeURIComponent(id)}`);
      if (!raw?.id) return false;
      if (raw.parentID && !sessions.has(raw.parentID)) await ensureSession(raw.parentID);
      seeSession(raw);
      return true;
    } catch {
      return false;
    } finally {
      loading.delete(id);
    }
  })();
  loading.set(id, p);
  return p;
}

function rekey(ev, sid) {
  const p = ev.properties ?? {};
  if (p.sessionID !== undefined) p.sessionID = sid;
  if (p.part && p.part.sessionID !== undefined) p.part.sessionID = sid;
  if (p.info && p.info.sessionID !== undefined) p.info.sessionID = sid;
  return ev;
}

function onDeleted(id) {
  if (!id) return;
  sessions.delete(id);
  sigById.delete(id);
  childStatus.delete(id);
  if (roots.delete(id)) {
    rootBusy = false;
    updateParentStatus();
    return;
  }
  if (mirrored.delete(id)) enqueue({ type: "session.deleted", properties: { info: { id } } });
  updateParentStatus();
}

async function handleRaw(raw) {
  for (const ev of mapper.map(raw)) {
    if (ev.type === "session.created" || ev.type === "session.updated") {
      const id = ev.properties?.info?.id;
      if (id) await ensureSession(id);
      continue;
    }
    if (ev.type === "session.deleted") {
      onDeleted(ev.properties?.info?.id);
      continue;
    }
    const p = ev.properties ?? {};
    const sid = p.sessionID ?? p.part?.sessionID ?? p.info?.sessionID;
    if (!sid) continue;
    if (!sessions.has(sid)) {
      const ok = await ensureSession(sid);
      if (!ok) continue; // metadata not available yet; do not create ghost rooms
    }
    if (roots.has(sid)) {
      if (ev.type === "session.status" || ev.type === "session.idle" || ev.type === "session.error") {
        rootBusy = ev.type === "session.status" && (p.status?.type === "busy" || p.status?.type === "retry");
        updateParentStatus();
      } else {
        enqueue(rekey(JSON.parse(JSON.stringify(ev)), PARENT));
      }
    } else if (mirrored.has(sid)) {
      const st = ev.type === "session.status" ? (p.status?.type === "busy" || p.status?.type === "retry" ? "busy" : "idle") : ev.type === "session.idle" ? "idle" : undefined;
      if (st && childStatus.get(sid) !== st) {
        childStatus.set(sid, st);
        updateParentStatus();
      }
      if (ev.type === "session.status" || ev.type === "session.idle") {
        childStatus.set(sid, st);
      }
      enqueue(ev);
    }
  }
}

// ---------------------------------------------------------------------------
// Event stream + periodic session refresh
// ---------------------------------------------------------------------------
let stopping = false;
const abort = new AbortController();

async function streamEvents() {
  while (!stopping) {
    try {
      const res = await fetch(`${BASE}/api/event`, {
        headers: { authorization: AUTH, accept: "text/event-stream" },
        signal: abort.signal
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      try {
        writeFileSync("/tmp/mirror.ready", "ok\n");
      } catch {}
      while (!stopping) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf("\n\n")) >= 0) {
          const chunk = buf.slice(0, idx);
          buf = buf.slice(idx + 2);
          const data = chunk
            .split(/\r?\n/)
            .filter((l) => l.startsWith("data:"))
            .map((l) => l.slice(5).trimStart())
            .join("\n");
          if (!data) continue;
          let raw;
          try {
            raw = JSON.parse(data);
          } catch {
            continue;
          }
          await handleRaw(raw);
        }
      }
    } catch (err) {
      if (!stopping) logThrottled(`local event stream ended (${String(err?.message ?? err)}); reconnecting`);
    }
    if (!stopping) await sleep(1000);
  }
}

async function refreshSessions() {
  try {
    const list = await localApi("/api/session");
    const arr = Array.isArray(list) ? list : [];
    arr.sort((a, b) => (a.time?.created ?? 0) - (b.time?.created ?? 0));
    for (const s of arr) {
      if (!s?.id) continue;
      if (s.parentID && !sessions.has(s.parentID)) await ensureSession(s.parentID);
      seeSession(s);
    }
    updateParentStatus();
  } catch (err) {
    logThrottled(`session refresh failed (${String(err?.message ?? err)})`);
  }
}

async function shutdown() {
  if (stopping) return;
  stopping = true;
  stopDeadline = Date.now() + 4000;
  abort.abort();
  for (const id of [...mirrored]) {
    enqueue({ type: "session.deleted", properties: { info: { id } } });
  }
  mirrored.clear();
  if (parentStatus === "busy") enqueue({ type: "session.idle", properties: { sessionID: PARENT } });
  // Give the outbox a moment to deliver the cleanup events.
  const until = Date.now() + 4000;
  while ((outbox.length || flushing) && Date.now() < until) await sleep(100);
  process.exit(0);
}

process.on("SIGTERM", () => void shutdown());
process.on("SIGINT", () => void shutdown());

async function main() {
  log(`starting (office=${OFFICE}, parent=${PARENT})`);
  const poll = setInterval(() => void refreshSessions(), 2000);
  await refreshSessions();
  void streamEvents();
  // Wait until the event stream is connected before signalling readiness.
  for (let i = 0; i < 50; i++) {
    try {
      const { existsSync } = await import("node:fs");
      if (existsSync("/tmp/mirror.ready")) break;
    } catch {}
    await sleep(100);
  }
  // Keep the process alive; polling interval keeps the event loop busy.
  await new Promise(() => {});
  clearInterval(poll);
}

main().catch((err) => {
  console.error(`mirror: fatal: ${String(err?.stack ?? err)}`);
  process.exit(1);
});
