"""Research pipeline: query matrix, deterministic ranking and related articles.

One run queries the server's ``search_gothenburg`` tool for both spellings
("Göteborg" and "Gothenburg"), both languages (sv, en) and both sources
(rise, ai_sweden): 8 calls. Hits are deduplicated by URL and ranked with the
documented deterministic criteria below. The top hits are enriched with
``get_document`` (publish date and metadata) and ``find_related``
(upstream find_similar).
"""

from __future__ import annotations

from datetime import datetime, timezone
import math
from typing import Any, Awaitable, Callable, Mapping

from .connection import ToolCallError, call_tool_json

QUERY_TERMS = ("Göteborg", "Gothenburg")
LANGS = ("sv", "en")
SOURCES = ("rise", "ai_sweden")
SOURCE_DISPLAY = {"rise": "RISE", "ai_sweden": "AI Sweden"}
PAGE_TYPE_WEIGHTS = {
    "news": 1.5,
    "project": 1.5,
    "event": 1.0,
    "page": 0.5,
}
DEFAULT_TOP_COUNT = 12
DEFAULT_RELATED_SEEDS = 5
DEFAULT_RELATED_LIMIT = 4
DEFAULT_SEARCH_LIMIT = 25
UPSTREAM_MCP_URL = "https://rise-ai-sweden.jardenberg.org/api/mcp"


def query_matrix() -> list[dict[str, str]]:
    """The fixed 2 spellings × 2 languages × 2 sources search matrix (8 calls)."""
    return [
        {"query": query, "lang": lang, "source": source}
        for query in QUERY_TERMS
        for lang in LANGS
        for source in SOURCES
    ]


def matrix_key(entry: Mapping[str, str]) -> str:
    return f"{entry['query']}/{entry['lang']}/{entry['source']}"


def _number(value: Any) -> float | None:
    if isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        if math.isnan(float(value)) or math.isinf(float(value)):
            return None
        return float(value)
    if isinstance(value, str):
        try:
            return float(value)
        except ValueError:
            return None
    return None


def _merge_hit(existing: dict[str, Any], record: Mapping[str, Any], combo: Mapping[str, str]) -> None:
    for field in ("title", "source_name", "source", "lang", "page_type", "published_at", "snippet"):
        value = record.get(field)
        if value not in (None, "") and existing.get(field) in (None, ""):
            existing[field] = value
    score = _number(record.get("score"))
    if score is not None:
        if existing["max_score"] is None or score > existing["max_score"]:
            existing["max_score"] = score
    existing["queries"].add(combo["query"])
    existing["langs"].add(combo["lang"])
    existing["sources"].add(combo["source"])
    existing["combos"].add(matrix_key(combo))


async def collect_search_hits(
    client: Any,
    *,
    search_limit: int = DEFAULT_SEARCH_LIMIT,
    sleep: Callable[[float], Awaitable[None]],
) -> tuple[dict[str, dict[str, Any]], list[dict[str, Any]]]:
    """Run the full query matrix and deduplicate hits by URL.

    Returns ``(hits_by_url, search_summary)``. Identical input produces the
    same dict regardless of upstream result ordering because hits are keyed by
    URL and sets are sorted only at ranking time.
    """
    hits: dict[str, dict[str, Any]] = {}
    summary: list[dict[str, Any]] = []
    for combo in query_matrix():
        payload = await call_tool_json(
            client,
            "search_gothenburg",
            {
                "query": combo["query"],
                "lang": combo["lang"],
                "source": combo["source"],
                "limit": search_limit,
            },
            sleep=sleep,
        )
        results = payload.get("results") or []
        if not isinstance(results, list):
            raise ToolCallError("search_gothenburg returned unexpected results payload.")
        summary.append(
            {
                "query": combo["query"],
                "lang": combo["lang"],
                "source": combo["source"],
                "count": len(results),
            }
        )
        for record in results:
            if not isinstance(record, Mapping):
                continue
            url = str(record.get("url") or "").strip()
            if not url:
                continue
            existing = hits.get(url)
            if existing is None:
                existing = {
                    "title": "",
                    "url": url,
                    "source": None,
                    "source_name": None,
                    "lang": None,
                    "page_type": None,
                    "published_at": None,
                    "snippet": None,
                    "max_score": None,
                    "queries": set(),
                    "langs": set(),
                    "sources": set(),
                    "combos": set(),
                }
                hits[url] = existing
            _merge_hit(existing, record, combo)
    return hits, summary


