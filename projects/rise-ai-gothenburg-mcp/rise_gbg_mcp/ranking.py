"""Deterministic, metadata-only scoring and selection for Gothenburg articles."""

from __future__ import annotations

from datetime import date, datetime, timezone

SEARCH_TERMS = ("Göteborg", "Gothenburg")
PAGE_TYPE_WEIGHTS = {"project": 3, "news": 2, "event": 1, "page": 1}
TERM_TITLE_POINTS = 3
TERM_SUMMARY_POINTS = 1
RECENCY_12_MONTHS_POINTS = 2
RECENCY_36_MONTHS_POINTS = 1
TWELVE_MONTHS_DAYS = 365
THIRTY_SIX_MONTHS_DAYS = 1095
DEFAULT_LIMIT = 10


def _coerce_run_date(run_date: date | datetime | str | None) -> date:
    if run_date is None:
        return datetime.now(timezone.utc).date()
    if isinstance(run_date, datetime):
        return run_date.date()
    if isinstance(run_date, date):
        return run_date
    if isinstance(run_date, str):
        text = run_date.strip()
        if text.endswith("Z"):
            text = text[:-1] + "+00:00"
        return datetime.fromisoformat(text).date()
    raise TypeError("run_date must be a date, datetime, ISO string or None")


def _parse_published(value: object) -> date | None:
    if not isinstance(value, str) or not value.strip():
        return None
    text = value.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        parsed = datetime.fromisoformat(text)
    except ValueError:
        try:
            return date.fromisoformat(text[:10])
        except ValueError:
            return None
    return parsed.date()


def matched_terms(text: str | None) -> list[str]:
    if not text:
        return []
    folded = text.casefold()
    return [term for term in SEARCH_TERMS if term.casefold() in folded]


def score_article(article: dict, run_date: date | datetime | str | None = None) -> tuple[int, list[dict]]:
    """Return (score, factors) for one article using the documented weights."""
    run_day = _coerce_run_date(run_date)
    factors: list[dict] = []
    score = 0

    title_terms = matched_terms(article.get("title"))
    if title_terms:
        score += TERM_TITLE_POINTS
        factors.append(
            {
                "factor": "term_title",
                "points": TERM_TITLE_POINTS,
                "detail": f"sökord i titeln ({', '.join(title_terms)})",
            }
        )

    summary_terms = matched_terms(article.get("summary"))
    if summary_terms:
        score += TERM_SUMMARY_POINTS
        factors.append(
            {
                "factor": "term_summary",
                "points": TERM_SUMMARY_POINTS,
                "detail": f"sökord i sammanfattningen ({', '.join(summary_terms)})",
            }
        )

    page_type = str(article.get("page_type") or "").strip().lower()
    page_points = PAGE_TYPE_WEIGHTS.get(page_type, 0)
    score += page_points
    factors.append(
        {
            "factor": "page_type",
            "points": page_points,
            "detail": f"sidtyp {page_type or 'okänd'}",
        }
    )

    published = _parse_published(article.get("published"))
    if published is None:
        recency_points = 0
        recency_detail = "publiceringsdatum saknas"
    else:
        age_days = (run_day - published).days
        if 0 <= age_days <= TWELVE_MONTHS_DAYS:
            recency_points = RECENCY_12_MONTHS_POINTS
            recency_detail = "publicerad inom 12 månader"
        elif TWELVE_MONTHS_DAYS < age_days <= THIRTY_SIX_MONTHS_DAYS:
            recency_points = RECENCY_36_MONTHS_POINTS
            recency_detail = "publicerad inom 36 månader"
        else:
            recency_points = 0
            recency_detail = "publicerad äldre än 36 månader"
    score += recency_points
    factors.append(
        {
            "factor": "recency",
            "points": recency_points,
            "detail": recency_detail,
        }
    )
    return score, factors


def _sentence(text: str) -> str:
    return text[:1].upper() + text[1:] if text else text


def why_important(article: dict, run_date: date | datetime | str | None = None) -> str:
    """Build a Swedish explanation from the article's concrete scoring factors."""
    score, factors = score_article(article, run_date)
    clauses = [
        f"{_sentence(factor['detail'])} (+{factor['points']})"
        for factor in factors
        if factor["points"] > 0
    ]
    zero_recency = next(
        (factor for factor in factors if factor["factor"] == "recency" and factor["points"] == 0),
        None,
    )
    if zero_recency is not None:
        clauses.append(f"{_sentence(zero_recency['detail'])} (+0)")
    if not clauses:
        clauses.append("Inga positiva faktorer")
    return f"{'; '.join(clauses)}. Totalpoäng {score}."


def _sort_key(article: dict):
    return (
        -int(article.get("score", 0)),
        str(article.get("source") or "").casefold(),
        str(article.get("title") or "").casefold(),
        str(article.get("title") or ""),
        str(article.get("url") or ""),
    )


def rank_articles(
    articles: list[dict], run_date: date | datetime | str | None = None
) -> list[dict]:
    """Score, annotate and sort articles without mutating the input list."""
    ranked: list[dict] = []
    for original in articles:
        article = dict(original)
        score, factors = score_article(article, run_date)
        article["score"] = score
        article["scoring_factors"] = factors
        article["why_important"] = why_important(article, run_date)
        ranked.append(article)
    ranked.sort(key=_sort_key)
    return ranked


def select_balanced(ranked: list[dict], limit: int = DEFAULT_LIMIT) -> list[dict]:
    """Take the top ``limit``, applying the source-balance promotion rule.

    If the top list contains only one source while the other source has
    candidates further down, the last top slot is replaced by the best article
    from the missing source.
    """
    if limit <= 0:
        return []
    selected = list(ranked[:limit])
    if len(selected) < limit:
        return selected
    sources = {article.get("source") for article in selected}
    if len(sources) != 1:
        return selected
    missing = next(
        (article for article in ranked[limit:] if article.get("source") not in sources),
        None,
    )
    if missing is None:
        return selected
    promoted = dict(missing)
    base = str(promoted.get("why_important") or "").strip()
    note = "Vald enligt balansregeln för att täcka båda källorna."
    promoted["why_important"] = f"{base} {note}" if base else note
    return selected[:-1] + [promoted]


def select_top_articles(
    articles: list[dict],
    run_date: date | datetime | str | None = None,
    limit: int = DEFAULT_LIMIT,
) -> list[dict]:
    """Convenience: rank then apply the balance rule."""
    return select_balanced(rank_articles(articles, run_date), limit=limit)
