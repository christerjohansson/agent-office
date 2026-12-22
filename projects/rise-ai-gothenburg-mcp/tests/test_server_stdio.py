"""Real subprocess test: our MCP server starts over stdio and lists tools."""

from __future__ import annotations

import asyncio
import json
import os
import sys
from pathlib import Path

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

from rise_gbg_mcp import upstream

PROJECT_ROOT = Path(__file__).resolve().parents[1]
FIXTURE_PATH = PROJECT_ROOT / "tests" / "fixtures" / "upstream_responses.json"


def _server_env() -> dict[str, str]:
    env = os.environ.copy()
    env[upstream.FIXTURE_ENV] = str(FIXTURE_PATH)
    existing = env.get("PYTHONPATH")
    env["PYTHONPATH"] = (
        str(PROJECT_ROOT) + os.pathsep + existing if existing else str(PROJECT_ROOT)
    )
    return env


def test_server_starts_over_stdio_lists_tools_and_returns_fixture_data():
    async def scenario():
        parameters = StdioServerParameters(
            command=sys.executable,
            args=["-m", "rise_gbg_mcp.server"],
            env=_server_env(),
            cwd=str(PROJECT_ROOT),
        )
        async with stdio_client(parameters) as (read_stream, write_stream):
            async with ClientSession(read_stream, write_stream) as session:
                init = await session.initialize()
                assert init.serverInfo.name == "rise-gothenburg-mcp"
                tools = await session.list_tools()
                names = {tool.name for tool in tools.tools}
                assert {"search_gothenburg", "find_related", "get_document"} <= names

                result = await session.call_tool("search_gothenburg", {"limit": 5})
                assert result.isError is False
                payload = json.loads(result.content[0].text)
                assert isinstance(payload, list)
                assert len(payload) >= 1
                first = payload[0]
                for key in ("title", "url", "source", "page_type", "published", "relevance"):
                    assert key in first
                assert first["source"] in {"rise", "ai_sweden"}

                error_result = await session.call_tool(
                    "search_gothenburg", {"source": "bogus"}
                )
                assert error_result.isError is False
                error_payload = json.loads(error_result.content[0].text)
                assert error_payload["error"]["type"] == "invalid_input"

    asyncio.run(asyncio.wait_for(scenario(), timeout=60))
