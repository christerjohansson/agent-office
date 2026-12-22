"""Our stdio MCP server exposing three Gothenburg tools backed by upstream.

Run with::

    python -m rise_gbg_mcp.server

Every tool returns a JSON string. Errors are returned as
``{"error": {"type": ..., "message": ...}}`` instead of raising, so callers
never receive a crash or fabricated data. Upstream text is treated strictly as
data.
"""

from __future__ import annotations

import json
from typing import Any

from mcp.server.fastmcp import FastMCP

from . import upstream

ALLOWED_SOURCES = ("all", "rise", "ai_sweden")
ALLOWED_LANGS = ("all", "sv", "en")
MAX_SEARCH_LIMIT = 50
MAX_RELATED_LIMIT = 10
SEARCH_TERMS = ("Göteborg", "Gothenburg")
SOURCE_NAMES = {"rise": "RISE", "ai_sweden": "AI Sweden"}

mcp = FastMCP(
    "rise-gothenburg-mcp",
    instructions=(
        "Söker och rangordnar innehåll om Göteborg/Gothenburg från RISE och "
        "AI Sweden via den publika MCP-servern. Verktyg: search_gothenburg, "
        "find_related, get_document. Allt innehåll tillhör RISE/AI Sweden; "
        "citera alltid titel, källa och URL."
    ),
)


def _dumps(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False)


def _error(error_type: str, message: str) -> dict:
    return {"error": {"type": error_type, "message": message}}


def _upstream_error(exc: Exception) -> dict:
    if isinstance(exc, upstream.UpstreamError):
        return _error(exc.type, exc.message)
    return _error("upstream_error", f"Unexpected upstream failure: {type(exc).__name__}")


def _validate_search(source: Any, lang: Any, limit: Any) -> dict | None:
    if source not in ALLOWED_SOURCES:
        return _error(
            "invalid_input",
            f"source must be one of {', '.join(ALLOWED_SOURCES)}",
        )
    if lang not in ALLOWED_LANGS:
        return _error(
            "invalid_input",
            f"lang must be one of {', '.join(ALLOWED_LANGS)}",
        )
    if isinstance(limit, bool) or not isinstance(limit, int) or not (1 <= limit <= MAX_SEARCH_LIMIT):
        return _error(
            "invalid_input",
            f"limit must be an integer between 1 and {MAX_SEARCH_LIMIT}",
        )
    return None


def _validate_url(url: Any) -> dict | None:
    if not isinstance(url, str) or not url.strip():
        return _error("invalid_input", "url is required")
    cleaned = url.strip()
    if not (cleaned.startswith("https://") or cleaned.startswith("http://")):
        return _error("invalid_input", "url must be an http(s) URL")
    return None


def _validate_related_limit(limit: Any) -> dict | None:
    if isinstance(limit, bool) or not isinstance(limit, int) or not (1 <= limit <= MAX_RELATED_LIMIT):
        return _error(
            "invalid_input",
            f"limit must be an integer between 1 and {MAX_RELATED_LIMIT}",
        )
    return None


def _clean_text(value: Any) -> str:
    return value if isinstance(value, str) else ""


def _clean_source(value: Any) -> str | None:
    return value if value in SOURCE_NAMES else None


def _article_from_search(item: Any, matched_term: str) -> dict | None:
    if not isinstance(item, dict):
        return None
    url = _clean_text(item.get("url"))
    title = _clean_text(item.get("title"))
    source = _clean_source(item.get("source"))
    if not url or not title or source is None:
        return None
    page_type = _clean_text(item.get("pageType")) or None
    score = item.get("score")
    return {
        "title": title,
        "url": url,
        "source": source,
        "source_name": _clean_text(item.get("sourceName")) or SOURCE_NAMES[source],
        "page_type": page_type,
        "published": item.get("publishedAt"),
        "summary": _clean_text(item.get("snippet")) or _clean_text(item.get("summary")),
        "language": item.get("lang"),
        "matched_terms": [matched_term],
        "relevance": {
            "score": score,
            "arms": item.get("arms"),
            "fetched_at": item.get("fetchedAt"),
        },
    }


