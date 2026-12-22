"""Pure Markdown renderer for the Gothenburg research report."""

from __future__ import annotations

import re
from datetime import date, datetime
from typing import Any

from .ranking import SEARCH_TERMS

SOURCE_LABELS = {"rise": "RISE", "ai_sweden": "AI Sweden"}
PAGE_TYPE_LABELS = {
    "project": "project",
    "news": "news",
    "event": "event",
    "page": "page",
}
_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}")
_SAFE_URL_RE = re.compile(r"^https?://[^\s<>|]+$")
_MD_ESCAPE_CHARS = set("\\`*_[]#<>|")


def escape_markdown(value: Any) -> str:
    """Escape untrusted text so it renders as literal text in Markdown tables."""
    if value is None:
        return ""
    text = " ".join(str(value).split())
    out: list[str] = []
    for char in text:
        if char == "\\":
            out.append("\\\\")
        elif char in _MD_ESCAPE_CHARS:
            out.append("\\" + char)
        else:
            out.append(char)
    return "".join(out)


def _format_url(value: Any) -> str:
    if value is None:
        return ""
    url = str(value).strip()
    if not url:
        return ""
    if _SAFE_URL_RE.match(url) and "`" not in url:
        return f"<{url}>"
    return escape_markdown(url)


def source_label(article: dict) -> str:
    source = str(article.get("source") or "")
    return SOURCE_LABELS.get(source, article.get("source_name") or source or "okänd")


def _format_page_type(value: Any) -> str:
    if not isinstance(value, str) or not value.strip():
        return "okänd"
    return escape_markdown(PAGE_TYPE_LABELS.get(value.strip().lower(), value.strip()))


def format_published(value: Any) -> str:
    if isinstance(value, (datetime, date)):
        return value.isoformat()[:10]
    if isinstance(value, str):
        text = value.strip()
        if _DATE_RE.match(text):
            return text[:10]
        if text:
            return escape_markdown(text)
    return "okänt"


def _format_generated_at(value: Any) -> str:
    if isinstance(value, datetime):
        return value.isoformat(timespec="seconds")
    if value is None:
        return ""
    return str(value)


def _format_score(value: Any) -> str:
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return f"{value:.3f}"
    return "okänd"


def _connection_text(item: dict, rank_by_url: dict[str, int]) -> str:
    seed_title = str(item.get("seed_title") or "okänd toppträff")
    seed_url = str(item.get("seed_url") or "")
    seed_rank = rank_by_url.get(seed_url)
    seed_part = (
        f'toppträffen #{seed_rank} "{seed_title}"'
        if seed_rank is not None
        else f'toppträffen "{seed_title}"'
    )
    relation = item.get("relation")
    if isinstance(relation, dict):
        score = _format_score(relation.get("score"))
        relation_part = f"find_similar-likhet {score}"
    else:
        relation_part = "find_similar"
    return f"Relaterad till {seed_part}; {relation_part}."


