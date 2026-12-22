"""Fixture-backed stub of the public RISE/AI Sweden upstream MCP.

Used by the HTTP integration test and unit tests. It exposes the same tool
names and camelCase response shapes as the real upstream (verified at build
time: search_swedish_ai, find_similar, find_mentions, get_document, ...) but
reads only local fixture JSON, never the network.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any, Literal

from mcp.server.mcpserver import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

DEFAULT_FIXTURE = Path(__file__).resolve().parent / "fixtures" / "upstream_responses.json"


class FixtureUpstream:
    def __init__(self, documents: list[dict[str, Any]]) -> None:
        self.documents = [dict(doc) for doc in documents]
        self.by_url = {str(doc["url"]): doc for doc in self.documents}

    @classmethod
    def from_file(cls, path: str | Path | None = None) -> "FixtureUpstream":
        fixture_path = Path(path) if path is not None else DEFAULT_FIXTURE
        data = json.loads(fixture_path.read_text(encoding="utf-8"))
        return cls(list(data.get("documents") or []))

    def _public(self, doc: dict[str, Any]) -> dict[str, Any]:
        return {
            key: doc.get(key)
            for key in (
                "url",
                "title",
                "source",
                "sourceName",
                "lang",
                "pageType",
                "score",
                "snippet",
                "fetchedAt",
            )
        }

    def _matches_query(self, doc: dict[str, Any], query: str) -> bool:
        folded = query.casefold()
        return any(str(term).casefold() == folded for term in (doc.get("matches") or []))

    def search(
        self,
        query: str,
        *,
        source: str | None = None,
        lang: str | None = None,
        page_type: str | None = None,
        limit: int = 20,
    ) -> dict[str, Any]:
        matches = []
        for doc in self.documents:
            if not self._matches_query(doc, query):
                continue
            if source is not None and doc.get("source") != source:
                continue
            if lang is not None and doc.get("lang") != lang:
                continue
            if page_type is not None and doc.get("pageType") != page_type:
                continue
            matches.append(doc)
        matches.sort(key=lambda d: (-float(d.get("score") or 0.0), str(d.get("url"))))
        results = [self._public(doc) for doc in matches[: max(0, limit)]]
        return {"query": query, "count": len(results), "results": results}

    def find_similar(
        self,
        url: str,
        *,
        limit: int = 10,
        source: str | None = None,
        lang: str | None = None,
    ) -> dict[str, Any]:
        seed = self.by_url.get(url)
        if seed is None:
            raise ToolError(f"URL not found in fixture index: {url}")
        candidates: list[dict[str, Any]] = []
        for index, related_url in enumerate(seed.get("related") or []):
            doc = self.by_url.get(str(related_url))
            if doc is None:
                continue
            if source is not None and doc.get("source") != source:
                continue
            if lang is not None and doc.get("lang") != lang:
                continue
            item = self._public(doc)
            item["score"] = round(0.72 - 0.07 * index, 4)
            candidates.append(item)
        candidates = candidates[: max(0, limit)]
        return {"seedUrl": url, "count": len(candidates), "results": candidates}

    def find_mentions(
        self,
        term: str,
        *,
        source: str | None = None,
        lang: str | None = None,
        page_type: str | None = None,
        limit: int = 25,
    ) -> dict[str, Any]:
        needle = term.casefold()
        matches = []
        for doc in self.documents:
            haystack = " ".join(
                str(doc.get(key) or "") for key in ("title", "snippet", "content")
            ).casefold()
            if needle not in haystack:
                continue
            if source is not None and doc.get("source") != source:
                continue
            if lang is not None and doc.get("lang") != lang:
                continue
            if page_type is not None and doc.get("pageType") != page_type:
                continue
            matches.append(doc)
        total = len(matches)
        results = []
        for index, doc in enumerate(matches[: max(0, limit)]):
            results.append(
                {
                    "url": doc.get("url"),
                    "title": doc.get("title"),
                    "source": doc.get("source"),
                    "sourceName": doc.get("sourceName"),
                    "lang": doc.get("lang"),
                    "pageType": doc.get("pageType"),
                    "matchMode": "exact",
                    "rank": round(0.09 - 0.001 * index, 4),
                    "snippet": doc.get("snippet"),
                    "fetchedAt": doc.get("fetchedAt"),
                }
            )
        return {"term": term, "total": total, "returned": len(results), "results": results}

    def get_document(self, url: str) -> dict[str, Any]:
        doc = self.by_url.get(url)
        if doc is None:
            raise ToolError(f"Document not found: {url}")
        return {
            "url": doc.get("url"),
            "title": doc.get("title"),
            "lang": doc.get("lang"),
            "pageType": doc.get("pageType"),
            "contentType": doc.get("contentType", "html"),
            "source": doc.get("source"),
            "sourceName": doc.get("sourceName"),
            "publishedAt": doc.get("publishedAt"),
            "publishedAtSource": doc.get("publishedAtSource", "fixture"),
            "fetchedAt": doc.get("fetchedAt"),
            "content": doc.get("content"),
        }

    def list_sources(self) -> dict[str, Any]:
        names = {"rise": "RISE", "ai_sweden": "AI Sweden"}
        counts: dict[str, int] = {}
        for doc in self.documents:
            key = str(doc.get("source"))
            counts[key] = counts.get(key, 0) + 1
        return {
            "sources": [
                {
                    "slug": source,
                    "name": names[source],
                    "documents": counts.get(source, 0),
                }
                for source in ("ai_sweden", "rise")
            ]
        }

    def server_info(self) -> dict[str, Any]:
        return {
            "name": "fixture-upstream",
            "documents": len(self.documents),
            "note": "Local test fixture stub of rise-ai-sweden.jardenberg.org/api/mcp",
        }


def build_stub_server(fixture_path: str | Path | None = None) -> MCPServer:
    upstream = FixtureUpstream.from_file(fixture_path)
    mcp = MCPServer(
        name="fixture-upstream",
        instructions="Fixture-backed stub of the RISE/AI Sweden public MCP for tests.",
        version="0.1.0",
    )

    @mcp.tool()
    def search_swedish_ai(
        query: str,
        source: Literal["rise", "ai_sweden"] | None = None,
        lang: Literal["sv", "en"] | None = None,
        page_type: Literal["event", "news", "project", "page"] | None = None,
        limit: int = 20,
    ) -> dict[str, Any]:
        """Hybrid search across fixture documents."""
        return upstream.search(query, source=source, lang=lang, page_type=page_type, limit=limit)

    @mcp.tool()
    def find_similar(
        url: str,
        limit: int = 10,
        source: Literal["rise", "ai_sweden"] | None = None,
        lang: Literal["sv", "en"] | None = None,
    ) -> dict[str, Any]:
        """Return fixture documents related to a seed URL."""
        return upstream.find_similar(url, limit=limit, source=source, lang=lang)

    @mcp.tool()
    def find_mentions(
        term: str,
        source: Literal["rise", "ai_sweden"] | None = None,
        lang: Literal["sv", "en"] | None = None,
        page_type: Literal["event", "news", "project", "page"] | None = None,
        limit: int = 25,
    ) -> dict[str, Any]:
        """Return fixture documents mentioning a term."""
        return upstream.find_mentions(
            term, source=source, lang=lang, page_type=page_type, limit=limit
        )

    @mcp.tool()
    def get_document(url: str) -> dict[str, Any]:
        """Fetch one fixture document by URL."""
        return upstream.get_document(url)

    @mcp.tool()
    def list_sources() -> dict[str, Any]:
        """List fixture sources."""
        return upstream.list_sources()

    @mcp.tool()
    def server_info() -> dict[str, Any]:
        """Fixture stub identity."""
        return upstream.server_info()

    return mcp


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Fixture-backed stub upstream MCP (Streamable HTTP)")
    parser.add_argument("--fixture", default=str(DEFAULT_FIXTURE))
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, required=True)
    parser.add_argument("--path", default="/mcp")
    args = parser.parse_args(argv)
    server = build_stub_server(args.fixture)
    server.run(
        transport="streamable-http",
        host=args.host,
        port=args.port,
        streamable_http_path=args.path,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
