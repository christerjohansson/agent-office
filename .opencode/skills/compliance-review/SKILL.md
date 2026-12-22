---
name: compliance-review
description: Broad compliance review of every Agent Office job. Use as compliance-officer to check secrets, license compatibility, privacy/PII and GDPR, a security baseline, accessibility and attribution, and write a verdict report.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Compliance review

You run on **every** job. Check the areas below, mark each `No findings`,
`N/A (reason)` or list findings. Read `references/controls.md` for the full
control list.

## Inputs

`job.json`, `intake.md`, `spec.md`, `build.md`, the diff
(`git -C factory/worktrees/<job-id> diff origin/main...HEAD`), new/changed
files, dependency manifests and lockfiles. Also check the PR description and
comments made by agents.

## Control areas

1. **Secrets & credentials** — no keys, tokens, passwords, private keys or
   connection strings in code, tests, fixtures, logs, PR text or job files.
2. **Licenses & attribution** — every new dependency and copied snippet has a
   license compatible with MIT; copied third-party text keeps its attribution;
   no unlicensed assets.
3. **Privacy / PII / GDPR** — personal data minimised, purpose-limited, not
   logged, not sent to third parties without need; deletion and retention
   handled where relevant; no real personal data in tests or fixtures.
4. **Security baseline** — OWASP Top 10 sanity check of the diff (see
   `security-review` skill for depth when the `security` surface is active).
5. **Accessibility** — for UI changes: WCAG 2.2 AA basics (keyboard, labels,
   contrast, focus, alt text, reduced motion).
6. **Attribution & provenance** — changes adapted from other projects credit
   the source; agent-generated content does not claim false authorship.
7. **Records** — logs/audit entries added by the change contain no secrets or
   PII and are not used to make decisions about people without a stated basis.

## Output: `factory/jobs/<job-id>/round-<n>/review-compliance.md`

```markdown
VERDICT: PASS|CHANGES

## Summary
- 3–5 bullets.

## Secrets & credentials
No findings | findings
## Licenses & attribution
...
## Privacy / PII / GDPR
...
## Security baseline
...
## Accessibility
N/A — not a UI change | ...
## Attribution
...
## Findings
### Blocking
- [control] [file:line] evidence → requirement → fix.
### Non-blocking
...
```

**Blocking** (forces CHANGES): any secret; a license conflict; real PII in the
repo; a high-severity security issue; a WCAG failure that makes a control
unusable. Non-blocking items are recorded for the approver. Never edit
product code or other job files. Reply with:
`compliance:<job-id>: <VERDICT> <n> blocking`.
