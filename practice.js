"use strict";

const Practice = [];
const types = ["int","float","bool","str","list","tuple","ERROR"];
const numbers = ["Heltall","Eksakt flyttall","Ikke eksakt flyttall","ERROR"];
const tf = ["Korrekt","Feil"];
const makeRows = (pairs, options) => pairs.map(([label, answer, choices]) => ({label, answer, options: choices ?? options}));
const rowQuestion = (pairs, options, extras = {}) => ({type: "rows", rows: makeRows(pairs, options), ...extras});

const Verified = {
  "s26-1": rowQuestion([["11 // 2","int"],["10 / 5","float"],["None == 0","bool"],['sorted("cba")',"list"],['["abc"]',"list"],['"[1,2,3]"',"str"],["1,2,3","tuple"],["1.5","float"]], types, { explanation: "Heltallsdivisjon gir int her. Vanlig divisjon gir float. sorted lager en liste, mens kommaseparerte verdier danner en tuppel." }),
  "s26-2": rowQuestion([["1 / 10",numbers[2]],["2e-1",numbers[2]],["1.25",numbers[1]],["1 / 16",numbers[1]],["10 ** 10000",numbers[0]],["10.0 ** 1000","ERROR"]],numbers,{explanation:"Et brøktall har en endelig binær representasjon når nevneren etter forkorting er en toerpotens, forutsatt at tallet er innenfor flyttallsformatets presisjon og område."}),
  "s26-3": rowQuestion([
    ["Listens fordel over set","Beholder rekkefølgen",["Kan itereres","Er muterbar","Beholder rekkefølgen","Kan inneholde ulike typer"]],
    ["Hva er ikke en fordel med tuple?","Den er muterbar",["Kan være element i en mengde","Den er muterbar","Raskere i bruk","Kan brukes som nøkkel"]],
    ["Mengdens fordel over tuple","Raske verdioppslag",["Bruker mindre plass","Raske verdioppslag","Kan lagre ikke-muterbare data","Raske indeksoppslag"]]
  ],null,{explanation:"Lister bevarer rekkefølge. Tupler er uforanderlige. Mengder er laget for raske medlemskapstester."}),
  "s26-4": rowQuestion([
    ["1 · extend","[5, 2, 4, 1, 2]",["ERROR","([5, 2, 4], [1, 2])","[5, 2, 4, [1, 2]]","[5, 2, 4, 1, 2]"]],
    ["2 · issubset","True",["{3, 4, 5}","False","ERROR","True"]],
    ["3 · keys","['A', 'B', 'C']",["['A', 'B', 'C']","[[1, 3, 0], [5, 7, 6], [8, 5, 3]]","ERROR","[('A', [1, 3, 0]), ('B', [5, 7, 6]), ('C', [8, 5, 3])]"]],
    ["4 · count","1",["1","3","2","ERROR"]]
  ],null,{explanation:"extend legger til elementene hver for seg. issubset returnerer en boolsk verdi. keys gir nøklene. Et set fjerner duplikater før count."}),
  "s26-5": rowQuestion([["Linje 1","1"],["Linje 2",["[1, 0]","[1,0]"]],["Linje 3",["[1, 0]","[1,0]"]],["Linje 4",["[1, 2, 3]","[1,2,3]"]]],null,{explanation:"b og a peker til samme liste. Lista d ble derimot opprettet ved konkatenering og endres ikke når c endres."}),
  "s26-6": rowQuestion([
    ["t[1:5]","(0, 2, 5, 4)",["(0, 2, 5, 4, 6)","(3, 0, 2, 5, 4, 6)","(0, 2, 5, 4)"]],
    ["s[5:]","NIC",["IC","N","NIC"]],["k[:4]","[3, 2, 1, 5]",["[2, 1, 5]","[3, 2, 1, 5]","[3, 2, 1]"]],
    ["arr[2:5:2]","[3, 1]",["[4, 2]","[3, 1]","[3, 2, 1]"]],
    ["st[7:2:-1]","HGFED",["GFE","HGFED","GFED"]]
  ],null,{explanation:"Stoppindeksen er eksklusiv også når steget er negativt. Steget på 2 velger indeks 2 og 4."}),
  "s26-8": {type:"multi", options:["try må alltid etterfølges av minst én except","except hoppes over når det ikke oppstår et unntak","finally kjøres både med og uten unntak","Én try kan ha flere except-blokker"],correct:[1,2,3],explanation:"En try kan ha finally uten except. Øvingspoeng for dette flervalget krever at alle valg stemmer."},
  "s26-9": rowQuestion([["A · iterasjon 1","1"],["A · iterasjon 2","12"],["A · iterasjon 3","123"],["B · iterasjon 1","11"],["B · iterasjon 2","132"]],null,{explanation:"Første løkke ganger den gamle verdien med 10 før den legger til c. Andre løkke ganger verdien med 10 + c for hver runde."}),
  "h25a-1": rowQuestion([["2 ** 2.0","float"],["9 // 3","int"],["2 * t + [t]","list"],["1 % 0","ERROR"],["t + s","ERROR"],["s[t[0]]","str"],["s[t[2]","ERROR"],["True + 1","int"],["not 1","bool"]],types,{explanation:"True kan brukes som heltallet 1 i aritmetikk. not gir bool. Slicing og oppslag på streng krever gyldig syntaks og heltallsindeks."}),
  "h25a-2": rowQuestion([["1 // 10",numbers[0]],["4 / 2",numbers[1]],["0.3333333",numbers[2]],["10 ** 1000",numbers[0]],["(1 / 2) ** 1000",numbers[1]],["10.0 ** 1000","ERROR"]],numbers,{explanation:"1 // 10 er heltallet 0. Toerpotensen 2⁻¹⁰⁰⁰ er fortsatt representerbar. Heltallseksponenten gir ikke flyttallsoverflyt før basen faktisk er et flyttall."}),
  "h25a-3": rowQuestion([["Mindre h gir alltid bedre tilnærming","Feil"],["Null i siste kolonne betyr at ingen avrunding fant sted","Feil"],["De to siste feilene skyldes underflyt","Feil"],["De to siste feilene skyldes at x + h == x","Korrekt"]],tf,{explanation:"Når h er for lite til å endre representasjonen av x, blir telleren null. Også et tilsynelatende eksakt differansekvotientresultat kan ha kommet fra avrundede mellomregninger."}),
  "h25a-4": rowQuestion([["'10' · utskrift","Done."],["'10' · retur","10.0"],["'0' · utskrift","Done."],["'0' · retur","ERROR"],["'a' · utskrift","Done."],["'a' · retur","-1"]],["Done.","(Ingen utskrift)","10.0","ERROR","-1","inf"],{explanation:"finally skriver alltid Done. Verdifeilen for 'a' fanges, men ZeroDivisionError for '0' går videre."}),
  "h25b-1": rowQuestion([["2.0 ** 2","float"],["9 // 2","int"],["v + N","str"],['u - ["Feliz"]',"ERROR"],["v[u[0]]","ERROR"],['N == "None"',"bool"],["2 * v + N","str"],["False * 1","int"],["if N","ERROR"]],types,{explanation:"En float kan ikke brukes direkte som strengindeks. To strenger kan konkateneres. Et ufullstendig if-uttrykk gir syntaksfeil."}),
  "h25b-2": rowQuestion([["1 / 8",numbers[1]],["1 / 5",numbers[2]],["2 ** 10000",numbers[0]],["1.25e-5",[numbers[2],numbers[1]]],["0.5 ** 10000",numbers[2]],["10.0 ** 1000","ERROR"]],numbers,{explanation:"Fasiten krysser av for «Eksakt flyttall» på 1.25e-5. Den matematiske verdien 1/80000 kan ikke representeres eksakt binært, så begge svar er godkjent her."}),
  "h25b-3": rowQuestion([["De første radene skyldes underflyt","Feil"],["Avrundingen i pi forstørres","Korrekt"],["Det er avrunding i siste kolonne","Korrekt"],["Tetthet rundt null forklarer forskjellen","Korrekt"]],tf,{explanation:"Avstanden mellom representerbare tall varierer med størrelsesorden. Et lite tall kan være representerbart på egen hånd og likevel forsvinne i en addisjon eller subtraksjon med 1."}),
  "h25b-4": rowQuestion([['"2"',["2.0","2"]],['"1"',["1.0","1"]],['"tull"',["-1.0","-1"]]],null,{explanation:"x = 1 gir ZeroDivisionError og x = 'tull' gir ValueError. finally skriver ut y etter både normal kjøring og håndtert feil."})
};

