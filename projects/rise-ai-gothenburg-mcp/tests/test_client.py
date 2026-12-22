"""Unit tests for client URL/env handling, no-stdio transport, query matrix, ranking."""

from __future__ import annotations

import ast
import asyncio
from pathlib import Path
from typing import Any

import pytest

from client.connection import (
    DEFAULT_MCP_URL,
    ToolCallError,
    build_client,
    call_tool_json,
    resolve_mcp_url,
)
from client.gothenburg_report import DEFAULT_OUTPUT, build_parser
from client.research import (
    QUERY_TERMS,
    SOURCES,
    collect_search_hits,
    query_matrix,
    rank_hits,
    run_research,
    select_top,
)
from tests.fakes import FakeMCPClient, FakeResult, SequenceClient

CLIENT_DIR = Path(__file__).resolve().parents[1] / "client"


def test_default_mcp_url_is_nas_address():
    assert DEFAULT_MCP_URL == "http://192.168.0.100:8765/mcp"


def test_resolve_mcp_url_flag_env_default_precedence():
    assert resolve_mcp_url(None, {}) == DEFAULT_MCP_URL
    assert resolve_mcp_url(None, {"MCP_SERVER_URL": "http://env-host:8765/mcp"}) == "http://env-host:8765/mcp"
    assert (
        resolve_mcp_url(
            "http://flag-host:9000/mcp",
            {"MCP_SERVER_URL": "http://env-host:8765/mcp"},
        )
        == "http://flag-host:9000/mcp"
    )
    assert resolve_mcp_url("  ", {"MCP_SERVER_URL": "http://env-host:8765/mcp"}) == "http://env-host:8765/mcp"
    with pytest.raises(ValueError):
        resolve_mcp_url("ftp://bad-host/mcp", {})
    with pytest.raises(ValueError):
        resolve_mcp_url("not a url", {})


def test_build_client_uses_streamable_http_url_and_no_stdio_imports():
    client = build_client("http://127.0.0.1:8765/mcp")
    assert client.server == "http://127.0.0.1:8765/mcp"
    with pytest.raises(ValueError):
        build_client("stdio://local")
    forbidden_modules = {"mcp.client.stdio", "subprocess", "multiprocessing"}
    for path in sorted(CLIENT_DIR.glob("*.py")):
        tree = ast.parse(path.read_text(encoding="utf-8"))
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    assert alias.name not in forbidden_modules, f"{path.name} imports {alias.name}"
                    assert "stdio" not in alias.name, f"{path.name} imports {alias.name}"
            elif isinstance(node, ast.ImportFrom):
                module = node.module or ""
                assert module not in forbidden_modules, f"{path.name} imports from {module}"
                assert "stdio" not in module, f"{path.name} imports from {module}"
        text = path.read_text(encoding="utf-8")
        assert "StdioServerParameters" not in text
        assert "stdio_client" not in text
        assert "create_subprocess" not in text
        assert "Popen" not in text


def test_cli_defaults_and_flags():
    parser = build_parser()
    defaults = parser.parse_args([])
    assert defaults.output == "docs/research/rise-ai-sweden-goteborg.md"
    assert defaults.output == DEFAULT_OUTPUT
    assert defaults.mcp_url is None
    args = parser.parse_args(["--mcp-url", "http://nas:8765/mcp", "--output", "out/report.md"])
    assert args.mcp_url == "http://nas:8765/mcp"
    assert args.output == "out/report.md"


def test_query_matrix_covers_both_spellings_langs_and_sources():
    matrix = query_matrix()
    assert len(matrix) == 8
    combos = {(entry["query"], entry["lang"], entry["source"]) for entry in matrix}
    assert len(combos) == 8
    assert {entry["query"] for entry in matrix} == {"Göteborg", "Gothenburg"}
    assert {entry["lang"] for entry in matrix} == {"sv", "en"}
    assert {entry["source"] for entry in matrix} == {"rise", "ai_sweden"}


def test_run_research_queries_full_matrix_and_calls_all_tools():
    client = FakeMCPClient()

    async def fake_sleep(seconds: float) -> None:
        return None

    data = asyncio.run(
        run_research(
            client,
            top_count=10,
            related_seeds=3,
            related_limit=2,
            search_limit=10,
            sleep=fake_sleep,
        )
    )
    searches = [args for name, args in client.calls if name == "search_gothenburg"]
    assert len(searches) == 8
    found_combos = {(args["query"], args["lang"], args["source"]) for args in searches}
    assert found_combos == {
        (query, lang, source) for query in QUERY_TERMS for lang in ("sv", "en") for source in SOURCES
    }
    assert all(args["limit"] == 10 for args in searches)

    get_docs = [args for name, args in client.calls if name == "get_document"]
    assert len(get_docs) == 10
    assert all(args.get("include_content") is False for args in get_docs)

    related_calls = [args for name, args in client.calls if name == "find_related"]
    assert len(related_calls) == 3
    assert all("url" in args for args in related_calls)

    assert len(data["ranked"]) == 10
    assert {hit["source"] for hit in data["ranked"]} >= {"rise", "ai_sweden"}
    assert data["total_unique_hits"] >= 10
    assert data["search_summary"] and len(data["search_summary"]) == 8
    assert any(len(group["items"]) > 0 for group in data["related_groups"])


