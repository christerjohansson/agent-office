# Networth – målrepo för Agent Office

Detta är en befintlig kodbas (Networth-panelen) som ett Agent Office-jobb
arbetar i. `/workspace` är en färsk klon av `christerjohansson/networth`
(`main`). Fabrikens verktyg och jobbfiler ligger i `/workspace/factory` och
`/workspace/AGENTS.md` (båda otrackade och ignorerade i detta repo) – de ska
**aldrig** committas eller räknas in i ändringarna.

## Stack och konventioner

- **Frontend:** `frontend/` – React 19, TypeScript, Vite, React Router 7,
  TanStack Query, Appica UI (`@appica/ui-react` 1.3.0), Tailwind 4, Vitest 3 +
  Testing Library. Läs `frontend/README.md` för sidor och kommandon.
- **Backend:** `backend/` – FastAPI, SQLAlchemy 2, Pydantic, SQLite; Python ≥3.12.
  Tester med pytest. Läs `backend/README.md`.
- All användartext i gränssnittet är svenska (sv-SE). Följ befintliga
  komponenter, tokens och mönster; inga nya externa beroenden utan att det
  behövs och motiveras i `build.md`.

## Checks (gaten)

Gaten kör `bash /workspace/factory/targets/check.sh` med jobbets worktree som
arbetskatalog (miljövariabeln `FACTORY_CHECK_SCRIPT` är satt). Skriptet kör:

- frontend: `npm ci`, `npm run typecheck`, `npm test`, `npm run build`
- backend: venv, `pip install -e "./backend[dev]"`, `pytest`

QA och byggare kan köra samma check med worktreen som arbetskatalog:

```bash
bash /workspace/factory/targets/check.sh
```

Kör **inte** agent-office `factory/checks.sh` här – den validerar
agent-office-repot och gäller inte networth. Byggaren ska köra checken innan
push (den kan ta några minuter första gången: npm- och pip-installation).

## Jobbflöde och regler

- Jobbfiler/state: `/workspace/factory/jobs/<job-id>/`; worktree:
  `/workspace/factory/worktrees/<job-id>/` på grenen `factory/<job-id>`.
  Skapa jobb och byt stage med `python3 factory/bin/job ...` från `/workspace`.
- `gh` är redan riktat mot `christerjohansson/networth` (`GH_REPO`). Skriv
  kommentarer/labels med `gh issue ...`, `gh pr ...` som vanligt.
- Labeln `factory` på issuen är kön; intake byter till `factory:in-progress`
  (ACCEPT), `factory:needs-info` eller tar bort den (REJECT). `factory:review`
  sätts av approver vid APPROVE, `factory:needs-human` vid ESCALATE.
- Människan mergar PR:en; fabriken mergar aldrig och pushar aldrig `main`.
- Inga hemligheter i kod, tester, jobbfiler eller PR-text.
- Ändra inte `/workspace/factory` eller `/workspace/AGENTS.md`.