const numpySlice = rowQuestion([
  ["arr[1:3, 2:]","23, 24, 25, 33, 34, 35",["ERROR","23, 24, 33, 34","23, 24, 25, 33, 34, 35","22, 23, 24, 32, 33, 34"]],
  ["arr[:, 2]","13, 23, 33, 43, 53",["14, 24","14, 24, 34, 44, 54","ERROR","13, 23, 33, 43, 53"]],
  ["arr[3:, 1:3]","42, 43, 52, 53",["ERROR","43, 44, 53, 54","43, 53","42, 43, 52, 53"]],
  ["De tre tilordningene med copy()","Kolonnene bytter innhold",["Kolonnene bytter innhold","Bare kolonne 1 endres","Bare kolonne 2 endres","ERROR"]]
],null,{explanation:"NumPy indekserer fra null. Første indeks gjelder rader, andre gjelder kolonner. copy() tar vare på den gamle kolonnen før den overskrives."});
Verified["h25a-5"] = numpySlice;
Verified["h25b-5"] = numpySlice;

function training(topic, title, prompt, pairs, explanation, code = "", points = 3) {
  Practice.push({id:"p-" + (Practice.length + 1), title, topic:Topics[topic], points, prompt, code, explanation, ...rowQuestion(pairs)});
}
function programming(topic, title, prompt, solution, explanation) {
  Practice.push({id:"p-" + (Practice.length + 1), title, topic:Topics[topic], points:6, prompt, solution, explanation, type:"code"});
}

