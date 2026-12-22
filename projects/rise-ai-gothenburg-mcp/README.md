# RISE/AI Sweden Gothenburg MCP project

Ett litet, körbart MCP-projekt i två delar:

1. **Vår MCP-server** (`rise_gbg_mcp.server`) över **stdio** med tre verktyg:
   - `search_gothenburg` — söker efter både `Göteborg` och `Gothenburg` (sv + en,
     RISE + AI Sweden), slår ihop och deduplicerar på URL.
   - `find_related` — relaterade artiklar för en uppströms-känd URL (`find_similar`).
   - `get_document` — hämtar ett dokument inkl. metadata och innehåll.
2. **MCP-klienten** (`rise_gbg_mcp.client`) som ansluter till **vår** server över
   stdio, rangordnar artiklarna deterministiskt, hämtar publiceringsdatum och
   relaterade artiklar och skriver en svensk Markdown-rapport (standard:
   `docs/research/rise-ai-sweden-goteborg.md`).

Allt innehåll kommer uteslutande från den publika, autentiseringsfria
RISE/AI Sweden-MCP:en `https://rise-ai-sweden.jardenberg.org/api/mcp`.
Projektet bygger inget eget index, inga embeddings och crawlar inte `ri.se`/`ai.se`.
Innehållet tillhör RISE och AI Sweden — citera alltid titel, källa och URL.

## Installation

Körs från repos roten (kräver Python 3.14 med `venv`/`pip`):

```bash
cd projects/rise-ai-gothenburg-mcp
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt -r requirements-dev.txt
cd ../..
```

Beroendena är exact-pinnade i `requirements.txt` och `requirements-dev.txt`.
`.venv/` är gitignorerad.

## Starta vår MCP-server (stdio)

```bash
PYTHONPATH=projects/rise-ai-gothenburg-mcp \
  projects/rise-ai-gothenburg-mcp/.venv/bin/python -m rise_gbg_mcp.server
```

Servern talar MCP över stdio (JSON-RPC på stdin/stdout). Streamable HTTP är
medvetet inte påslaget som standard.

## Kör klienten och generera/förnya rapporten

Från repos roten:

```bash
PYTHONPATH=projects/rise-ai-gothenburg-mcp \
  projects/rise-ai-gothenburg-mcp/.venv/bin/python -m rise_gbg_mcp.client \
  --output docs/research/rise-ai-sweden-goteborg.md
```

`--output` är valfritt och standard är just
`docs/research/rise-ai-sweden-goteborg.md`. Klienten startar själv vår server
som underprocess över stdio och skriver rapporten när hela kedjan lyckats. Vid
fel skrivs ett strukturerat JSON-fel till stderr och ingångskoden blir 1; ingen
ofullständig eller påhittad rapport skrivs.

För att **förnya** rapporten: kör samma klientkommando igen (ingen schemaläggning
eller automatisk uppdatering ingår).

## Verktygens JSON-format

Alla verktyg returnerar JSON som text. Fel returneras alltid som
`{"error": {"type": "...", "message": "..."}}` i stället för att krascha.

| Verktyg | Indata | Utdata |
|---|---|---|
| `search_gothenburg` | `source`: `all`\|`rise`\|`ai_sweden` (standard `all`); `lang`: `all`\|`sv`\|`en` (standard `all`); `limit`: 1–50 (standard 20) | JSON-array av artiklar med `title`, `url`, `source`, `page_type`, `published`, `summary`, `relevance` m.m. |
| `find_related` | `url` (krävs); `limit`: 1–10 (standard 5) | JSON-array av relaterade artiklar med samma fält plus `relation` |
| `get_document` | `url` (krävs) | JSON-objekt med `title`, `url`, `source`, `page_type`, `published`, `content`, `metadata` |

Beteende mot uppströms:

- Varje uppströmsanrop har **30 s timeout**.
- Anrop serialiseras och har minst **2 s mellanrum**.
- Vid rate limit (HTTP 429 / rate-limit-signal) väntas minst **60 s** (eller
  `Retry-After` om längre) och anropet görs om **en gång**; därefter returneras
  ett strukturerat fel.