def importance_score(hit: Mapping[str, Any]) -> tuple[float, dict[str, Any]]:
    """Deterministic importance score and its explainable components.

    Criteria (all documented in the generated report):
    - +3.0 per distinct search spelling (Göteborg / Gothenburg) that returned the hit
    - +1.0 per search matrix combination (spelling × lang × source) that returned it
    - +2.0 when the hit was returned in both languages
    - +2.0 when the title mentions Göteborg or Gothenburg
    - page type weight: news/project 1.5, event 1.0, page 0.5
    - +2.0 × min(max upstream relevance score, 1.0)
    """
    queries = sorted(hit.get("queries") or [])
    combos = sorted(hit.get("combos") or [])
    langs = sorted(hit.get("langs") or [])
    title = str(hit.get("title") or "")
    title_lower = title.casefold()
    title_match = any(term.casefold() in title_lower for term in QUERY_TERMS)
    page_type = str(hit.get("page_type") or "").lower()
    page_weight = PAGE_TYPE_WEIGHTS.get(page_type, 0.0)
    max_score = max(0.0, min(_number(hit.get("max_score")) or 0.0, 1.0))
    score = (
        3.0 * len(queries)
        + 1.0 * len(combos)
        + (2.0 if len(langs) >= 2 else 0.0)
        + (2.0 if title_match else 0.0)
        + page_weight
        + 2.0 * max_score
    )
    score = round(score, 3)
    features = {
        "queries": queries,
        "combo_count": len(combos),
        "langs": langs,
        "title_match": title_match,
        "page_type": page_type,
        "page_weight": page_weight,
        "max_score": max_score,
    }
    return score, features


def rank_sort_key(hit: Mapping[str, Any]) -> tuple[Any, ...]:
    return (
        -float(hit.get("importance_score") or 0.0),
        -int(hit.get("combo_count") or 0),
        -float(hit.get("max_score") or 0.0),
        str(hit.get("title") or "").casefold(),
        str(hit.get("url") or ""),
    )


def why_important(hit: Mapping[str, Any]) -> str:
    """Human-readable Swedish explanation derived only from the hit's features."""
    queries = list(hit.get("queries") or [])
    if len(queries) >= 2:
        query_part = "Hittad med både Göteborg och Gothenburg"
    elif queries:
        query_part = f"Hittad med sökordet {queries[0]}"
    else:
        query_part = "Hittad i sökmatrisen"
    parts = [f"{query_part} i {int(hit.get('combo_count') or 0)} av 8 sökkombinationer"]
    langs = list(hit.get("langs") or [])
    if len(langs) >= 2:
        parts.append("träff i både svenska och engelska sökningar")
    elif langs:
        parts.append(f"språk {langs[0]}")
    if hit.get("title_match"):
        parts.append("omnämns i titeln")
    page_type = hit.get("page_type")
    if page_type:
        parts.append(f"sidtyp {page_type}")
    max_score = _number(hit.get("max_score"))
    if max_score is not None:
        parts.append(f"uppströmsrelevans {max_score:.3f}")
    return "; ".join(parts) + "."


