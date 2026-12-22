"""Configuration read from environment variables.

All defaults are safe for local development and the NAS deployment. Tests
override them with environment variables.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Mapping

DEFAULT_UPSTREAM_MCP_URL = "https://rise-ai-sweden.jardenberg.org/api/mcp"
DEFAULT_MCP_HOST = "0.0.0.0"
DEFAULT_MCP_PORT = 8765
DEFAULT_MCP_PATH = "/mcp"
DEFAULT_TIMEOUT_SECONDS = 15.0
DEFAULT_RATE_LIMIT = 50
DEFAULT_RATE_WINDOW_SECONDS = 300.0
DEFAULT_RETRY_AFTER_SECONDS = 60.0

VALID_SOURCES = ("rise", "ai_sweden")
VALID_LANGS = ("sv", "en")
VALID_PAGE_TYPES = ("event", "news", "project", "page")
SOURCE_NAMES = {"rise": "RISE", "ai_sweden": "AI Sweden"}


def _env_str(env: Mapping[str, str], key: str, default: str) -> str:
    value = env.get(key)
    if value is None or not value.strip():
        return default
    return value.strip()


def _env_int(env: Mapping[str, str], key: str, default: int, *, minimum: int) -> int:
    raw = env.get(key)
    if raw is None or not raw.strip():
        return default
    try:
        value = int(raw.strip())
    except ValueError as exc:
        raise ValueError(f"{key} must be an integer, got {raw!r}") from exc
    if value < minimum:
        raise ValueError(f"{key} must be >= {minimum}, got {value}")
    return value


def _env_float(env: Mapping[str, str], key: str, default: float, *, minimum: float) -> float:
    raw = env.get(key)
    if raw is None or not raw.strip():
        return default
    try:
        value = float(raw.strip())
    except ValueError as exc:
        raise ValueError(f"{key} must be a number, got {raw!r}") from exc
    if value < minimum:
        raise ValueError(f"{key} must be >= {minimum}, got {value}")
    return value


@dataclass(frozen=True)
class UpstreamConfig:
    url: str = DEFAULT_UPSTREAM_MCP_URL
    timeout_seconds: float = DEFAULT_TIMEOUT_SECONDS
    rate_limit: int = DEFAULT_RATE_LIMIT
    rate_window_seconds: float = DEFAULT_RATE_WINDOW_SECONDS
    retry_after_default_seconds: float = DEFAULT_RETRY_AFTER_SECONDS

    @classmethod
    def from_env(cls, env: Mapping[str, str] | None = None) -> "UpstreamConfig":
        source = os.environ if env is None else env
        url = _env_str(source, "UPSTREAM_MCP_URL", DEFAULT_UPSTREAM_MCP_URL)
        if not url.startswith(("http://", "https://")):
            raise ValueError(f"UPSTREAM_MCP_URL must be an http(s) URL, got {url!r}")
        return cls(
            url=url,
            timeout_seconds=_env_float(source, "UPSTREAM_TIMEOUT_SECONDS", DEFAULT_TIMEOUT_SECONDS, minimum=0.1),
            rate_limit=_env_int(source, "UPSTREAM_RATE_LIMIT", DEFAULT_RATE_LIMIT, minimum=1),
            rate_window_seconds=_env_float(
                source, "UPSTREAM_RATE_WINDOW_SECONDS", DEFAULT_RATE_WINDOW_SECONDS, minimum=1.0
            ),
            retry_after_default_seconds=_env_float(
                source, "UPSTREAM_RETRY_AFTER_DEFAULT_SECONDS", DEFAULT_RETRY_AFTER_SECONDS, minimum=0.0
            ),
        )


@dataclass(frozen=True)
class ServerSettings:
    transport: str = "http"
    host: str = DEFAULT_MCP_HOST
    port: int = DEFAULT_MCP_PORT
    path: str = DEFAULT_MCP_PATH

    @classmethod
    def from_env(cls, env: Mapping[str, str] | None = None) -> "ServerSettings":
        source = os.environ if env is None else env
        transport = _env_str(source, "MCP_TRANSPORT", "http").lower()
        if transport in ("http", "streamable-http", "streamable_http"):
            transport = "http"
        if transport not in ("http", "stdio"):
            raise ValueError(f"MCP_TRANSPORT must be 'http' or 'stdio', got {transport!r}")
        path = _env_str(source, "MCP_PATH", DEFAULT_MCP_PATH)
        if not path.startswith("/"):
            path = "/" + path
        return cls(
            transport=transport,
            host=_env_str(source, "MCP_HOST", DEFAULT_MCP_HOST),
            port=_env_int(source, "MCP_PORT", DEFAULT_MCP_PORT, minimum=1),
            path=path,
        )