async def search_gothenburg_impl(
    source: str = "all", lang: str = "all", limit: int = 20
) -> list[dict] | dict:
    validation = _validate_search(source, lang, limit)
    if validation is not None:
        return validation

    merged: dict[str, dict] = {}
    for term in SEARCH_TERMS:
        arguments: dict[str, Any] = {"query": term, "limit": limit}
        if source != "all":
            arguments["source"] = source
        if lang != "all":
            arguments["lang"] = lang
        try:
            payload = await upstream.call_upstream_tool("search_swedish_ai", arguments)
        except Exception as exc:  # noqa: BLE001 - always structured
            return _upstream_error(exc)
        results = payload.get("results")
        if not isinstance(results, list):
            return _error(
                "invalid_response",
                "Upstream search response did not contain a results array",
            )
        for item in results:
            article = _article_from_search(item, term)
            if article is None:
                continue
            url = article["url"]
            existing = merged.get(url)
            if existing is None:
                merged[url] = article
            elif term not in existing["matched_terms"]:
                existing["matched_terms"].append(term)
    return list(merged.values())


async def find_related_impl(url: str, limit: int = 5) -> list[dict] | dict:
    url_validation = _validate_url(url)
    if url_validation is not None:
        return url_validation
    limit_validation = _validate_related_limit(limit)
    if limit_validation is not None:
        return limit_validation
    cleaned_url = url.strip()
    try:
        payload = await upstream.call_upstream_tool(
            "find_similar", {"url": cleaned_url, "limit": limit}
        )
    except Exception as exc:  # noqa: BLE001
        return _upstream_error(exc)
    results = payload.get("results")
    if not isinstance(results, list):
        return _error(
            "invalid_response",
            "Upstream find_similar response did not contain a results array",
        )
    related: list[dict] = []
    for item in results:
        if not isinstance(item, dict):
            continue
        rel_url = _clean_text(item.get("url"))
        title = _clean_text(item.get("title"))
        source = _clean_source(item.get("source"))
        if not rel_url or not title or source is None:
            continue
        score = item.get("score")
        related.append(
            {
                "title": title,
                "url": rel_url,
                "source": source,
                "source_name": _clean_text(item.get("sourceName")) or SOURCE_NAMES[source],
                "page_type": _clean_text(item.get("pageType")) or None,
                "published": item.get("publishedAt"),
                "summary": _clean_text(item.get("snippet")) or _clean_text(item.get("summary")),
                "language": item.get("lang"),
                "relevance": {"score": score, "fetched_at": item.get("fetchedAt")},
                "relation": {
                    "type": "similar",
                    "score": score,
                    "seed_url": cleaned_url,
                    "fetched_at": item.get("fetchedAt"),
                },
            }
        )
    return related


async def get_document_impl(url: str) -> dict:
    url_validation = _validate_url(url)
    if url_validation is not None:
        return url_validation
    cleaned_url = url.strip()
    try:
        payload = await upstream.call_upstream_tool("get_document", {"url": cleaned_url})
    except Exception as exc:  # noqa: BLE001
        return _upstream_error(exc)
    source = _clean_source(payload.get("source"))
    return {
        "title": _clean_text(payload.get("title")),
        "url": _clean_text(payload.get("url")) or cleaned_url,
        "source": source or "unknown",
        "source_name": _clean_text(payload.get("sourceName")) or SOURCE_NAMES.get(source, ""),
        "page_type": _clean_text(payload.get("pageType")) or None,
        "published": payload.get("publishedAt"),
        "content": _clean_text(payload.get("content")),
        "metadata": {
            "language": payload.get("lang"),
            "published_at_source": payload.get("publishedAtSource"),
            "content_type": payload.get("contentType"),
            "fetched_at": payload.get("fetchedAt"),
            "truncated": payload.get("truncated"),
            "bytes_replaced_at": payload.get("bytesReplacedAt"),
            "content_note": payload.get("contentNote"),
            "extraction_method": payload.get("extractionMethod"),
        },
    }


@mcp.tool()
async def search_gothenburg(source: str = "all", lang: str = "all", limit: int = 20) -> str:
    """Search RISE and AI Sweden for Gothenburg articles (sv + en, both terms).

    Returns a JSON array of articles with title, url, source, page_type,
    published, summary and relevance metadata, or a structured JSON error.
    """
    return _dumps(await search_gothenburg_impl(source=source, lang=lang, limit=limit))


@mcp.tool()
async def find_related(url: str, limit: int = 5) -> str:
    """Find articles similar to an upstream-known URL (wraps find_similar).

    Returns a JSON array of related articles including relation metadata, or a
    structured JSON error.
    """
    return _dumps(await find_related_impl(url=url, limit=limit))


@mcp.tool()
async def get_document(url: str) -> str:
    """Fetch one upstream document by URL (wraps get_document).

    Returns a JSON object with title, url, source, page_type, published,
    content and metadata, or a structured JSON error.
    """
    return _dumps(await get_document_impl(url=url))


def main() -> None:
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
