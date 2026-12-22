"""Shared test setup: make the project package importable and expose paths."""

from __future__ import annotations

import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = PROJECT_ROOT.parents[1]
FIXTURE_PATH = PROJECT_ROOT / "tests" / "fixtures" / "upstream_responses.json"

if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))