def test_ranking_is_deterministic_under_reversed_upstream_order():
    async def fake_sleep(seconds: float) -> None:
        return None

    data_a = asyncio.run(
        run_research(FakeMCPClient(reverse_results=False), top_count=10, related_seeds=3, related_limit=2, sleep=fake_sleep)
    )
    data_b = asyncio.run(
        run_research(FakeMCPClient(reverse_results=True), top_count=10, related_seeds=3, related_limit=2, sleep=fake_sleep)
    )

    def snapshot(data: dict[str, Any]) -> tuple[Any, ...]:
        ranked = tuple(
            (hit["url"], hit["importance_score"], hit["why_important"], hit.get("published_at"))
            for hit in data["ranked"]
        )
        related = tuple(
            (group["seed_url"], tuple(item["url"] for item in group["items"]))
            for group in data["related_groups"]
        )
        return ranked, related

    assert snapshot(data_a) == snapshot(data_b)


def test_select_top_guarantees_source_diversity_when_hits_exist():
    def raw_hit(index: int, source: str, score: float) -> dict[str, Any]:
        return {
            "url": f"https://example.invalid/{source}/{index}",
            "title": f"Artikel {index}",
            "source": source,
            "source_name": "RISE" if source == "rise" else "AI Sweden",
            "lang": "sv",
            "page_type": "page",
            "max_score": score,
            "queries": {"Göteborg"},
            "langs": {"sv"},
            "sources": {source},
            "combos": {f"Göteborg/sv/{source}"},
        }

    hits = [raw_hit(i, "rise", 0.5 - i * 0.01) for i in range(12)]
    hits += [raw_hit(100 + i, "ai_sweden", 0.1 - i * 0.01) for i in range(2)]
    ranked = rank_hits(hits)
    selected = select_top(ranked, 10)
    assert len(selected) == 10
    assert {hit["source"] for hit in selected} == {"rise", "ai_sweden"}
    assert selected[-1]["source"] == "ai_sweden"
    # Deterministic tie-breaker: equal scores sort by title, then URL.
    tied = rank_hits(
        [
            {**raw_hit(1, "rise", 0.2), "title": "Samma", "url": "https://example.invalid/b"},
            {**raw_hit(2, "rise", 0.2), "title": "Samma", "url": "https://example.invalid/a"},
        ]
    )
    assert [hit["url"] for hit in tied] == [
        "https://example.invalid/a",
        "https://example.invalid/b",
    ]


def test_enrichment_failure_is_noted_but_does_not_abort():
    async def fake_sleep(seconds: float) -> None:
        return None

    data = asyncio.run(
        run_research(
            FakeMCPClient(fail_get_document=True),
            top_count=10,
            related_seeds=1,
            related_limit=2,
            sleep=fake_sleep,
        )
    )
    assert len(data["ranked"]) == 10
    assert all(hit.get("enrichment_error") for hit in data["ranked"])


def test_client_waits_and_retries_once_on_rate_limit_error():
    payload = {"results": [], "count": 0}
    sequence = SequenceClient(
        [
            FakeResult(error="Upstream rate budget exhausted (50 calls per 300 s). Try again in 0.05 s."),
            FakeResult(payload),
        ]
    )
    slept: list[float] = []

    async def fake_sleep(seconds: float) -> None:
        slept.append(seconds)

    result = asyncio.run(
        call_tool_json(sequence, "search_gothenburg", {"query": "Göteborg"}, sleep=fake_sleep)
    )
    assert result == payload
    assert slept == [0.05]
    assert len(sequence.calls) == 2


def test_client_rate_limit_error_after_one_retry():
    sequence = SequenceClient(
        [
            FakeResult(error="Upstream rate limit (HTTP 429) ... retried once after 60 s without success."),
            FakeResult(error="Upstream rate limit (HTTP 429) ... retried once after 60 s without success."),
        ]
    )
    slept: list[float] = []

    async def fake_sleep(seconds: float) -> None:
        slept.append(seconds)

    with pytest.raises(ToolCallError):
        asyncio.run(call_tool_json(sequence, "search_gothenburg", {"query": "Göteborg"}, sleep=fake_sleep))
    assert slept == [60.0]
    assert len(sequence.calls) == 2


def test_client_plain_tool_error_is_raised_without_retry():
    sequence = SequenceClient([FakeResult(error="Upstream MCP timed out after 15 s calling search_swedish_ai.")])
    with pytest.raises(ToolCallError) as excinfo:
        asyncio.run(call_tool_json(sequence, "search_gothenburg", {"query": "Göteborg"}))
    assert "timed out" in str(excinfo.value).lower()
    assert len(sequence.calls) == 1
