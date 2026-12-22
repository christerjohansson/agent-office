"""Client for the public RISE/AI Sweden MCP server.

This is the ONLY module in the package that performs network I/O. It speaks
the MCP Streamable HTTP protocol (JSON-RPC over HTTP POST with an MCP session)
directly with httpx against the fixed upstream endpoint, reuses one upstream
session per server process, enforces a per-call timeout, spaces calls at least
2 seconds apart, retries once after a rate-limit signal, and maps every
failure to a structured :class:`UpstreamError`.

Test seam: setting ``RISE_GBG_UPSTREAM_FIXTURE`` to a JSON file makes calls
return recorded responses from that file instead of touching the network.
Nothing else in the package reads that variable.
"""

from __future__ import annotations

import asyncio
import copy
import json
import os
import re
import time
from typing import Any

import httpx

UPSTREAM_URL = "https://rise-ai-sweden.jardenberg.org/api/mcp"
UPSTREAM_TIMEOUT_SECONDS = 30.0
MIN_CALL_INTERVAL_SECONDS = 2.0
RATE_LIMIT_BACKOFF_SECONDS = 60.0
FIXTURE_ENV = "RISE_GBG_UPSTREAM_FIXTURE"
MCP_PROTOCOL_VERSION = "2025-11-25"

_RATE_LIMIT_RE = re.compile(
    r"(?:\b429\b|rate[\s_-]?limit|too many requests)", re.IGNORECASE
)

# Pacing state. Kept as module globals so tests can substitute the clock and
# sleep function without waiting real seconds. Serialization uses asyncio
# locks scoped to the running event loop.
_monotonic = time.monotonic
_sleep = asyncio.sleep
_last_call_started: float | None = None
_pace_lock: asyncio.Lock | None = None
_pace_lock_loop: asyncio.AbstractEventLoop | None = None
_call_lock: asyncio.Lock | None = None
_call_lock_loop: asyncio.AbstractEventLoop | None = None

# Reused upstream HTTP/MCP session state. One initialize handshake plus one
# POST per tool call keeps request volume low (well under 60 / 5 min).
_client: httpx.AsyncClient | None = None
_client_loop: asyncio.AbstractEventLoop | None = None
_session_id: str | None = None
_protocol_version: str | None = None
_initialized: bool = False
_request_id: int = 0


class UpstreamError(Exception):
    """A structured upstream failure (never a raw traceback to callers)."""

    def __init__(self, error_type: str, message: str):
        super().__init__(message)
        self.type = error_type
        self.message = message

    def as_dict(self) -> dict[str, Any]:
        return {"error": {"type": self.type, "message": self.message}}


class RateLimitError(Exception):
    """Internal signal that upstream asked us to slow down."""

    def __init__(self, message: str, retry_after: float | None = None):
        super().__init__(message)
        self.retry_after = retry_after


def _iter_exception_chain(exc: BaseException):
    """Yield exceptions nested in causes, contexts and exception groups."""
    yield exc
    for sub in getattr(exc, "exceptions", ()) or ():
        if isinstance(sub, BaseException):
            yield from _iter_exception_chain(sub)
    for attr in ("__cause__", "__context__"):
        nested = getattr(exc, attr, None)
        if isinstance(nested, BaseException) and nested is not exc:
            yield from _iter_exception_chain(nested)


def _looks_like_rate_limit(text: str) -> bool:
    return bool(_RATE_LIMIT_RE.search(text or ""))


def _exception_is_rate_limit(exc: BaseException) -> bool:
    for item in _iter_exception_chain(exc):
        response = getattr(item, "response", None)
        if getattr(response, "status_code", None) == 429:
            return True
        if isinstance(item, RateLimitError):
            return True
        if _looks_like_rate_limit(str(item)):
            return True
    return False


def _parse_retry_after(value: str | None) -> float | None:
    if not value:
        return None
    try:
        parsed = float(str(value).strip())
    except ValueError:
        return None
    return parsed if parsed > 0 else None


