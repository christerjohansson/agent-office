"""Render the Swedish Markdown research report.

The report is always generated from the data returned by the MCP server; it is
never hand-written. The footer records the generating command and the ISO-8601
run date.
"""

from __future__ import annotations

import re
from typing import Any, Mapping

from .research import PAGE_TYPE_WEIGHTS, QUERY_TERMS, SOURCE_DISPLAY, UPSTREAM_MCP_URL


def _display_date(value: Any) -> str:
    if value is None or not str(value).strip():
        return "okänt (saknas i uppströmsdata)"
    text = str(value).strip()
    match = re.match(r"^(\d{4}-\d{2}-\d{2})T", text)
    if match:
        return match.group(1)
    return text


def _source_label(item: Mapping[str, Any]) -> str:
    name = item.get("source_name")
    code = item.get("source")
    if name and code and str(name).casefold() != str(code).casefold():
        return f"{name} (`{code}`)"
    if name:
        return str(name)
    if code:
        return SOURCE_DISPLAY.get(str(code), str(code))
    return "okänd källa"


def _count_by_source(items: list[Mapping[str, Any]]) -> dict[str, int]:
    counts = {source: 0 for source in SOURCE_DISPLAY}
    for item in items:
        key = str(item.get("source") or "")
        counts[key] = counts.get(key, 0) + 1
    return counts


def _render_summary(data: Mapping[str, Any]) -> list[str]:
    ranked = data.get("ranked") or []
    groups = data.get("related_groups") or []
    related_count = sum(len(group.get("items") or []) for group in groups)
    counts = _count_by_source(ranked)
    source_parts = [f"{SOURCE_DISPLAY.get(source, source)}: {count}" for source, count in counts.items()]
    lines = [
        "## Sammanfattning",
        "",
        (
            f"Rapporten listar **{len(ranked)} viktiga artiklar** om Göteborg/Gothenburg "
            f"från RISE och AI Sweden ({', '.join(source_parts)}) samt "
            f"**{related_count} relaterade artiklar**."
        ),
        "",
        (
            f"Sökningen täckte {len(data.get('search_matrix') or [])} kombinationer "
            f"(sökorden Göteborg och Gothenburg × språk sv/en × källorna rise/ai_sweden) "
            f"och gav totalt {int(data.get('total_unique_hits') or 0)} unika träffar innan urval och rangordning."
        ),
    ]
    if ranked:
        top = ranked[0]
        lines.extend(
            [
                "",
                (
                    f"Högst rankad är **{top.get('title') or top.get('url')}** "
                    f"({_source_label(top)}, sidtyp {top.get('page_type') or 'okänd'})."
                ),
            ]
        )
    lines.append("")
    return lines


def _render_method(data: Mapping[str, Any]) -> list[str]:
    lines = [
        "## Metod och urvalskriterier",
        "",
        (
            "Klienten är en MCP-klient som ansluter över Streamable HTTP till vår MCP-server. "
            "Servern är en tunn proxy mot den publika RISE/AI Sweden-MCP:en "
            f"({UPSTREAM_MCP_URL}) och bygger inget eget index, inga egna embeddings och ingen egen crawlning."
        ),
        "",
        "1. **Sökmatris (8 anrop):** sökorden `Göteborg` och `Gothenburg` × språk `sv` och `en` × "
        "källor `rise` och `ai_sweden` via verktyget `search_gothenburg`.",
        "2. **Deduplicering:** träffar slås ihop per URL. En artikel som dyker upp i flera sökningar "
        "behåller alla matchningar och sitt högsta uppströms-relevansvärde.",
        "3. **Viktighetspoäng (deterministisk):**",
        "   - +3,0 per unik sökfras (`Göteborg` / `Gothenburg`) som gav träffen (max 6).",
        "   - +1,0 per sökkombination (sökfras × språk × källa) som gav träffen (max 8).",
        "   - +2,0 om träffen förekom i sökningar för både svenska och engelska.",
        "   - +2,0 om titeln nämner Göteborg eller Gothenburg.",
        "   - Sidtypsvikt: `news` och `project` 1,5; `event` 1,0; `page` 0,5.",
        "   - +2,0 × minsta värdet av (högsta uppströms-relevansvärde, 1,0).",
        "4. **Sortering:** fallande viktighetspoäng; därefter flest sökkombinationer, högst "
        "uppströms-relevans, titel (alfabetiskt) och URL som tie-breaker.",
        "5. **Källtäckning:** om träffar finns från både RISE och AI Sweden garanteras minst en "
        "artikel från vardera källan i topplistan (den lägst rankade ersätts vid behov).",
        "6. **Berikning:** för topplistan hämtas metadata och publiceringsdatum med `get_document`; "
        "för de högst rankade träffarna hämtas relaterade artiklar med `find_related` "
        "(uppströms `find_similar`).",
        "7. **Rate limit:** vår server budgeterar högst 50 uppströmsanrop per 5 minuter "
        "(uppströms gräns är 60 per 5 minuter per IP), respekterar `Retry-After` vid HTTP 429 "
        "och gör ett nytt försök. Anrop har ca 15 sekunders timeout och fel rapporteras som tydliga verktygsfel.",
        "",
        "Sidtypsvikter i denna körning: "
        + ", ".join(f"`{key}` {value:g}" for key, value in PAGE_TYPE_WEIGHTS.items())
        + ".",
        "",
    ]
    return lines


