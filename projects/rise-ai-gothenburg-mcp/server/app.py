"""MCP tool definitions for the RISE/AI Sweden Gothenburg server.

Three tools are exposed over Streamable HTTP:
- search_gothenburg: search upstream for Göteborg/Gothenburg with filters
- find_related: related articles for a URL (upstream find_similar) or a term
  (upstream find_mentions)
- get_document: fetch one document (metadata + content) by URL

Every tool delegates to the public upstream MCP. No local index, embeddings or
crawling exists here.
"""

from __future__ import annotations

from contextlib import asynccontextmanager
from dataclasses import dataclass
from typing import Annotated, Any, AsyncIterator, Literal, Mapping

from pydantic import Field
from mcp.server.mcpserver import Context, MCPServer
from mcp.server.mcpserver.exceptions import ToolError

from . import SERVER_NAME, SERVER_VERSION
from .config import UpstreamConfig
from .records import normalize_document, normalize_record
from .upstream import UpstreamError, UpstreamMCPClient


@dataclass
class AppState:
    upstream: Any


def _compact(arguments: Mapping[str, Any]) -> dict[str, Any]:
    return {key: value for key, value in arguments.items() if value is not None}


async def _upstream_call(ctx: Context, tool_name: str, arguments: Mapping[str, Any]) -> dict[str, Any]:
    state = ctx.request_context.lifespan_context
    upstream = state.upstream if isinstance(state, AppState) else state["upstream"]
    try:
        return await upstream.call_tool(tool_name, dict(arguments))
    except UpstreamError as exc:
        raise ToolError(str(exc)) from None


