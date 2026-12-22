# Drift – Agent Office på Synology DS720+

Stacken heter `agent-office` och körs via Dockhand (`http://192.168.0.100:3866`).
Allt som behövs för att återskapa den finns i `infra/dockhand/compose.yml`.

## Bind mounts

| Värd (NAS) | Container | Innehåll |
|---|---|---|
| `/volume1/docker/agent-office/workspace` | `/workspace` | Git-repot `christerjohansson/agent-office` (klonas vid första start) |
| `/volume1/docker/agent-office/config` | `/root/.config/opencode` | `opencode.json`, `plugins/`, `pixel-office.json` |
| `/volume1/docker/agent-office/data` | `/root/.local/share/opencode` | Sessions-DB, loggar |
| `/volume1/docker/agent-office/state` | `/root/.local/state/opencode` | State (pty m.m.) |
| `/volume1/docker/agent-office/cache` | `/root/.cache/opencode` | Cache, nedladdade binärer |

Filerna blir root-ägda (containern kör som root). Mappen
`/volume1/docker/agent-office` skapas av Docker om den inte finns.

## Hemligheter (Dockhand, `isSecret`)

| Variabel | Värde | Används till |
|---|---|---|
| `OPENCODE_API_KEY` | OpenCode Go-nyckel (`oc_sk_...`) | **Primär LLM** för alla agenter: `opencode-go/glm-5.3` och `opencode-go/deepseek-v4.1-flash` |
| `OPENROUTER_API_KEY` | OpenRouter-nyckel | Alternativ/fallback (DeepSeek, GLM, m.fl. via `openrouter/...`) |
| `OPENCODE_SERVER_PASSWORD` | slumpad sträng | basic auth på `:4096` (mappas till `OPENCODE_PASSWORD`) |
| `PIXEL_OFFICE_TOKEN` | slumpad sträng | `?token=...` för kontoret på `:4777` |
| `GITHUB_TOKEN` | fine-grained PAT för `christerjohansson/agent-office` **och `christerjohansson/networth`** | `gh` i containern/workers: issues, kommentarer, labels, PR, git push i båda repona |
| `DOCKHAND_TOKEN` | Dockhand API-token (samma som i `~/.config/dockhand/token`) | `infra/dispatch.sh` skapar/städar worker-stackar i Dockhand (networth-jobb) |

PAT-behörigheter (fine-grained, båda repona): **Contents: Read and write**, **Issues: Read and write**, **Pull requests: Read and write**, **Metadata: Read**.

Lokala testvärden för `OPENCODE_SERVER_PASSWORD` och `PIXEL_OFFICE_TOKEN` sparas i
`~/.config/dockhand/agent-office.json` (utanför git, ACL-skyddad). `GITHUB_TOKEN`,
`DOCKHAND_TOKEN`, `OPENCODE_API_KEY` och `OPENROUTER_API_KEY` läggs bara i Dockhand,
aldrig i filer eller chatt.

## Skapa stacken via Dockhand-API

```powershell
$d = "$env:USERPROFILE\.config\dockhand"
$base = (Get-Content "$d\url" -Raw).Trim().TrimEnd('/')
$tok  = (Get-Content "$d\token" -Raw).Trim()
$compose = Get-Content "infra\dockhand\compose.yml" -Raw
$body = @{
  name = 'agent-office'
  compose = $compose
  start = $true
  pull = $true
  forceRecreate = $true
  envVars = @(
    @{ key='OPENROUTER_API_KEY';        value=$env:OPENROUTER_API_KEY; isSecret=$true },
    @{ key='OPENCODE_API_KEY';          value='oc_sk_...';             isSecret=$true },
    @{ key='OPENCODE_SERVER_PASSWORD';  value='...';                   isSecret=$true },
    @{ key='PIXEL_OFFICE_TOKEN';        value='...';                   isSecret=$true },
    @{ key='GITHUB_TOKEN';              value='...';                   isSecret=$true }
  )
} | ConvertTo-Json -Depth 8
Invoke-WebRequest -Uri "$base/api/stacks?env=1" -Method Post -Headers @{ Authorization = "Bearer $tok" } `
  -ContentType 'application/json' -Body $body
