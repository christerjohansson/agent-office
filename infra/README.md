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
| `GITHUB_TOKEN` | fine-grained PAT för `christerjohansson/agent-office` | `gh` i containern: issues, kommentarer, labels, PR, git push |

PAT-behörigheter (fine-grained, endast detta repo):
**Contents: Read and write**, **Issues: Read and write**, **Pull requests: Read and write**, **Metadata: Read**.

Lokala testvärden för `OPENCODE_SERVER_PASSWORD` och `PIXEL_OFFICE_TOKEN` sparas i
`~/.config/dockhand/agent-office.json` (utanför git, ACL-skyddad). `GITHUB_TOKEN`
läggs bara i Dockhand, aldrig i filer eller chatt.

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
