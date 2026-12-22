"""Client for the public RISE/AI Sweden upstream MCP (streamable HTTP).

The only data source for this project is the upstream MCP configured by
UPSTREAM_MCP_URL (default https://rise-ai-sweden.jardenberg.org/api/mcp).
This module wraps the official MCP Python SDK client, keeps one persistent
session owned by a single worker task, enforces a rolling-window call budget
(50 calls / 5 minutes by default, below the upstream's 60/5 min), maps
timeouts to clean errors, and honours HTTP 429 Retry-After (one retry).
"""

from __future__ import annotations

import asyncio
from collections import deque
from contextlib import asynccontextmanager
from dataclasses import dataclass, field
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import json
import time
from typing import Any, AsyncIterator, Awaitable, Callable, Mapping

import httpx2
from mcp import Client, Implementation, MCPError
from mcp.client.streamable_http import streamable_http_client

from . import SERVER_NAME, SERVER_VERSION
from .config import UpstreamConfig


class UpstreamError(Exception):
    """Base class for clean, user-facing upstream errors."""


class UpstreamToolError(UpstreamError):
    """Upstream returned an error, invalid JSON or another protocol failure."""


class UpstreamTimeoutError(UpstreamError):
    """An upstream call did not finish within the configured timeout."""


class UpstreamRateBudgetError(UpstreamError):
    """Our rolling-window call budget is exhausted."""


class UpstreamRateLimitError(UpstreamError):
    """Upstream answered HTTP 429 and the single retry did not succeed."""


def parse_retry_after(value: str | None, default: float, *, now: datetime | None = None) -> float:
    """Parse an HTTP Retry-After header (seconds or HTTP-date) as seconds.

    Falls back to ``default`` when the header is missing or unparseable. Never
    returns a negative delay.
    """
    if value is None or not str(value).strip():
        return max(0.0, float(default))
    raw = str(value).strip()
    try:
        seconds = float(raw)
    except ValueError:
        try:
            when = parsedate_to_datetime(raw)
            if when.tzinfo is None:
                when = when.replace(tzinfo=timezone.utc)
            reference = now or datetime.now(timezone.utc)
            seconds = (when - reference).total_seconds()
        except (TypeError, ValueError, OverflowError):
            return max(0.0, float(default))
    return max(0.0, float(seconds))


@dataclass
class HttpStatusRecorder:
    """Remembers HTTP statuses seen during the current upstream call.

    The MCP SDK converts non-2xx HTTP responses into generic JSON-RPC errors,
    which loses the status code and Retry-After header. Recording them in the
    HTTP transport wrapper lets the client honour 429 precisely.
    """

    statuses: list[tuple[int, str | None]] = field(default_factory=list)

    def clear(self) -> None:
        self.statuses.clear()

    def record(self, status_code: int, retry_after: str | None = None) -> None:
        self.statuses.append((int(status_code), retry_after))

    def rate_limit_delay(self, default: float, *, now: datetime | None = None) -> float | None:
        for status, retry_after in reversed(self.statuses):
            if status == 429:
                return parse_retry_after(retry_after, default, now=now)
        return None


class RecordingTransport(httpx2.AsyncBaseTransport):
    """httpx2 transport wrapper that records response statuses before returning."""

    def __init__(self, inner: httpx2.AsyncBaseTransport, recorder: HttpStatusRecorder) -> None:
        self._inner = inner
        self._recorder = recorder

    async def handle_async_request(self, request: httpx2.Request) -> httpx2.Response:
        response = await self._inner.handle_async_request(request)
        self._recorder.record(response.status_code, response.headers.get("retry-after"))
        return response

    async def aclose(self) -> None:
        await self._inner.aclose()


class RollingWindowBudget:
    """Allow at most ``max_calls`` calls per rolling ``window_seconds``.

    Checked before every upstream request (including a 429 retry). When the
    budget is exhausted the caller gets a clean error with the seconds until
    the oldest call leaves the window.
    """

    def __init__(
        self,
        max_calls: int,
        window_seconds: float,
        *,
        clock: Callable[[], float] = time.monotonic,
    ) -> None:
        if max_calls < 1:
            raise ValueError("max_calls must be >= 1")
        if window_seconds <= 0:
            raise ValueError("window_seconds must be > 0")
        self.max_calls = int(max_calls)
        self.window_seconds = float(window_seconds)
        self._clock = clock
        self._calls: deque[float] = deque()

    def _prune(self, now: float) -> None:
        cutoff = now - self.window_seconds
        while self._calls and self._calls[0] <= cutoff:
            self._calls.popleft()

    def check(self) -> None:
        now = self._clock()
        self._prune(now)
        if len(self._calls) >= self.max_calls:
            wait_seconds = max(1, int(self._calls[0] + self.window_seconds - now + 0.999))
            raise UpstreamRateBudgetError(
                f"Upstream rate budget exhausted ({self.max_calls} calls per "
                f"{self.window_seconds:g} s). Try again in {wait_seconds} s."
            )

    def record(self) -> None:
        self._calls.append(self._clock())

    def check_and_record(self) -> None:
        self.check()
        self.record()

    def used(self) -> int:
        now = self._clock()
        self._prune(now)
        return len(self._calls)