# Svaret är { jobId }. Följ jobbet: GET $base/api/jobs/<jobId> tills status = done.
```

Vid ändring av compose-filen: `PUT /api/stacks/agent-office/compose?env=1` med
`{"content":"...","restart":false}` (gammal Dockhand sparar bara när restart är
false), följt av `POST /api/stacks/agent-office/deploy?env=1` med
`{"pull":true,"forceRecreate":true}`.

## Startsekvens i containern

1. `apk add` – `ca-certificates`, `curl`, `git`, `github-cli`, `jq`, `bash`, `python3`, `py3-pip`, `nodejs`, `npm` (Python/pip för MCP- och backend-projekt, Node/npm för t.ex. `accessibility-engineering`s axe/pa11y-skript och frontend-verktyg).
2. Klonar repot till `/workspace` (eller `git pull --ff-only`).
3. `infra/entrypoint.sh`: skriver global `opencode.json`, kopierar vår patchade
   `pixel-office.js` till `config/plugins/`, sätter git-identitet, `gh auth setup-git`,
   skriver `pixel-office.json`, startar schemalagd triage (om `GITHUB_TOKEN` finns)
   och `exec opencode serve --hostname 0.0.0.0 --port 4096`.
4. `exec opencode serve`: laddar projektets `.opencode/agents`, `.opencode/skills`
   och `.opencode/commands`; pluginen lyssnar på `:4777` (≈ 25 s efter start).

## Öppna

- **Kontoret:** `http://192.168.0.100:4777/?token=<PIXEL_OFFICE_TOKEN>` (första
  besöket sätter cookie i ett år). Vänta tills loggen visar
  `[pixel-office] Pixel Office running`.
- **Webbläsar-UI / API:** `http://192.168.0.100:4096` – basic auth, användare
  `opencode`, lösenord `OPENCODE_SERVER_PASSWORD`.
- **OpenCode Desktop:** lägg till servern i Desktop-appen: serveradress
  `http://192.168.0.100:4096` och samma lösenord (eller använd en pair-länk från
  `opencode pair` i containern – länkar är engångs och gäller 5 minuter).

## Schemalagd triage och GitHub

- `infra/triage.sh` körs var 15:e minut (första efter 45 s). Om det finns öppna
  issues med label `factory` kör den `opencode --server ... run --agent orchestrator`
  med en triage-prompt. Seriell körning – ingen överlappning.
- Labels som skapas i repot: `factory`, `factory:needs-info`,
  `factory:in-progress`, `factory:review`, `factory:needs-human`.
- Människa: lägg upp en issue och sätt label `factory`. Fabriken tar den via
  triage → intake → spec → build → gate → review → approver → **PR som du mergar**.

```bash
gh label create factory             --color 5319E7 --description "Build this with Agent Office"
gh label create factory:needs-info  --color FBCA04 --description "Agent Office asked the author a question"
gh label create factory:in-progress --color 1D76DB --description "Agent Office is working on this"
gh label create factory:review      --color 0E8A16 --description "PR ready for human review and merge"
gh label create factory:needs-human --color D93F0B --description "Agent Office needs a human decision"
```

## Uppdatera

```bash
git push origin main                 # nya agenter/skills/scripts till GitHub
# starta om stacken i Dockhand (eller via API: deploy med pull=false, forceRecreate=true)
# containern gör git pull --ff-only och laddar om agents/skills vid start
```

För nya versioner av OpenCode eller patchen: ändra i `infra/dockhand/compose.yml`
respektive `infra/pixel-office/pixel-office.js`, committa, deploya om.

## Felsökning

| Symptom | Åtgärd |
|---|---|
| `:4096` svarar inte / hänger | `OPENCODE_DISABLE_FILEWATCHER=1` måste finnas (finns i compose). |
| `:4777` "Empty reply" | Vänta ~25 s; kontoret startar efter OpenCode-servern. |
| Kontoret visar fel roller | Kör `python3 factory/bin/validate.py`; patchen i `infra/pixel-office/pixel-office.js` ska innehålla rollmappningarna. |
| Ingen triage | `GITHUB_TOKEN` saknas/ogiltig, eller inga öppna `factory`-issues. `docker logs agent-office`. |
| `gh: not logged in` | `GH_TOKEN`/`GITHUB_TOKEN` i containern; `infra/entrypoint.sh` sätter `GH_TOKEN`. |
| 401 på `:4096` | Basic auth `opencode` + `OPENCODE_SERVER_PASSWORD`. |

## Externa målrepon – kortlivade worker-containrar (networth)

Fabriken kan köra jobb i en befintlig extern kodbas utan att blanda in den i agent-office. Registrerat målrepo är `christerjohansson/networth`.

