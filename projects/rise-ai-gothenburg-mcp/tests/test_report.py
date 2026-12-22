"""Pure renderer tests: sections, escaping and the no-fabrication invariant."""

from __future__ import annotations

import re

from rise_gbg_mcp import report

URL_PATTERN = re.compile(r"https?://[^\s<>|\\]+")


def sample_data():
    return {
        "generated_at": "2026-12-22T12:00:00+00:00",
        "articles": [
            {
                "title": "AI-styrd hamn i Göteborg | RISE",
                "url": "https://www.ri.se/sv/projekt/hamn-ai",
                "source": "rise",
                "page_type": "project",
                "published": "2026-11-10T08:00:00+00:00",
                "why_important": "Sökord i titeln (Göteborg) (+3); Totalpoäng 8.",
                "summary": "Sammanfattning i Göteborg.",
            },
            {
                "title": "Språkmodeller i Gothenburg | AI Sweden",
                "url": "https://www.ai.se/en/project/language-lab",
                "source": "ai_sweden",
                "page_type": "news",
                "published": "2025-01-15T09:00:00+00:00",
                "why_important": "Sidtyp news (+2); Totalpoäng 5.",
                "summary": "Sammanfattning i Gothenburg.",
            },
        ],
        "related": [
            {
                "title": "Nordic AI corridor | AI Sweden",
                "url": "https://www.ai.se/en/project/nordic-ai-corridor",
                "source": "ai_sweden",
                "page_type": "project",
                "seed_title": "AI-styrd hamn i Göteborg | RISE",
                "seed_url": "https://www.ri.se/sv/projekt/hamn-ai",
                "relation": {"type": "similar", "score": 0.94},
            }
        ],
        "upstream_calls": 15,
        "upstream_call_budget": 40,
    }


def test_report_has_all_sections_in_order():
    text = report.render_report(sample_data())
    ordered = [
        "# Viktiga och relaterade RISE- och AI Sweden-artiklar om Göteborg",
        "Genererad av `projects/rise-ai-gothenburg-mcp`, kördatum `2026-12-22T12:00:00+00:00`",
        "## Sammanfattning",
        "## Metod och urvalskriterier",
        "## Rangordnad lista",
        "## Relaterade artiklar",
        "## Förbehåll",
    ]
    positions = [text.index(marker) for marker in ordered]
    assert positions == sorted(positions)
    assert "Innehållet tillhör RISE och AI Sweden" in text
    assert "titel, källa och URL" in text
    assert "inte redigeras för hand" in text
    assert "15 anrop" in text


def test_renderer_emits_only_titles_urls_and_dates_from_input():
    data = sample_data()
    text = report.render_report(data)
    input_urls = {article["url"] for article in data["articles"]}
    input_urls |= {item["url"] for item in data["related"]}
    input_urls |= {article["seed_url"] for article in data["related"]}
    output_urls = set(URL_PATTERN.findall(text))
    assert output_urls
    assert output_urls <= input_urls
    for article in data["articles"]:
        assert report.escape_markdown(article["title"]) in text
        assert article["url"] in text
        assert report.escape_markdown(article["why_important"]) in text
        assert article["published"][:10] in text
    assert report.escape_markdown(data["related"][0]["title"]) in text
    assert data["related"][0]["url"] in text
    dates = set(re.findall(r"\d{4}-\d{2}-\d{2}", text))
    assert dates <= {"2026-12-22", "2026-11-10", "2025-01-15"}


def test_untrusted_title_and_url_are_escaped_as_data():
    data = sample_data()
    data["articles"][0]["title"] = (
        "Evil [click](https://evil.example) <img src=x onerror=alert(1)> | pipe"
    )
    data["articles"][1]["url"] = "javascript:alert(1)"
    text = report.render_report(data)
    assert "[click](https://evil.example)" not in text
    assert "\\[click\\](https://evil.example)" in text
    assert "\\<img src=x onerror=alert(1)\\>" in text
    assert "\\| pipe" in text
    assert "<javascript:alert" not in text
    ranked_section = text.split("## Rangordnad lista", 1)[1].split("## Relaterade artiklar", 1)[0]
    rows = [line for line in ranked_section.splitlines() if line.startswith("|") and not line.startswith("|---") and not line.startswith("| #")]
    assert len(rows) == 2
    for line in rows:
        cells = re.split(r"(?<!\\)\|", line)[1:-1]
        assert len(cells) == 7


def test_empty_related_section_states_that_none_were_returned():
    data = sample_data()
    data["related"] = []
    text = report.render_report(data)
    related_section = text.split("## Relaterade artiklar", 1)[1].split("## Förbehåll", 1)[0]
    assert "Inga relaterade artiklar returnerades" in related_section