@dataclass
class _UpstreamRequest:
    tool_name: str
    arguments: dict[str, Any]
    future: asyncio.Future[dict[str, Any]]


class UpstreamMCPClient:
    """Persistent streamable-HTTP MCP client for the upstream RISE/AI Sweden server.

    One background worker task owns the MCP Client session, so the anyio task
    groups inside the SDK are entered and exited in the same task. Calls are
    serialised through a queue.
    """

    def __init__(
        self,
        config: UpstreamConfig | None = None,
        *,
        connect_factory: Callable[[], Any] | None = None,
        sleep: Callable[[float], Awaitable[None]] = asyncio.sleep,
        clock: Callable[[], float] = time.monotonic,
    ) -> None:
        self.config = config or UpstreamConfig.from_env()
        self._connect_factory = connect_factory or self._default_connect
        self._sleep = sleep
        self.http_recorder = HttpStatusRecorder()
        self.budget = RollingWindowBudget(
            self.config.rate_limit,
            self.config.rate_window_seconds,
            clock=clock,
        )
        self._queue: asyncio.Queue[_UpstreamRequest | None] | None = None
        self._worker: asyncio.Task[None] | None = None
        self._stopping = False

    @asynccontextmanager
    async def _default_connect(self) -> AsyncIterator[Any]:
        transport = RecordingTransport(httpx2.AsyncHTTPTransport(), self.http_recorder)
        timeout = httpx2.Timeout(
            self.config.timeout_seconds,
            read=max(self.config.timeout_seconds, 30.0),
        )
        async with httpx2.AsyncClient(transport=transport, timeout=timeout) as http_client:
            streams = streamable_http_client(
                self.config.url,
                http_client=http_client,
                keep_open_on_network_error=False,
            )
            client = Client(
                streams,
                read_timeout_seconds=self.config.timeout_seconds,
                validate_tool_results=False,
                cache=None,
                client_info=Implementation(name=SERVER_NAME, version=SERVER_VERSION),
            )
            async with client:
                yield client

    async def start(self) -> None:
        if self._worker is not None:
            return
        self._stopping = False
        self._queue = asyncio.Queue()
        self._worker = asyncio.create_task(self._run(), name="upstream-mcp-worker")

    async def aclose(self) -> None:
        if self._worker is None:
            return
        self._stopping = True
        if self._queue is not None:
            await self._queue.put(None)
        try:
            await asyncio.wait_for(self._worker, timeout=self.config.timeout_seconds + 5.0)
        except (TimeoutError, asyncio.CancelledError):
            self._worker.cancel()
            try:
                await self._worker
            except (asyncio.CancelledError, Exception):
                pass
        finally:
            self._worker = None
            self._queue = None

    async def __aenter__(self) -> "UpstreamMCPClient":
        await self.start()
        return self

    async def __aexit__(self, exc_type: Any, exc: Any, tb: Any) -> None:
        await self.aclose()

    async def call_tool(self, tool_name: str, arguments: Mapping[str, Any] | None = None) -> dict[str, Any]:
        """Call an upstream tool and return its JSON payload as a dict."""
        if self._queue is None:
            raise UpstreamError("Upstream MCP client is not started.")
        loop = asyncio.get_running_loop()
        future: asyncio.Future[dict[str, Any]] = loop.create_future()
        request = _UpstreamRequest(tool_name, dict(arguments or {}), future)
        await self._queue.put(request)
        # The worker enforces the per-call timeout and honours Retry-After, so
        # waiting on the future must not cut a legitimate 429 retry short.
        return await future

    async def _run(self) -> None:
        assert self._queue is not None
        client_cm: Any = None
        client: Any = None

        async def ensure_client() -> Any:
            nonlocal client_cm, client
            if client is None:
                client_cm = self._connect_factory()
                client = await client_cm.__aenter__()
            return client

        async def reset_client() -> None:
            nonlocal client_cm, client
            cm, client_cm, client = client_cm, None, None
            if cm is not None:
                try:
                    await cm.__aexit__(None, None, None)
                except Exception:
                    pass

        try:
            while True:
                request = await self._queue.get()
                if request is None:
                    break
                try:
                    payload = await self._execute(request.tool_name, request.arguments, ensure_client, reset_client)
                except asyncio.CancelledError:
                    if not request.future.done():
                        request.future.set_exception(UpstreamError("Upstream MCP client is shutting down."))
                    raise
                except UpstreamError as exc:
                    if not request.future.done():
                        request.future.set_exception(exc)
                except Exception as exc:  # pragma: no cover - defensive boundary
                    if not request.future.done():
                        request.future.set_exception(
                            UpstreamToolError(
                                f"Upstream MCP request failed calling {request.tool_name}: {self._clean_error(exc)}"
                            )
                        )
                else:
                    if not request.future.done():
                        request.future.set_result(payload)
        finally:
            await reset_client()

    async def _execute(
        self,
        tool_name: str,
        arguments: dict[str, Any],
        ensure_client: Callable[[], Awaitable[Any]],
        reset_client: Callable[[], Awaitable[None]],
    ) -> dict[str, Any]:
        async def operation() -> dict[str, Any]:
            client = await ensure_client()
            result = await client.call_tool(tool_name, arguments)
            return self._extract_payload(result, tool_name)

        return await self.run_with_rate_retry(
            operation,
            label=tool_name,
            reset=reset_client,
        )

    async def run_with_rate_retry(
        self,
        operation: Callable[[], Awaitable[dict[str, Any]]],
        *,
        label: str = "upstream",
        reset: Callable[[], Awaitable[None]] | None = None,
    ) -> dict[str, Any]:
        """Run one upstream operation with budget, timeout, 429 retry and error mapping.

        On HTTP 429 the Retry-After delay (default 60 s) is honoured and the
        operation is retried once; a second 429 (or retry failure) becomes a
        clean UpstreamRateLimitError.
        """
        for attempt in (1, 2):
            self.budget.check_and_record()
            self.http_recorder.clear()
            try:
                return await asyncio.wait_for(operation(), timeout=self.config.timeout_seconds)
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                delay = self.http_recorder.rate_limit_delay(self.config.retry_after_default_seconds)
                if delay is not None:
                    if reset is not None:
                        await reset()
                    if attempt == 1:
                        await self._sleep(delay)
                        continue
                    raise UpstreamRateLimitError(
                        f"Upstream rate limit (HTTP 429) calling {label}; retried once after "
                        f"{delay:g} s without success."
                    ) from None
                if isinstance(exc, UpstreamToolError):
                    raise
                if isinstance(exc, UpstreamError):
                    if reset is not None:
                        await reset()
                    raise
                if reset is not None:
                    await reset()
                if isinstance(exc, TimeoutError):
                    raise UpstreamTimeoutError(
                        f"Upstream MCP timed out after {self.config.timeout_seconds:g} s calling {label}."
                    ) from None
                if isinstance(exc, MCPError):
                    raise UpstreamToolError(f"Upstream MCP error calling {label}: {self._clean_error(exc)}") from None
                raise UpstreamToolError(
                    f"Upstream MCP request failed calling {label}: {self._clean_error(exc)}"
                ) from None
        raise UpstreamRateLimitError(f"Upstream rate limit (HTTP 429) calling {label}.")  # pragma: no cover

    @staticmethod
    def _extract_payload(result: Any, tool_name: str) -> dict[str, Any]:
        if getattr(result, "is_error", False):
            message = UpstreamMCPClient._result_text(result) or "unknown upstream error"
            raise UpstreamToolError(f"Upstream tool {tool_name} returned an error: {message}")
        structured = getattr(result, "structured_content", None)
        if isinstance(structured, dict):
            return structured
        text = UpstreamMCPClient._result_text(result)
        if not text:
            raise UpstreamToolError(f"Upstream tool {tool_name} returned an empty response.")
        try:
            parsed = json.loads(text)
        except json.JSONDecodeError:
            raise UpstreamToolError(f"Upstream tool {tool_name} returned non-JSON content.") from None
        if not isinstance(parsed, dict):
            raise UpstreamToolError(f"Upstream tool {tool_name} returned unexpected JSON type.")
        return parsed

    @staticmethod
    def _result_text(result: Any) -> str:
        parts: list[str] = []
        for item in getattr(result, "content", None) or []:
            text = getattr(item, "text", None)
            if text:
                parts.append(str(text))
        return "\n".join(parts).strip()

    @staticmethod
    def _clean_error(exc: BaseException) -> str:
        text = " ".join(str(exc).split())
        if not text:
            text = type(exc).__name__
        return text[:300]
