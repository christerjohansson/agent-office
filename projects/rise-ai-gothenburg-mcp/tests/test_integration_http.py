"""Hermetic HTTP integration test.

Starts a fixture-backed stub upstream MCP over Streamable HTTP on a free
127.0.0.1 port, starts our MCP server over Streamable HTTP on another free
127.0.0.1 port with UPSTREAM_MCP_URL pointing at the stub, and connects the
real client over HTTP. No external host is contacted.
"""

from __future__ import annotations

import asyncio
import os
from pathlib import Path
import socket
import subprocess
import sys
import time

from client.connection import build_client, call_tool_json
from client.report import render_report
from client.research import run_research

PROJECT = Path(__file__).resolve().parents[1]
FIXTURE = PROJECT / "tests" / "fixtures" / "upstream_responses.json"
RUN_DATE = "2026-01-02T03:04:05Z"


def _free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def _wait_for_port(port: int, process: subprocess.Popen[str], timeout: float = 20.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        if process.poll() is not None:
            output = process.stdout.read() if process.stdout is not None else ""
            raise RuntimeError(f"Process exited early ({process.returncode}):\n{output}")
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.3):
                return
        except OSError:
            time.sleep(0.1)
    raise TimeoutError(f"Port {port} did not open within {timeout} s")


def _start(cmd: list[str], env: dict[str, str]) -> subprocess.Popen[str]:
    return subprocess.Popen(
        cmd,
        cwd=str(PROJECT),
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )


def _stop(process: subprocess.Popen[str]) -> None:
    if process.poll() is None:
        process.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)
    if process.stdout is not None:
        process.stdout.close()


def test_client_server_stub_over_streamable_http():
    stub_port = _free_port()
    server_port = _free_port()
    base_env = os.environ.copy()
    base_env["PYTHONPATH"] = str(PROJECT) + (
        os.pathsep + base_env["PYTHONPATH"] if base_env.get("PYTHONPATH") else ""
    )

    stub = _start(
        [
            sys.executable,
            "-u",
            "-m",
            "tests.stub_upstream",
            "--fixture",
            str(FIXTURE),
            "--host",
            "127.0.0.1",
            "--port",
            str(stub_port),
        ],
        base_env,
    )
    server = None
    try:
        _wait_for_port(stub_port, stub)
        server_env = dict(base_env)
        server_env.update(
            {
                "MCP_HOST": "127.0.0.1",
                "MCP_PORT": str(server_port),
                "UPSTREAM_MCP_URL": f"http://127.0.0.1:{stub_port}/mcp",
                "UPSTREAM_TIMEOUT_SECONDS": "10",
            }
        )
        server = _start([sys.executable, "-u", "-m", "server"], server_env)
        _wait_for_port(server_port, server)

        asyncio.run(_scenario(f"http://127.0.0.1:{server_port}/mcp"))
    finally:
        if server is not None:
            _stop(server)
        _stop(stub)


async def _scenario(url: str) -> None:
    async with build_client(url, timeout_seconds=60.0) as client:
        listed = await client.list_tools()
        tool_names = {tool.name for tool in listed.tools}
        assert {"search_gothenburg", "find_related", "get_document"} <= tool_names
        assert len(tool_names) >= 3

        # Field presence from fixture data through the real HTTP transport.
        search = await call_tool_json(
            client,
            "search_gothenburg",
            {"query": "Göteborg", "source": "rise", "lang": "sv", "limit": 5},
        )
        assert search["results"]
        for record in search["results"]:
            assert {"title", "url", "source", "page_type", "lang", "score"} <= set(record)
            assert record["source"] == "rise"
            assert record["title"] and record["url"].startswith("https://")

        # Two full research runs: 2 × 21 calls + 1 direct = 43 upstream calls, under the 50-call budget.
        data1 = await run_research(client, top_count=10, related_seeds=3, related_limit=2, search_limit=10)
        data2 = await run_research(client, top_count=10, related_seeds=3, related_limit=2, search_limit=10)

        urls1 = [hit["url"] for hit in data1["ranked"]]
        urls2 = [hit["url"] for hit in data2["ranked"]]
        assert len(urls1) >= 10
        assert urls1 == urls2
        assert [hit["importance_score"] for hit in data1["ranked"]] == [
            hit["importance_score"] for hit in data2["ranked"]
        ]
        assert [group["items"] for group in data1["related_groups"]] == [
            group["items"] for group in data2["related_groups"]
        ]

        # Every matrix combination returned fixture hits: both spellings, langs and sources were queried.
        combos = {(entry["query"], entry["lang"], entry["source"]) for entry in data1["search_matrix"]}
        assert len(combos) == 8
        assert {(q, lang, source) for q in ("Göteborg", "Gothenburg") for lang in ("sv", "en") for source in ("rise", "ai_sweden")} == combos
        assert all(entry["count"] > 0 for entry in data1["search_summary"])
        assert {hit["source"] for hit in data1["ranked"]} == {"rise", "ai_sweden"}
        assert any(len(hit["queries"]) == 2 for hit in data1["ranked"])

        report1 = render_report(data1, run_date=RUN_DATE, mcp_url=url, command="python client/gothenburg_report.py")
        report2 = render_report(data2, run_date=RUN_DATE, mcp_url=url, command="python client/gothenburg_report.py")
        assert report1 == report2
        assert "### 10. " in report1
        assert "RISE" in report1 and "AI Sweden" in report1
        assert "Göteborg" in report1 and "Gothenburg" in report1
        assert "generated-by:" in report1
        assert any(group["items"] for group in data1["related_groups"])
