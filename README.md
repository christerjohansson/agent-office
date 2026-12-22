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
| `orchestrator` | GLM-5.3 | Boss: tar emot, bedömer, delegerar, kör scripts, sammanfattar till människan |
| `intake` | DeepSeek V4.1 Flash | Triage av issue: ACCEPT / NEEDS-INFO / REJECT, risk + surfaces |
| `explore` | DeepSeek V4.1 Flash | Utforskare (Ella): kartlägger kodbasen read-only → `context.md` |
| `explorer` | DeepSeek V4.1 Flash | Utforskare (Emil): konsekvens- och riskanalys → `impact.md` |
| `librarian` | DeepSeek V4.1 Flash | Bibliotekarie (Lotte): externa källor, SDK/API-docs, specar → `research.md` |
| `oracle` | GLM-5.3 | Orákel (Orla): arkitektur- och designkonsult för medium/hög risk → `oracle.md` |
| `project-manager` | GLM-5.3 | Spec med krav, acceptanskriterier, icke-mål och testplan |
| `designer` | GLM-5.3 | UX/UI, designsystem, tillgänglighet; granskar UI-ändringar |
| `frontend-dev` | DeepSeek V4.1 Flash | Implementerar frontend i worktreen |
| `backend-dev` | DeepSeek V4.1 Flash | Implementerar backend/API/data i worktreen |
| `programmer` | DeepSeek V4.1 Flash | Generalist/fullstack när uppgiften inte är ren front/back |
| `qa-engineer` | DeepSeek V4.1 Flash | Verifierar mot acceptanskriterier, kör checks, skriver QA-rapport |
| `reviewer-code` | GLM-5.3 | Kodgranskning: Standards + Spec |
| `reviewer-security` | GLM-5.3 | Säkerhetsgranskning (OWASP, auth, secrets) |
| `compliance-officer` | GLM-5.3 | Bred compliance: secrets, licenser, PII/GDPR, OWASP, WCAG 2.2 AA |
| `approver` | GLM-5.3 | Slutlig kvalitetskontroll: APPROVE eller ESCALATE |

### Pixel Office-karaktärerna

Pixel Office har nio fasta karaktärer. Så här mappas de till våra agenter
(pluginens rollkarta är patchad i `infra/pixel-office/pixel-office.js`):

| Karaktär | Agent(er) | Roll i kontoret |
|---|---|---|
| Otto | `orchestrator` | Boss/orchestrator (huvudsessionen) |
| Ella & Emil | `explore`, `explorer` | Explorers – två platser; körs parallellt före spec |
| Lotte | `librarian`, `intake` | Librarian – extern research; tar också intake (issue-triage) när platsen är ledig |
| Orla | `oracle`, `project-manager` | Oracle – arkitektur/designkonsult; tar också projektledarens spec-arbete |
| Fritz & Frieda | `frontend-dev`, `backend-dev`, `programmer` | Fixers – de två första samtidigt körande byggarna |
| Dani | `designer` | Designer |
| Rita | `reviewer-code`, `reviewer-security`, `compliance-officer`, `approver`, `qa-engineer` | Reviewer – första reviewer-roll-sessionen (QA, granskare eller approver) |
| **Networth-worker** | `networth-worker` | Fixers – Pixel Office-presence för en extern, kortlivad networth-worker-container |

Alla våra agenter mappar nu till en standardplats. Temp-karaktärer dyker bara
upp när platserna är upptagna: t.ex. fler än två samtidiga byggare (fixer),
fler än en samtidig QA/granskare/approver (reviewer) eller när två
oracle-roll-sessioner (t.ex. project-manager och oracle) körs samtidigt.
Rollkartan bygger på agent-ID:n, så Otto väljer dem med samma `subagent`-anrop
som övriga (`explore`/`explorer` i par, `librarian` vid externa fakta,
`oracle` vid medium/hög risk – se `factory-orchestration`-skillen).

Externa networth-jobb speglas in i samma Pixel Office-rum: workerns orkestrator
blir rummets Otto och dess subagenter (rollmappade enligt tabellen ovan) dyker
upp som barnagenter med titeln `Networth #<n> · …` via `infra/worker/mirror.mjs`
– se `infra/README.md`.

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
| `codebase-exploration` | explore, explorer |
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

### Utökad kunskapsbas (fas 2)

Importerade och anpassade till Agent Office/OpenCode, med källhänvisning i
varje `SKILL.md` och licenser i `docs/licenses/` (se `docs/credits.md`):

| Källa | Skills |
|---|---|
| `mattpocock/skills` (MIT) | `tdd`, `diagnosing-bugs`, `domain-modeling`, `codebase-design`, `to-spec`, `to-tickets`, `pr`, `research`, `retro`, `grilling`, `writing-for-agents` |
| `addyosmani/agent-skills` (MIT) | `accessibility-engineering`, `documentation-and-adrs`, `planning-and-task-breakdown`, `api-and-interface-design`, `spec-driven-development` |
| `anthropics/skills` (Apache-2.0) | `frontend-design` |
| `anthropics/knowledge-work-plugins` (Apache-2.0) | `compliance-check` |

Varje ny skill följer Agent Skills-specifikationen: `name` = katalognamn,
`description`, `license`, `metadata` (källa + commit) och referensfiler under
`references/` / `scripts/`. `python3 factory/bin/validate.py` kräver alla 31
skills (30 tidigare + `codebase-exploration`) och att alla relativa länkar
fungerar.

## Infrastruktur

Stacken `agent-office` körs via Dockhand på NAS:en:

| Värd | Container | Innehåll |
|---|---|---|
| `/volume1/docker/agent-office/workspace` | `/workspace` | Detta git-repo (klonas av containern) |
| `/volume1/docker/agent-office/config` | `/root/.config/opencode` | config, agenter, skills, plugin |
| `/volume1/docker/agent-office/data` | `/root/.local/share/opencode` | sessions-DB, loggar |
| `/volume1/docker/agent-office/state` | `/root/.local/state/opencode` | state |
| `/volume1/docker/agent-office/cache` | `/root/.cache/opencode` | cache |

- **Kontor:** `http://192.168.0.100:4777` (token) - pixel-office med våra roller.
- **OpenCode API / Desktop:** `http://192.168.0.100:4096` (basic auth `opencode` + lösenord).
- **Externa jobb:** issues med label `factory` i `christerjohansson/networth` plockas automatiskt upp av `infra/dispatch.sh`, som startar en kortlivad worker-container (`networth-job-<n>`) med en färsk klon av networth, networths egna checks och en Pixel Office-presence (`networth-worker`). Workerns orkestrator och alla dess subagenter speglas live in i rummet ”Networth - externa jobb” (`infra/worker/mirror.mjs`); se `infra/README.md`.
- Se `infra/README.md` för drift, hemligheter och desktop-anslutning.

## Utveckling

```bash
python3 factory/bin/validate.py     # validera agenter, skills, config
bash factory/checks.sh              # gate: validering + scripts/checks/*.sh
```

Kodprojekt lägger sina tester i körbara skript under `scripts/checks/` (t.ex.
`scripts/checks/mcp.sh`). `factory/checks.sh` kör dem automatiskt, både lokalt
och i gaten. Skriptet ska vara icke-interaktivt, deklarera/installera sina
beroenden (Python 3 + pip och Node + npm finns i containern) och avsluta med
felkod vid fel. `python3 factory/bin/validate.py` kräver att nya skills är
registrerade i `REQUIRED_SKILLS`.

Licens: MIT. Källor och attribution: `docs/credits.md`.