def _retry_after_from_exception(exc: BaseException) -> float | None:
    for item in _iter_exception_chain(exc):
        if isinstance(item, RateLimitError) and item.retry_after:
            return item.retry_after
        response = getattr(item, "response", None)
        headers = getattr(response, "headers", None)
        if headers is not None:
            parsed = _parse_retry_after(headers.get("retry-after"))
            if parsed is not None:
                return parsed
    return None


def _backoff_seconds(retry_after: float | None) -> float:
    # Respect Retry-After when it asks for longer, never wait less than 60 s.
    return max(RATE_LIMIT_BACKOFF_SECONDS, retry_after or 0.0)


def _rate_limit_from_response(response: httpx.Response) -> RateLimitError:
    retry_after = _parse_retry_after(response.headers.get("retry-after"))
    return RateLimitError(
        "Upstream returned HTTP 429 Too Many Requests", retry_after=retry_after
    )


async def _pace() -> None:
    """Serialize calls and keep at least MIN_CALL_INTERVAL_SECONDS between them."""
    global _last_call_started, _pace_lock, _pace_lock_loop
    loop = asyncio.get_running_loop()
    if _pace_lock is None or _pace_lock_loop is not loop:
        _pace_lock = asyncio.Lock()
        _pace_lock_loop = loop
    async with _pace_lock:
        now = _monotonic()
        if _last_call_started is not None:
            remaining = MIN_CALL_INTERVAL_SECONDS - (now - _last_call_started)
            if remaining > 0:
                await _sleep(remaining)
                now = _monotonic()
        _last_call_started = now


def _get_call_lock() -> asyncio.Lock:
    global _call_lock, _call_lock_loop
    loop = asyncio.get_running_loop()
    if _call_lock is None or _call_lock_loop is not loop:
        _call_lock = asyncio.Lock()
        _call_lock_loop = loop
    return _call_lock


def _fixture_response(fixture_path: str, tool: str, arguments: dict[str, Any]) -> dict[str, Any]:
    try:
        with open(fixture_path, "r", encoding="utf-8") as handle:
            fixture = json.load(handle)
    except (OSError, json.JSONDecodeError) as exc:
        raise UpstreamError(
            "fixture_error", f"Could not read upstream fixture: {type(exc).__name__}"
        ) from exc

    for call in fixture.get("calls", []):
        if call.get("tool") != tool:
            continue
        match = call.get("match", {})
        if all(arguments.get(key) == value for key, value in match.items()):
            if "error" in call:
                err = call["error"]
                raise UpstreamError(
                    str(err.get("type", "upstream_error")),
                    str(err.get("message", "Fixture error")),
                )
            if "response" in call:
                return copy.deepcopy(call["response"])
    raise UpstreamError(
        "fixture_missing",
        f"No fixture response for {tool} with arguments {sorted(arguments)}",
    )


def _get_client() -> httpx.AsyncClient:
    global _client, _client_loop, _session_id, _protocol_version, _initialized, _request_id
    loop = asyncio.get_running_loop()
    if _client is None or _client_loop is not loop:
        _client = httpx.AsyncClient(
            timeout=httpx.Timeout(UPSTREAM_TIMEOUT_SECONDS),
            follow_redirects=True,
        )
        _client_loop = loop
        _session_id = None
        _protocol_version = None
        _initialized = False
        _request_id = 0
    return _client


async def _close_session() -> None:
    global _client, _client_loop, _session_id, _protocol_version, _initialized, _request_id
    client = _client
    _client = None
    _client_loop = None
    _session_id = None
    _protocol_version = None
    _initialized = False
    _request_id = 0
    if client is not None:
        try:
            await client.aclose()
        except BaseException:  # noqa: BLE001 - best-effort transport cleanup
            pass


def _headers() -> dict[str, str]:
    headers = {
        "Accept": "application/json, text/event-stream",
        "Content-Type": "application/json",
    }
    if _session_id:
        headers["Mcp-Session-Id"] = _session_id
    if _protocol_version:
        headers["MCP-Protocol-Version"] = _protocol_version
    return headers


