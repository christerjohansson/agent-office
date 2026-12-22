# Snabbstart – Agent Office

Agent Office är en software factory som körs i en container på NAS:en. Du
beställer arbete, agenterna bygger och granskar, och du mergar pull requesten.
Översikten finns i [README](../README.md) och driften i
[infra/README](../infra/README.md).

Tjänsterna på port 4777 och 4096 är avsedda för det betrodda lokala
nätverket (LAN/VPN) och ska inte exponeras mot internet.

## Var finns hemligheterna?

Skriv aldrig in token eller lösenord i issues, PR:er eller filer i repot.

- `PIXEL_OFFICE_TOKEN` (kontoret) och `OPENCODE_SERVER_PASSWORD`
  (OpenCode-servern) är hemliga variabler på stacken `agent-office` i Dockhand.
- Operatörens lokala testvärden finns i `~/.config/dockhand/agent-office.json`
  (utanför git). Om de inte stämmer gäller värdena i Dockhand.
- Token skrivs även till
  `/volume1/docker/agent-office/config/pixel-office.json` på NAS:en.
  Lösenordet finns inte i den filen.

## Öppna kontoret

1. Hämta token enligt ovan.
2. Öppna `http://192.168.0.100:4777/?token=<PIXEL_OFFICE_TOKEN>` i webbläsaren
   och byt ut platshållaren mot din token.
3. Första besöket sätter en cookie som gäller i ett år. Länken med
   `?token=...` ska inte delas eller bokmärkas; besök den en gång, sedan
   autentiserar cookien dina fortsatta besök.

## Anslut till OpenCode

Servern finns på `http://192.168.0.100:4096`. Användaren är `opencode` och
lösenordet är värdet på `OPENCODE_SERVER_PASSWORD`.

### Webbläsaren

1. Öppna `http://192.168.0.100:4096`.
2. Logga in med användaren `opencode` och lösenordet.

### OpenCode Desktop

1. Lägg till en server i appen.
2. Ange serveradressen `http://192.168.0.100:4096` och samma lösenord.

## Kör fabriken

Skriv `/factory` i en OpenCode-session (Desktop eller webben). Då går agenten
`orchestrator` igenom kön av öppna issues med labeln `factory`. Du kan även
skriva en beställning efter kommandot, till exempel
`/factory lägg till en FAQ i docs`.

`/factory` körs i sessionens projekt, som är rotat i `/workspace` (repots
rot).

Du behöver inte köra kommandot för nya issues: en schemalagd triage letar efter
dem var 15:e minut. Det kräver att `GITHUB_TOKEN` är satt i containern.

## Från issue till pull request

1. Skapa en issue på GitHub, beskriv vad du vill ha och sätt labeln `factory`.
2. **Intake** bedömer uppgiften: ACCEPT, NEEDS-INFO eller REJECT.
3. **Spec** – omfattning och acceptanskriterier skrivs ner.
4. **Bygge** – utvecklaragenter arbetar på grenen `factory/<job-id>`.
5. **QA och gate** – resultatet verifieras och de automatiska kontrollerna körs.
6. **Granskning** – granskare läser ändringen. En godkännare gör sedan en
   slutkontroll och kan vid behov ställa en fråga till dig.
7. **Pull request** – du granskar och mergar. Fabriken mergar aldrig själv.
