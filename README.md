# Agent Office

En **software factory** som körs på OpenCode i en container på Synology DS720+.
Människor beställer arbete via OpenCode Desktop, webbläsaren eller genom att
lägga GitHub-issues med labeln `factory`. Orkestreringsagenten (`orchestrator`)
bedömer uppgiften, delegerar till teamet och ser till att allt gatas av
deterministiska checks och granskas innan en pull request lämnas tillbaka till
människan för slutlig granskning och merge.

## Så fungerar det

```
GitHub issue (label: factory)  ──┐
människa i Desktop / web / CLI ──┴─▶  orchestrator (boss)
                                          │
              ┌───────────────────────────┼──────────────────────────────┐
              ▼                           ▼                              ▼
           intake                  project-manager                 (team)
     ACCEPT / NEEDS-INFO /         spec.md                    designer, frontend-dev,
     REJECT + risk/surfaces                                    backend-dev, programmer,
              │                                                qa-engineer
              ▼
      spec → build (branch factory/<id>) → gate (checks.sh)
              │                                 │ FAIL → builders
              ▼ PASS
   reviewer-code + compliance-officer (+ designer på UI, + reviewer-security på security)
              │ CHANGES → builders
              ▼ PASS
          approver → APPROVE (PR redo för dig) | ESCALATE (fråga till dig)
              │
              ▼
     Pull request → DU granskar och mergar
```

- **Allt arbete sker i jobb**: `factory/jobs/<job-id>/` innehåller `job.json`,
  `intake.md`, `spec.md`, `build.md`, `round-N/*`, `decision.md`.
- **Bygget sker i en egen worktree**: `factory/worktrees/<job-id>/` på grenen
  `factory/<job-id>`. Huvudkatalogen (`/workspace`) rörs inte.
- **Ingen auto-merge.** Fabriken öppnar PR och kommenterar; människan mergar.
- **Schemalagd triage** var 15:e minut: containern räknar öppna `factory`-issues
  och startar en triage-session när det finns något att göra.

## Roller

| Agent | Modell | Ansvar |
|---|---|---|
| `orchestrator` | sonnet-5.6 | Boss: tar emot, bedömer, delegerar, kör scripts, sammanfattar till människan |
| `intake` | haiku-5.5 | Triage av issue: ACCEPT / NEEDS-INFO / REJECT, risk + surfaces |
| `project-manager` | sonnet-5.6 | Spec med krav, acceptanskriterier, icke-mål och testplan |
| `designer` | sonnet-5.6 | UX/UI, designsystem, tillgänglighet; granskar UI-ändringar |
| `frontend-dev` | sonnet-5.6 | Implementerar frontend i worktreen |
| `backend-dev` | sonnet-5.6 | Implementerar backend/API/data i worktreen |
| `programmer` | sonnet-5.6 | Generalist/fullstack när uppgiften inte är ren front/back |
| `qa-engineer` | sonnet-5.6 | Verifierar mot acceptanskriterier, kör checks, skriver QA-rapport |
| `reviewer-code` | sonnet-5.6 | Kodgranskning: Standards + Spec |
| `reviewer-security` | sonnet-5.6 | Säkerhetsgranskning (OWASP, auth, secrets) |
| `compliance-officer` | sonnet-5.6 | Bred compliance: secrets, licenser, PII/GDPR, OWASP, WCAG 2.2 AA |
| `approver` | sonnet-5.6 | Slutlig kvalitetskontroll: APPROVE eller ESCALATE |

## Knowledge base

Alla skills ligger i `.opencode/skills/` och följer
[Agent Skills-specifikationen](https://agentskills.io/specification):
`<namn>/SKILL.md` med YAML-frontmatter (`name` = katalognamn, `description`),
plus valfria `references/`, `scripts/`, `assets/`. Progressiv disclosure –
detaljer ligger i `references/`.

| Skill | Används av |
|---|---|
| `factory-orchestration` | orchestrator |
| `factory-intake` | intake |
| `spec-writing` | project-manager |
| `factory-implementation` | frontend-dev, backend-dev, programmer |
| `frontend-development` | frontend-dev, programmer |
| `backend-development` | backend-dev, programmer |
| `design-review` | designer |
| `qa-verification` | qa-engineer |
| `code-review` | reviewer-code |
| `security-review` | reviewer-security |
| `compliance-review` | compliance-officer |
| `release-approval` | approver |

## Infrastruktur

Stacken `agent-office` körs via Dockhand på NAS:en:

| Värd | Container | Innehåll |
|---|---|---|
| `/volume1/docker/agent-office/workspace` | `/workspace` | Detta git-repo (klonas av containern) |
| `/volume1/docker/agent-office/config` | `/root/.config/opencode` | config, agenter, skills, plugin |
| `/volume1/docker/agent-office/data` | `/root/.local/share/opencode` | sessions-DB, loggar |
| `/volume1/docker/agent-office/state` | `/root/.local/state/opencode` | state |
| `/volume1/docker/agent-office/cache` | `/root/.cache/opencode` | cache |

- **Kontor:** `http://192.168.0.100:4777` (token) – pixel-office med våra roller.
- **OpenCode API / Desktop:** `http://192.168.0.100:4096` (basic auth `opencode` + lösenord).
- Se `infra/README.md` för drift, hemligheter och desktop-anslutning.

## Utveckling

```bash
python3 factory/bin/validate.py     # validera agenter, skills, config
bash factory/checks.sh              # gate
```

Licens: MIT. Källor och attribution: `docs/credits.md`.
