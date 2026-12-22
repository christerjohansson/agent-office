---
name: backend-development
description: Backend implementation guidance for Agent Office builders. Use when building APIs, data models, storage, auth, background jobs, error handling, logging and backend tests.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Backend development

Follow the repository's stack if one exists; otherwise use the simplest
viable approach named in the spec. Keep the design smaller than the problem
looks.

## Checklist

- **Interfaces**: validate every input at the boundary (types, length, range,
  encoding); return clear, consistent errors; never trust client-side checks.
- **Authorization**: check authentication and authorization on every request
  or command, on the server side. Deny by default. Do not leak whether a
  resource exists to unauthorized callers.
- **Data**: keep schema changes small; if migrations exist, add one and make
  it reversible. Use parameterised queries — never string-concatenate SQL.
  Handle transactions for multi-step writes.
- **Secrets**: read from environment/secret storage; never hardcode or log
  them; never return them in API responses or error messages.
- **Logging**: structured, no secrets or personal data; log errors with enough
  context to debug but not to identify users.
- **Failure handling**: timeouts on network calls, retries only for idempotent
  operations, meaningful error messages, cleanup on failure.
- **Idempotency**: unsafe operations (webhooks, payments, job triggers) must be
  safe to retry.
- **Tests**: unit tests for logic and failure paths; integration tests for
  the API/CLI surface; no network calls to real third parties in tests.

## Report

In `build.md`, list new endpoints/commands, data changes and how each
acceptance criterion was verified.
