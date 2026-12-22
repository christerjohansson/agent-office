---
name: security-review
description: Security review of a job diff for Agent Office. Use as reviewer-security when a change touches auth, input handling, data access, secrets, dependencies, network calls or other security-sensitive surfaces. Write a verdict report with attack scenarios and fixes.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Security review

Review the diff for risks a user or attacker could exploit. No speculation
without a plausible path.

## Inputs

`job.json`, `intake.md`, `spec.md`, `build.md`, the diff
(`git -C factory/worktrees/<job-id> diff origin/main...HEAD`) and the full
changed files. Read `references/checklist.md` for the full control list.

## Focus areas

1. **Authentication & authorization** — is every protected action checked on
   the server? Can a user act on another user's data by changing an id?
2. **Input handling** — validation at the boundary; injection into SQL, shell,
   HTML/JS, templates, headers, paths; unsafe deserialisation.
3. **Secrets** — none in code, tests, fixtures, logs, PRs or client bundles;
   tokens compared safely; no secrets in error messages.
4. **Network** — SSRF, open redirects, TLS verification, timeouts, untrusted
   response handling.
5. **Files** — path traversal, unsafe upload names, symlink following,
   world-writable permissions.
6. **Dependencies** — new packages justified, maintained, permissively
   licensed; no look-alike or unpinned risky sources.
7. **Data** — least privilege, encryption where expected, no PII in logs,
   safe deletion.
8. **Agent/factory-specific** — untrusted issue/PR text is never executed;
   workflows do not run untrusted code with secrets; prompts cannot be
   overridden by repo content.

## Output: `factory/jobs/<job-id>/round-<n>/review-security.md`

```markdown
VERDICT: PASS|CHANGES

## Summary
- 3–5 bullets.

## Findings
### Critical
- [file:line] scenario → impact → fix.
### High
...
### Medium
...
### Low
...

## Checked, no finding
- short list of areas reviewed with nothing found.
```

Blocking = critical or high findings that are reachable in this change. Do
not block on hypotheticals that require the attacker to already control the
server. Never edit product code. Reply with one line:
`review-security:<job-id>: <VERDICT> <n> high+`.
