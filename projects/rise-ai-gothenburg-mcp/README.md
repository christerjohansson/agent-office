# RISE/AI Sweden Gothenburg MCP

Ett körbart MCP-projekt i två delar:

1. **Vår MCP-server** (`server/`) som exponerar MCP över **Streamable HTTP** på
   `0.0.0.0:8765` med sökvägen `/mcp` (dokumenterad URL i drift:
   `http://192.168.0.100:8765/mcp`). Servern är en tunn proxy mot den publika
   RISE/AI Sweden-MCP:en och bygger inget eget index, inga egna embeddings och
   crawl­ar inte `ri.se`/`ai.se`.
2. **En Python-klient** (`client/`) för Windows (Python 3.13, ren Python + pip)
   som ansluter över Streamable HTTP till vår server, söker brett efter Göteborg
   (både "Göteborg" och "Gothenburg", sv + en, RISE + AI Sweden), rangordnar
   artiklarna deterministiskt, hämtar relaterade artiklar och skriver den
   svenska Markdown-rapporten `docs/research/rise-ai-sweden-goteborg.md`.

Allt innehåll kommer uteslutande från den publika, autentiseringsfria
RISE/AI Sweden-MCP:en `https://rise-ai-sweden.jardenberg.org/api/mcp`
(uppströms verktyg verifierade vid bygget: `search_swedish_ai`, `find_similar`,
`find_mentions`, `get_document`, `list_latest`, `list_sources`, `server_info`).
Innehållet tillhör RISE och AI Sweden – citera alltid titel, källa och URL.

## Verktyg i vår MCP-server

Alla verktyg svarar med JSON-objekt (MCP `structuredContent` + JSON-text) med
normaliserade nyckelnamn i snake_case. Artikelposter innehåller minst `title`,
`url`, `source` (`rise`/`ai_sweden`), `source_name`, `lang`, `page_type`,
`score` (uppströms relevans), `snippet`, `fetched_at` samt `published_at` när
uppströmsdata har ett publiceringsdatum (annars `null`).

| Verktyg | Parametrar | Retur | Uppströmsverktyg |
|---|---|---|---|
| `search_gothenburg` | `query` (str, standard `Göteborg`; använd även `Gothenburg`), `source` (`rise`\|`ai_sweden`), `lang` (`sv`\|`en`), `page_type` (`event`\|`news`\|`project`\|`page`), `limit` (1–50, standard 20) | `{query, source, lang, page_type, count, results: [artikelposter]}` | `search_swedish_ai` |
| `find_related` | `url` (träff-URL) **eller** `term` (sökterm), `source`, `lang`, `limit` (1–25, standard 5) | `{mode: "similar"\|"mentions", seed_url, term, count, results: [artikelposter]}` | `find_similar` / `find_mentions` |
| `get_document` | `url` (krävs), `include_content` (bool, standard `true`) | En normaliserad dokumentpost med `title`, `url`, `source`, `page_type`, `lang`, `published_at`, `content_type` och `content` (utelämnas om `include_content=false`) | `get_document` |

Fel (timeout, uppströmsfel, rate limit, ogiltiga argument) returneras som
tydliga MCP-verktygsfel (`isError: true`) med läsbar text – servern kraschar inte.

## 1. Installation på Windows (Python 3.13)

