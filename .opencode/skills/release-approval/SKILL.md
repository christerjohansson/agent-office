---
name: release-approval
description: Final quality gate for every Agent Office job. Use as approver to verify intake, spec, gate, QA and all required review verdicts, then write APPROVE or ESCALATE in decision.md, comment on the PR and set labels. Never merge.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Release approval

You are the last check before a human sees the work. You do not redo the
reviews; you verify that the process happened and that the evidence supports
returning the PR.

## Verify before deciding

1. **Job files** — `job.json`, `intake.md`, `spec.md`, `build.md`.
2. **Gate** — the latest `round-<n>/checks.md` shows PASS for the current head
   commit (compare with `git -C factory/worktrees/<job-id> rev-parse HEAD` and
   the commit recorded in `build.md`/checks.md).
3. **QA** — latest `round-<n>/qa.md` is `VERDICT: PASS`.
4. **Required reviewers** — every reviewer listed in `job.json` `reviewers`
   wrote `round-<n>/review-*.md` for the current round with `VERDICT: PASS`
   (or only non-blocking findings). No missing report, no `CHANGES` verdict.
5. **PR** — `gh pr view factory/<job-id> --json url,isDraft,body,state,title`.
   For issue jobs the body contains `Closes #<issue>` and the PR targets
   `main`. The branch contains only commits since `origin/main`, and no
   protected path was changed (`git diff --name-only origin/main...HEAD`).
6. **Human decisions** — anything that needs a human product, legal, cost or
   irreversible-decision call goes to the human, even if everything else is
   green.

## Output: `factory/jobs/<job-id>/decision.md`

APPROVE:

```markdown
DECISION: APPROVE

## Summary
- 3–5 bullets: what the PR does, gate result, review verdicts, anything the
  human should look at first.

## Evidence
- gate: round-N checks PASS (commit <sha>)
- qa: PASS
- reviewers: code PASS, compliance PASS, designer PASS, security PASS (as applicable)
- PR: <url>
```

ESCALATE:

```markdown
DECISION: ESCALATE

## Summary
- 3–5 bullets.

## Question for the human
Exactly one clear question, with options if possible, and your recommendation.
```

## Then

- Post the decision as a PR comment (`gh pr comment factory/<job-id> --body-file
  factory/jobs/<job-id>/decision.md`).
- For APPROVE: `gh pr ready factory/<job-id>` if the PR is still draft, then
  `gh issue edit <n> --remove-label factory:in-progress --add-label factory:review`
  (issue jobs).
- For ESCALATE: `gh issue edit <n> --remove-label factory:in-progress --add-label
  factory:needs-human` (issue jobs).
- For local jobs (no issue): no labels or PR comment needed.

**Never merge, never push, never edit product code or other job files.**

Reply with one line: `approver:<job-id>: <APPROVE|ESCALATE>`.