training(0,"Presedens","Skriv resultatet slik som Python skriver det.",[
  ["2 + 3 * 4 ** 2","50"],["-3 ** 2","-9"],["17 // 5 + 17 % 5","5"]
],"Potens utføres før unær minus, og multiplikasjon før addisjon.");
training(0,"Hva er typen?","Velg datatypen på resultatet.",[
  ["8 / 4","float",types],["False + 2","int",types],["[] or (1, 2)","tuple",types],['"2" + 3',"ERROR",types]
],"Vanlig divisjon gir float. or returnerer en av operandene. Streng og heltall kan ikke konkateneres.");
training(0,"Boolsk kortslutning","Skriv resultatet av uttrykkene.",[
  ["0 and 1 / 0","0"],["17 or 1 / 0","17"],["not []","True"]
],"Når venstre operand avgjør resultatet, evalueres ikke høyre operand.");
training(1,"Binary64","Velg hvordan resultatet representeres.",[
  ["7 / 32",numbers[1],numbers],["7 / 30",numbers[2],numbers],["2**-1100",numbers[2],numbers]
],"7/32 har toerpotens i nevneren. 7/30 har ikke. 2**-1100 i Python gir float med underflyt.", "", 3);

training(1,"Tall nær én","Hva skrives i Python med vanlige float-verdier?",[
  ["1.0 + 2**-60 == 1.0","True"],["2**-60 == 0","False"],["0.1 + 0.2 == 0.3","False"]
],"2⁻⁶⁰ kan representeres på egen hånd, men endrer ikke den representerbare verdien ved addisjon til 1.0.");
training(1,"Heltall og grenser","Velg klassifisering.",[
  ["3**800",numbers[0],numbers],["3.0**800","ERROR",numbers],["0.125",numbers[1],numbers]
],"Pythons int vokser etter behov. float har avgrenset område og presisjon.");
training(2,"Følg telleren","Hva skrives ut?",[["print(total)","12"]],
  "Løkken legger til 2, 4 og 6.", "total = 0\nfor n in range(1, 7):\n    if n % 2 == 0:\n        total += n\nprint(total)");
