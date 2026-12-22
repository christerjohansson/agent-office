# Viktiga och relaterade RISE- och AI Sweden-artiklar om Göteborg

Genererad av `projects/rise-ai-gothenburg-mcp`, kördatum `2026-12-22T18:16:24+00:00` (skriptgenererad – redigera inte för hand).

## Sammanfattning

Rapporten listar 10 rangordnade artiklar om Göteborg/Gothenburg från RISE och AI Sweden (1 från RISE och 9 från AI Sweden) samt 15 relaterade artiklar. Innehållet kommer uteslutande från den publika RISE/AI Sweden-MCP:en och rangordningen är deterministisk och metadata-baserad.

## Metod och urvalskriterier

- **Söktermer:** "Göteborg", "Gothenburg" (såväl svenska som engelska träffar täcks).
- **Källor och språk:** RISE och AI Sweden, sv och en, via den publika RISE/AI Sweden-MCP-servern (endast uppströms data; inget eget index).
- **Poängsättning (endast metadata, inga embeddings):** sökord i titeln +3; sökord i sammanfattningen +1; sidtyp project +3, news +2, event +1, page +1; publicerad inom 12 månader före kördatum +2, inom 36 månader +1, annars 0. Upströms relevanspoäng ignoreras för reproducerbarhet. Lika poäng sorteras alfabetiskt på (källa, titel).
- **Urval:** topp 10. Om alla tio kommer från en källa men den andra källan har träffar lyfts den bästa träffen från den saknade källan in i listan (balansregel).
- **Publiceringsdatum:** hämtas med `get_document` för kandidaterna eftersom sökverktyget inte returnerar datum. Kandidater utan verifierbart publiceringsdatum hoppas över och nästa rankade kandidat med datum fyller platsen (nyheter/evenemang provas först; högst 30 dokumenthämtningar per körning).
- **Relaterade artiklar:** `find_similar` anropas för de tre högst rankade träffarna; resultaten dedupliceras mot den rankade listan och mot varandra och kopplas till respektive toppträff.
- **Anropsbudget:** denna körning använde 22 anrop mot uppströms-MCP:en (tak 40 inklusive en rate-limit-återförsökning), väl under gränsen 60 anrop / 5 min. Varje anrop har 30 s timeout och minst 2 s mellanrum.

## Rangordnad lista

