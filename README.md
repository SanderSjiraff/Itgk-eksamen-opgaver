# ITGK eksamensøving

Åpne `index.html` i en nettleser. Nettleseren lagrer forsøk lokalt i profilen du bruker.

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