def _render_ranked(data: Mapping[str, Any]) -> list[str]:
    ranked = data.get("ranked") or []
    lines = ["## Rangordnade viktiga artiklar", ""]
    if not ranked:
        lines.extend(["Inga artiklar hittades för sökmatrisen.", ""])
        return lines
    for index, item in enumerate(ranked, start=1):
        title = str(item.get("title") or item.get("url") or "Utan titel")
        lines.extend(
            [
                f"### {index}. {title}",
                "",
                f"- **Källa:** {_source_label(item)}",
                f"- **Sidtyp:** {item.get('page_type') or 'okänd'}",
                f"- **Publicerad:** {_display_date(item.get('published_at'))}",
                f"- **URL:** <{item.get('url')}>",
                f"- **Viktighetspoäng:** {float(item.get('importance_score') or 0.0):.3f}",
                f"- **Varför viktig:** {item.get('why_important') or ''}",
            ]
        )
        if item.get("enrichment_error"):
            lines.append("- **Notering:** metadata/publiceringsdatum kunde inte hämtas från uppströms.")
        lines.append("")
    return lines


def _render_related(data: Mapping[str, Any]) -> list[str]:
    groups = data.get("related_groups") or []
    lines = ["## Relaterade artiklar", ""]
    any_items = False
    for group in groups:
        items = group.get("items") or []
        if not items:
            continue
        any_items = True
        seed_title = str(group.get("seed_title") or group.get("seed_url") or "")
        lines.extend(
            [
                f"### Relaterad till \"{seed_title}\"",
                "",
                f"Källartikel: <{group.get('seed_url')}>",
                "",
            ]
        )
        for item in items:
            title = str(item.get("title") or item.get("url") or "Utan titel")
            lines.extend(
                [
                    f"- **{title}** — {_source_label(item)} — sidtyp {item.get('page_type') or 'okänd'} — <{item.get('url')}>",
                    f"  - **Koppling:** {item.get('connection') or 'Relaterad artikel enligt find_related.'}",
                ]
            )
        lines.append("")
    if not any_items:
        lines.extend(["Inga relaterade artiklar hittades för toppträffarna.", ""])
    return lines


def _render_caveats(data: Mapping[str, Any], run_date: str) -> list[str]:
    return [
        "## Förbehåll",
        "",
        "- Rapporten är automatiskt genererad av skriptet; inga titlar, URL:er eller datum är handskrivna eller påhittade.",
        "- Allt innehåll tillhör RISE och AI Sweden. Titlar, metadata och URL:er kommer från den publika "
        f"RISE/AI Sweden-MCP:en ({UPSTREAM_MCP_URL}); citera alltid titel, källa och URL.",
        "- Sökningen bygger på uppströms hybrid-/lexikala sökning och indexets täckning. Artiklar som saknas i "
        "indexet eller inte matchar sökorden kan saknas i rapporten.",
        "- Viktighetspoängen är en deterministisk heuristik utifrån kriterierna ovan, inte en värdering från RISE eller AI Sweden.",
        "- Publiceringsdatum visas när uppströmsdata har det; annars står `okänt (saknas i uppströmsdata)`. "
        "Datum visas som ISO-datum (YYYY-MM-DD).",
        f"- Körningen gjordes {run_date} (ISO 8601). Uppströmsindexet uppdateras över tid, så en ny körning kan ge ett annat resultat.",
        "- Uppströms gäller 60 anrop per 5 minuter per IP; vår server håller sig inom 50 anrop per 5 minuter och respekterar 429/Retry-After.",
        "",
    ]


def render_report(
    data: Mapping[str, Any],
    *,
    run_date: str,
    mcp_url: str,
    command: str = "python client/gothenburg_report.py",
) -> str:
    """Render the full Swedish Markdown report from research data."""
    lines: list[str] = [
        "# Viktiga och relaterade RISE/AI Sweden-artiklar om Göteborg",
        "",
        f"- **Körningsdatum (ISO 8601):** {run_date}",
        f"- **MCP-server:** {mcp_url}",
        f"- **Uppströms datakälla:** {UPSTREAM_MCP_URL}",
        "- **Sökord:** " + ", ".join(f"`{term}`" for term in QUERY_TERMS),
        "",
    ]
    lines.extend(_render_summary(data))
    lines.extend(_render_method(data))
    lines.extend(_render_ranked(data))
    lines.extend(_render_related(data))
    lines.extend(_render_caveats(data, run_date))
    lines.extend(
        [
            "---",
            "",
            (
                f"*Genererad av `client/gothenburg_report.py` med kommandot `{command}` mot `{mcp_url}` "
                f"den {run_date}. Rapporten är inte handskriven – kör om skriptet för att uppdatera den.*"
            ),
            "",
            f"<!-- generated-by: client/gothenburg_report.py date={run_date} -->",
            "",
        ]
    )
    return "\n".join(lines)