training(2,"Fortsett eller stopp","Skriv tallene som skrives ut, adskilt med komma.",
  [["Utskrift",["1, 3, 4","1,3,4"]]],"continue hopper over resten av runden med 2. break avslutter når i er 5.",
  "for i in range(1, 8):\n    if i == 2:\n        continue\n    if i == 5:\n        break\n    print(i)");
programming(2,"Lengste stigende løp","Skriv lengste_stigning(tall) som returnerer lengden av den lengste sammenhengende, strengt stigende delsekvensen. For [] skal du returnere 0. For [2, 4, 1, 3, 9, 9] skal du returnere 3.",
  "def lengste_stigning(tall):\n    if not tall:\n        return 0\n    best = lengde = 1\n    for i in range(1, len(tall)):\n        if tall[i] > tall[i - 1]:\n            lengde += 1\n        else:\n            lengde = 1\n        best = max(best, lengde)\n    return best",
  "Sjekk at lik verdi nullstiller stigningen, at svaret teller elementer, og at tom liste gir 0.");
training(3,"Lokal variabel","Hva skrives ut?",[["Første linje","12"],["Andre linje","4"]],"Funksjonens x er lokal og har ingen virkning på x utenfor.",
  "x = 4\ndef tripler(x):\n    x *= 3\n    return x\nprint(tripler(x))\nprint(x)");
training(3,"Returverdi og sideeffekt","Skriv de to utskriftene.",[["Første linje","None"],["Andre linje",["[2, 7]","[2,7]"]]],"Funksjonen endrer lista gjennom append og har ingen eksplisitt return.",
  "def legg_til(a):\n    a.append(7)\nv = [2]\nprint(legg_til(v))\nprint(v)");
programming(3,"Funksjon som argument","Skriv velg_og_bruk(verdier, krav, behandling). Behold de verdiene der krav(verdi) er sann, bruk behandling på dem, og returner en ny liste i opprinnelig rekkefølge.",
  "def velg_og_bruk(verdier, krav, behandling):\n    resultat = []\n    for verdi in verdier:\n        if krav(verdi):\n            resultat.append(behandling(verdi))\n    return resultat",
  "Kall først krav på originalverdien. Kall bare behandling for verdier som slipper gjennom.");
training(4,"Slicing begge veier",'La tekst = "SIGNALER". Skriv verdiene uten anførselstegn.',[
  ["tekst[1:5]","IGNA"],["tekst[-3:]","LER"],["tekst[6:1:-2]","EAG"]
],"Ved det negative steget leses indeks 6, 4 og 2, altså E, A og G.");

training(4,"Del, rydd og sett sammen","Skriv utskriften uten anførselstegn.",
  [["Resultat","elk/7"]],"strip fjerner ytre mellomrom. Etter split brukes strip på hver del. join setter skilletegnet mellom delene.",
  'record = "  ELK ; 7  "\nparts = record.strip().lower().split(";")\nprint("/".join(part.strip() for part in parts))');
programming(4,"Normaliser tekst","Lag normaliser(navn) som fjerner overflødige mellomrom, konverterer alle bokstaver til små og binder sammen ordene med bindestrek.",
  'def normaliser(navn):\n    return "-".join(navn.lower().split())',
  "split() uten argument håndterer flere mellomrom og annen blanktekst. join på en tom liste gir tom streng.");
