# ITGK eksamensøving

Åpne `index.html` i en nettleser. Nettleseren lagrer forsøk lokalt i profilen du bruker.

**Pensum** leser de seks kompendiedelene fra eksamenspakken. Importer dem
før eksport av den selvstendige HTML-filen.

```powershell
python tools/import_pensum.py "C:\sti\til\ITGK-eksamenspakke\Undervisning\Kompendium"
python tools/export_standalone.py "$PWD\local\ITGK-eksamensoving-frakoblet.html"
```

**OpenAI** og **Spør KI** bruker den lokale serveren. Start den med
`Start-ITGK.cmd` eller `node server.mjs` og åpne http://127.0.0.1:8765/.
Start fra en vanlig klone med Node.js 22 eller nyere. Serveren leser appen
direkte, så du kan bruke KI uten å eksportere HTML eller importere eksamenspakken.
Skriv inn API-nøkkelen under OpenAI, eller kjør serveren med
`OPENAI_API_KEY` i miljøet. Nøkkelen fra skjemaet beholdes i minnet i fanen.
Modell og resonneringsinnsats velges i begge KI-visningene. Svarhistorikk
lagres per nettleseradresse, så eksisterende forsøk fra HTML-filen finnes
ved den opprinnelige filadressen.

**Ny prøveeksamen** trekker 19 egenlagde oppgaver med 100 poeng.
Seks kodeutfyllingsoppgaver og åtte kortsvarsoppgaver gir 70 poeng.
Fem programmeringsoppgaver gir 30 poeng og egenvurderes mot fasit.
Oppgavebanken inneholder også 120 forhåndsberegnede varianter innen tolv temaer.
Settene trekkes fra denne banken, og nylig brukte oppgaver prioriteres lavere.
I den lokale serverversjonen kan du også velge **Generer prøveeksamen med OpenAI**
på samme side og beskrive hvilke temaer du vil vektlegge. Det genererte settet
følger samme oppgave- og poengfordeling og lagres under **Mine forsøk**.

Tidligere oppgaver har lesbar tekst på siden. Kode fra bilder er gjengitt som tekst
for de automatisk rettede oppgavene i de tre nyeste settene. Original-PDF-en
kan åpnes ved behov for andre figurer og kode som mangler i tekstuttrekket.

En samlet HTML-fil med alle PDF-ene kan eksporteres etter klargjøring.

```powershell
python tools/export_standalone.py "C:\sti\til\ITGK-eksamensoving.html"
```

## Tidligere eksamener

Appen har oppgavenummer, tema og poeng for sju sett fra 2024–2026. Velg
**Koble til eksamenspakke** og velg mappen `ITGK-eksamenspakke` for å bruke
dine egne PDF-er. Åpne oppgavesiden fra appen, svar i øvingsøkten og gå
gjennom fasiten etter levering. PDF-ene behandles lokalt.

For å gjøre alle filene tilgjengelige uten mappevelger hver gang og aktivere
kodeutfyllingsoppgavene fra NTNUs repetisjonsnotatbøker, kjør:

```powershell
python tools/prepare_package.py "C:\sti\til\ITGK-eksamenspakke"
```

Skriptet kopierer relevante eksamens-PDF-er og leser oppgaver deklarert i
to undervisningsmoduler som data. Mappen `local/` er ignorert av Git.

## Øving og vurdering

- **Eksamensmodus** skjuler tilbakemelding fram til levering eller utløpt tid.
- **Øvingsmodus** lar deg sjekke enkeltoppgaver underveis, med fasit bak en egen knapp.
- **Temasett** trekker egenlagde oppgaver og tilgjengelige tidligere oppgaver
  fra valgte temaer.
- Åpne svar og oppgaver uten ferdig fasitnøkkel egenvurderes mot løsningsforslaget.
  Uvurderte poeng og automatisk beregnede øvingspoeng vises separat.
- Oppgitte makspoeng fra PDF-ene er grunnlaget for øvingsresultatet. Eventuelle
  sensurjusteringer og eksakte delpoengregler i Inspera kan avvike.

Grunnlaget for formatet står under **Eksamensformat** i appen.