Kör från repos roten i PowerShell (kräver Python 3.13 med `venv`/`pip`):

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r projects\rise-ai-gothenburg-mcp\client\requirements.txt
```

Beroendet är exakt pinnat i `client/requirements.txt` (`mcp==2.4.0`; officiella
MCP Python-SDK:n drar in övriga rena Python-paket). Klienten har inga
Linux-specifika antaganden och använder bara Python-standardbiblioteket utöver
`mcp`.

## 2. Starta MCP-servern lokalt (utveckling)

Installera serverns beroenden och starta Streamable HTTP-servern (Linux/container):

```bash
cd projects/rise-ai-gothenburg-mcp
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m server
```

Samma steg på Windows PowerShell:

```powershell
cd projects\rise-ai-gothenburg-mcp
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m server
```

Servern lyssnar då på `0.0.0.0:8765` på sökvägen `/mcp`. Konfiguration via
miljövariabler:

| Variabel | Standard | Betydelse |
|---|---|---|
| `MCP_HOST` | `0.0.0.0` | Adress servern lyssnar på |
| `MCP_PORT` | `8765` | Port |
| `MCP_PATH` | `/mcp` | Sökväg för Streamable HTTP |
| `MCP_TRANSPORT` | `http` | `http` (Streamable HTTP) eller `stdio` (endast lokal utveckling) |
| `UPSTREAM_MCP_URL` | `https://rise-ai-sweden.jardenberg.org/api/mcp` | Uppströms MCP (enda datakällan) |
| `UPSTREAM_TIMEOUT_SECONDS` | `15` | Timeout per uppströmsanrop |
| `UPSTREAM_RATE_LIMIT` | `50` | Max antal uppströmsanrop per fönster |
| `UPSTREAM_RATE_WINDOW_SECONDS` | `300` | Fönsterlängd i sekunder |
| `UPSTREAM_RETRY_AFTER_DEFAULT_SECONDS` | `60` | Standardväntan vid 429 utan `Retry-After` |

Stdio finns bara som valfri lokal utvecklingstransport:

```bash
MCP_TRANSPORT=stdio .venv/bin/python -m server
```

Klienten i drift använder **aldrig** stdio och startar ingen lokal server.

## 3. Driftsätt på NAS:en via Dockhand

Tjänsten körs som en **egen** stack `agent-office-mcp` med
`infra/dockhand/mcp-compose.yml` (image `python:3.14-alpine`, port
`8765:8765`, projektmappen monterad från
`/volume1/docker/agent-office/workspace/projects/rise-ai-gothenburg-mcp`).
Den befintliga `agent-office`-stacken ändras inte. Inga hemligheter behövs.

