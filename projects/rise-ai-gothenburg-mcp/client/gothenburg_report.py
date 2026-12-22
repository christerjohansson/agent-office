"""Command line entry point for the Gothenburg research report client.

Windows (PowerShell) from the repository root:

    python projects\\rise-ai-gothenburg-mcp\\client\\gothenburg_report.py

The client connects over Streamable HTTP to our published MCP server
(default http://192.168.0.100:8765/mcp, override with --mcp-url or
MCP_SERVER_URL) and writes docs/research/rise-ai-sweden-goteborg.md.
It never spawns a local stdio server.
"""

from __future__ import annotations

import argparse
import asyncio
import sys
from pathlib import Path
from typing import Sequence

if __package__ in (None, ""):
    # Allow running as a plain script: python projects/.../client/gothenburg_report.py
    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from client.connection import DEFAULT_MCP_URL, build_client, resolve_mcp_url
    from client.report import render_report
    from client.research import (
        DEFAULT_RELATED_LIMIT,
        DEFAULT_RELATED_SEEDS,
        DEFAULT_SEARCH_LIMIT,
        DEFAULT_TOP_COUNT,
        run_research,
        utc_now_iso,
    )
else:
    from .connection import DEFAULT_MCP_URL, build_client, resolve_mcp_url
    from .report import render_report
    from .research import (
        DEFAULT_RELATED_LIMIT,
        DEFAULT_RELATED_SEEDS,
        DEFAULT_SEARCH_LIMIT,
        DEFAULT_TOP_COUNT,
        run_research,
        utc_now_iso,
    )

DEFAULT_OUTPUT = "docs/research/rise-ai-sweden-goteborg.md"


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Ansluter över Streamable HTTP till vår MCP-server och genererar "
            "den svenska rapporten om RISE/AI Sweden-artiklar om Göteborg."
        )
    )
    parser.add_argument(
        "--mcp-url",
        default=None,
        help=(
            f"URL till MCP-serverns Streamable HTTP-endpoint (standard: MCP_SERVER_URL "
            f"eller {DEFAULT_MCP_URL})."
        ),
    )
    parser.add_argument(
        "--output",
        default=DEFAULT_OUTPUT,
        help=f"Sökväg för den genererade rapporten (standard: {DEFAULT_OUTPUT}).",
    )
    parser.add_argument("--top-count", type=int, default=DEFAULT_TOP_COUNT, help=argparse.SUPPRESS)
    parser.add_argument("--related-seeds", type=int, default=DEFAULT_RELATED_SEEDS, help=argparse.SUPPRESS)
    parser.add_argument("--related-limit", type=int, default=DEFAULT_RELATED_LIMIT, help=argparse.SUPPRESS)
    parser.add_argument("--search-limit", type=int, default=DEFAULT_SEARCH_LIMIT, help=argparse.SUPPRESS)
    parser.add_argument("--timeout", type=float, default=120.0, help=argparse.SUPPRESS)
    return parser


async def generate(
    *,
    mcp_url: str,
    output: Path,
    command: str,
    top_count: int = DEFAULT_TOP_COUNT,
    related_seeds: int = DEFAULT_RELATED_SEEDS,
    related_limit: int = DEFAULT_RELATED_LIMIT,
    search_limit: int = DEFAULT_SEARCH_LIMIT,
    timeout: float = 120.0,
) -> dict:
    run_date = utc_now_iso()
    async with build_client(mcp_url, timeout_seconds=timeout) as client:
        data = await run_research(
            client,
            top_count=top_count,
            related_seeds=related_seeds,
            related_limit=related_limit,
            search_limit=search_limit,
        )
    report = render_report(data, run_date=run_date, mcp_url=mcp_url, command=command)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(report, encoding="utf-8", newline="\n")
    return {"data": data, "report": report, "run_date": run_date, "output": str(output)}


def main(argv: Sequence[str] | None = None) -> int:
    try:
        if hasattr(sys.stdout, "reconfigure"):
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        mcp_url = resolve_mcp_url(args.mcp_url)
    except ValueError as exc:
        print(f"Fel: {exc}", file=sys.stderr)
        return 2
    output = Path(args.output)
    command = f"python client/gothenburg_report.py --mcp-url {mcp_url} --output {args.output}"
    try:
        result = asyncio.run(
            generate(
                mcp_url=mcp_url,
                output=output,
                command=command,
                top_count=args.top_count,
                related_seeds=args.related_seeds,
                related_limit=args.related_limit,
                search_limit=args.search_limit,
                timeout=args.timeout,
            )
        )
    except Exception as exc:
        print(f"Fel vid rapportgenerering: {exc}", file=sys.stderr)
        return 1
    data = result["data"]
    print(
        f"Rapport skriven: {result['output']} "
        f"({len(data.get('ranked') or [])} viktiga artiklar, "
        f"{sum(len(g.get('items') or []) for g in data.get('related_groups') or [])} relaterade)"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
