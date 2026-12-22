"""Unit tests for the MCP server tools with a mocked upstream (no network)."""

from __future__ import annotations

import asyncio
from pathlib import Path
from typing import Any

from mcp import Client

from server.app import create_server
from server.upstream import (
    UpstreamRateBudgetError,
    UpstreamRateLimitError,
    UpstreamTimeoutError,
    UpstreamToolError,
)
from tests.stub_upstream import FixtureUpstream

FIXTURE = Path(__file__).resolve().parent / "fixtures" / "upstream_responses.json"


class FixtureFakeUpstream:
    """Async upstream fake backed by the local fixture file; records calls."""

    def __init__(self) -> None:
        self.fixture = FixtureUpstream.from_file(FIXTURE)
        self.calls: list[tuple[str, dict[str, Any]]] = []

    async def call_tool(self, name: str, arguments: dict[str, Any]) -> dict[str, Any]:
        self.calls.append((name, dict(arguments)))
        try:
            if name == "search_swedish_ai":
                return self.fixture.search(
                    arguments["query"],
                    source=arguments.get("source"),
                    lang=arguments.get("lang"),
                    page_type=arguments.get("page_type"),
                    limit=arguments.get("limit", 20),
                )
            if name == "find_similar":
                return self.fixture.find_similar(
                    arguments["url"],
                    limit=arguments.get("limit", 10),
                    source=arguments.get("source"),
                    lang=arguments.get("lang"),
                )
            if name == "find_mentions":
                return self.fixture.find_mentions(
                    arguments["term"],
                    source=arguments.get("source"),
                    lang=arguments.get("lang"),
                    page_type=arguments.get("page_type"),
                    limit=arguments.get("limit", 25),
                )
            if name == "get_document":
                return self.fixture.get_document(arguments["url"])
        except Exception as exc:
            raise UpstreamToolError(str(exc)) from None
        raise UpstreamToolError(f"unexpected upstream tool {name}")


class FailingUpstream:
    def __init__(self, exc: Exception) -> None:
        self.exc = exc

    async def call_tool(self, name: str, arguments: dict[str, Any]) -> dict[str, Any]:
        raise self.exc


def _payload(result: Any) -> dict[str, Any]:
    if result.structured_content is not None:
        return result.structured_content
    import json

    return json.loads(result.content[0].text)


def _call(server, tool: str, arguments: dict[str, Any]):
    async def scenario():
        async with Client(server) as client:
            return await client.call_tool(tool, arguments)

    return asyncio.run(scenario())


def test_tool_list_and_search_schema():
    fake = FixtureFakeUpstream()
    server = create_server(upstream=fake)

    async def scenario():
        async with Client(server) as client:
            tools = await client.list_tools()
            return {tool.name: tool for tool in tools.tools}

    tools = asyncio.run(scenario())
    assert {"search_gothenburg", "find_related", "get_document"} <= set(tools)
    assert len(tools) >= 3
    search_props = tools["search_gothenburg"].input_schema["properties"]
    assert {"query", "source", "lang", "page_type", "limit"} <= set(search_props)
    assert search_props["source"]["anyOf"][0]["enum"] == ["rise", "ai_sweden"]
    assert search_props["lang"]["anyOf"][0]["enum"] == ["sv", "en"]
    assert search_props["page_type"]["anyOf"][0]["enum"] == ["event", "news", "project", "page"]
    related_props = tools["find_related"].input_schema["properties"]
    assert {"url", "term", "source", "lang", "limit"} <= set(related_props)
    doc_props = tools["get_document"].input_schema["properties"]
    assert {"url", "include_content"} <= set(doc_props)


def test_search_returns_normalised_records_and_filters():
    fake = FixtureFakeUpstream()
    server = create_server(upstream=fake)
    result = _call(
        server,
        "search_gothenburg",
        {"query": "Göteborg", "source": "rise", "lang": "sv", "page_type": "project", "limit": 5},
    )
    assert result.is_error is False
    payload = _payload(result)
    assert payload["query"] == "Göteborg"
    assert payload["count"] >= 1
    assert len(payload["results"]) <= 5
    for record in payload["results"]:
        assert {"title", "url", "source", "source_name", "page_type", "lang", "score"} <= set(record)
        assert "published_at" in record
        assert record["source"] == "rise"
        assert record["lang"] == "sv"
        assert record["page_type"] == "project"
        assert record["title"]
        assert record["url"].startswith("https://")
    assert fake.calls == [
        (
            "search_swedish_ai",
            {"query": "Göteborg", "source": "rise", "lang": "sv", "page_type": "project", "limit": 5},
        )
    ]


