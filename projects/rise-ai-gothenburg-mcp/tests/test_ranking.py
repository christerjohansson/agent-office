"""Deterministic ranking tests (pure functions, fixed dates)."""

from __future__ import annotations

from datetime import date

import pytest

from rise_gbg_mcp import ranking

RUN_DATE = date(2026, 12, 22)


def make_article(
    title="AI",
    url="https://www.ri.se/x",
    source="rise",
    page_type="page",
    published="2020-01-01T00:00:00+00:00",
    summary="",
    **extra,
):
    article = {
        "title": title,
        "url": url,
        "source": source,
        "page_type": page_type,
        "published": published,
        "summary": summary,
    }
    article.update(extra)
    return article


def test_term_weights_title_and_summary():
    title_score, _ = ranking.score_article(
        make_article(title="Göteborgs hamn", summary=""), RUN_DATE
    )
    assert title_score == 3 + 1
    summary_score, _ = ranking.score_article(
        make_article(title="AI", summary="arbete i gothenburg"), RUN_DATE
    )
    assert summary_score == 1 + 1
    folded_score, _ = ranking.score_article(
        make_article(title="GÖTEBORG i fokus", summary="GOTHENBURG"), RUN_DATE
    )
    assert folded_score == 3 + 1 + 1


@pytest.mark.parametrize(
    ("page_type", "expected"),
    [("project", 3), ("news", 2), ("event", 1), ("page", 1), ("unknown", 0)],
)
def test_page_type_weights(page_type, expected):
    score, _ = ranking.score_article(make_article(page_type=page_type), RUN_DATE)
    assert score == expected


def test_recency_weights():
    recent = make_article(published="2026-06-01T00:00:00+00:00")
    mid = make_article(published="2024-10-01T00:00:00+00:00")
    old = make_article(published="2022-01-01T00:00:00+00:00")
    unknown = make_article(published=None)
    assert ranking.score_article(recent, RUN_DATE)[0] == 1 + 2
    assert ranking.score_article(mid, RUN_DATE)[0] == 1 + 1
    assert ranking.score_article(old, RUN_DATE)[0] == 1
    assert ranking.score_article(unknown, RUN_DATE)[0] == 1


def test_order_ties_break_on_source_then_title_and_ignore_upstream_score():
    articles = [
        make_article(title="Beta", source="rise", url="https://www.ri.se/b", relevance={"score": 0.99}),
        make_article(title="Alpha", source="rise", url="https://www.ri.se/a", relevance={"score": 0.01}),
        make_article(title="Zeta", source="ai_sweden", url="https://www.ai.se/z"),
    ]
    ranked = ranking.rank_articles(articles, RUN_DATE)
    assert [(a["source"], a["title"]) for a in ranked] == [
        ("ai_sweden", "Zeta"),
        ("rise", "Alpha"),
        ("rise", "Beta"),
    ]
    assert "score" not in articles[0]


def test_why_important_uses_concrete_scoring_factors():
    article = make_article(
        title="Göteborgsprojekt",
        summary="AI i Göteborg",
        page_type="project",
        published="2026-11-01T00:00:00+00:00",
    )
    ranked = ranking.rank_articles([article], RUN_DATE)[0]
    assert ranked["score"] == 3 + 1 + 3 + 2
    why = ranked["why_important"]
    why_lower = why.lower()
    assert "titeln" in why_lower and "+3" in why
    assert "sammanfattningen" in why_lower and "+1" in why
    assert "sidtyp project" in why_lower and "+3" in why
    assert "12 månader" in why_lower and "+2" in why
    assert f"Totalpoäng {ranked['score']}" in why
    assert [f["factor"] for f in ranked["scoring_factors"]] == [
        "term_title",
        "term_summary",
        "page_type",
        "recency",
    ]


def test_balance_rule_promotes_best_article_from_missing_source():
    rise_articles = [
        make_article(
            title=f"RISE-projekt {i}",
            url=f"https://www.ri.se/p/{i}",
            source="rise",
            page_type="project",
            published="2026-11-01T00:00:00+00:00",
        )
        for i in range(10)
    ]
    ai_article = make_article(
        title="AI Sweden-träff",
        url="https://www.ai.se/p/1",
        source="ai_sweden",
        page_type="page",
        published="2020-01-01T00:00:00+00:00",
    )
    ranked = ranking.rank_articles(rise_articles + [ai_article], RUN_DATE)
    selected = ranking.select_balanced(ranked, limit=10)
    assert len(selected) == 10
    sources = [article["source"] for article in selected]
    assert sources.count("ai_sweden") == 1
    assert sources.count("rise") == 9
    promoted = next(a for a in selected if a["source"] == "ai_sweden")
    assert "balansregeln" in promoted["why_important"]


def test_balance_rule_leaves_balanced_result_unchanged():
    articles = []
    for i in range(10):
        source = "rise" if i % 2 == 0 else "ai_sweden"
        articles.append(
            make_article(
                title=f"Artikel {i}",
                url=f"https://www.{'ri' if source == 'rise' else 'ai'}.se/p/{i}",
                source=source,
                page_type="project",
                published="2026-11-01T00:00:00+00:00",
            )
        )
    spare = make_article(
        title="Reserv",
        url="https://www.ri.se/p/spare",
        source="rise",
        page_type="project",
        published="2026-11-01T00:00:00+00:00",
    )
    ranked = ranking.rank_articles(articles + [spare], RUN_DATE)
    selected = ranking.select_balanced(ranked, limit=10)
    assert selected == ranked[:10]


def test_select_top_articles_convenience():
    articles = [
        make_article(
            title=f"A{i}",
            url=f"https://www.ri.se/x/{i}",
            page_type="news",
            published="2026-11-01T00:00:00+00:00",
        )
        for i in range(3)
    ]
    selected = ranking.select_top_articles(articles, RUN_DATE, limit=2)
    assert len(selected) == 2
    assert all("why_important" in article for article in selected)