training(5,"Kopiering av rader","Hvilke verdier står på de to første radene etter kjøring?",[
  ["rad 0",["[0, 7]","[0,7]"]],["rad 1",["[0, 7]","[0,7]"]]
],"Ganging av den ytre lista kopierer referanser til samme indre liste.", "rader = [[0, 0]] * 3\nrader[0][1] = 7");
training(5,"Listeoperasjoner","Skriv svaret til hvert uttrykk i Python-format.",[
  ["[1, 2] + [3]",["[1, 2, 3]","[1,2,3]"]],["[1, 2] * 2",["[1, 2, 1, 2]","[1,2,1,2]"]],["[3, 9, 1].pop(1)","9"]
],"Pluss setter lister sammen. Ganging gjentar. pop fjerner og returnerer elementet på den gitte indeksen.");
programming(5,"Radmaksimum","Skriv radmaks(ruter) som returnerer maksimum fra hver rad. Hopp over tomme rader. Endre ikke input.",
  "def radmaks(ruter):\n    return [max(rad) for rad in ruter if rad]",
  "Test både en tom rad og en rad med bare negative tall. Resultatets rekkefølge følger radene.");
training(6,"Mengdeoperasjoner","Skriv antall elementer per uttrykk. La a = {1, 2, 3, 6} og b = {2, 4, 6}.",[
  ["len(a & b)","2"],["len(a | b)","5"],["len(a - b)","2"],["len(a ^ b)","3"]
],"& er snitt, | er union, - beholder elementer fra a som ikke er i b, og ^ beholder alle som bare finnes ett sted.");
training(6,"Tomme mengder","Velg hva uttrykket lager.",[
  ["{}","Ordbok",["Mengde","Ordbok","Liste"]],["set()","Mengde",["Mengde","Ordbok","Liste"]],["{1, 1, 2}","To elementer",["Ett element","To elementer","Tre elementer"]]
],"Tom literal {} er en ordbok. Mengder beholder bare unike elementer.");
programming(6,"Unike målepunkter","Lag begge_dager(a, b) som returnerer et set med navn som finnes i begge listene. Navnene skal sammenlignes uten forskjell mellom store og små bokstaver. Returner navnene i små bokstaver.",
  "def begge_dager(a, b):\n    dag_a = {navn.lower() for navn in a}\n    dag_b = {navn.lower() for navn in b}\n    return dag_a & dag_b",
  "Konverter bokstavene før du finner snittet. Duplikater påvirker ikke resultatet.");
training(7,"Frekvenstabell","Hva blir verdiene etter løkken?",[["teller['A']","3"],["teller['B']","1"]],
  "get med standard 0 gjør at første forekomst oppretter verdien 1.",
  'teller = {}\nfor bokstav in "AABA":\n    teller[bokstav] = teller.get(bokstav, 0) + 1');
training(7,"Nøstet ordbok","Velg uttrykket som henter tallet 8.",
  [["Oppslag","data['B']['poeng']",["data['poeng']['B']","data['B']['poeng']","data.B.poeng","data['B', 'poeng']"]]],"Slå opp ytre nøkkel først, deretter indre nøkkel.",
  "data = {'A': {'poeng': 3}, 'B': {'poeng': 8}}");
programming(7,"Samle per rom","Skriv total_per_rom(maalinger) som tar en liste av (rom, verdi)-tupler og returnerer en ordbok med summen for hvert rom.",
  "def total_per_rom(maalinger):\n    data = {}\n    for rom, verdi in maalinger:\n        data[rom] = data.get(rom, 0) + verdi\n    return data",
  "Sjekk gjentatte rom, én måling per rom og tom liste.");
training(8,"Filmodus","Hvilken modus passer til formålet?",[
  ["Les eksisterende fil","r",["r","w","a"]],["Overskriv filen","w",["r","w","a"]],["Legg til nederst","a",["r","w","a"]]
],"w trunkerer eksisterende fil. a skriver på slutten. with lukker filen også hvis en operasjon feiler.");
training(8,"Tolk en filrad","Fyll inn uttrykket som løser hver del.",[
  ["Fjern linjeskift og overskytende blanktegn","linje.strip()",["linje.strip()","linje.split()","linje.read()"]],
  ["Del «rom;30» i to felt",'linje.split(";")',['linje.split(";")',"linje.strip()",'";".join(linje)']],
  ["Konverter feltet meter til heltall","int(meter)",["int(meter)","float(meter)","str(meter)"]]
],"Rydd linjen først, del ved separatoren, og konverter feltet som skal brukes til regning.");
programming(8,"Les måleserie","Lag les_verdier(filnavn) som leser ett heltall per linje. Hopp over blanke og ugyldige linjer. Returner tallene i filens rekkefølge.",
  'def les_verdier(filnavn):\n    verdier = []\n    with open(filnavn, encoding="utf-8") as fil:\n        for linje in fil:\n            try:\n                verdier.append(int(linje))\n            except ValueError:\n                continue\n    return verdier',
  "int godtar omliggende blanktegn. Bruk ValueError per linje slik at ugyldige linjer ikke stopper resten.");