- En uppströms-MCP-session återanvänds per serverprocess (ett initialize-handshake
  och ett POST-anrop per verktygsanrop), så en full klientkörning stannar väl
  under gränsen 60 anrop / 5 min. Klienten gör 2 sökningar, hämtar
  dokumentmetadata för kandidater (högst 30, normalt 10–20) och 3
  relaterade-sökningar (tak 40 anrop inkl. en rate-limit-återförsökning).

## Rangordning och urval

Deterministisk, metadata-baserad poängsättning (inga embeddings; uppströms
relevanspoäng ignoreras):

- sökord (`Göteborg`/`Gothenburg`, skiftlägesokänsligt) i titeln **+3**, i
  sammanfattningen **+1**;
- sidtyp: `project` **+3**, `news` **+2**, `event` **+1**, `page` **+1**;
- publicerad inom 12 månader före kördatum **+2**, inom 36 månader **+1**, annars 0;
- lika poäng sorteras alfabetiskt på `(källa, titel)`.

Topp 10 bildar den rangordnade listan. Om alla tio kommer från en källa men den
andra källan har träffar lyfts den bästa träffen från den saknade källan in
(balansregeln). Publiceringsdatum hämtas med `get_document` för de utvalda
artiklarna eftersom uppströms sökverktyg inte returnerar datum; kandidater utan
verifierbart publiceringsdatum hoppas över och nästa rankade kandidat med datum
fyller platsen (nyheter/evenemang provas först). Relaterade artiklar hämtas med
`find_related` för de tre högst rankade träffarna och dedupliceras mot den
rankade listan och varandra.

## Tester och gate

Alla tester är offline: uppströms-MCP:en mockas via
`tests/fixtures/upstream_responses.json` genom test-seamen
`RISE_GBG_UPSTREAM_FIXTURE=<fil.json>` (endast för tester; sätts aldrig i
produktion). Inga hemligheter eller nätverksanrop krävs.

```bash
# hela projektets check (skapar/återanvänder .venv, installerar pinnar, kör pytest)
bash scripts/checks/mcp-gothenburg.sh

# hela fabrikens gate (repovalidering + scripts/checks/*.sh)
bash factory/checks.sh

# riktad testsvit efter att beroenden installerats
PYTHONPATH=projects/rise-ai-gothenburg-mcp \
  projects/rise-ai-gothenburg-mcp/.venv/bin/python -m pytest \
  projects/rise-ai-gothenburg-mcp/tests -q
```

Testfilerna: `test_upstream.py` (tid, timeout, rate-limit, fixture-seam,
statisk importkontroll), `test_server_tools.py` (JSON-form och dedupe),
`test_server_stdio.py` (riktig server över stdio), `test_ranking.py`,
`test_report.py`, `test_report_file.py` (den committade rapportens struktur)
och `test_client_pipeline.py` (hela kedjan offline).

## Exempel på rapportutdata (förkortat)

```markdown
# Viktiga och relaterade RISE- och AI Sweden-artiklar om Göteborg

Genererad av `projects/rise-ai-gothenburg-mcp`, kördatum `2026-12-22T...` (skriptgenererad – redigera inte för hand).

## Sammanfattning
Rapporten listar 10 rangordnade artiklar om Göteborg/Gothenburg från RISE och AI Sweden ...

## Metod och urvalskriterier
- **Söktermer:** "Göteborg", "Gothenburg" ...

## Rangordnad lista
| # | Titel | Källa | Sidtyp | Publicerad | URL | Varför viktig |
|---:|---|---|---|---|---|---|
| 1 | Exempeltitel om Göteborg | AI Sweden | project | 2026-11-01 | <https://www.ai.se/...> | Sökord i titeln ... Totalpoäng 8. |

## Relaterade artiklar
| Titel | URL | Källa | Sidtyp | Koppling |
|---|---|---|---|---|
| Exempel relaterad | <https://www.ri.se/...> | RISE | project | Relaterad till toppträffen #1 "..."; find_similar-likhet 0.940. |

## Förbehåll
- Innehållet tillhör RISE och AI Sweden. Citera alltid titel, källa och URL.
```

Den faktiska, genererade rapporten finns i
[`docs/research/rise-ai-sweden-goteborg.md`](../../docs/research/rise-ai-sweden-goteborg.md).
