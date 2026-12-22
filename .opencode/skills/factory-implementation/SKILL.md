---
name: factory-implementation
description: Shared workflow for builders (frontend-dev, backend-dev, programmer) in the Agent Office factory. Use when implementing a job in its worktree: read spec and reports, make the smallest change, test, commit, push, open the draft PR and write build.md.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Factory implementation

You build one job in its own worktree. The orchestrator, QA and reviewers only
see what you commit, push and write down.

## Workspace

- Worktree: `factory/worktrees/<job-id>` on branch `factory/<job-id>`.
- Use the shell tool's `workdir` set to that path (or absolute paths).
- **Never** edit `/workspace` (the main checkout), never switch its branch,
  never push to `main`, never force-push.
- Protected paths you must not touch: `factory/**`, `.opencode/**`,
  `.github/**`. If the job truly requires changing them, stop and report it.

## Read first

1. `factory/jobs/<job-id>/job.json` (round, risk, surfaces, reviewers)
2. `intake.md` and `spec.md`
3. If `round > 1`: the latest `round-<round-1>/checks.md`, `qa.md` and every
   `review-*.md` — fix blocking findings, address majors where practical.
4. `AGENTS.md` and the repository files that define conventions and checks.
5. `context.md`, `impact.md`, `research.md` and `oracle.md` in the job folder
   when present — the explorers', librarian's and oracle's notes for this job.

## Implement

- Make the **smallest** change that satisfies every acceptance criterion.
- Follow the repository's existing stack and conventions. If none exist yet,
  use the simplest viable stack named in the spec.
- Add or update tests for the new behaviour; never weaken, skip or
  special-case an existing test to make it pass.
- Keep functions and modules small and named after the domain vocabulary in
  the spec. Handle errors, empty states and invalid input explicitly.
- Do not add dependencies unless the spec requires them; if you must, prefer
  well-maintained, permissively licensed packages and record why in `build.md`.
- No secrets, tokens, personal data or credentials in code, tests, logs or
  fixtures.
- Run the repository's check inside the worktree when useful: `bash
  factory/checks.sh` in agent-office jobs, or the check command in the target
  profile/`AGENTS.md` for external target-repo jobs (networth: `bash
  /workspace/factory/targets/check.sh` with the worktree as workdir). The
  gate runs it again; a green local run does not replace the gate.

## Commit, push, PR

```bash
# in factory/worktrees/<job-id>
git status --short
git add -A
git commit -m "feat(<job-id>): <short summary>"
git push -u origin factory/<job-id>
```

On the first round, open a **draft** PR (see
`factory-orchestration/references/github-workflow.md`). Write the PR body to
`factory/jobs/<job-id>/pr-body.md`:

```markdown
## Summary
- what changed and why

## Changes
- key files

## Verification
- commands run and their result

Closes #<issue-number>
```

(For local jobs without an issue, omit `Closes #...` and create the branch/PR
only if the orchestrator asked for one.) On later rounds the PR already exists:
just push and update the body if the scope changed.

## build.md (required every round)

Write `factory/jobs/<job-id>/build.md`:

```markdown
# Build — round <round>

## Summary
- 3–5 bullets: what changed, tests, anything reviewers must know.

## Changes
Files and what each does.

## Verification
Commands run and results.

## Open items
Anything unresolved or that the reviewer/approver should decide.
```

Reply with one line: `build:<job-id>: <short sha> <n files> <checks summary>`
