"""End-to-end offline client pipeline: client -> our server (stdio) -> report."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = PROJECT_ROOT.parents[1]
FIXTURE_PATH = PROJECT_ROOT / "tests" / "fixtures" / "upstream_responses.json"


def _client_env(fixture_path: Path) -> dict[str, str]:
    env = os.environ.copy()
    env["RISE_GBG_UPSTREAM_FIXTURE"] = str(fixture_path)
    env["PYTHONPATH"] = str(PROJECT_ROOT)
    return env


def test_client_runs_pipeline_over_stdio_and_writes_report(tmp_path):
    output = tmp_path / "report.md"
    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "rise_gbg_mcp.client",
            "--output",
            str(output),
        ],
        cwd=str(REPO_ROOT),
        env=_client_env(FIXTURE_PATH),
        capture_output=True,
        text=True,
        timeout=90,
    )
    assert result.returncode == 0, result.stderr
    assert output.is_file()
    text = output.read_text(encoding="utf-8")
    assert "Genererad av `projects/rise-ai-gothenburg-mcp`, kördatum `" in text
    for section in (
        "## Sammanfattning",
        "## Metod och urvalskriterier",
        "## Rangordnad lista",
        "## Relaterade artiklar",
        "## Förbehåll",
    ):
        assert section in text
    ranked = text.split("## Rangordnad lista", 1)[1].split("## Relaterade artiklar", 1)[0]
    rows = [
        line
        for line in ranked.splitlines()
        if line.startswith("|") and not line.startswith("|---") and not line.startswith("| #")
    ]
    assert len(rows) == 10
    assert "RISE" in ranked and "AI Sweden" in ranked
    assert "| RISE |" in ranked and "| AI Sweden |" in ranked
    related = text.split("## Relaterade artiklar", 1)[1].split("## Förbehåll", 1)[0]
    related_rows = [
        line
        for line in related.splitlines()
        if line.startswith("|") and not line.startswith("|---") and not line.startswith("| Titel")
    ]
    assert len(related_rows) == 4
    assert "Relaterad till" in related
    fixture_text = FIXTURE_PATH.read_text(encoding="utf-8")
    stored = sorted(set(re.findall(r"<https?://[^>]+>", text)))
    for url_markup in stored:
        url = url_markup.strip("<>")
        assert url in fixture_text, url


def test_client_reports_structured_error_and_does_not_write_on_failure(tmp_path):
    output = tmp_path / "missing-report.md"
    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "rise_gbg_mcp.client",
            "--output",
            str(output),
        ],
        cwd=str(REPO_ROOT),
        env=_client_env(tmp_path / "does-not-exist.json"),
        capture_output=True,
        text=True,
        timeout=60,
    )
    assert result.returncode == 1
    assert not output.exists()
    error = json.loads(result.stderr.strip().splitlines()[-1])
    assert error["error"]["type"] == "fixture_error"
    assert error["error"]["message"]
