# Arkitektur

Agent Office är en **issue-driven software factory** som körs på en enda
OpenCode-server i en container. Den följer mattpococks begrepp: **task**,
**trigger**, **run**, **runner**, **ticket tracker**, **git host** och
**orchestrator**.

| Slot | Produkt |
|---|---|
| Ticket tracker | GitHub Issues (`factory`-label = kö) |
| Git host | GitHub (`factory/<job-id>`-grenar, PR mot `main`) |
| Orchestrator | `orchestrator`-agenten i OpenCode + `factory/bin/job`/`route`/`gate` |
| Runner | Containern `agent-office` (OpenCode 2.6.6, Python 3, git, gh) |
| Observability | Pixel Office-kontoret (`:4777`) + `factory/jobs/` + PR-kommentarer |
| Trigger | Människa i Desktop/Web/CLI, `/factory`, eller schemalagd triage var 15:e min |

## Livscykeln

```
                 ┌─────────────── människa ───────────────┐
                 │ Desktop / Web / CLI      GitHub issue  │
                 │ "gör X"                  label: factory │
                 └──────────────┬─────────────────┬─────────┘
                                ▼                 ▼
                         orchestrator (primary)  ◀── schemalagd triage (15 min)
                                │
                     job new  →  factory/jobs/<id>/  +  worktree factory/worktrees/<id>  (gren factory/<id>)
                                │
                       ┌────────▼────────┐
                       │     intake      │  ACCEPT | NEEDS-INFO | REJECT   → intake.md + issue-kommentar/label
                       └────────┬────────┘
                                │ ACCEPT → route (risk + surfaces → reviewers)
                       ┌────────▼────────┐
                       │ project-manager │  spec.md (acceptanskriterier + testplan)
                       └────────┬────────┘
                                │
              ┌─────────────────▼──────────────────┐
              │ frontend-dev / backend-dev /       │  commit + push + draft PR ("Closes #n")
              │ programmer  →  qa-engineer         │  build.md, round-N/qa.md
              └─────────────────┬──────────────────┘
                                │
                         gate: factory/checks.sh   (FAIL → builders; skrivs round-N/checks.md)
                                │ PASS
              ┌─────────────────▼──────────────────┐
              │ reviewer-code + compliance-officer │  alltid
              │ + designer (ui) + reviewer-security│  vid surface
              │ (security)                          │  round-N/review-*.md  VERDICT: PASS|CHANGES
              └─────────────────┬──────────────────┘
                         CHANGES → builders (max 3 rundor)
                                │ all PASS
                       ┌────────▼────────┐
                       │    approver     │  decision.md: APPROVE | ESCALATE
                       └────────┬────────┘  PR-kommentar + label factory:review | factory:needs-human
                                │
                                ▼
                   Pull request → MÄNNISKAN granskar och mergar
```

## Varför det ser ut så här

- **Allt state är filer.** `factory/jobs/<id>/job.json` + varje agents rapport.
  `factory/bin/job` är enda skrivaren av `job.json` och vägrar olagliga
  övergångar. En kraschad session kan återupptas från senaste steget.
- **Worktree per jobb.** Bygget sker i `factory/worktrees/<id>` på grenen
  `factory/<id>`; huvudkatalogen (`/workspace`) är alltid ren `main`.
- **Deterministiska gates före mänsklig/LLM-bedömning.** `gate` kräver att
  grenen har commits, är ren, inte rört skyddade filer (`factory/**`,
  `.opencode/**`, `.github/**`) och att `factory/checks.sh` passerar. Först då
  startar granskare.
- **Alltid mänsklig merge.** Approver får aldrig merga; alla gröna PR:er får
  label `factory:review` och lämnas till människan. `ESCALATE` ställer exakt en
  fråga och sätter `factory:needs-human`.
- **Kunskapsbasen är skills.** Varje agents procedurkunskap ligger i en
  Agent Skills-skill (`SKILL.md` + `references/`), inte i agentprompten.
  Agentfilerna är tunna: roll, modell, vilka skills som ska laddas och
  regler för in-/utdata.
- **Kontoret är observatören.** Pixel Office läser OpenCodes riktiga events
  (sessioner, verktygsanrop, filer, tokens/kostnad). Den patchade rollkartan
  ger våra agenter egna etiketter och rum.

## Modellval (OpenCode Go – open source-modeller)

| Roll | Modell | Varför |
|---|---|---|
| orchestrator, project-manager, designer, reviewer-code, reviewer-security, compliance-officer, approver | `opencode-go/glm-5.3` | GLM-5.3 (öppna vikter, 1M kontext): planering, granskning och slutbeslut. Oberoende modellfamilj från byggarna. |
| intake, frontend-dev, backend-dev, programmer, qa-engineer | `opencode-go/deepseek-v4.1-flash` | DeepSeek V4.1 Flash 1214 (öppna vikter, 1M kontext, agentisk): snabb och billig triage, kod och QA. |

Modellerna nås via **OpenCode Go** (`opencode-go/...`, nyckel i `OPENCODE_API_KEY`).
OpenRouter-nyckeln finns kvar som alternativ/fallback och kan användas genom att
byta `model:` i agentfilerna, t.ex. `openrouter/deepseek/deepseek-v4.1-flash-1214`
($0.15/$0.60 per miljon tokens) eller `openrouter/z-ai/glm-5.3` (mycket billig
input). `python3 factory/bin/validate.py` vaktar modellvalet.

Kostnaden per jobb syns i kontoret (tokens/kostnad från OpenCode).

## Källor

Se `docs/credits.md` (agentskills.io, zazencodes, mattpocock/skills, skills.sh).