def _next_request_id() -> int:
    global _request_id
    _request_id += 1
    return _request_id


def _extract_rpc_message(response: httpx.Response, request_id: int | None) -> dict[str, Any]:
    content_type = response.headers.get("content-type", "").lower()
    candidate: Any = None
    if content_type.startswith("text/event-stream"):
        for line in response.text.splitlines():
            if not line.startswith("data:"):
                continue
            data = line[len("data:"):].strip()
            if not data:
                continue
            try:
                parsed = json.loads(data)
            except json.JSONDecodeError:
                continue
            items = parsed if isinstance(parsed, list) else [parsed]
            for item in items:
                if isinstance(item, dict) and ("result" in item or "error" in item):
                    if request_id is None or item.get("id") == request_id:
                        candidate = item
                        break
            if candidate is not None:
                break
    else:
        try:
            parsed = response.json()
        except ValueError as exc:
            raise UpstreamError(
                "invalid_response", "Upstream returned a non-JSON response"
            ) from exc
        items = parsed if isinstance(parsed, list) else [parsed]
        for item in items:
            if isinstance(item, dict) and ("result" in item or "error" in item):
                if request_id is None or item.get("id") == request_id:
                    candidate = item
                    break
        if candidate is None and len(items) == 1 and isinstance(items[0], dict):
            candidate = items[0]
    if not isinstance(candidate, dict):
        raise UpstreamError(
            "invalid_response", "Upstream response did not contain a JSON-RPC message"
        )
    return candidate


async def _initialize_session() -> None:
    global _session_id, _protocol_version, _initialized
    client = _get_client()
    request_id = _next_request_id()
    payload = {
        "jsonrpc": "2.0",
        "id": request_id,
        "method": "initialize",
        "params": {
            "protocolVersion": MCP_PROTOCOL_VERSION,
            "capabilities": {},
            "clientInfo": {"name": "rise-gbg-mcp", "version": "0.1.0"},
        },
    }
    response = await client.post(UPSTREAM_URL, json=payload, headers=_headers())
    if response.status_code == 429:
        raise _rate_limit_from_response(response)
    if response.status_code >= 400:
        raise UpstreamError(
            "upstream_http_error",
            f"Upstream initialize failed with HTTP {response.status_code}",
        )
    session_header = response.headers.get("mcp-session-id")
    if session_header:
        _session_id = session_header
    message = _extract_rpc_message(response, request_id)
    if "error" in message:
        err = message.get("error")
        err_message = (
            str(err.get("message", "initialize error"))
            if isinstance(err, dict)
            else "initialize error"
        )
        if _looks_like_rate_limit(err_message):
            raise RateLimitError(err_message)
        raise UpstreamError("upstream_tool_error", err_message[:500])
    result = message.get("result")
    if isinstance(result, dict):
        negotiated = result.get("protocolVersion")
        _protocol_version = (
            negotiated if isinstance(negotiated, str) and negotiated else MCP_PROTOCOL_VERSION
        )
    else:
        _protocol_version = MCP_PROTOCOL_VERSION

    notification = {
        "jsonrpc": "2.0",
        "method": "notifications/initialized",
        "params": {},
    }
    notif_response = await client.post(UPSTREAM_URL, json=notification, headers=_headers())
    if notif_response.status_code == 429:
        raise _rate_limit_from_response(notif_response)
    if notif_response.status_code >= 400:
        raise UpstreamError(
            "upstream_http_error",
            f"Upstream initialized notification failed with HTTP {notif_response.status_code}",
        )
    _initialized = True