| # | Titel | Källa | Sidtyp | Publicerad | URL | Varför viktig |
|---:|---|---|---|---|---|---|
| 1 | Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden | AI Sweden | news | 2019-10-02 | <https://www.ai.se/en/news/helena-will-continue-development-ecosystem-ai-gothenburg> | Sökord i titeln (Gothenburg) (+3); Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp news (+2); Publicerad äldre än 36 månader (+0). Totalpoäng 6. |
| 2 | Master Thesis Matchmaking Event - Gothenburg \| AI Sweden | AI Sweden | event | 2022-10-19 | <https://www.ai.se/en/events/master-thesis-matchmaking-event-gothenburg> | Sökord i titeln (Gothenburg) (+3); Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp event (+1); Publicerad äldre än 36 månader (+0). Totalpoäng 5. |
| 3 | Models to Production in Two Weeks - Gothenburg \| AI Sweden | AI Sweden | event | 2023-06-07 | <https://www.ai.se/en/events/models-production-two-weeks-gothenburg> | Sökord i titeln (Gothenburg) (+3); Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp event (+1); Publicerad äldre än 36 månader (+0). Totalpoäng 5. |
| 4 | AI in healthcare gets a boost from Canada-Sweden knowledge exchange \| AI Sweden | AI Sweden | news | 2024-06-24 | <https://www.ai.se/en/news/ai-healthcare-gets-boost-canada-sweden-knowledge-exchange> | Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp news (+2); Publicerad inom 36 månader (+1). Totalpoäng 4. |
| 5 | Kunskapsdelning mellan Kanada och Sverige stärker vårdens användning av AI \| AI Sweden | AI Sweden | news | 2024-06-24 | <https://www.ai.se/sv/nyheter/kunskapsdelning-mellan-kanada-och-sverige-starker-vardens-anvandning-av-ai> | Sökord i sammanfattningen (Göteborg, Gothenburg) (+1); Sidtyp news (+2); Publicerad inom 36 månader (+1). Totalpoäng 4. |
| 6 | Open house at AI Sweden draws large audience \| AI Sweden | AI Sweden | news | 2025-03-11 | <https://www.ai.se/en/news/open-house-ai-sweden-draws-large-audience> | Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp news (+2); Publicerad inom 36 månader (+1). Totalpoäng 4. |
| 7 | Open House hos AI Sweden lockade stor publik \| AI Sweden | AI Sweden | news | 2025-03-11 | <https://www.ai.se/sv/nyheter/open-house-hos-ai-sweden-lockade-stor-publik> | Sökord i sammanfattningen (Göteborg) (+1); Sidtyp news (+2); Publicerad inom 36 månader (+1). Totalpoäng 4. |
| 8 | Möt oss på Scanautomatic 2026 \| RISE | RISE | event | 2026-08-19 | <https://www.ri.se/sv/produktion-och-tillverkning/event/mot-oss-pa-scanautomatic-2026> | Sökord i sammanfattningen (Göteborg) (+1); Sidtyp event (+1); Publicerad inom 12 månader (+2). Totalpoäng 4. |
| 9 | DSU 2022 student exchange program blends AI and cybersecurity \| AI Sweden | AI Sweden | news | 2022-07-22 | <https://www.ai.se/en/news/dsu-2022-student-exchange-program-blends-ai-and-cybersecurity> | Sökord i sammanfattningen (Gothenburg) (+1); Sidtyp news (+2); Publicerad äldre än 36 månader (+0). Totalpoäng 3. |
| 10 | Två avgörande satsningar för Sveriges AI-utveckling presenteras \| AI Sweden | AI Sweden | news | 2023-12-12 | <https://www.ai.se/sv/nyheter/tva-avgorande-satsningar-sveriges-ai-utveckling-presenteras> | Sökord i sammanfattningen (Göteborg) (+1); Sidtyp news (+2); Publicerad äldre än 36 månader (+0). Totalpoäng 3. |

## Relaterade artiklar