- **Dispatch:** `infra/dispatch.sh` körs i agent-office-containern var 60:e sekund (startas av `infra/entrypoint.sh` när `DOCKHAND_TOKEN` finns). Den läser öppna `factory`-issues i `christerjohansson/networth`, skapar en worker-stack per issue via Dockhand-API (`networth-job-<issue>`) och skapar en Pixel Office-presence: en barnsession med agenten `networth-worker` (mappad till fixer-rollen) i rummet ”Networth - externa jobb”, så att workern syns som en agent i kontoret. Rummet ägs av en stabil rot-session (sparas i `/root/.local/share/agent-office/networth/parent.session`) som också är förälder till de speglade worker-agenterna.
- **Worker:** `infra/worker/compose.tmpl` + `infra/worker/entrypoint.sh`. Kortlivad container (`restart: "no"`, inga publicerade portar, inga volymer): image `ghcr.io/anomalyco/opencode:2.6.6`; entrypointen installerar git/gh/Node/npm/Python/pip, klonar networth färskt till `/workspace`, kopierar agent-office `.opencode` (agenter/skills/kommandon) till global config och factory-verktyget till `/workspace/factory` (otrackat, exkluderat via `.git/info/exclude`), läser `infra/worker/targets/networth/AGENTS.md`, startar en headless OpenCode-server och kör orkestratorn för exakt en issue. När jobbet når `needs-human` (PR redo), `rejected` eller `needs-info` avslutas containern.
- **Pixel Office-spegling:** `infra/worker/mirror.mjs` startas i workern före orkestratorn. Den prenumererar på workerns lokala OpenCode-eventström (`/api/event`), mappar v2-händelser (samma mappning som `pixel-office.js`) och skickar dem via `POST /api/ingest` (Bearer `PIXEL_OFFICE_TOKEN`) till agent-office Pixel Office. Workerns orkestratorsession mappas till rummets rot-session (Otto), och varje subagent (intake, explore, explorer, librarian, oracle, project-manager, builders, QA, reviewers, approver …) blir en barnsession i samma rum med titel `Networth #<n> · <workers titel>` och rätt roll via `pe`-kartan (Ella/Emil, Lotte, Orla, Fritz/Frieda, Dani, Rita …). Status (busy/idle/done) och verktygs-/textflöde speglas; sessionernas tidsstämplar seedingar status för aktivitet som pågick innan anslutningen. Speglingen är enkelriktad (ingen styrning från kontoret), exponerar inga portar och skickar inga hemligheter. Vid avslut skickar bryggan `session.deleted` för speglade barnsessioner och sätter rot-sessionen idle.
- **Checks i gaten:** `factory/bin/gate` använder `FACTORY_CHECK_SCRIPT=/workspace/factory/targets/check.sh` (`infra/worker/targets/networth/check.sh`) med worktreen som arbetskatalog: frontend `npm ci`, `npm run typecheck`, `npm test`, `npm run build` samt backend venv, `pip install -e "./backend[dev]"`, `pytest`. Agent-office-jobb behåller `factory/checks.sh`.
- **Synk mot origin:** workern pushar `factory/<job-id>` och öppnar PR mot `christerjohansson/networth` (`Closes #n`) samt sätter labels i networth (`factory`, `factory:in-progress`, `factory:needs-info`, `factory:review`, `factory:needs-human`). Människan mergar; fabriken mergar aldrig. Inget lokalt blir kvar.
- **Secrets till workern:** dispatchern skickar `GITHUB_TOKEN`, `OPENCODE_API_KEY`, `OPENROUTER_API_KEY` och `PIXEL_OFFICE_TOKEN` som Dockhand-secrets (`isSecret`) på worker-stacken; `OFFICE_URL` (`http://192.168.0.100:4777`) och `OFFICE_PARENT_SESSION` skickas som vanliga env-variabler. `DOCKHAND_TOKEN` stannar i agent-office-containern.
- **Städning:** när issuen inte längre är köad (`factory` saknas) och worker-containern har stoppats tar dispatchern bort worker-stacken (`DELETE /api/stacks/<namn>?volumes=true`), speglade Pixel Office-agenter (fallback via `/api/ingest` om workern avbröts utan att städa själv), Pixel Office-presence-sessionen och sätter rummets rot-session idle. Endast branchen/PR:en finns kvar på GitHub.
- **Felsök:** `dispatch:`-rader i agent-office-loggen; worker-loggarna via Dockhand (`networth-job-<n>`); manuell dispatch inne i agent-office-containern: `sh /workspace/infra/dispatch.sh`.

## MCP-tjänst: RISE/AI Sweden Göteborg (`agent-office-mcp`)

Projektet `projects/rise-ai-gothenburg-mcp/` kan köras som en egen
nätverkstjänst på NAS:en. Den har en **egen stack** `agent-office-mcp` med
compose-filen `infra/dockhand/mcp-compose.yml` — den befintliga
`agent-office`-stacken (`infra/dockhand/compose.yml`) ändras inte och behöver
inte startas om.

| Värd (NAS) | Container | Innehåll |
|---|---|---|
| `/volume1/docker/agent-office/workspace/projects/rise-ai-gothenburg-mcp` | `/app` | Projektmappen (kod + pinnade krav) |

- **Image:** `python:3.14-alpine` (samma Python-serie som containern).
- **Port:** `8765:8765` – Streamable HTTP-endpoint `http://192.168.0.100:8765/mcp`.
- **Startkommando:** `apk add ca-certificates`, `python3 -m pip install -r requirements.txt`
  (pinnade versioner) och `exec python3 -m server` på `0.0.0.0:8765`.
