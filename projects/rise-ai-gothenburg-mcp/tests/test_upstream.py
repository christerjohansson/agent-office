"""Offline tests for the sole network module: upstream.py."""

from __future__ import annotations

import ast
import asyncio
from pathlib import Path

import pytest

from rise_gbg_mcp import upstream

PROJECT_ROOT = Path(__file__).resolve().parents[1]
PACKAGE_DIR = PROJECT_ROOT / "rise_gbg_mcp"
FIXTURE_PATH = PROJECT_ROOT / "tests" / "fixtures" / "upstream_responses.json"
FORBIDDEN_NETWORK_MODULES = (
    "aiohttp",
    "http",
    "httpx",
    "mcp.client.sse",
    "mcp.client.streamable_http",
    "mcp.client.websocket",
    "requests",
    "socket",
    "urllib",
    "urllib3",
)


def _run(coro):
    return asyncio.run(coro)


def _imported_modules(path: Path) -> set[str]:
    tree = ast.parse(path.read_text(encoding="utf-8"))
    modules: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                modules.add(alias.name)
        elif isinstance(node, ast.ImportFrom):
            base = node.module or ""
            modules.add(base)
            for alias in node.names:
                modules.add(f"{base}.{alias.name}" if base else alias.name)
    return modules


def test_only_upstream_imports_network_libraries():
    offenders: dict[str, list[str]] = {}
    for path in sorted(PACKAGE_DIR.glob("*.py")):
        if path.name == "upstream.py":
            continue
        imported = _imported_modules(path)
        bad = sorted(
            module
            for module in imported
            if any(
                module == prefix or module.startswith(prefix + ".")
                for prefix in FORBIDDEN_NETWORK_MODULES
            )
        )
        if bad:
            offenders[path.name] = bad
    assert offenders == {}

    upstream_imports = _imported_modules(PACKAGE_DIR / "upstream.py")
    assert "httpx" in upstream_imports
    assert "mcp.client.streamable_http" not in upstream_imports


def test_upstream_url_and_limits_are_fixed():
    assert upstream.UPSTREAM_URL == "https://rise-ai-sweden.jardenberg.org/api/mcp"
    assert upstream.UPSTREAM_TIMEOUT_SECONDS == 30.0
    assert upstream.MIN_CALL_INTERVAL_SECONDS >= 2.0
    assert upstream.RATE_LIMIT_BACKOFF_SECONDS >= 60.0
    for path in sorted(PACKAGE_DIR.glob("*.py")):
        if path.name == "upstream.py":
            continue
        assert "rise-ai-sweden.jardenberg.org" not in path.read_text(encoding="utf-8")


def test_fixture_seam_serves_recorded_responses_without_network(monkeypatch):
    monkeypatch.setenv(upstream.FIXTURE_ENV, str(FIXTURE_PATH))

    async def forbidden_live_call(*args, **kwargs):
        raise AssertionError("network path must not run when fixture seam is set")

    monkeypatch.setattr(upstream, "_live_call", forbidden_live_call)
    payload = _run(
        upstream.call_upstream_tool(
            "get_document",
            {"url": "https://www.ri.se/sv/projekt/goteborg-hamn-ai"},
        )
    )
    assert payload["title"].startswith("AI-styrd hamnlogistik")
    assert payload["url"] == "https://www.ri.se/sv/projekt/goteborg-hamn-ai"


def test_fixture_missing_response_is_structured_error(monkeypatch):
    monkeypatch.setenv(upstream.FIXTURE_ENV, str(FIXTURE_PATH))
    with pytest.raises(upstream.UpstreamError) as info:
        _run(upstream.call_upstream_tool("get_document", {"url": "https://example.invalid/none"}))
    assert info.value.type == "fixture_missing"
    assert "error" in info.value.as_dict()


def test_timeout_becomes_structured_upstream_error(monkeypatch, tmp_path):
    monkeypatch.delenv(upstream.FIXTURE_ENV, raising=False)

    async def no_sleep(_delay):
        return None

    async def timeout_call(_tool, _arguments):
        raise asyncio.TimeoutError

    monkeypatch.setattr(upstream, "_sleep", no_sleep)
    monkeypatch.setattr(upstream, "_live_call", timeout_call)
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)

    with pytest.raises(upstream.UpstreamError) as info:
        _run(upstream.call_upstream_tool("search_swedish_ai", {"query": "Göteborg"}))
    assert info.value.type == "timeout"
    assert "30 s" in info.value.message