def test_search_omits_none_filters_and_rejects_blank_query():
    fake = FixtureFakeUpstream()
    server = create_server(upstream=fake)
    result = _call(server, "search_gothenburg", {"query": "Gothenburg", "limit": 3})
    assert result.is_error is False
    assert fake.calls[0] == ("search_swedish_ai", {"query": "Gothenburg", "limit": 3})
    error = _call(server, "search_gothenburg", {"query": " "})
    assert error.is_error is True


def test_find_related_url_and_term():
    fake = FixtureFakeUpstream()
    server = create_server(upstream=fake)
    fixture = fake.fixture
    seed_url = fixture.documents[0]["url"]

    by_url = _call(server, "find_related", {"url": seed_url, "limit": 2})
    assert by_url.is_error is False
    payload = _payload(by_url)
    assert payload["mode"] == "similar"
    assert payload["seed_url"] == seed_url
    assert len(payload["results"]) <= 2
    for record in payload["results"]:
        assert {"title", "url", "source", "page_type", "lang", "score"} <= set(record)
    assert fake.calls[-1][0] == "find_similar"
    assert fake.calls[-1][1] == {"url": seed_url, "limit": 2}

    by_term = _call(server, "find_related", {"term": "Göteborg", "source": "ai_sweden", "limit": 3})
    assert by_term.is_error is False
    payload = _payload(by_term)
    assert payload["mode"] == "mentions"
    assert payload["term"] == "Göteborg"
    assert payload["results"]
    assert all(record["source"] == "ai_sweden" for record in payload["results"])
    assert fake.calls[-1] == ("find_mentions", {"term": "Göteborg", "source": "ai_sweden", "limit": 3})

    missing = _call(server, "find_related", {})
    assert missing.is_error is True
    assert "url or term" in missing.content[0].text


def test_get_document_metadata_and_optional_content():
    fake = FixtureFakeUpstream()
    server = create_server(upstream=fake)
    url = fake.fixture.documents[0]["url"]

    full = _call(server, "get_document", {"url": url})
    assert full.is_error is False
    doc = _payload(full)
    assert doc["url"] == url
    assert doc["title"]
    assert doc["source"] in ("rise", "ai_sweden")
    assert doc["page_type"]
    assert doc["lang"]
    assert doc["published_at"]
    assert isinstance(doc["content"], str) and doc["content"]

    meta = _call(server, "get_document", {"url": url, "include_content": False})
    assert meta.is_error is False
    meta_doc = _payload(meta)
    assert "content" not in meta_doc
    assert meta_doc["published_at"] == doc["published_at"]

    invalid = _call(server, "get_document", {"url": "not-a-url"})
    assert invalid.is_error is True

    unknown = _call(server, "get_document", {"url": "https://example.invalid/missing"})
    assert unknown.is_error is True
    assert "Document not found" in unknown.content[0].text


def test_upstream_errors_become_clean_mcp_tool_errors():
    cases = [
        (
            UpstreamTimeoutError("Upstream MCP timed out after 15 s calling search_swedish_ai."),
            "timed out",
        ),
        (
            UpstreamToolError("Upstream MCP error calling search_swedish_ai: boom"),
            "boom",
        ),
        (
            UpstreamRateBudgetError("Upstream rate budget exhausted (50 calls per 300 s). Try again in 12 s."),
            "rate budget",
        ),
        (
            UpstreamRateLimitError("Upstream rate limit (HTTP 429) calling search_swedish_ai; retried once."),
            "429",
        ),
    ]
    for exc, expected in cases:
        server = create_server(upstream=FailingUpstream(exc))
        result = _call(server, "search_gothenburg", {"query": "Göteborg"})
        assert result.is_error is True
        text = "\n".join(getattr(item, "text", "") for item in result.content)
        assert expected in text
        assert "Traceback" not in text
        assert "Exception(" not in text
