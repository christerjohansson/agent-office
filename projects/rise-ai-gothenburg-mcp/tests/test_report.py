"""Report rendering tests from fixtures: structure, fields, counts and determinism."""

from __future__ import annotations

import asyncio
import re
from pathlib import Path
from typing import Any

from client.report import render_report
from client.research import run_research
from tests.fakes import FakeMCPClient

FIXTURE = Path(__file__).resolve().parent / "fixtures" / "upstream_responses.json"
RUN_DATE = "2026-01-02T03:04:05Z"
MCP_URL = "http://127.0.0.1:8765/mcp"
COMMAND = f"python client/gothenburg_report.py --mcp-url {MCP_URL} --output docs/research/rise-ai-sweden-goteborg.md"


def _data(reverse_results: bool = False) -> dict[str, Any]:
    async def fake_sleep(seconds: float) -> None:
        return None

    return asyncio.run(
        run_research(
            FakeMCPClient(reverse_results=reverse_results),
            top_count=10,
            related_seeds=3,
            related_limit=2,
            search_limit=10,
            sleep=fake_sleep,
        )
    )


def _report(data: dict[str, Any]) -> str:
    return render_report(data, run_date=RUN_DATE, mcp_url=MCP_URL, command=COMMAND)


def test_report_has_required_structure_and_fields():
    data = _data()
    report = _report(data)
    assert report.startswith("# Viktiga och relaterade RISE/AI Sweden-artiklar om Göteborg\n")
    assert RUN_DATE in report
    assert MCP_URL in report
    for heading in (
        "## Sammanfattning",
        "## Metod och urvalskriterier",
        "## Rangordnade viktiga artiklar",
        "## Relaterade artiklar",
        "## Förbehåll",
    ):
        assert heading in report

    # ≥10 ranked important articles, each with title/source/page type/date/URL/why.
    ranked_section = report.split("## Rangordnade viktiga artiklar", 1)[1].split("## Relaterade artiklar", 1)[0]
    entries = re.findall(r"^### (\d+)\. ", ranked_section, flags=re.MULTILINE)
    assert len(entries) >= 10
    assert len(entries) == len(data["ranked"]) == 10
    assert len(data["ranked"]) >= 10
    for field in ("**Källa:**", "**Sidtyp:**", "**Publicerad:**", "**URL:**", "**Varför viktig:**"):
        assert ranked_section.count(field) >= 10

    # Both sources and both spellings are represented; real fixture titles/urls/dates only.
    assert "RISE" in ranked_section
    assert "AI Sweden" in ranked_section
    assert "Göteborg" in report and "Gothenburg" in report
    fixture = FakeMCPClient().fixture
    fixture_urls = {doc["url"] for doc in fixture.documents}
    fixture_titles = {doc["title"] for doc in fixture.documents}
    for hit in data["ranked"]:
        assert hit["url"] in fixture_urls
        assert hit["title"] in fixture_titles
        assert hit["url"] in report
        assert hit["title"] in report
        assert hit["published_at"]  # enriched via get_document in fixtures
        assert hit["published_at"][:10] in report

    related_section = report.split("## Relaterade artiklar", 1)[1].split("## Förbehåll", 1)[0]
    related_items = [item for group in data["related_groups"] for item in group["items"]]
    assert related_items
    assert related_section.count("**Koppling:**") == len(related_items)
    for item in related_items:
        assert item["url"] in fixture_urls
        assert item["url"] in related_section
        assert item["connection"] in related_section

    # Generated-by footer with command and ISO date.
    footer = report.rsplit("---", 1)[-1]
    assert "Genererad av" in footer
    assert COMMAND in footer
    assert RUN_DATE in footer
    assert f"date={RUN_DATE}" in footer
    assert "inte handskriven" in report


def test_report_is_deterministic_for_identical_fixture_input():
    report_a = _report(_data(reverse_results=False))
    report_b = _report(_data(reverse_results=True))
    assert report_a == report_b
