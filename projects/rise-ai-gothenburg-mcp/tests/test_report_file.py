"""Structural validation of the committed generated report."""

from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import urlsplit

REPO_ROOT = Path(__file__).resolve().parents[3]
REPORT_PATH = REPO_ROOT / "docs" / "research" / "rise-ai-sweden-goteborg.md"
SECTIONS = [
    "## Sammanfattning",
    "## Metod och urvalskriterier",
    "## Rangordnad lista",
    "## Relaterade artiklar",
    "## Förbehåll",
]
PAGE_TYPES = {"event", "news", "project", "page"}


def _split_row(line: str) -> list[str]:
    return [cell.strip() for cell in re.split(r"(?<!\\)\|", line)[1:-1]]


def _table_rows(section: str, min_cells: int) -> list[list[str]]:
    rows = []
    for line in section.splitlines():
        if not line.startswith("|"):
            continue
        if re.match(r"^\|\s*[-:]+", line):
            continue
        cells = _split_row(line)
        if cells and cells[0] in {"#", "Titel"}:
            continue
        assert len(cells) >= min_cells, line
        rows.append(cells)
    return rows


def _extract_url(cell: str) -> str:
    match = re.search(r"https?://[^\s<>|]+", cell)
    assert match, f"no URL in {cell!r}"
    return match.group(0)


def _assert_source_host(url: str):
    host = (urlsplit(url).hostname or "").lower()
    assert (
        host in {"ri.se", "ai.se"}
        or host.endswith(".ri.se")
        or host.endswith(".ai.se")
    ), url


def test_committed_report_sections_and_header():
    assert REPORT_PATH.is_file(), f"missing report: {REPORT_PATH}"
    text = REPORT_PATH.read_text(encoding="utf-8")
    assert text.startswith("# ")
    first_line = text.splitlines()[0]
    assert "Göteborg" in first_line and "RISE" in first_line and "AI Sweden" in first_line
    assert re.search(
        r"Genererad av `projects/rise-ai-gothenburg-mcp`, kördatum `\d{4}-\d{2}-\d{2}T[0-9:+.-]+`",
        text,
    )
    positions = [text.index(section) for section in SECTIONS]
    assert positions == sorted(positions)
    assert "Closes #" not in text
    assert "TODO" not in text
    assert "example.invalid" not in text


def test_ranked_list_has_at_least_ten_verifiable_articles_from_both_sources():
    text = REPORT_PATH.read_text(encoding="utf-8")
    ranked = text.split("## Rangordnad lista", 1)[1].split("## Relaterade artiklar", 1)[0]
    rows = _table_rows(ranked, 7)
    assert len(rows) >= 10
    sources = []
    urls = set()
    for index, cells in enumerate(rows, start=1):
        rank, title, source, page_type, published, url_cell, why = cells[:7]
        assert int(rank) == index
        assert title
        assert source in {"RISE", "AI Sweden"}
        assert page_type in PAGE_TYPES
        assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", published), published
        url = _extract_url(url_cell)
        assert url.startswith("https://")
        _assert_source_host(url)
        assert url not in urls, f"duplicate URL in ranked list: {url}"
        urls.add(url)
        assert len(why) >= 10
        sources.append(source)
    assert "RISE" in sources
    assert "AI Sweden" in sources


def test_related_articles_have_connection_and_url():
    text = REPORT_PATH.read_text(encoding="utf-8")
    related = text.split("## Relaterade artiklar", 1)[1].split("## Förbehåll", 1)[0]
    rows = _table_rows(related, 5)
    assert len(rows) >= 1, "expected at least one related article"
    for cells in rows:
        title, url_cell, source, page_type, connection = cells[:5]
        assert title
        assert source in {"RISE", "AI Sweden"}
        assert page_type in PAGE_TYPES
        url = _extract_url(url_cell)
        assert url.startswith("https://")
        _assert_source_host(url)
        assert "Relaterad till" in connection
        plain = connection.replace("\\_", "_").replace("\\#", "#")
        assert "find_similar" in plain


def test_disclaimers_cite_upstream_and_attribution():
    text = REPORT_PATH.read_text(encoding="utf-8")
    disclaimers = text.split("## Förbehåll", 1)[1]
    assert "Innehållet tillhör RISE och AI Sweden" in disclaimers
    assert "titel, källa och URL" in disclaimers
    assert "inte redigeras för hand" in disclaimers
    method = text.split("## Metod och urvalskriterier", 1)[1].split("## Rangordnad lista", 1)[0]
    assert "Göteborg" in method and "Gothenburg" in method
    assert "balansregel" in method.lower()
