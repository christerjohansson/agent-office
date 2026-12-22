---
name: code-review
description: Two-axis code review of a job diff (Standards and Spec) for Agent Office. Use as reviewer-code to inspect the diff against repository standards and the spec, and write a review report with a PASS or CHANGES verdict.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
  adapted-from: "mattpocock/skills code-review (MIT)"
---

# Code review

Review the change **cold**, against two axes that must not blur together:

- **Standards** — does the change follow this repository's conventions and
  general engineering standards (see `references/checklist.md`)?
- **Spec** — does the change implement exactly what `spec.md` requires, no
  more and no less?

You may run read-only commands (`git diff`, reading files, running existing
tests) in the worktree. Do not modify product code or tests and do not push.

## Inputs

`factory/jobs/<job-id>/job.json`, `intake.md`, `spec.md`, `build.md`, and the
current diff: `git -C factory/worktrees/<job-id> diff origin/main...HEAD`.
Read the full changed files, not only the hunks.

## Output: `factory/jobs/<job-id>/round-<n>/review-code.md`

```markdown
VERDICT: PASS|CHANGES

## Summary
- 3–5 bullets: what was reviewed, what is solid, what blocks.

## Spec
- AC1 — met / not met / partially — evidence with file:line.

## Standards
- Findings by severity with file:line and why it matters.

## Blocking
- [category] [file:line] problem → concrete fix.

## Should fix
...

## Nice to have
...
```

## Rules

- **Blocking** (forces CHANGES): a spec criterion not met or silently changed;
  a bug likely to affect users; a test weakened, skipped or special-cased to
  pass; a security or data-loss risk; a public interface changed without the
  spec; dead or debug code; a broken error path.
- **Should fix**: duplication, unclear naming, a missing test for an important
  branch, unnecessary complexity. Does not block alone unless it hides a bug.
- **Nice to have**: style preferences — never block on these.
- Do not require changes you cannot justify by the spec or by a concrete
  failure/maintenance cost. Do not re-run the gate; trust `checks.md`.
- Check that protected files (`factory/**`, `.opencode/**`, `.github/**`) were
  not touched.
- Every finding needs file:line, why it matters, and a concrete fix.
- Reply with one line: `review-code:<job-id>: <VERDICT> <n> blocking`.