async def _call_tool_over_http(tool: str, arguments: dict[str, Any]) -> dict[str, Any]:
    global _initialized
    if not _initialized or _client is None:
        await _initialize_session()
    client = _get_client()
    request_id = _next_request_id()
    payload = {
        "jsonrpc": "2.0",
        "id": request_id,
        "method": "tools/call",
        "params": {"name": tool, "arguments": arguments},
    }
    response = await client.post(UPSTREAM_URL, json=payload, headers=_headers())
    if response.status_code == 429:
        raise _rate_limit_from_response(response)
    if response.status_code >= 400:
        if response.status_code == 404:
            _initialized = False
        raise UpstreamError(
            "upstream_http_error",
            f"Upstream tools/call failed with HTTP {response.status_code}",
        )
    message = _extract_rpc_message(response, request_id)
    if "error" in message:
        err = message.get("error")
        err_message = (
            str(err.get("message", "upstream error"))
            if isinstance(err, dict)
            else "upstream error"
        )
        if _looks_like_rate_limit(err_message):
            raise RateLimitError(err_message)
        raise UpstreamError("upstream_tool_error", err_message[:500])
    result = message.get("result")
    if not isinstance(result, dict):
        raise UpstreamError(
            "invalid_response", f"Upstream tool {tool} returned an unexpected result shape"
        )

    text_parts = []
    for content in result.get("content", []) or []:
        if isinstance(content, dict):
            text = content.get("text")
            if isinstance(text, str):
                text_parts.append(text)
    text = "\n".join(text_parts)

    if result.get("isError"):
        if _looks_like_rate_limit(text):
            raise RateLimitError(text or "Rate limit")
        raise UpstreamError(
            "upstream_tool_error",
            (text[:500] or f"Upstream tool {tool} returned an error"),
        )

    try:
        parsed = json.loads(text)
    except json.JSONDecodeError as exc:
        raise UpstreamError(
            "invalid_response", f"Upstream tool {tool} returned non-JSON content"
        ) from exc
    if not isinstance(parsed, dict):
        raise UpstreamError(
            "invalid_response", f"Upstream tool {tool} returned an unexpected JSON shape"
        )
    return parsed


async def _live_call(tool: str, arguments: dict[str, Any]) -> dict[str, Any]:
    try:
        return await _call_tool_over_http(tool, arguments)
    except RateLimitError:
        await _close_session()
        raise
    except UpstreamError:
        raise
    except asyncio.CancelledError:
        raise
    except Exception:
        await _close_session()
        raise


async def call_upstream_tool(tool: str, arguments: dict[str, Any] | None = None) -> dict[str, Any]:
    """Call one upstream MCP tool and return its parsed JSON object.

    Raises :class:`UpstreamError` with a structured type/message on failure.
    """
    args = dict(arguments or {})
    fixture_path = os.environ.get(FIXTURE_ENV)
    if fixture_path:
        return _fixture_response(fixture_path, tool, args)

    async with _get_call_lock():
        for attempt in range(2):
            await _pace()
            try:
                return await asyncio.wait_for(
                    _live_call(tool, args), timeout=UPSTREAM_TIMEOUT_SECONDS
                )
            except RateLimitError as exc:
                if attempt == 0:
                    await _sleep(_backoff_seconds(exc.retry_after))
                    continue
                raise UpstreamError(
                    "rate_limited",
                    f"Upstream rate limit persisted after one retry for {tool}",
                ) from exc
            except asyncio.TimeoutError as exc:
                await _close_session()
                raise UpstreamError(
                    "timeout",
                    f"Upstream call to {tool} timed out after {UPSTREAM_TIMEOUT_SECONDS:.0f} s",
                ) from exc
            except UpstreamError:
                raise
            except Exception as exc:  # noqa: BLE001 - mapped to structured error
                await _close_session()
                if _exception_is_rate_limit(exc):
                    if attempt == 0:
                        await _sleep(_backoff_seconds(_retry_after_from_exception(exc)))
                        continue
                    raise UpstreamError(
                        "rate_limited",
                        f"Upstream rate limit persisted after one retry for {tool}",
                    ) from exc
                raise UpstreamError(
                    "upstream_error",
                    f"Upstream call to {tool} failed: {type(exc).__name__}",
                ) from exc

    raise UpstreamError("upstream_error", f"Upstream call to {tool} failed")
