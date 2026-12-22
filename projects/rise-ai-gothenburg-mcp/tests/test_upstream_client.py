"""Unit tests for the upstream MCP client: budget, timeout, 429 and error mapping."""

from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from types import SimpleNamespace

import httpx2
import pytest

from server.config import UpstreamConfig
from server.upstream import (
    HttpStatusRecorder,
    RecordingTransport,
    RollingWindowBudget,
    UpstreamMCPClient,
    UpstreamRateBudgetError,
    UpstreamRateLimitError,
    UpstreamTimeoutError,
    UpstreamToolError,
    parse_retry_after,
)


class FakeClock:
    def __init__(self, now: float = 1000.0) -> None:
        self.now = now

    def __call__(self) -> float:
        return self.now

    def advance(self, seconds: float) -> None:
        self.now += seconds


def test_config_defaults_and_overrides():
    cfg = UpstreamConfig.from_env({})
    assert cfg.url == "https://rise-ai-sweden.jardenberg.org/api/mcp"
    assert cfg.timeout_seconds == 15.0
    assert cfg.rate_limit == 50
    assert cfg.rate_window_seconds == 300.0
    assert cfg.retry_after_default_seconds == 60.0

    cfg2 = UpstreamConfig.from_env(
        {
            "UPSTREAM_MCP_URL": "http://127.0.0.1:9999/mcp",
            "UPSTREAM_TIMEOUT_SECONDS": "3.5",
            "UPSTREAM_RATE_LIMIT": "12",
            "UPSTREAM_RATE_WINDOW_SECONDS": "60",
            "UPSTREAM_RETRY_AFTER_DEFAULT_SECONDS": "5",
        }
    )
    assert cfg2.url == "http://127.0.0.1:9999/mcp"
    assert cfg2.timeout_seconds == 3.5
    assert cfg2.rate_limit == 12
    assert cfg2.rate_window_seconds == 60.0
    assert cfg2.retry_after_default_seconds == 5.0
    with pytest.raises(ValueError):
        UpstreamConfig.from_env({"UPSTREAM_MCP_URL": "ftp://example.test/x"})


def test_parse_retry_after_seconds_default_and_http_date():
    assert parse_retry_after("0.25", 60.0) == 0.25
    assert parse_retry_after(None, 60.0) == 60.0
    assert parse_retry_after("", 60.0) == 60.0
    assert parse_retry_after("not-a-number", 60.0) == 60.0
    assert parse_retry_after("-5", 60.0) == 0.0
    from datetime import datetime, timezone

    now = datetime(2026, 1, 1, 12, 0, 0, tzinfo=timezone.utc)
    assert parse_retry_after("Thu, 01 Jan 2026 12:00:30 GMT", 60.0, now=now) == 30.0


def test_rolling_window_budget_is_50_per_5_minutes():
    clock = FakeClock()
    budget = RollingWindowBudget(50, 300.0, clock=clock)
    for _ in range(50):
        budget.check_and_record()
    assert budget.used() == 50
    with pytest.raises(UpstreamRateBudgetError) as excinfo:
        budget.check_and_record()
    assert "rate budget" in str(excinfo.value).lower()
    assert "try again in" in str(excinfo.value).lower()
    # Still blocked just before the window expires, freed once the oldest call ages out.
    clock.advance(299.0)
    with pytest.raises(UpstreamRateBudgetError):
        budget.check_and_record()
    clock.advance(2.0)
    budget.check_and_record()
    assert budget.used() == 1


def test_recording_transport_records_429_and_retry_after():
    recorder = HttpStatusRecorder()

    def handler(request: httpx2.Request) -> httpx2.Response:
        return httpx2.Response(429, headers={"Retry-After": "0.05"}, request=request)

    async def scenario():
        inner = httpx2.MockTransport(handler)
        transport = RecordingTransport(inner, recorder)
        async with httpx2.AsyncClient(transport=transport) as client:
            response = await client.post("http://127.0.0.1:1/mcp", json={})
        assert response.status_code == 429
        assert recorder.rate_limit_delay(60.0) == 0.05

    asyncio.run(scenario())


def _client(clock=None, *, rate_limit: int = 50, timeout: float = 1.0, rate_window: float = 300.0):
    slept: list[float] = []

    async def fake_sleep(seconds: float) -> None:
        slept.append(seconds)

    config = UpstreamConfig(
        url="http://127.0.0.1:1/mcp",
        timeout_seconds=timeout,
        rate_limit=rate_limit,
        rate_window_seconds=rate_window,
        retry_after_default_seconds=60.0,
    )
    client = UpstreamMCPClient(config, sleep=fake_sleep, clock=clock or FakeClock())
    return client, slept


