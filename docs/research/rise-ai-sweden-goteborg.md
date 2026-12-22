# Viktiga och relaterade RISE/AI Sweden-artiklar om Göteborg

- **Körningsdatum (ISO 8601):** 2026-12-22T18:16:12Z
- **MCP-server:** http://127.0.0.1:8765/mcp
- **Uppströms datakälla:** https://rise-ai-sweden.jardenberg.org/api/mcp
- **Sökord:** `Göteborg`, `Gothenburg`

## Sammanfattning

Rapporten listar **12 viktiga artiklar** om Göteborg/Gothenburg från RISE och AI Sweden (RISE: 6, AI Sweden: 6) samt **18 relaterade artiklar**.

Sökningen täckte 8 kombinationer (sökorden Göteborg och Gothenburg × språk sv/en × källorna rise/ai_sweden) och gav totalt 171 unika träffar innan urval och rangordning.

Högst rankad är **Tranzero Energy - industriell elsamverkan | AI Sweden** (AI Sweden (`ai_sweden`), sidtyp project).

## Metod och urvalskriterier

Klienten är en MCP-klient som ansluter över Streamable HTTP till vår MCP-server. Servern är en tunn proxy mot den publika RISE/AI Sweden-MCP:en (https://rise-ai-sweden.jardenberg.org/api/mcp) och bygger inget eget index, inga egna embeddings och ingen egen crawlning.

1. **Sökmatris (8 anrop):** sökorden `Göteborg` och `Gothenburg` × språk `sv` och `en` × källor `rise` och `ai_sweden` via verktyget `search_gothenburg`.
2. **Deduplicering:** träffar slås ihop per URL. En artikel som dyker upp i flera sökningar behåller alla matchningar och sitt högsta uppströms-relevansvärde.
3. **Viktighetspoäng (deterministisk):**
   - +3,0 per unik sökfras (`Göteborg` / `Gothenburg`) som gav träffen (max 6).
   - +1,0 per sökkombination (sökfras × språk × källa) som gav träffen (max 8).
   - +2,0 om träffen förekom i sökningar för både svenska och engelska.
   - +2,0 om titeln nämner Göteborg eller Gothenburg.
   - Sidtypsvikt: `news` och `project` 1,5; `event` 1,0; `page` 0,5.
   - +2,0 × minsta värdet av (högsta uppströms-relevansvärde, 1,0).
4. **Sortering:** fallande viktighetspoäng; därefter flest sökkombinationer, högst uppströms-relevans, titel (alfabetiskt) och URL som tie-breaker.
5. **Källtäckning:** om träffar finns från både RISE och AI Sweden garanteras minst en artikel från vardera källan i topplistan (den lägst rankade ersätts vid behov).
6. **Berikning:** för topplistan hämtas metadata och publiceringsdatum med `get_document`; för de högst rankade träffarna hämtas relaterade artiklar med `find_related` (uppströms `find_similar`).
7. **Rate limit:** vår server budgeterar högst 50 uppströmsanrop per 5 minuter (uppströms gräns är 60 per 5 minuter per IP), respekterar `Retry-After` vid HTTP 429 och gör ett nytt försök. Anrop har ca 15 sekunders timeout och fel rapporteras som tydliga verktygsfel.

Sidtypsvikter i denna körning: `news` 1.5, `project` 1.5, `event` 1, `page` 0.5.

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

### 3. AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** news
- **Publicerad:** 2025-09-09
- **URL:** <https://www.ai.se/sv/nyheter/ai-sakerhet-och-sveriges-innovationskraft-i-fokus-vid-eu-ministerns-besok>
- **Viktighetspoäng:** 9.585
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp news; uppströmsrelevans 0.043.

### 4. Tranzero Energy - Industrial electricity collaboration | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** project
- **Publicerad:** okänt (saknas i uppströmsdata)
- **URL:** <https://www.ai.se/en/project/tranzero-energy-industrial-electricity-collaboration>
- **Viktighetspoäng:** 9.582
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk en; sidtyp project; uppströmsrelevans 0.041.

### 5. The Battery Safety Conference 2027 | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** 2026-03-26
- **URL:** <https://www.ri.se/sv/energi-och-elektrifiering/energilagring/batterier/event/the-battery-safety-conference-2027>
- **Viktighetspoäng:** 9.098
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp event; uppströmsrelevans 0.049.

### 6. Safety Week 2027 | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** 2026-03-27
- **URL:** <https://www.ri.se/sv/totalforsvar-och-krisberedskap/risk-och-sakerhet/event/safety-week-2027>
- **Viktighetspoäng:** 9.095
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp event; uppströmsrelevans 0.048.

### 7. Mathmet 2025 | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** okänt (saknas i uppströmsdata)
- **URL:** <https://www.ri.se/sv/metrologi-och-matteknik/event/mathmet-2025>
- **Viktighetspoäng:** 9.092
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp event; uppströmsrelevans 0.046.

### 8. The Battery Safety Conference 2026 | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** okänt (saknas i uppströmsdata)
- **URL:** <https://www.ri.se/en/energy-and-electrification/energy-storage/batteries/event/the-battery-safety-conference-2026>
- **Viktighetspoäng:** 9.092
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk en; sidtyp event; uppströmsrelevans 0.046.

### 9. Welcome to a MedTech West seminar about AI | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** event
- **Publicerad:** 2019-10-16
- **URL:** <https://www.ai.se/en/events/welcome-medtech-west-seminar-about-ai>
- **Viktighetspoäng:** 9.092
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk en; sidtyp event; uppströmsrelevans 0.046.

### 10. Mathmet 2025 Conference | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** 2025-02-04
- **URL:** <https://www.ri.se/en/metrology/event/mathmet-2025-conference>
- **Viktighetspoäng:** 9.092
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk en; sidtyp event; uppströmsrelevans 0.046.

### 11. The Battery Safety Conference 2026 | RISE

- **Källa:** RISE
- **Sidtyp:** event
- **Publicerad:** okänt (saknas i uppströmsdata)
- **URL:** <https://www.ri.se/sv/energi-och-elektrifiering/energilagring/batterier/event/the-battery-safety-conference-2026>
- **Viktighetspoäng:** 9.092
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk sv; sidtyp event; uppströmsrelevans 0.046.

### 12. GUIDE-days | AI Sweden

- **Källa:** AI Sweden (`ai_sweden`)
- **Sidtyp:** event
- **Publicerad:** 2021-10-13
- **URL:** <https://www.ai.se/en/events/guide-days>
- **Viktighetspoäng:** 9.091
- **Varför viktig:** Hittad med både Göteborg och Gothenburg i 2 av 8 sökkombinationer; språk en; sidtyp event; uppströmsrelevans 0.046.

## Relaterade artiklar

### Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden"

Källartikel: <https://www.ai.se/sv/projekt/tranzero-energy-industriell-elsamverkan>

- **Kapacitetskarta av elnätet för kommunal planering | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/projekt/kapacitetskarta-av-elnatet-kommunal-planering>
  - **Koppling:** Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden" via find_related/find_similar (likhet 0.8761).
- **Energi | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/sektorsinitiativ-projekt/energi>
  - **Koppling:** Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden" via find_related/find_similar (likhet 0.8742); utdraget nämner Gothenburg.
- **Framtidens elnät skapat med federerad maskininlärning | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/projekt/framtidens-elnat-skapat-med-federerad-maskininlarning>
  - **Koppling:** Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden" via find_related/find_similar (likhet 0.8726); delar ämnesord med källartikeln (tranzero).
- **Skövde Plant Approaching Carbon Elimination (SPACE) | AI feasibility study | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/projekt/skovde-plant-approaching-carbon-elimination-space-ai-feasibility-study>
  - **Koppling:** Relaterad till "Tranzero Energy - industriell elsamverkan | AI Sweden" via find_related/find_similar (likhet 0.8714); delar ämnesord med källartikeln (industriell).

### Relaterad till "Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden"

Källartikel: <https://www.ai.se/sv/nyheter/kunskapsdelning-mellan-kanada-och-sverige-starker-vardens-anvandning-av-ai>

- **AI Sweden × Unity Health Toronto | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/sektorsinitiativ-projekt/halso-och-sjukvard/ai-sweden-unity-health-toronto>
  - **Koppling:** Relaterad till "Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden" via find_related/find_similar (likhet 0.9335); delar ämnesord med källartikeln (kanada).
- **Bättre vård med AI: Sverige och Kanada i samarbete | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/sv/projekt/battre-vard-med-ai-sverige-och-kanada-i-samarbete>
  - **Koppling:** Relaterad till "Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden" via find_related/find_similar (likhet 0.9250); delar ämnesord med källartikeln (kanada).
- **Nytt samarbete tar AI-kunnande från Kanada till svensk sjukvård | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/nytt-samarbete-tar-ai-kunnande-fran-kanada-till-svensk-sjukvard>
  - **Koppling:** Relaterad till "Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden" via find_related/find_similar (likhet 0.9231); delar ämnesord med källartikeln (mellan).
- **Tre svenska universitetssjukhus utvecklar sin praktiska AI-förmåga i samarbete med Kanada | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/tre-svenska-universitetssjukhus-utvecklar-sin-praktiska-ai-formaga-i-samarbete-med-kanada>
  - **Koppling:** Relaterad till "Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI | AI Sweden" via find_related/find_similar (likhet 0.9223).

### Relaterad till "AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden"

Källartikel: <https://www.ai.se/sv/nyheter/ai-sakerhet-och-sveriges-innovationskraft-i-fokus-vid-eu-ministerns-besok>

- **Regeringens AI-satsningar markerar ett första steg | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/regeringens-ai-satsningar-markerar-ett-forsta-steg>
  - **Koppling:** Relaterad till "AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden" via find_related/find_similar (likhet 0.9341); delar ämnesord med källartikeln (sveriges).
- **“Organisationerna som deltar i Svea visar det modiga ledarskap Sverige behöver” | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/organisationerna-som-deltar-i-svea-visar-det-modiga-ledarskap-sverige-behover>
  - **Koppling:** Relaterad till "AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden" via find_related/find_similar (likhet 0.9262); delar ämnesord med källartikeln (fokus).
- **Socialtjänstministern besökte AI Sweden: "Avgörande att vi tar tillvara på AI-teknikens möjligheter” | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/socialtjanstministern-besokte-ai-sweden-avgorande-att-vi-tar-tillvara-pa-ai-teknikens>
  - **Koppling:** Relaterad till "AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden" via find_related/find_similar (likhet 0.9185); delar ämnesord med källartikeln (sveriges).
- **15 startups från Sverige, Finland och Estland samlas i Stockholm för att fördjupa sina AI-kompetenser | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp news — <https://www.ai.se/sv/nyheter/15-startups-fran-sverige-finland-och-estland-samlas-i-stockholm-att-fordjupa-sina-ai>
  - **Koppling:** Relaterad till "AI-säkerhet och Sveriges innovationskraft i fokus vid EU-ministerns besök | AI Sweden" via find_related/find_similar (likhet 0.9163).

### Relaterad till "Tranzero Energy - Industrial electricity collaboration | AI Sweden"

Källartikel: <https://www.ai.se/en/project/tranzero-energy-industrial-electricity-collaboration>

- **Future electricity grids created with federated machine learning | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/en/project/future-electricity-grids-created-federated-machine-learning>
  - **Koppling:** Relaterad till "Tranzero Energy - Industrial electricity collaboration | AI Sweden" via find_related/find_similar (likhet 0.8902); delar ämnesord med källartikeln (tranzero).
- **Federated machine learning for creating power load profiles | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/en/project/federated-machine-learning-creating-power-load-profiles>
  - **Koppling:** Relaterad till "Tranzero Energy - Industrial electricity collaboration | AI Sweden" via find_related/find_similar (likhet 0.8892); delar ämnesord med källartikeln (energy).
- **Skövde Plant Approaching Carbon Elimination (SPACE) | AI feasibility study | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/en/project/skovde-plant-approaching-carbon-elimination-space-ai-feasibility-study>
  - **Koppling:** Relaterad till "Tranzero Energy - Industrial electricity collaboration | AI Sweden" via find_related/find_similar (likhet 0.8836); delar ämnesord med källartikeln (energy).
- **Energy | AI Sweden** — AI Sweden (`ai_sweden`) — sidtyp project — <https://www.ai.se/en/sector-initiatives-projects/energy>
  - **Koppling:** Relaterad till "Tranzero Energy - Industrial electricity collaboration | AI Sweden" via find_related/find_similar (likhet 0.8809); utdraget nämner Gothenburg.

### Relaterad till "The Battery Safety Conference 2027 | RISE"

Källartikel: <https://www.ri.se/sv/energi-och-elektrifiering/energilagring/batterier/event/the-battery-safety-conference-2027>

- **The Battery Safety Conference 2027 | RISE** — RISE — sidtyp event — <https://www.ri.se/en/energy-and-electrification/energy-storage/batteries/event/the-battery-safety-conference-2027>
  - **Koppling:** Relaterad till "The Battery Safety Conference 2027 | RISE" via find_related/find_similar (likhet 0.9277); utdraget nämner Gothenburg.
- **TBSC Program 2026 10 March** — RISE — sidtyp page — <https://www.ri.se/sites/default/files/2026-03/TBSC-Program-2026-10-March.pdf>
  - **Koppling:** Relaterad till "The Battery Safety Conference 2027 | RISE" via find_related/find_similar (likhet 0.8195); delar ämnesord med källartikeln (battery).

## Förbehåll

- Rapporten är automatiskt genererad av skriptet; inga titlar, URL:er eller datum är handskrivna eller påhittade.
- Allt innehåll tillhör RISE och AI Sweden. Titlar, metadata och URL:er kommer från den publika RISE/AI Sweden-MCP:en (https://rise-ai-sweden.jardenberg.org/api/mcp); citera alltid titel, källa och URL.
- Sökningen bygger på uppströms hybrid-/lexikala sökning och indexets täckning. Artiklar som saknas i indexet eller inte matchar sökorden kan saknas i rapporten.
- Viktighetspoängen är en deterministisk heuristik utifrån kriterierna ovan, inte en värdering från RISE eller AI Sweden.
- Publiceringsdatum visas när uppströmsdata har det; annars står `okänt (saknas i uppströmsdata)`. Datum visas som ISO-datum (YYYY-MM-DD).
- Körningen gjordes 2026-12-22T18:16:12Z (ISO 8601). Uppströmsindexet uppdateras över tid, så en ny körning kan ge ett annat resultat.
- Uppströms gäller 60 anrop per 5 minuter per IP; vår server håller sig inom 50 anrop per 5 minuter och respekterar 429/Retry-After.

---

*Genererad av `client/gothenburg_report.py` med kommandot `python client/gothenburg_report.py --mcp-url http://127.0.0.1:8765/mcp --output docs/research/rise-ai-sweden-goteborg.md` mot `http://127.0.0.1:8765/mcp` den 2026-12-22T18:16:12Z. Rapporten är inte handskriven – kör om skriptet för att uppdatera den.*

<!-- generated-by: client/gothenburg_report.py date=2026-12-22T18:16:12Z -->
