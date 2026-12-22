"""Local fakes for client tests (no network, no subprocess)."""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from typing import Any

from server.records import normalize_document, normalize_record
from tests.stub_upstream import FixtureUpstream

FIXTURE = Path(__file__).resolve().parent / "fixtures" / "upstream_responses.json"


class FakeResult:
    def __init__(self, payload: dict[str, Any] | None = None, *, error: str | None = None) -> None:
        if error is not None:
            self.is_error = True
            self.structured_content = None
            self.content = [SimpleNamespace(text=error)]
        else:
            self.is_error = False
            self.structured_content = payload
            self.content = []


class FakeMCPClient:
    """Simulates our MCP server's tools with normalised records; records every call."""

    def __init__(self, *, reverse_results: bool = False, fail_get_document: bool = False) -> None:
        self.fixture = FixtureUpstream.from_file(FIXTURE)
        self.calls: list[tuple[str, dict[str, Any]]] = []
        self.reverse_results = reverse_results
        self.fail_get_document = fail_get_document

    async def call_tool(self, name: str, arguments: dict[str, Any]) -> FakeResult:
        args = dict(arguments or {})
        self.calls.append((name, args))
        if name == "search_gothenburg":
            payload = self.fixture.search(
                args["query"],
                source=args.get("source"),
                lang=args.get("lang"),
                page_type=args.get("page_type"),
                limit=args.get("limit", 20),
            )
            results = [normalize_record(item) for item in payload["results"]]
            if self.reverse_results:
                results = list(reversed(results))
            return FakeResult({"query": args["query"], "count": len(results), "results": results})
        if name == "find_related":
            if args.get("url"):
                payload = self.fixture.find_similar(
                    args["url"], limit=args.get("limit", 10), source=args.get("source"), lang=args.get("lang")
                )
                mode = "similar"
                seed_url = args["url"]
                term = None
            else:
                payload = self.fixture.find_mentions(
                    args["term"], limit=args.get("limit", 25), source=args.get("source"), lang=args.get("lang")
                )
                mode = "mentions"
                seed_url = None
                term = args["term"]
            results = [normalize_record(item) for item in payload["results"]]
            if self.reverse_results:
                results = list(reversed(results))
            return FakeResult(
                {"mode": mode, "seed_url": seed_url, "term": term, "count": len(results), "results": results}
            )
        if name == "get_document":
            if self.fail_get_document:
                return FakeResult(error="Upstream MCP timed out after 15 s calling get_document.")
            payload = self.fixture.get_document(args["url"])
            record = normalize_document(payload)
            if args.get("include_content") is False:
                record.pop("content", None)
            return FakeResult(record)
        return FakeResult(error=f"Tool {name} not found")


class SequenceClient:
    """Returns a fixed sequence of FakeResults and records calls."""

    def __init__(self, results: list[FakeResult]) -> None:
        self.results = list(results)
        self.calls: list[tuple[str, dict[str, Any]]] = []

    async def call_tool(self, name: str, arguments: dict[str, Any]) -> FakeResult:
        self.calls.append((name, dict(arguments or {})))
        if not self.results:
            raise AssertionError("SequenceClient ran out of responses")
        return self.results.pop(0)