def rank_hits(hits: Mapping[str, Mapping[str, Any]] | list[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Rank hits deterministically using importance_score and fixed tie-breakers."""
    items = list(hits.values()) if isinstance(hits, Mapping) else list(hits)
    ranked: list[dict[str, Any]] = []
    for raw in items:
        hit = dict(raw)
        score, features = importance_score(hit)
        hit["importance_score"] = score
        hit["queries"] = features["queries"]
        hit["combo_count"] = features["combo_count"]
        hit["langs"] = features["langs"]
        hit["sources"] = sorted(hit.get("sources") or [])
        hit["title_match"] = features["title_match"]
        hit["max_score"] = features["max_score"]
        hit["title"] = str(hit.get("title") or "")
        hit["url"] = str(hit.get("url") or "")
        hit["source_name"] = hit.get("source_name") or SOURCE_DISPLAY.get(str(hit.get("source") or ""), hit.get("source"))
        hit["why_important"] = why_important(hit)
        ranked.append(hit)
    ranked.sort(key=rank_sort_key)
    return ranked


def select_top(ranked: list[dict[str, Any]], top_count: int) -> list[dict[str, Any]]:
    """Select the top N, guaranteeing at least one hit from each source when available."""
    if top_count <= 0:
        return []
    selected = list(ranked[:top_count])
    if len(ranked) >= top_count + 1 and selected:
        present = {str(item.get("source") or "") for item in selected}
        for source in SOURCES:
            if source in present:
                continue
            candidate = next(
                (item for item in ranked[top_count:] if str(item.get("source") or "") == source),
                None,
            )
            if candidate is not None:
                selected[-1] = candidate
                present.add(source)
    return selected


def _connection_text(seed: Mapping[str, Any], related: Mapping[str, Any]) -> str:
    seed_title = str(seed.get("title") or seed.get("url") or "")
    score = _number(related.get("score"))
    text = f'Relaterad till "{seed_title}" via find_related/find_similar'
    if score is not None:
        text += f" (likhet {score:.4f})"
    snippet = str(related.get("snippet") or "")
    matched_terms = [term for term in QUERY_TERMS if term.casefold() in snippet.casefold()]
    if matched_terms:
        text += f"; utdraget nämner {', '.join(matched_terms)}"
    else:
        snippet_lower = snippet.casefold()
        seed_words = [
            word
            for word in seed_title.casefold().replace("|", " ").split()
            if len(word) >= 5 and word not in ("artikel", "artiklar", "sverige", "sweden")
        ]
        shared = [word for word in seed_words if word in snippet_lower]
        if shared:
            text += f"; delar ämnesord med källartikeln ({shared[0]})"
    return text + "."


async def run_research(
    client: Any,
    *,
    top_count: int = DEFAULT_TOP_COUNT,
    related_seeds: int = DEFAULT_RELATED_SEEDS,
    related_limit: int = DEFAULT_RELATED_LIMIT,
    search_limit: int = DEFAULT_SEARCH_LIMIT,
    sleep: Callable[[float], Awaitable[None]] | None = None,
) -> dict[str, Any]:
    """Run the full research pipeline against our MCP server and return report data."""
    if sleep is None:
        import asyncio

        sleep = asyncio.sleep
    hits, search_summary = await collect_search_hits(client, search_limit=search_limit, sleep=sleep)
    ranked = rank_hits(hits)
    selected = select_top(ranked, top_count)

    enriched: list[dict[str, Any]] = []
    for hit in selected:
        item = dict(hit)
        try:
            document = await call_tool_json(
                client,
                "get_document",
                {"url": item["url"], "include_content": False},
                sleep=sleep,
            )
        except ToolCallError as exc:
            item["enrichment_error"] = str(exc)[:200]
        else:
            for field in ("title", "source", "source_name", "lang", "page_type", "published_at"):
                value = document.get(field)
                if value not in (None, "") and item.get(field) in (None, ""):
                    item[field] = value
            if item.get("source_name") is None and item.get("source") in SOURCE_DISPLAY:
                item["source_name"] = SOURCE_DISPLAY[str(item["source"])]
        item["why_important"] = why_important(item)
        enriched.append(item)

    related_groups: list[dict[str, Any]] = []
    seen_related = {str(item["url"]) for item in enriched}
    for seed in enriched[: max(0, related_seeds)]:
        group: dict[str, Any] = {
            "seed_url": seed["url"],
            "seed_title": seed.get("title") or seed["url"],
            "items": [],
        }
        try:
            payload = await call_tool_json(
                client,
                "find_related",
                {"url": seed["url"], "limit": related_limit},
                sleep=sleep,
            )
        except ToolCallError as exc:
            group["error"] = str(exc)[:200]
        else:
            raw_items = payload.get("results") or []
            if not isinstance(raw_items, list):
                group["error"] = "find_related returned unexpected results payload."
                raw_items = []
            candidates: list[dict[str, Any]] = []
            for raw in raw_items:
                if not isinstance(raw, Mapping):
                    continue
                url = str(raw.get("url") or "").strip()
                if not url or url in seen_related:
                    continue
                seen_related.add(url)
                related = {
                    "title": str(raw.get("title") or ""),
                    "url": url,
                    "source": raw.get("source"),
                    "source_name": raw.get("source_name")
                    or SOURCE_DISPLAY.get(str(raw.get("source") or ""), raw.get("source")),
                    "lang": raw.get("lang"),
                    "page_type": raw.get("page_type"),
                    "published_at": raw.get("published_at"),
                    "score": _number(raw.get("score")),
                    "snippet": raw.get("snippet"),
                }
                related["connection"] = _connection_text(seed, related)
                candidates.append(related)
            candidates.sort(key=lambda item: (-(item.get("score") or 0.0), item["url"]))
            group["items"] = candidates
        related_groups.append(group)

    return {
        "query_terms": list(QUERY_TERMS),
        "langs": list(LANGS),
        "sources": list(SOURCES),
        "search_matrix": query_matrix(),
        "search_summary": search_summary,
        "total_unique_hits": len(hits),
        "ranked": enriched,
        "related_groups": related_groups,
    }


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