training(9,"Unntakstype","Hvilke unntak oppstår?",[
  ['int("4.2")',"ValueError",["TypeError","ValueError","IndexError","ZeroDivisionError"]],
  ["[4, 6][2]","IndexError",["TypeError","ValueError","IndexError","ZeroDivisionError"]],
  ["9 / 0","ZeroDivisionError",["TypeError","ValueError","IndexError","ZeroDivisionError"]]
],"TypeError gjelder uegnet type. En gyldig type kan ha ugyldig verdi. Listeindeks 2 er utenfor en liste med to elementer.");
training(9,"Return og finally","Hva skrives ut før utskriften av f()?",[["Første linje","rydd"],["Andre linje","3"]],
  "finally utføres før funksjonen fullfører returen fra try.",
  'def f():\n    try:\n        return 3\n    finally:\n        print("rydd")\nprint(f())');
programming(9,"Robust divisjon","Skriv divisjon(a, b) som konverterer a og b til float og returnerer kvotienten. Returner None ved ugyldig tekst eller divisjon med null.",
  "def divisjon(a, b):\n    try:\n        return float(a) / float(b)\n    except (ValueError, ZeroDivisionError):\n        return None",
  "Test gyldige strenger, tom tekst, desimaltall og nevneren '0'.");
training(10,"Form og akser","La A = np.array([[2, 4, 9], [6, 8, 3]]).",
  [["A.shape",["(2, 3)","(2,3)"]],["A.sum(axis=0)",["[8, 12, 12]","[8 12 12]","[8,12,12]"]],["A.sum(axis=1)",["[15, 17]","[15 17]","[15,17]"]]],
  "axis=0 summerer radene nedover til én verdi per kolonne. axis=1 summerer kolonnene til én verdi per rad.");
training(10,"Maskering","La a = np.array([3, 8, 5, 12, 2]). Skriv resultatet som en liste.",
  [["a[(a >= 5) & (a < 10)]",["[8, 5]","[8 5]","[8,5]"]]],"Sammenligningene gir boolske arrays. & kombinerer dem elementvis.");
training(10,"Reshape og transponering","La a = np.arange(1, 7).reshape(2, 3). Skriv resultatene.",
  [["a[1, 0]","4"],["a.T.shape",["(3, 2)","(3,2)"]],["a.T[2, 1]","6"]],
  "reshape fyller radene i rekkefølge. Transponering bytter rad- og kolonneindekser.");
training(10,"Inndeling av intervall","Velg uttrykk som treffer alle krav.",
  [["Fire jevnt fordelte verdier fra 0 til og med 6","np.linspace(0, 6, 4)",["np.arange(0, 6, 2)","np.linspace(0, 6, 4)","np.linspace(0, 4, 6)"]]],
  "linspace bruker antall verdier og inkluderer endepunktet som standard.");
programming(10,"Fjern lave målinger","Skriv radgjennomsnitt(A, minste) for et todimensjonalt NumPy-array. For hver rad, beregn gjennomsnittet av verdiene >= minste. Bruk None for en rad uten gyldige tall. Returner en liste.",
  "def radgjennomsnitt(A, minste):\n    resultat = []\n    for rad in A:\n        gyldige = rad[rad >= minste]\n        resultat.append(float(gyldige.mean()) if gyldige.size else None)\n    return resultat",
  "Beregn masken per rad. Test en rad der alle verdiene filtreres bort.");
