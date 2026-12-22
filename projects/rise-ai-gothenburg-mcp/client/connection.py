"""Streamable HTTP connection helpers for the Gothenburg report client.

The client always connects over Streamable HTTP to the published MCP server
(default http://192.168.0.100:8765/mcp). It never spawns a local stdio server,
neither on Windows nor anywhere else.
"""

from __future__ import annotations

import asyncio
import json
import os
import re
from typing import Any, Awaitable, Callable, Mapping
from urllib.parse import urlparse

from mcp import Client

DEFAULT_MCP_URL = "http://192.168.0.100:8765/mcp"
ENV_MCP_SERVER_URL = "MCP_SERVER_URL"
DEFAULT_RETRY_SECONDS = 60.0


class ToolCallError(RuntimeError):
    """A tool call to our MCP server failed (or returned invalid JSON)."""


def resolve_mcp_url(cli_url: str | None = None, env: Mapping[str, str] | None = None) -> str:
    """Resolve the MCP server URL: --mcp-url flag > MCP_SERVER_URL env > default NAS URL."""
    source = os.environ if env is None else env
    raw = cli_url if (cli_url is not None and cli_url.strip()) else source.get(ENV_MCP_SERVER_URL)
    if raw is None or not str(raw).strip():
        url = DEFAULT_MCP_URL
    else:
        url = str(raw).strip()
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError(f"MCP server URL must be an http(s) URL, got {url!r}")
    return url


def build_client(url: str, *, timeout_seconds: float = 120.0) -> Client:
    """Create an MCP Client bound to a Streamable HTTP URL (never stdio)."""
    if not isinstance(url, str) or not url.startswith(("http://", "https://")):
        raise ValueError(f"MCP server URL must be an http(s) URL, got {url!r}")
    return Client(
        url,
        read_timeout_seconds=timeout_seconds,
        validate_tool_results=False,
        cache=None,
    )


def _result_text(result: Any) -> str:
    parts: list[str] = []
    for item in getattr(result, "content", None) or []:
        text = getattr(item, "text", None)
        if text:
            parts.append(str(text))
    return "\n".join(parts).strip()


def _is_rate_limit_message(message: str) -> bool:
    lowered = message.lower()
    return "429" in lowered or "rate limit" in lowered or "rate budget" in lowered


def _extract_wait_seconds(message: str, default: float) -> float:
    for pattern in (
        r"try again in\s+(\d+(?:\.\d+)?)\s*s",
        r"after\s+(\d+(?:\.\d+)?)\s*s",
    ):
        match = re.search(pattern, message, flags=re.IGNORECASE)
        if match:
            try:
                return max(0.0, float(match.group(1)))
            except ValueError:
                pass
    return max(0.0, float(default))


def extract_payload(result: Any, tool_name: str) -> dict[str, Any]:
    """Return the JSON object from an MCP CallToolResult."""
    structured = getattr(result, "structured_content", None)
    if isinstance(structured, dict):
        if set(structured.keys()) == {"result"} and isinstance(structured.get("result"), dict):
            return structured["result"]
        return structured
    text = _result_text(result)
    if not text:
        raise ToolCallError(f"Tool {tool_name} returned an empty response.")
    try:
        parsed = json.loads(text)
    except json.JSONDecodeError:
        raise ToolCallError(f"Tool {tool_name} returned non-JSON content.") from None
    if not isinstance(parsed, dict):
        raise ToolCallError(f"Tool {tool_name} returned an unexpected JSON type.")
    return parsed


async def call_tool_json(
    client: Any,
    name: str,
    arguments: Mapping[str, Any] | None = None,
    *,
    retries: int = 1,
    sleep: Callable[[float], Awaitable[None]] = asyncio.sleep,
    default_retry_seconds: float = DEFAULT_RETRY_SECONDS,
) -> dict[str, Any]:
    """Call a server tool, decode JSON, wait/retry once on rate-limit errors."""
    attempt = 0
    while True:
        result = await client.call_tool(name, dict(arguments or {}))
        if getattr(result, "is_error", False):
            message = _result_text(result) or "unknown tool error"
            if attempt < retries and _is_rate_limit_message(message):
                wait = _extract_wait_seconds(message, default_retry_seconds)
                await sleep(wait)
                attempt += 1
                continue
            raise ToolCallError(f"{name}: {message}")
        return extract_payload(result, name)