def test_429_honours_retry_after_and_retries_once():
    client, slept = _client()
    calls = 0

    async def operation():
        nonlocal calls
        calls += 1
        if calls == 1:
            client.http_recorder.record(429, "0.07")
            raise RuntimeError("Server returned an error response")
        return {"ok": True}

    result = asyncio.run(client.run_with_rate_retry(operation, label="search_swedish_ai"))
    assert result == {"ok": True}
    assert calls == 2
    assert slept == [0.07]
    assert client.budget.used() == 2


def test_429_twice_surfaces_clean_error():
    client, slept = _client()

    async def operation():
        client.http_recorder.record(429, "0.02")
        raise RuntimeError("Server returned an error response")

    with pytest.raises(UpstreamRateLimitError) as excinfo:
        asyncio.run(client.run_with_rate_retry(operation, label="find_similar"))
    message = str(excinfo.value)
    assert "429" in message
    assert "find_similar" in message
    assert "Traceback" not in message
    assert slept == [0.02]


def test_429_without_retry_after_header_waits_default():
    client, slept = _client()

    async def operation():
        client.http_recorder.record(429, None)
        raise RuntimeError("rate limited")

    with pytest.raises(UpstreamRateLimitError):
        asyncio.run(client.run_with_rate_retry(operation, label="get_document"))
    assert slept == [60.0]


def test_timeout_is_mapped_to_clean_error_and_resets_connection():
    client, _ = _client(timeout=0.05)
    resets = 0

    async def reset():
        nonlocal resets
        resets += 1

    async def operation():
        await asyncio.sleep(1.0)
        return {}

    with pytest.raises(UpstreamTimeoutError) as excinfo:
        asyncio.run(client.run_with_rate_retry(operation, label="search_swedish_ai", reset=reset))
    assert "timed out" in str(excinfo.value).lower()
    assert "search_swedish_ai" in str(excinfo.value)
    assert resets == 1


def test_generic_upstream_failure_is_clean_tool_error():
    client, _ = _client()
    resets = 0

    async def reset():
        nonlocal resets
        resets += 1

    async def operation():
        raise RuntimeError("connection reset by peer")

    with pytest.raises(UpstreamToolError) as excinfo:
        asyncio.run(client.run_with_rate_retry(operation, label="search_swedish_ai", reset=reset))
    message = str(excinfo.value)
    assert "connection reset by peer" in message
    assert "Traceback" not in message
    assert resets == 1


def test_budget_exhaustion_blocks_call_before_operation():
    clock = FakeClock()
    client, _ = _client(clock, rate_limit=1)
    calls = 0

    async def operation():
        nonlocal calls
        calls += 1
        return {"ok": calls}

    assert asyncio.run(client.run_with_rate_retry(operation, label="search_swedish_ai")) == {"ok": 1}
    with pytest.raises(UpstreamRateBudgetError):
        asyncio.run(client.run_with_rate_retry(operation, label="search_swedish_ai"))
    assert calls == 1


def test_worker_honours_retry_after_longer_than_call_timeout():
    slept: list[float] = []

    async def fake_sleep(seconds: float) -> None:
        slept.append(seconds)

    holder: list[UpstreamMCPClient] = []
    session_calls = 0

    class FakeSession:
        async def call_tool(self, name: str, arguments: dict) -> SimpleNamespace:
            nonlocal session_calls
            session_calls += 1
            if session_calls == 1:
                holder[0].http_recorder.record(429, "60")
                raise RuntimeError("Server returned an error response")
            return SimpleNamespace(is_error=False, structured_content={"ok": True}, content=[])

    @asynccontextmanager
    async def connect():
        yield FakeSession()

    config = UpstreamConfig(
        url="http://127.0.0.1:1/mcp",
        timeout_seconds=0.05,
        rate_limit=50,
        rate_window_seconds=300.0,
        retry_after_default_seconds=60.0,
    )
    client = UpstreamMCPClient(config, connect_factory=connect, sleep=fake_sleep, clock=FakeClock())
    holder.append(client)

    async def scenario():
        async with client:
            return await client.call_tool("search_swedish_ai", {"query": "Göteborg"})

    assert asyncio.run(scenario()) == {"ok": True}
    assert slept == [60.0]
    assert session_calls == 2


def test_extract_payload_structured_text_and_error():
    structured = SimpleNamespace(is_error=False, structured_content={"results": []}, content=[])
    assert UpstreamMCPClient._extract_payload(structured, "x") == {"results": []}

    text_result = SimpleNamespace(
        is_error=False,
        structured_content=None,
        content=[SimpleNamespace(text='{"query": "Göteborg", "results": []}')],
    )
    assert UpstreamMCPClient._extract_payload(text_result, "x")["query"] == "Göteborg"

    error_result = SimpleNamespace(
        is_error=True,
        structured_content=None,
        content=[SimpleNamespace(text="boom")],
    )
    with pytest.raises(UpstreamToolError):
        UpstreamMCPClient._extract_payload(error_result, "search_swedish_ai")