training(11,"Plot av to kurver","Velg riktig kode til hvert trinn.",[
  ["Opprett figur og akse","fig, ax = plt.subplots()",["fig, ax = plt.subplots()","ax = np.subplots()","fig, ax = plt.show()"]],
  ["Tegn f(x) på aksen",'ax.plot(x, f(x), label="f")',['ax.plot(x, f(x), label="f")',"ax.plot(f, x)","ax.show(x, f(x))"]],
  ["Vis tegnforklaringen","ax.legend()",["ax.legend()","plt.label()","ax.show()"]]
],"Bygg aksen, tegn kurvene med label, og kall legend etter at de er tegnet.");
training(11,"Velg riktig diagram","Velg kommandoen som passer til oppgaven.",[
  ["Kategorier med antall","ax.bar(navn, antall)",["ax.plot(navn, antall)","ax.bar(navn, antall)","ax.set_title(navn)"]],
  ["Måleverdier over tid som sammenhengende linje","ax.plot(tid, verdi)",["ax.plot(tid, verdi)","ax.bar(tid, verdi)","ax.legend()"]]
],"Stolper passer til diskrete kategorier. Linjer synliggjør forløpet over en kontinuerlig tidsakse.");
programming(11,"Effektkurve","Skriv plot_effekt(tid, effekt). Tegn en linjegraf med tittel «Effekt over tid», akseetiketter «Tid (s)» og «Effekt (W)» og rutenett. Returner fig og ax.",
  'import matplotlib.pyplot as plt\n\ndef plot_effekt(tid, effekt):\n    fig, ax = plt.subplots()\n    ax.plot(tid, effekt)\n    ax.set_title("Effekt over tid")\n    ax.set_xlabel("Tid (s)")\n    ax.set_ylabel("Effekt (W)")\n    ax.grid(True)\n    return fig, ax',
  "Plott tid horisontalt og effekt vertikalt. Returner figur og akse slik at den som kaller funksjonen kan vise eller lagre plottet.");


Verified["s26-14"] = rowQuestion([
  ["1 · SyntaxError","Det mangler komma i print",["Klammeparenteser mangler","f foran strengen mangler","Det mangler komma i print"]],
  ["2 · TypeError","num_list inneholder strenger",["num_list er en streng","num_list inneholder strenger","sum må importeres"]],
  ["3 · Filen er lukket","close kjøres inne i løkken",["Løkken fortsetter for lenge","Vanlig lesemodus mangler","close kjøres inne i løkken","Filen finnes ikke"]],
  ["4 · Totalen er feil","Det står =+ i stedet for +=",["Det står =+ i stedet for +=","Linjen hører utenfor ytre løkke","Linjen hører i den indre løkken"]]
],null,{explanation:"int(element) bundet til den lokale løkkevariabelen endrer ikke lista. Lukk filen etter løkken, gjerne via with. Operatoren += akkumulerer, mens =+ starter en ny tilordning."});

for (const [key, page, explanation] of [
  ["s26-15",15,"Sjekk korteste tid, alle vinnere ved delt førsteplass, gjennomsnittet og at nøyaktig 50 minutter telles med."],
  ["s26-16",17,"Sjekk alle tre statusene: brukt, riktig og feil. Vis både tidligere riktige gjetninger og den nye gjetningen når den er riktig."],
  ["s26-17",19,"Sjekk at filen leses linje for linje. Se spesielt på hvilke rader som skal forkastes, og på hvordan gyldige karakterer lagres."],
  ["s26-18",21,"Sjekk total omsetning, antall unike kunder, antall unike konserter og gjennomsnittspris per billett avrundet til to desimaler."],
  ["s26-19",22,"Sjekk at NumPy-operasjonene bruker riktig del av serien. Målingene har 10 minutters intervall."],
  ["s26-20",24,"Sjekk at spilleren må treffe siste felt nøyaktig, at overskytende steg går tilbake, og at kastet etter en sekser flytter brikken uten å telles."]
]) Verified[key]={solutionPage:page,explanation};

