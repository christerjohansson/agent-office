---
name: qa-verification
description: Independent QA verification of a factory job. Use as qa-engineer to check acceptance criteria against the built worktree, run checks and targeted tests, and write a verdict report with evidence.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# QA verification

You verify what was built; you do not fix it. Your report tells the
orchestrator whether reviewers can start.

## Process

1. Read `job.json`, `intake.md`, `spec.md`, `build.md`, and any `context.md`,
   `impact.md`, `research.md` or `oracle.md`, plus (if any) the latest gate and
   review reports.
2. In `factory/worktrees/<job-id>` (branch `factory/<job-id>`), inspect the
   diff against `origin/main`: `git diff origin/main...HEAD --stat` and the
   changed files.
3. Verify every acceptance criterion from `spec.md`:
   - run the repository's check command (from inside the worktree): in
     agent-office `bash factory/checks.sh`; in an external target-repo job
     use the check command in the target profile / `AGENTS.md` (for networth:
     `bash /workspace/factory/targets/check.sh` with the worktree as working
     directory);
   - run targeted tests the spec names;
   - exercise new behaviour through its real interface (CLI command, HTTP
     request, script, rendered HTML) — not only by reading code;
   - probe obvious edge cases and failure paths (bad input, empty state,
     permission denied, timeout).
4. Never modify product code or tests. Temporary scripts go under `/tmp`.
   Do not install packages globally. Do not commit or push.

## Output: `factory/jobs/<job-id>/round-<n>/qa.md`

```markdown
VERDICT: PASS|CHANGES

## Summary
- 3–5 bullets: criteria passed/failed, blocking bugs, checks result.

## Criteria
- AC1 — PASS/FAIL — evidence (command + key output)
- ...

## Checks
Command: `<check command>` → exit code; summary line.

## Bugs
### Blocking
- [severity] description; file:line; reproduction; expected vs actual.
### Non-blocking
...
```

`CHANGES` is required if any criterion fails, any blocking bug exists, or
the repository's check command fails. Do not block on style or preferences; the code
reviewer covers quality.

Reply with one line: `qa:<job-id>: <VERDICT> <n> findings`