| Titel | URL | Källa | Sidtyp | Koppling |
|---|---|---|---|---|
| AI Innovation of Sweden's node in Stockholm is launched! \| AI Sweden | <https://www.ai.se/en/news/ai-innovation-swedens-node-stockholm-launched> | AI Sweden | news | Relaterad till toppträffen \#1 "Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden"; find\_similar-likhet 0.793. |
| New host organizations in the North and South Nodes of AI Sweden \| AI Sweden | <https://www.ai.se/en/news/new-host-organizations-north-and-south-nodes-ai-sweden> | AI Sweden | news | Relaterad till toppträffen \#1 "Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden"; find\_similar-likhet 0.772. |
| New network for governmental agency partners \| AI Sweden | <https://www.ai.se/en/news/new-network-governmental-agency-partners> | AI Sweden | news | Relaterad till toppträffen \#1 "Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden"; find\_similar-likhet 0.765. |
| How to best set up a node of AI Innovation of Sweden in the Stockholm region? \| AI Sweden | <https://www.ai.se/en/news/how-best-set-node-ai-innovation-sweden-stockholm-region> | AI Sweden | news | Relaterad till toppträffen \#1 "Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden"; find\_similar-likhet 0.763. |
| The south node is ready to take the next step \| AI Sweden | <https://www.ai.se/en/news/south-node-ready-take-next-step> | AI Sweden | news | Relaterad till toppträffen \#1 "Helena will continue development of the ecosystem for AI in Gothenburg \| AI Sweden"; find\_similar-likhet 0.757. |
| Master Thesis Matchmaking Event - Linköping \| AI Sweden | <https://www.ai.se/en/events/master-thesis-matchmaking-event-linkoping> | AI Sweden | event | Relaterad till toppträffen \#2 "Master Thesis Matchmaking Event - Gothenburg \| AI Sweden"; find\_similar-likhet 0.942. |
| Join AI Sweden For the Master Thesis Conference 2024 \| AI Sweden | <https://www.ai.se/en/news/join-ai-sweden-master-thesis-conference-2024> | AI Sweden | news | Relaterad till toppträffen \#2 "Master Thesis Matchmaking Event - Gothenburg \| AI Sweden"; find\_similar-likhet 0.827. |
| Application for Master’s Thesis Project at AI Sweden \| AI Sweden | <https://www.ai.se/en/events/application-masters-thesis-project-ai-sweden> | AI Sweden | event | Relaterad till toppträffen \#2 "Master Thesis Matchmaking Event - Gothenburg \| AI Sweden"; find\_similar-likhet 0.790. |
| Mastering the AI Edge \| AI Sweden | <https://www.ai.se/en/news/mastering-ai-edge> | AI Sweden | news | Relaterad till toppträffen \#2 "Master Thesis Matchmaking Event - Gothenburg \| AI Sweden"; find\_similar-likhet 0.787. |
| AI Master’s Thesis Meetup \| AI Sweden | <https://www.ai.se/en/events/ai-masters-thesis-meetup> | AI Sweden | event | Relaterad till toppträffen \#2 "Master Thesis Matchmaking Event - Gothenburg \| AI Sweden"; find\_similar-likhet 0.781. |
| Models to Production in two weeks \| AI Sweden | <https://www.ai.se/en/events/models-production-two-weeks> | AI Sweden | event | Relaterad till toppträffen \#3 "Models to Production in Two Weeks - Gothenburg \| AI Sweden"; find\_similar-likhet 0.940. |
| Exploring GPT-Models: Applications in Work and Education \| AI Sweden | <https://www.ai.se/en/events/exploring-gpt-models-applications-work-and-education> | AI Sweden | event | Relaterad till toppträffen \#3 "Models to Production in Two Weeks - Gothenburg \| AI Sweden"; find\_similar-likhet 0.732. |
| POSTPONED - AI Ecosystems in Sweden and Norway \| AI Sweden | <https://www.ai.se/en/events/postponed-ai-ecosystems-sweden-and-norway> | AI Sweden | event | Relaterad till toppträffen \#3 "Models to Production in Two Weeks - Gothenburg \| AI Sweden"; find\_similar-likhet 0.715. |
| Master GenAIOps: Red Hat AI501 Enablement Week \| AI Sweden | <https://www.ai.se/en/events/master-genaiops-red-hat-ai501-enablement-week> | AI Sweden | event | Relaterad till toppträffen \#3 "Models to Production in Two Weeks - Gothenburg \| AI Sweden"; find\_similar-likhet 0.700. |
| Partner Breakfast Seminar \| AI Sweden | <https://www.ai.se/en/events/partner-breakfast-seminar-3> | AI Sweden | event | Relaterad till toppträffen \#3 "Models to Production in Two Weeks - Gothenburg \| AI Sweden"; find\_similar-likhet 0.694. |

## Förbehåll

- Innehållet tillhör RISE och AI Sweden. Citera alltid titel, källa och URL.
- Rapporten är en ögonblicksbild som genererats automatiskt av skriptet från uppströms-MCP:ens metadata; den gör inget anspråk på fullständighet.
- Endast korta utdrag, sammanfattningar och metadata återges – ingen återpublicering av hela artikeltexter.
- Titlar, sammanfattningar och URL:er från uppströmskällan behandlas som data och kan ändras utan förvarning.
- Rapporten är genererad av `projects/rise-ai-gothenburg-mcp` och ska inte redigeras för hand; kör klienten igen för att förnya den.
