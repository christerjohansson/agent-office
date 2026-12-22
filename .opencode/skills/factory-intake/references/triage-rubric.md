# Triage rubric

## ACCEPT if all are true

- The request is about this repository (Agent Office: its agents, skills,
  factory scripts, docs, infra or any app code it contains).
- The desired outcome can be described in one or two sentences.
- It fits in one reviewable pull request, or can be cut to a slice that does.
- The repository already has (or the spec can define) how to verify it.

## NEEDS-INFO when

- The expected behaviour is ambiguous and the issue does not give examples.
- There is no reproduction for a bug and the repo cannot reveal the cause.
- A decision only the author can make blocks the smallest slice (target
  platform, credentials, acceptable trade-off).
- Ask at most 3 questions, numbered, each answerable in one line.

## REJECT when

- Out of scope, spam, duplicates, or asks for something unsafe or unlawful.
- It is a question, not a change request.
- It requires a product or policy decision that belongs to the human — say
  which decision.

## Risk

| Risk | Examples |
|---|---|
| low | typo, docs, comments, tests only, isolated helper with no callers |
| medium | normal feature, bug fix in existing behaviour, UI change, new docs section |
| high | auth, payments, personal data, deletion, migrations, new dependency, public API/schema change, CI/infra, anything hard to reverse |

When in doubt, choose the higher risk. High risk never means "no"; it means
more reviewers and an explicit note for the approver.

## Surfaces

| Surface | When |
|---|---|
| ui | anything a user sees or interacts with: pages, components, styles, copy in UI, accessibility |
| security | authentication, authorization, input parsing, secrets, network calls, file paths, dependencies, data access |
| compliance | personal data (PII), consent, retention, licenses, third-party content, attribution, accessibility obligations |
| docs | documentation-only changes |

## Rescoping example

Issue: "Build a full analytics dashboard with billing, exports and SSO."
→ ACCEPT at scope: read-only usage summary page with one chart; billing, exports
and SSO listed under Out of scope and proposed as follow-up issues.