- **Hemligheter:** inga. Den publika uppströms-MCP:en
  (`https://rise-ai-sweden.jardenberg.org/api/mcp`) kräver ingen API-nyckel och
  inga tokens behöver läggas i Dockhand.
- **Exponering:** tjänsten är en läsbar proxy mot publik data utan
  autentisering. Port 8765 är avsedd för det lokala LAN:et – publicera den inte
  mot internet.
- **Förutsättning:** repot är klonat/uppdaterat på NAS:en så att mappen
  `/volume1/docker/agent-office/workspace/projects/rise-ai-gothenburg-mcp`
  finns (t.ex. `git -C /volume1/docker/agent-office/workspace pull --ff-only`).
- **Driftsättning:** görs av operatören efter merge; fabriksagenterna har ingen
  Docker-åtkomst och deployar inte själva.

### Skapa stacken via Dockhand-API (PowerShell)

```powershell
$d = "$env:USERPROFILE\.config\dockhand"
$base = (Get-Content "$d\url" -Raw).Trim().TrimEnd('/')
$tok  = (Get-Content "$d\token" -Raw).Trim()
$compose = Get-Content "infra\dockhand\mcp-compose.yml" -Raw
$body = @{
  name = 'agent-office-mcp'
  compose = $compose
  start = $true
  pull = $true
  forceRecreate = $true
} | ConvertTo-Json -Depth 8
Invoke-WebRequest -Uri "$base/api/stacks?env=1" -Method Post -Headers @{ Authorization = "Bearer $tok" } `
  -ContentType 'application/json' -Body $body
# Svaret är { jobId }. Följ jobbet: GET $base/api/jobs/<jobId> tills status = done.
```

### Skapa stacken via Dockhand-GUI

1. Öppna Dockhand på `http://192.168.0.100:3866`.
2. Välj **Stacks → Create stack** (ny stack, inte `agent-office`).
3. Ange namn `agent-office-mcp` och klistra in innehållet från
   `infra/dockhand/mcp-compose.yml` (eller importera filen).
4. Aktivera start/pull och skapa stacken; följ jobbet tills det är klart.
5. Kontrollera att containern `rise-ai-gothenburg-mcp` kör och att port 8765
   lyssnar på NAS:en. En enkel kontroll mot `http://192.168.0.100:8765/mcp`
   kan svara med HTTP-fel på GET – MCP använder POST – men porten ska vara öppen.

### Uppdatera eller återskapa stacken

Efter att nya ändringar har mergats till `main`:

```bash
# På NAS:en (eller i agent-office-containern): hämta senaste koden
git -C /volume1/docker/agent-office/workspace pull --ff-only
```

Deploya sedan om stacken i Dockhand (GUI: **Deploy / Recreate**) eller via API:

```powershell
$d = "$env:USERPROFILE\.config\dockhand"
$base = (Get-Content "$d\url" -Raw).Trim().TrimEnd('/')
$tok  = (Get-Content "$d\token" -Raw).Trim()
$compose = Get-Content "infra\dockhand\mcp-compose.yml" -Raw
$body = @{ content = $compose; restart = $false } | ConvertTo-Json -Depth 8
Invoke-WebRequest -Uri "$base/api/stacks/agent-office-mcp/compose?env=1" -Method Put -Headers @{ Authorization = "Bearer $tok" } `
  -ContentType 'application/json' -Body $body
$deploy = @{ pull = $true; forceRecreate = $true } | ConvertTo-Json
Invoke-WebRequest -Uri "$base/api/stacks/agent-office-mcp/deploy?env=1" -Method Post -Headers @{ Authorization = "Bearer $tok" } `
  -ContentType 'application/json' -Body $deploy
```

### Felsökning MCP-tjänsten

| Symptom | Åtgärd |
|---|---|
| `:8765` svarar inte | `docker logs rise-ai-gothenburg-mcp`; kontrollera att projektmappen finns på den monterade sökvägen och att `pip install` lyckades. |
| Klienten får anslutningsfel från Windows | Kontrollera att URL:en är `http://192.168.0.100:8765/mcp`, att Windows-datorn är på samma LAN och att NAS-brandväggen tillåter TCP 8765. |
| Verktygsfel om timeout/rate limit | Uppströms MCP kan vara långsam eller rate-limiterad (60 anrop/5 min per IP). Servern budgeterar 50 anrop/5 min, väntar enligt `Retry-After` och gör ett nytt försök. |
| Containern startar om | Kontrollera att `infra/dockhand/mcp-compose.yml` är giltig YAML och att `python3 -m server` kan importera `mcp` efter `pip install`. |
