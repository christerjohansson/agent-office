"""Entry point: ``python -m server``.

Streamable HTTP is the documented and deployed transport (default
0.0.0.0:8765 at /mcp). Stdio is available only for optional local development
via MCP_TRANSPORT=stdio; the Windows client never uses it.
"""

from __future__ import annotations

import sys

from .app import create_server
from .config import ServerSettings, UpstreamConfig


def main() -> int:
    settings = ServerSettings.from_env()
    config = UpstreamConfig.from_env()
    server = create_server(config=config)
    if settings.transport == "stdio":
        server.run(transport="stdio")
        return 0
    server.run(
        transport="streamable-http",
        host=settings.host,
        port=settings.port,
        streamable_http_path=settings.path,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