def test_unexpected_exception_becomes_structured_error(monkeypatch):
    monkeypatch.delenv(upstream.FIXTURE_ENV, raising=False)

    async def no_sleep(_delay):
        return None

    async def broken_call(_tool, _arguments):
        raise RuntimeError("boom")

    monkeypatch.setattr(upstream, "_sleep", no_sleep)
    monkeypatch.setattr(upstream, "_live_call", broken_call)
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)

    with pytest.raises(upstream.UpstreamError) as info:
        _run(upstream.call_upstream_tool("search_swedish_ai", {"query": "Göteborg"}))
    assert info.value.type == "upstream_error"
    assert "RuntimeError" in info.value.message


def test_calls_are_spaced_at_least_two_seconds_apart(monkeypatch):
    monkeypatch.delenv(upstream.FIXTURE_ENV, raising=False)
    now = [1000.0]
    sleeps: list[float] = []
    starts: list[float] = []

    async def fake_sleep(delay):
        sleeps.append(delay)
        now[0] += delay

    def fake_monotonic():
        return now[0]

    async def fake_live_call(_tool, _arguments):
        starts.append(now[0])
        return {"ok": True}

    monkeypatch.setattr(upstream, "_monotonic", fake_monotonic)
    monkeypatch.setattr(upstream, "_sleep", fake_sleep)
    monkeypatch.setattr(upstream, "_live_call", fake_live_call)
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)

    async def scenario():
        await upstream.call_upstream_tool("search_swedish_ai", {"query": "Göteborg"})
        await upstream.call_upstream_tool("search_swedish_ai", {"query": "Gothenburg"})
        await upstream.call_upstream_tool("get_document", {"url": "https://www.ri.se/x"})

    _run(scenario())
    assert len(starts) == 3
    for earlier, later in zip(starts, starts[1:]):
        assert later - earlier >= upstream.MIN_CALL_INTERVAL_SECONDS
    assert sum(1 for delay in sleeps if delay >= 2.0) >= 2


def test_rate_limit_retries_exactly_once_with_backoff(monkeypatch):
    monkeypatch.delenv(upstream.FIXTURE_ENV, raising=False)
    attempts = {"count": 0}
    sleeps: list[float] = []

    async def fake_sleep(delay):
        sleeps.append(delay)

    async def rate_limited_then_ok(_tool, _arguments):
        attempts["count"] += 1
        if attempts["count"] == 1:
            raise upstream.RateLimitError("HTTP 429 Too Many Requests", retry_after=120.0)
        return {"ok": True}

    monkeypatch.setattr(upstream, "_sleep", fake_sleep)
    monkeypatch.setattr(upstream, "_live_call", rate_limited_then_ok)
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)

    result = _run(upstream.call_upstream_tool("search_swedish_ai", {"query": "Göteborg"}))
    assert result == {"ok": True}
    assert attempts["count"] == 2
    assert max(sleeps) >= 120.0


def test_persistent_rate_limit_gives_structured_error_after_one_retry(monkeypatch):
    monkeypatch.delenv(upstream.FIXTURE_ENV, raising=False)
    attempts = {"count": 0}
    sleeps: list[float] = []

    async def fake_sleep(delay):
        sleeps.append(delay)

    async def always_rate_limited(_tool, _arguments):
        attempts["count"] += 1
        raise upstream.RateLimitError("rate limit exceeded")

    monkeypatch.setattr(upstream, "_sleep", fake_sleep)
    monkeypatch.setattr(upstream, "_live_call", always_rate_limited)
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)

    with pytest.raises(upstream.UpstreamError) as info:
        _run(upstream.call_upstream_tool("search_swedish_ai", {"query": "Göteborg"}))
    assert info.value.type == "rate_limited"
    assert attempts["count"] == 2
    assert max(sleeps) >= 60.0
