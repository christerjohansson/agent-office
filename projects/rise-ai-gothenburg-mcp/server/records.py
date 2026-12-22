"""Normalisation of upstream MCP records to a stable snake_case schema.

The public RISE/AI Sweden MCP returns camelCase fields (pageType, sourceName,
publishedAt, fetchedAt). Our tools expose one consistent JSON shape with at
least title, url, source, page_type and lang, plus relevance (score) and
published_at when upstream has it.
"""

from __future__ import annotations

from typing import Any, Mapping

from .config import SOURCE_NAMES


def _first(raw: Mapping[str, Any], *keys: str) -> Any:
    for key in keys:
        if key in raw and raw[key] is not None:
            return raw[key]
    return None


def normalize_record(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Return a JSON-serialisable article record with the stable field names."""
    source = _first(raw, "source")
    source_name = _first(raw, "sourceName", "source_name")
    if not source_name and isinstance(source, str):
        source_name = SOURCE_NAMES.get(source, source)
    score = _first(raw, "score", "rank", "relevance")
    record: dict[str, Any] = {
        "title": str(_first(raw, "title") or ""),
        "url": str(_first(raw, "url") or ""),
        "source": source,
        "source_name": source_name,
        "lang": _first(raw, "lang"),
        "page_type": _first(raw, "pageType", "page_type"),
        "published_at": _first(raw, "publishedAt", "published_at"),
        "score": score,
        "snippet": _first(raw, "snippet"),
        "fetched_at": _first(raw, "fetchedAt", "fetched_at"),
    }
    published_source = _first(raw, "publishedAtSource", "published_at_source")
    if published_source is not None:
        record["published_at_source"] = published_source
    match_mode = _first(raw, "matchMode", "match_mode")
    if match_mode is not None:
        record["match_mode"] = match_mode
    return record


def normalize_document(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Return a normalised document record, including content and content_type."""
    record = normalize_record(raw)
    content_type = _first(raw, "contentType", "content_type")
    if content_type is not None:
        record["content_type"] = content_type
    content = raw.get("content")
    record["content"] = content if isinstance(content, str) else None
    return record