Se den fullständiga svenska driftsättningsinstruktionen (förutsättningar,
Dockhand-API med PowerShell-exempel, GUI-steg, uppdatering och felsökning) i
[`infra/README.md`](../../infra/README.md#mcp-tjänst-riseai-sweden-göteborg-agent-office-mcp).

Kort: uppdatera repot på NAS:en, skapa stacken `agent-office-mcp` med
compose-filen och kontrollera att `http://192.168.0.100:8765/mcp` är nåbar från
LAN:et. Fabriksagenterna deployar inte själva – operatören driftsätter efter
merge.

## 4. Kör klienten från Windows mot NAS-URL:en

Standard-URL:en är den publicerade NAS-adressen
`http://192.168.0.100:8765/mcp`. Från repos roten:

```powershell
.\.venv\Scripts\python.exe projects\rise-ai-gothenburg-mcp\client\gothenburg_report.py
```

Rapporten skrivs till `docs\research\rise-ai-sweden-goteborg.md` (sökvägen är
relativ till arbetskatalogen; kör därför från repos roten).

URL:en kan ändras med flaggan `--mcp-url` eller miljövariabeln `MCP_SERVER_URL`
(flaggan har högst prioritet):

```powershell
# Egen flagga (t.ex. lokal server eller annan port)
.\.venv\Scripts\python.exe projects\rise-ai-gothenburg-mcp\client\gothenburg_report.py `
  --mcp-url http://192.168.0.100:8765/mcp

# Miljövariabel
$env:MCP_SERVER_URL = "http://192.168.0.100:8765/mcp"
.\.venv\Scripts\python.exe projects\rise-ai-gothenburg-mcp\client\gothenburg_report.py
```

Andra användbara flaggor: `--output <sökväg>` (standard
`docs/research/rise-ai-sweden-goteborg.md`). Klienten ansluter via Streamable
HTTP (`mcp.Client` mot URL:en), söker 2 sökord × 2 språk × 2 källor = 8
sökningar, rangordnar deterministiskt, hämtar metadata/publiceringsdatum med
`get_document` för topplistan och relaterade artiklar med `find_related` för de
högsta träffarna.

## 5. Förnya rapporten

Rapporten är alltid genererad av skriptet och ska inte redigeras för hand.
För att förnya den: kör samma klientkommando igen från repos roten. Servern
hämtar alltid färska svar från uppströms-MCP:en (ingen egen cache och ingen
schemaläggning ingår). Se till att MCP-containern kör på NAS:en först.

```powershell
.\.venv\Scripts\python.exe projects\rise-ai-gothenburg-mcp\client\gothenburg_report.py `
  --output docs\research\rise-ai-sweden-goteborg.md
```

Rapporten innehåller H1, ISO-8601-körningsdatum, sammanfattning, metod och
urvalskriterier för "viktig", rangordnad lista (titel, källa, sidtyp,
publiceringsdatum, URL, varför viktig), relaterade artiklar med koppling och
URL, förbehåll samt en genererad-av-footer med kommando och datum.

## 6. Exempel på utdata

Utdrag ur den skriptgenererade rapporten `docs/research/rise-ai-sweden-goteborg.md`
(förkortad – se filen i repot för hela listan med alla artiklar och relaterade
länkar):

```markdown
# Viktiga och relaterade RISE/AI Sweden-artiklar om Göteborg

- **Körningsdatum (ISO 8601):** 2026-12-22T18:16:12Z
- **MCP-server:** http://127.0.0.1:8765/mcp
- **Uppströms datakälla:** https://rise-ai-sweden.jardenberg.org/api/mcp
- **Sökord:** `Göteborg`, `Gothenburg`

## Sammanfattning

Rapporten listar **12 viktiga artiklar** om Göteborg/Gothenburg från RISE och
AI Sweden (RISE: 6, AI Sweden: 6) samt **18 relaterade artiklar**.

## Rangordnade viktiga artiklar

### 1. Tranzero Energy - industriell elsamverkan | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** project
- **Publicerad:** okänt (saknas i uppströmsdata)
- **URL:** <https://www.ai.se/sv/projekt/tranzero-energy-industriell-elsamverkan>
- **Viktighetspoäng:** 9.593
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp project; uppströmsrelevans 0.046.

### 2. Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** news
- **Publicerad:** 2024-06-24
- **URL:** <https://www.ai.se/sv/nyheter/kunskapsdelning-mellan-kanada-och-sverige-starker-vardens-anvandning-av-ai>
- **Viktighetspoäng:** 9.591
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp news; uppströmsrelevans 0.045.

## Relaterade artiklar

### Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden"

- **Kapacitetskarta av elnätet för kommunal planering | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/projekt/kapacitetskarta-av-elnatet-kommunal-planering>
  - **Koppling:** Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden" via find_related/find_similar (likhet 0.8761).
```

## Rate limit, felhantering och attribution

- **Rate limit:** uppströms gäller 60 anrop per 5 minuter per IP. Vår server
  har en rullande budget på högst **50 anrop per 5 minuter** (säkerhetsmarginal)
  och svarar med ett tydligt fel om budgeten är slut. Vid HTTP 429 läses
  `Retry-After` (standard 60 s), servern väntar och gör **ett** nytt försök och
  returnerar därefter ett rent verktygsfel. Klienten väntar och gör ett nytt
  försök om servern signalerar rate limit.
- **Timeout:** varje uppströmsanrop har ca **15 sekunders** timeout och
  rapporteras som ett rent MCP-verktygsfel.
- **Attribution:** allt innehåll tillhör RISE och AI Sweden. Rapporten citerar
  titel, källa och URL för varje artikel; inga längre utdrag eller
  återpublicering sker. Projektet bygger inget eget index, inga embeddings och
  crawl­ar inte källsidorna.

## Tester och gate

Testerna är helt offline (fixtures i `tests/fixtures/`) och inkluderar ett
HTTP-integrationstest som startar en fixture-baserad stub-uppström och vår
server på `127.0.0.1` med Streamable HTTP och låter klienten ansluta över HTTP:

```bash
bash scripts/checks/mcp-gothenburg.sh
```

Skriptet installerar projektets pinnade beroenden, validerar
`infra/dockhand/mcp-compose.yml` som YAML och kör pytest. Det körs automatiskt
av `factory/checks.sh` i gaten. Inga externa nätverksanrop eller hemligheter
krävs i testerna.
