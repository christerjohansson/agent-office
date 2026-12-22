"""Offline tests for the three tool implementations (JSON data shapes)."""

from __future__ import annotations

import asyncio
from pathlib import Path

import pytest

from rise_gbg_mcp import server, upstream

PROJECT_ROOT = Path(__file__).resolve().parents[1]
FIXTURE_PATH = PROJECT_ROOT / "tests" / "fixtures" / "upstream_responses.json"
SEED_URL = "https://www.ai.se/sv/projekt/goteborg-sprakmodeller"
DOC_URL = "https://www.ri.se/sv/projekt/goteborg-hamn-ai"
SHARED_URL = "https://www.ri.se/en/project/gothenburg-maritime-ai"


def _run(coro):
    return asyncio.run(coro)


@pytest.fixture(autouse=True)
def fixture_env(monkeypatch):
    monkeypatch.setenv(upstream.FIXTURE_ENV, str(FIXTURE_PATH))
    monkeypatch.setattr(upstream, "_last_call_started", None)
    monkeypatch.setattr(upstream, "_pace_lock", None)


def _assert_article_shape(article: dict, *, require_relation: bool = False):
    for key in ("title", "url", "source", "page_type", "published", "summary"):
        assert key in article
    assert article["source"] in {"rise", "ai_sweden"}
    assert article["url"].startswith("https://")
    assert article["title"]
    assert "relevance" in article and isinstance(article["relevance"], dict)
    if require_relation:
        assert "relation" in article and isinstance(article["relation"], dict)
        assert article["relation"]["type"] == "similar"
        assert article["relation"]["seed_url"] == SEED_URL


def test_search_gothenburg_merges_dedupes_and_shapes_articles():
    result = _run(server.search_gothenburg_impl(source="all", lang="all", limit=50))
    assert isinstance(result, list)
    assert len(result) >= 10
    urls = [article["url"] for article in result]
    assert len(urls) == len(set(urls)), "results must be deduped by URL"
    assert SHARED_URL in urls
    sources = {article["source"] for article in result}
    assert {"rise", "ai_sweden"} <= sources
    for article in result:
        _assert_article_shape(article)
    shared = next(article for article in result if article["url"] == SHARED_URL)
    assert set(shared["matched_terms"]) == {"Göteborg", "Gothenburg"}


def test_find_related_shapes_results_with_relation_metadata():
    result = _run(server.find_related_impl(url=SEED_URL, limit=5))
    assert isinstance(result, list)
    assert len(result) >= 1
    for article in result:
        _assert_article_shape(article, require_relation=True)
        assert article["relevance"]["score"] is not None


def test_get_document_returns_content_and_metadata():
    result = _run(server.get_document_impl(url=DOC_URL))
    assert isinstance(result, dict)
    for key in ("title", "url", "source", "page_type", "published", "content", "metadata"):
        assert key in result
    assert result["url"] == DOC_URL
    assert result["source"] == "rise"
    assert result["published"].startswith("2026-11-10")
    assert result["content"].strip()
    assert result["metadata"]["language"] == "sv"


@pytest.mark.parametrize(
    "call_args",
    [
        ("search_gothenburg", {"source": "bogus", "lang": "all", "limit": 20}),
        ("search_gothenburg", {"source": "all", "lang": "fr", "limit": 20}),
        ("search_gothenburg", {"source": "all", "lang": "all", "limit": 0}),
        ("search_gothenburg", {"source": "all", "lang": "all", "limit": 51}),
        ("find_related", {"url": "", "limit": 5}),
        ("find_related", {"url": "ftp://example.invalid/x", "limit": 5}),
        ("find_related", {"url": SEED_URL, "limit": 11}),
        ("get_document", {"url": "not-a-url"}),
    ],
)
def test_invalid_inputs_return_structured_errors(call_args):
    name, kwargs = call_args
    if name == "search_gothenburg":
        result = _run(server.search_gothenburg_impl(**kwargs))
    elif name == "find_related":
        result = _run(server.find_related_impl(**kwargs))
    else:
        result = _run(server.get_document_impl(**kwargs))
    assert isinstance(result, dict)
    assert result["error"]["type"] == "invalid_input"
    assert result["error"]["message"]


def test_upstream_errors_pass_through_as_structured_json(monkeypatch):
    async def failing_call(_tool, _arguments):
        raise upstream.UpstreamError("timeout", "upstream timed out")

    monkeypatch.setattr(upstream, "call_upstream_tool", failing_call)
    search_result = _run(server.search_gothenburg_impl(limit=5))
    assert search_result == {"error": {"type": "timeout", "message": "upstream timed out"}}
    related_result = _run(server.find_related_impl(url=SEED_URL))
    assert related_result["error"]["type"] == "timeout"
    document_result = _run(server.get_document_impl(url=DOC_URL))
    assert document_result["error"]["type"] == "timeout"
