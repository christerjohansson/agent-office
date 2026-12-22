"""MCP client CLI: spawn our stdio server, rank Gothenburg articles, write report.

Run from the repo root (project venv):

    PYTHONPATH=projects/rise-ai-gothenburg-mcp \
      projects/rise-ai-gothenburg-mcp/.venv/bin/python -m rise_gbg_mcp.client

The client connects to OUR server over stdio (never directly to the upstream
public MCP), calls search_gothenburg, enriches dates via get_document, ranks
deterministically, calls find_related on the top 3 and writes the Markdown
report (default: docs/research/rise-ai-sweden-goteborg.md).
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from mcp import ClientSession
from mcp.client.stdio import StdioServerParameters, stdio_client

from . import ranking, report

DEFAULT_OUTPUT = "docs/research/rise-ai-sweden-goteborg.md"
SEARCH_LIMIT = 50
TOP_N = 10
MAX_DOCUMENT_FETCHES = 30
RELATED_SEEDS = 3
RELATED_LIMIT = 5
UPSTREAM_CALL_BUDGET = 40


class PipelineError(Exception):
    def __init__(self, error_type: str, message: str):
        super().__init__(message)
        self.type = error_type
        self.message = message

    def as_dict(self) -> dict:
        return {"error": {"type": self.type, "message": self.message}}


def _server_env() -> dict[str, str]:
    env = os.environ.copy()
    package_root = str(Path(__file__).resolve().parent.parent)
    existing = env.get("PYTHONPATH")
    env["PYTHONPATH"] = (
        package_root + os.pathsep + existing if existing else package_root
    )
    return env


async def _call_tool(session: ClientSession, name: str, arguments: dict[str, Any]) -> Any:
    try:
        result = await session.call_tool(name, arguments=arguments)
    except Exception as exc:  # noqa: BLE001 - structured client error
        raise PipelineError(
            "mcp_call_failed",
            f"Calling {name} on our MCP server failed: {type(exc).__name__}",
        ) from exc
    text_parts = []
    for content in getattr(result, "content", []) or []:
        text = getattr(content, "text", None)
        if isinstance(text, str):
            text_parts.append(text)
    raw = "\n".join(text_parts).strip()
    try:
        payload = json.loads(raw)
    except json.JSONDecodeError as exc:
        raise PipelineError(
            "invalid_tool_response", f"Tool {name} returned non-JSON content"
        ) from exc
    if isinstance(payload, dict) and "error" in payload:
        err = payload["error"]
        if isinstance(err, dict):
            raise PipelineError(
                str(err.get("type", "upstream_error")),
                str(err.get("message", "Upstream error")),
            )
        raise PipelineError("upstream_error", str(err))
    if getattr(result, "isError", False):
        raise PipelineError("tool_error", f"Tool {name} returned an error")
    return payload


async def collect_report_data(
    session: ClientSession, run_at: datetime | None = None
) -> dict:
    """Run the full client pipeline against an initialized MCP session."""
    generated_at = run_at or datetime.now(timezone.utc)
    if generated_at.tzinfo is None:
        generated_at = generated_at.replace(tzinfo=timezone.utc)
    run_date = generated_at.date()

    search_payload = await _call_tool(
        session,
        "search_gothenburg",
        {"source": "all", "lang": "all", "limit": SEARCH_LIMIT},
    )
    if not isinstance(search_payload, list):
        raise PipelineError(
            "invalid_tool_response", "search_gothenburg did not return an array"
        )
    articles = [
        item
        for item in search_payload
        if isinstance(item, dict) and item.get("url") and item.get("title")
    ]
    if not articles:
        raise PipelineError(
            "no_articles", "search_gothenburg returned no Gothenburg articles"
        )

    initial_ranked = ranking.rank_articles(articles, run_date)

    # Enrich selected candidates with published dates from get_document. The
    # upstream search tool does not return dates, so undated candidates are
    # skipped: the initial top 10 are tried first, then the next ranked
    # candidates with a verifiable date fill the slots (news/events first,
    # since they reliably carry publication metadata). Bounded by
    # MAX_DOCUMENT_FETCHES.
    top_initial = ranking.select_balanced(initial_ranked, limit=TOP_N)
    selected_urls = {article["url"] for article in top_initial}
    enriched: list[dict] = []
    cache: dict[str, dict | None] = {}
    document_fetches = 0

    async def fetch_document(url: str) -> dict | None:
        nonlocal document_fetches
        if url in cache:
            return cache[url]
        if document_fetches >= MAX_DOCUMENT_FETCHES:
            return None
        document = await _call_tool(session, "get_document", {"url": url})
        document_fetches += 1
        if not isinstance(document, dict):
            raise PipelineError(
                "invalid_tool_response", "get_document did not return an object"
            )
        cache[url] = document
        return document

    async def include_if_dated(article: dict) -> bool:
        document = await fetch_document(article["url"])
        if document is None or not document.get("published"):
            return False
        updated = dict(article)
        updated["published"] = document["published"]
        if not updated.get("page_type") and document.get("page_type"):
            updated["page_type"] = document["page_type"]
        enriched.append(updated)
        return True

    for article in top_initial:
        if document_fetches >= MAX_DOCUMENT_FETCHES:
            break
        await include_if_dated(article)

    remaining = [article for article in initial_ranked if article["url"] not in selected_urls]
    preferred = [a for a in remaining if a.get("page_type") in ("news", "event")]
    other = [a for a in remaining if a.get("page_type") not in ("news", "event")]
    for article in preferred + other:
        if len(enriched) >= TOP_N or document_fetches >= MAX_DOCUMENT_FETCHES:
            break
        await include_if_dated(article)

    if len(enriched) < TOP_N:
        raise PipelineError(
            "insufficient_articles",
            f"Only {len(enriched)} verifiable dated Gothenburg articles found; "
            f"at least {TOP_N} required",
        )

    # Source balance after date filtering: if all selected are from one source
    # while the other source has search hits, add its best dated candidate.
    sources = {item.get("source") for item in enriched}
    if len(sources) == 1 and document_fetches < MAX_DOCUMENT_FETCHES:
        available_sources = {article.get("source") for article in initial_ranked}
        missing_sources = available_sources - sources
        chosen_urls = {item["url"] for item in enriched}
        candidates = [
            a for a in initial_ranked
            if a.get("source") in missing_sources and a["url"] not in chosen_urls
        ]
        news_first = [a for a in candidates if a.get("page_type") in ("news", "event")]
        rest = [a for a in candidates if a.get("page_type") not in ("news", "event")]
        for article in news_first + rest:
            if document_fetches >= MAX_DOCUMENT_FETCHES:
                break
            if await include_if_dated(article):
                break

    final_ranked = ranking.rank_articles(enriched, run_date)
    final_ranked = ranking.select_balanced(final_ranked, limit=TOP_N)

    ranked_urls = {article.get("url") for article in final_ranked}
    related: list[dict] = []
    seen_related: set[str] = set()
    seeds = final_ranked[:RELATED_SEEDS]
    for seed in seeds:
        related_payload = await _call_tool(
            session,
            "find_related",
            {"url": seed["url"], "limit": RELATED_LIMIT},
        )
        if not isinstance(related_payload, list):
            raise PipelineError(
                "invalid_tool_response", "find_related did not return an array"
            )
        for item in related_payload:
            if not isinstance(item, dict):
                continue
            url = item.get("url")
            if not url or not item.get("title"):
                continue
            if url in ranked_urls or url in seen_related:
                continue
            seen_related.add(url)
            entry = dict(item)
            entry["seed_title"] = seed["title"]
            entry["seed_url"] = seed["url"]
            related.append(entry)

    return {
        "generated_at": generated_at.isoformat(timespec="seconds"),
        "run_date": run_date.isoformat(),
        "search_terms": list(ranking.SEARCH_TERMS),
        "articles": final_ranked,
        "related": related,
        "upstream_calls": 2 + document_fetches + len(seeds),
        "upstream_call_budget": UPSTREAM_CALL_BUDGET,
    }


def _find_pipeline_error(exc: BaseException) -> PipelineError | None:
    if isinstance(exc, PipelineError):
        return exc
    for sub in getattr(exc, "exceptions", ()) or ():
        if isinstance(sub, BaseException):
            found = _find_pipeline_error(sub)
            if found is not None:
                return found
    return None


async def generate_report(
    output_path: str | Path = DEFAULT_OUTPUT,
    run_at: datetime | None = None,
) -> dict:
    """Spawn our stdio MCP server, run the pipeline and write the report."""
    parameters = StdioServerParameters(
        command=sys.executable,
        args=["-m", "rise_gbg_mcp.server"],
        env=_server_env(),
    )
    try:
        async with stdio_client(parameters) as (read_stream, write_stream):
            async with ClientSession(read_stream, write_stream) as session:
                await session.initialize()
                data = await collect_report_data(session, run_at=run_at)
    except PipelineError:
        raise
    except BaseExceptionGroup as group:
        pipeline_error = _find_pipeline_error(group)
        if pipeline_error is not None:
            raise pipeline_error from group
        raise PipelineError(
            "server_start_failed",
            f"Could not run the MCP server pipeline: {type(group).__name__}",
        ) from group
    except Exception as exc:  # noqa: BLE001 - structured client error
        raise PipelineError(
            "server_start_failed",
            f"Could not run the MCP server pipeline: {type(exc).__name__}",
        ) from exc

    markdown = report.render_report(data)
    path = Path(output_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="\n") as handle:
        handle.write(markdown)
    return data


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="rise_gbg_mcp.client",
        description=(
            "Anslut till vår lokala MCP-server över stdio och skriv en "
            "Markdown-rapport om RISE/AI Sweden-artiklar om Göteborg."
        ),
    )
    parser.add_argument(
        "--output",
        default=DEFAULT_OUTPUT,
        help=f"sökväg till rapportfilen (standard: {DEFAULT_OUTPUT})",
    )
    args = parser.parse_args(argv)
    try:
        data = asyncio.run(generate_report(args.output))
    except PipelineError as exc:
        print(json.dumps(exc.as_dict(), ensure_ascii=False), file=sys.stderr)
        return 1
    except Exception as exc:  # noqa: BLE001 - structured client error
        print(
            json.dumps(
                {"error": {"type": "client_error", "message": type(exc).__name__}},
                ensure_ascii=False,
            ),
            file=sys.stderr,
        )
        return 1
    print(
        f"Rapport skriven till {args.output}: "
        f"{len(data['articles'])} artiklar, {len(data['related'])} relaterade."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