def create_server(upstream: Any | None = None, config: UpstreamConfig | None = None) -> MCPServer:
    """Build the MCP server.

    ``upstream`` can be injected in tests (any object with an async
    ``call_tool(name, arguments)`` method). In production the server opens a
    persistent UpstreamMCPClient in its lifespan.
    """

    @asynccontextmanager
    async def lifespan(_server: MCPServer) -> AsyncIterator[AppState]:
        if upstream is not None:
            yield AppState(upstream=upstream)
            return
        client = UpstreamMCPClient(config or UpstreamConfig.from_env())
        await client.start()
        try:
            yield AppState(upstream=client)
        finally:
            await client.aclose()

    mcp = MCPServer(
        name=SERVER_NAME,
        title="RISE/AI Sweden Gothenburg MCP",
        description=(
            "Search and explore RISE and AI Sweden articles about Göteborg/Gothenburg. "
            "Sole data source: the public RISE/AI Sweden MCP."
        ),
        instructions=(
            "Use search_gothenburg to find articles about Göteborg/Gothenburg, "
            "find_related for similar or mention-based related articles, and "
            "get_document to fetch one document by URL. All responses are JSON records "
            "with title, url, source, page_type, lang and relevance (score)."
        ),
        version=SERVER_VERSION,
        lifespan=lifespan,
    )

    @mcp.tool()
    async def search_gothenburg(
        ctx: Context,
        query: Annotated[
            str,
            Field(
                min_length=2,
                max_length=500,
                description="Search phrase; use 'Göteborg' or 'Gothenburg' to cover both spellings.",
            ),
        ] = "Göteborg",
        source: Annotated[
            Literal["rise", "ai_sweden"] | None,
            Field(description="Restrict to one source (rise or ai_sweden)."),
        ] = None,
        lang: Annotated[
            Literal["sv", "en"] | None,
            Field(description="Restrict by language (sv or en)."),
        ] = None,
        page_type: Annotated[
            Literal["event", "news", "project", "page"] | None,
            Field(description="Restrict by page type."),
        ] = None,
        limit: Annotated[
            int,
            Field(ge=1, le=50, description="Maximum number of results (1-50)."),
        ] = 20,
    ) -> dict[str, Any]:
        """Search RISE/AI Sweden for Göteborg/Gothenburg articles.

        Wraps the upstream search_swedish_ai tool and returns normalised JSON
        records with title, url, source, source_name, lang, page_type,
        published_at (when upstream provides it), score, snippet and fetched_at.
        """
        args = _compact(
            {
                "query": query.strip(),
                "source": source,
                "lang": lang,
                "page_type": page_type,
                "limit": limit,
            }
        )
        if not args.get("query"):
            raise ToolError("query must not be empty")
        payload = await _upstream_call(ctx, "search_swedish_ai", args)
        raw_results = payload.get("results") or []
        if not isinstance(raw_results, list):
            raise ToolError("Upstream search returned an unexpected payload.")
        results = [normalize_record(item) for item in raw_results if isinstance(item, Mapping)]
        return {
            "query": query,
            "source": source,
            "lang": lang,
            "page_type": page_type,
            "count": len(results),
            "results": results,
        }

    @mcp.tool()
    async def find_related(
        ctx: Context,
        url: Annotated[
            str | None,
            Field(
                max_length=2000,
                description="URL previously returned by search_gothenburg; uses upstream find_similar.",
            ),
        ] = None,
        term: Annotated[
            str | None,
            Field(
                min_length=1,
                max_length=200,
                description="Term to find mentions of instead of a URL; uses upstream find_mentions.",
            ),
        ] = None,
        source: Annotated[
            Literal["rise", "ai_sweden"] | None,
            Field(description="Restrict related results to one source."),
        ] = None,
        lang: Annotated[
            Literal["sv", "en"] | None,
            Field(description="Restrict related results by language."),
        ] = None,
        limit: Annotated[
            int,
            Field(ge=1, le=25, description="Maximum number of related results (1-25)."),
        ] = 5,
    ) -> dict[str, Any]:
        """Find articles related to a hit URL (or mentioning a term).

        With ``url`` this wraps upstream ``find_similar``; with ``term`` it wraps
        upstream ``find_mentions``. Returns normalised JSON records including
        title, url, source, page_type, lang and relevance score.
        """
        url_clean = url.strip() if isinstance(url, str) else ""
        term_clean = term.strip() if isinstance(term, str) else ""
        if url_clean:
            args = _compact({"url": url_clean, "source": source, "lang": lang, "limit": limit})
            payload = await _upstream_call(ctx, "find_similar", args)
            mode = "similar"
            seed_url: str | None = url_clean
            search_term: str | None = None
        elif term_clean:
            args = _compact({"term": term_clean, "source": source, "lang": lang, "limit": limit})
            payload = await _upstream_call(ctx, "find_mentions", args)
            mode = "mentions"
            seed_url = None
            search_term = term_clean
        else:
            raise ToolError("Provide either url or term.")
        raw_results = payload.get("results") or []
        if not isinstance(raw_results, list):
            raise ToolError("Upstream related search returned an unexpected payload.")
        results = [normalize_record(item) for item in raw_results if isinstance(item, Mapping)]
        return {
            "mode": mode,
            "seed_url": seed_url,
            "term": search_term,
            "count": len(results),
            "results": results,
        }

    @mcp.tool()
    async def get_document(
        ctx: Context,
        url: Annotated[str, Field(min_length=1, max_length=2000, description="Document URL from a search hit.")],
        include_content: Annotated[
            bool,
            Field(description="Set to false to fetch only metadata (skips the full markdown body)."),
        ] = True,
    ) -> dict[str, Any]:
        """Fetch one indexed document (metadata and, optionally, full content).

        Wraps upstream ``get_document`` and returns a normalised JSON record with
        title, url, source, source_name, lang, page_type, published_at, score,
        fetched_at and content (unless include_content is false).
        """
        url_clean = url.strip()
        if not url_clean.startswith(("http://", "https://")):
            raise ToolError("url must be an http:// or https:// URL")
        payload = await _upstream_call(ctx, "get_document", {"url": url_clean})
        record = normalize_document(payload)
        if not include_content:
            record.pop("content", None)
        return record

    return mcp