def render_report(data: dict) -> str:
    """Render the six-section Swedish Markdown report from pipeline data."""
    generated_at = _format_generated_at(data.get("generated_at"))
    articles = list(data.get("articles") or [])
    related = list(data.get("related") or [])
    upstream_calls = data.get("upstream_calls")
    if upstream_calls is None:
        upstream_calls = 2 + len(articles) + min(3, len(articles))
    budget = data.get("upstream_call_budget", 40)
    terms = data.get("search_terms") or list(SEARCH_TERMS)

    rise_count = sum(1 for article in articles if article.get("source") == "rise")
    ai_count = sum(1 for article in articles if article.get("source") == "ai_sweden")

    lines: list[str] = []
    lines.append("# Viktiga och relaterade RISE- och AI Sweden-artiklar om Göteborg")
    lines.append("")
    lines.append(
        "Genererad av `projects/rise-ai-gothenburg-mcp`, "
        f"kördatum `{generated_at}` (skriptgenererad – redigera inte för hand)."
    )
    lines.append("")
    lines.append("## Sammanfattning")
    lines.append("")
    lines.append(
        f"Rapporten listar {len(articles)} rangordnade artiklar om Göteborg/Gothenburg "
        f"från RISE och AI Sweden ({rise_count} från RISE och {ai_count} från AI Sweden) "
        f"samt {len(related)} relaterade artiklar. "
        "Innehållet kommer uteslutande från den publika RISE/AI Sweden-MCP:en och "
        "rangordningen är deterministisk och metadata-baserad."
    )
    lines.append("")
    lines.append("## Metod och urvalskriterier")
    lines.append("")
    lines.append(
        f"- **Söktermer:** {', '.join(f'\"{term}\"' for term in terms)} "
        "(såväl svenska som engelska träffar täcks)."
    )
    lines.append(
        "- **Källor och språk:** RISE och AI Sweden, sv och en, via den publika "
        "RISE/AI Sweden-MCP-servern (endast uppströms data; inget eget index)."
    )
    lines.append(
        "- **Poängsättning (endast metadata, inga embeddings):** sökord i titeln +3; "
        "sökord i sammanfattningen +1; sidtyp project +3, news +2, event +1, page +1; "
        "publicerad inom 12 månader före kördatum +2, inom 36 månader +1, annars 0. "
        "Upströms relevanspoäng ignoreras för reproducerbarhet. Lika poäng sorteras "
        "alfabetiskt på (källa, titel)."
    )
    lines.append(
        "- **Urval:** topp 10. Om alla tio kommer från en källa men den andra källan "
        "har träffar lyfts den bästa träffen från den saknade källan in i listan "
        "(balansregel)."
    )
    lines.append(
        "- **Publiceringsdatum:** hämtas med `get_document` för kandidaterna "
        "eftersom sökverktyget inte returnerar datum. Kandidater utan verifierbart "
        "publiceringsdatum hoppas över och nästa rankade kandidat med datum fyller "
        "platsen (nyheter/evenemang provas först; högst 30 dokumenthämtningar per "
        "körning)."
    )
    lines.append(
        "- **Relaterade artiklar:** `find_similar` anropas för de tre högst rankade "
        "träffarna; resultaten dedupliceras mot den rankade listan och mot varandra "
        "och kopplas till respektive toppträff."
    )
    lines.append(
        f"- **Anropsbudget:** denna körning använde {upstream_calls} anrop mot "
        f"uppströms-MCP:en (tak {budget} inklusive en rate-limit-återförsökning), "
        "väl under gränsen 60 anrop / 5 min. Varje anrop har 30 s timeout och minst "
        "2 s mellanrum."
    )
    lines.append("")
    lines.append("## Rangordnad lista")
    lines.append("")
    if not articles:
        lines.append("Inga artiklar returnerades av uppströms-MCP:en.")
    else:
        lines.append(
            "| # | Titel | Källa | Sidtyp | Publicerad | URL | Varför viktig |"
        )
        lines.append("|---:|---|---|---|---|---|---|")
        for index, article in enumerate(articles, start=1):
            title = escape_markdown(article.get("title"))
            source = escape_markdown(source_label(article))
            page_type = _format_page_type(article.get("page_type"))
            published = format_published(article.get("published"))
            url = _format_url(article.get("url"))
            why = escape_markdown(article.get("why_important"))
            lines.append(
                f"| {index} | {title} | {source} | {page_type} | {published} | {url} | {why} |"
            )
    lines.append("")
    lines.append("## Relaterade artiklar")
    lines.append("")
    rank_by_url = {
        str(article.get("url")): index
        for index, article in enumerate(articles, start=1)
        if article.get("url")
    }
    if not related:
        lines.append("Inga relaterade artiklar returnerades av uppströms-MCP:en.")
    else:
        lines.append("| Titel | URL | Källa | Sidtyp | Koppling |")
        lines.append("|---|---|---|---|---|")
        for item in related:
            title = escape_markdown(item.get("title"))
            url = _format_url(item.get("url"))
            source = escape_markdown(source_label(item))
            page_type = _format_page_type(item.get("page_type"))
            connection = escape_markdown(_connection_text(item, rank_by_url))
            lines.append(
                f"| {title} | {url} | {source} | {page_type} | {connection} |"
            )
    lines.append("")
    lines.append("## Förbehåll")
    lines.append("")
    lines.append(
        "- Innehållet tillhör RISE och AI Sweden. Citera alltid titel, källa och URL."
    )
    lines.append(
        "- Rapporten är en ögonblicksbild som genererats automatiskt av skriptet från "
        "uppströms-MCP:ens metadata; den gör inget anspråk på fullständighet."
    )
    lines.append(
        "- Endast korta utdrag, sammanfattningar och metadata återges – ingen "
        "återpublicering av hela artikeltexter."
    )
    lines.append(
        "- Titlar, sammanfattningar och URL:er från uppströmskällan behandlas som "
        "data och kan ändras utan förvarning."
    )
    lines.append(
        "- Rapporten är genererad av `projects/rise-ai-gothenburg-mcp` och ska inte "
        "redigeras för hand; kör klienten igen för att förnya den."
    )
    lines.append("")
    return "\n".join(lines)
