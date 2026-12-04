"use strict";

const Topics = ["Datatyper og operatorer", "Flyttall og numerikk", "Løkker og betingelser", "Funksjoner", "Strenger og slicing", "Lister og 2D-lister", "Mengder", "Ordbøker", "Filer", "Unntak", "NumPy", "Matplotlib"];

const exam = (id, title, date, folder, questionFile, solutionFile, rows, note = "") => ({
  id, title, date, folder, questionFile, solutionFile, note, minutes: 240,
  questions: rows.map(([number, title, topic, points, first, last = first, form = "manual"]) => ({
    id: id + "-" + number, exam: id, number, title, topic: Topics[topic], points, first, last,
    type: form === "code" ? "code" : "manual", form
  }))
});
const numbered = (rows, offset = 1) => rows.map((row, i) => [i + offset, ...row]);

const Exams = [
  exam("s26", "Sommer 2026", "Sommer 2026 · utsatt", "2026 kont", "Eksamen-TDT4110-Sommer-26.pdf", "LF-Eksamen-TDT4110-sommer-26.pdf", numbered([
    ["Datatyper",0,4,8],["Eksakt",1,3,9],["Flervalg",6,3,10],["Operere på datastrukturer",5,4,11,12],
    ["Kodeforståelse 1",3,2,13],["Slicing",4,5,14,15],["Iterere 2D-array",10,7,16],["Unntak",9,2,17],
    ["Kodeforståelse 2",2,3,18],["Letter Boxed, del 1",4,7,19,20],["Letter Boxed, del 2",4,8,21,22],
    ["Plot",11,8,23,24],["Timeplankonflikt",5,4,25,26],["Finn feilen",8,4,27,28],
    ["Mosjonsløp",7,6,36,37,"code"],["Hangman",4,6,38,39,"code"],["Studentresultater",8,6,40,41,"code"],
    ["Konsertbilletter",7,6,42,43,"code"],["Energiforbruk",10,6,44,45,"code"],["Stige- og slangespill",2,6,46,47,"code"]
  ]), "64 poeng i lukkede oppgaver og kodeutfylling. Seks langsvar gir 36 poeng."),
  exam("h25a", "Høst 2025 · sett 1", "8. desember 2025 · kl. 09", "2025 ord", "Eksamen-TDT4110-H25-0900.pdf", "LF-Eksamen-TDT4110-H25-0900.pdf", numbered([
    ["Datatyper",0,5,1],["Eksakt",1,3,2],["Numerisk derivasjon",1,4,3,4],["Unntak",9,3,5],["Slicing",10,4,6,7],
    ["Zoologi-ordbok",6,6,8,9],["Filbruk",8,6,9],["Plotte fra fil",11,7,10,11],["Faktorisering",2,9,12],
    ["Analyser 2D-listedata",5,8,13,14],["Unike og inneholdt",6,8,15,16],["2D-array flooding",10,12,17,18],
    ["Kunstløp",3,6,19,20,"code"],["Smarthus",7,6,21,22,"code"],["Kalkulator",9,6,23,24,"code"],
    ["Salgsanalyse",10,6,25,26,"code"],["Snødybder",11,6,27,28,"code"]
  ]), "75 + 30 oppgitte råpoeng. Løsningsforslaget beskriver justeringer ved sensur."),
  exam("h25b", "Høst 2025 · sett 2", "8. desember 2025 · kl. 15", "2025 ord", "Eksamen-TDT4110-H25-1500.pdf", "LF-Eksamen-TDT4110-H25-1500.pdf", numbered([
    ["Datatyper",0,5,1],["Eksakt",1,3,2],["Numerikk",1,4,3],["Unntak",9,3,4],["Slicing",10,4,5,6],
    ["Zoologi-ordbok",6,6,7,8],["Filbruk",8,6,8],["Plotte fra fil",11,7,9,10],["Collatz",2,10,11,12],
    ["Analyser 2D-listedata",5,8,13,14],["Mask",4,6,15,16],["NumPy 2D-array",10,10,17,18],
    ["Droneløp",3,6,19,20,"code"],["Naturreservat",7,6,21,22,"code"],["Temperatur",9,6,23,24,"code"],
    ["Museum",10,6,25,26,"code"],["Vannføring",11,6,27,28,"code"]
  ]), "72 + 30 oppgitte råpoeng. Løsningsforslaget beskriver justeringer ved sensur."),
  exam("k25", "Sommer 2025", "6. august 2025 · utsatt", "2025 kont", "Eksamen-TDT4110-kont25.pdf", "LF-TDT4110-kont-25-automatisk-rettet.pdf", numbered([
    ["Tallrepresentasjon",1,3,6],["Uttrykk og regnerekkefølge",0,5,7],["Lister og indeksering",5,4,8],
    ["Regneoperasjoner og datatyper",0,5,9],["Funksjon",3,5,10],["Filsti",8,4,11],["Workout",2,2,12],
    ["ITGK-funksjon",4,2,12],["Numerikk",1,3,13,13,"code"],["Apply to even",3,5,14],["Siffer i pi",11,5,15,16],
    ["Video score",7,5,17],["Ekstrahere data",8,8,18,19],["List to Dict",7,5,20,20,"code"],
    ["Sykler 1",2,6,21,21,"code"],["Plotte",11,6,22,23,"code"],["Skriv ut tabell",4,8,24,25,"code"],
    ["MonoPoly-ord",4,8,25,25,"code"],["Finne MonoPoly",5,8,26,26,"code"]
  ]), "Fasiten til de øvrige oppgavene ligger som Notebook og bilder i Eksamener/2025 kont."),
  exam("h24a", "Høst 2024 · sett 1", "25. november 2024 · kl. 09", "2024 ord/Sett 1", "TDT4110 2024 sett 1.pdf", "LF TDT4110 2024 sett 1.pdf", [
    ["1.1","Eksakt",1,3,8],["1.2","Regnerekkefølge",0,2,9],["1.3","Kodesnutt",4,2,10],["1.4","Frukt",5,2,11],
    ["1.5","Python programmering",4,2,12],["1.6","Matrise",5,2,13],["1.7","Synlighet",3,2,14],
    ["1.8","Muterbarhet",0,2,15],["1.9","Nøstet ordbok",7,2,15],["1.10","Import",3,2,16],
    ["1.11","Funksjonen regnut()",3,2,16],["1.12","Tallsekvens",2,2,17],["1.13","Plotte graf",11,4,18,19],
    ["1.14","Iterere 2D-array",10,7,20],["1.15","Plotte to funksjoner",11,6,21,22],
    ["1.16","Funksjoner som parametre",3,8,23,24],["1.17","Dyretelling",8,4,25,26],["1.18","De fleste skal bli de første",7,6,27,28],
    ["1.19","Les kamper",8,10,29,31],["2.1","Skihopp",3,6,39,39,"code"],["2.2","Generere passord",4,6,40,40,"code"],
    ["2.3","Kjennemerke for bil",4,6,41,41,"code"],["2.4","Cæsarchiffer",4,6,42,42,"code"],["2.5","Sjakkbrett",5,6,43,44,"code"]
  ]),
  exam("h24b", "Høst 2024 · sett 2", "25. november 2024 · kl. 15", "2024 ord/Sett 2", "TDT4110 2024 sett 2.pdf", "LF TDT4110 2024 sett 2.pdf", numbered([
    ["Eksakt",1,3,8],["Regnerekkefølge",0,2,9],["Kodesnutt",4,2,10],["Frukt",5,2,11],["Python programmering",4,2,12],
    ["Matrise",5,2,13],["Synlighet",3,2,14],["Muterbarhet",0,2,14],["Nøstet ordbok",7,2,15],["Import",3,2,15],
    ["Funksjonen regnut()",3,2,16],["Tallsekvens",2,2,17],["Plotte graf",11,4,18,19],["Iterere 2D-array",10,7,20,21],
    ["Plotte to funksjoner",11,6,22,23],["Funksjoner som parametre",3,8,24,25],["Dessa dyra",8,4,26,27],
    ["The spammer takes it all",7,6,28,29],["Les anmeldelser",8,10,30,32],["Terningkast",2,6,40,40,"code"],
    ["Komprimering",4,6,41,41,"code"],["Sjakkbrett",5,6,42,43,"code"],["Kinobestilling",5,6,44,45,"code"],
    ["Tverrsum",2,6,46,47,"code"]
  ])),
  exam("k24", "Sommer 2024", "14. august 2024 · utsatt", "2024 kont", "TDT4110 2024 kont.pdf", "LF TDT4110 2024 kont.pdf", numbered([
    ["Operatorer og typer",0,4,9],["Eksakt",1,4,10],["some_func",3,5,11,12],["Scopes",3,4,13],["Numerisk",1,4,14],
    ["NumPy-arrays",10,6,15],["input_int",9,5,23],["Eske i kasse",3,4,24],["Plot",11,5,25,26],["Lese fil",8,5,27,28],
    ["Process file",8,6,29,30],["Finn intervall",2,5,31],["Forenklet forelegg",3,6,32,33,"code"],
    ["Opprett spillbrett",10,5,36,36,"code"],["Skriv ut spillbrett",4,5,37,37,"code"],["Ny kombinasjon",2,5,38,38,"code"],
    ["Brukerinput",2,6,39,39,"code"],["Oppdater spillbrettet",5,6,40,41,"code"],["Evaluer antall riktige",5,10,42,42,"code"]
  ]), "Noen overskrifter og «Maks poeng» er ulike. Appen bruker verdiene fra «Maks poeng».")
];

if (typeof module !== "undefined") module.exports = { Topics, Exams };
