"use strict";

const FillTasks = [
  {topic:2,title:"Summer tall som oppfyller et krav",prompt:"Fullfør summer_storre. Funksjonen skal returnere summen av alle tall som er strengt større enn grense.",
    template:"def summer_storre(tall, grense):\n    total = 0\n    for verdi in tall:\n        if {0}:\n            {1}\n    {2}",
    answers:["verdi > grense","total += verdi","return total"],
    choices:[["verdi > grense","verdi >= grense","grense > verdi"],["total = verdi","total += verdi","verdi += total"],["print(total)","return total","return tall"]],
    explanation:"Bruk streng sammenligning, akkumuler i total og returner først etter hele løkken."},
  {topic:4,title:"Lag initialer",prompt:"Fullfør initialer. Alle ordene i navnet skal bidra med første bokstav, i store bokstaver. initialer('Ada Lovelace') skal gi 'AL'.",
    template:'def initialer(navn):\n    resultat = ""\n    for ordet in {0}:\n        resultat += {1}\n    return resultat',
    answers:["navn.split()","ordet[0].upper()"],choices:[["navn","navn.split()","navn.strip()"],["ordet.upper()","ordet[-1]","ordet[0].upper()"]],
    explanation:"split deler i ord. Ta første tegn i hvert ord og gjør det stort."},
  {topic:7,title:"Grupper målinger etter sensor",prompt:"Fullfør grupper. Returner en dictionary med en liste av måleverdier per sensor. Behold rekkefølgen på verdiene.",
    template:"def grupper(maalinger):\n    data = {}\n    for sensor, verdi in maalinger:\n        if {0}:\n            data[sensor] = []\n        {1}\n    return data",
    answers:["sensor not in data","data[sensor].append(verdi)"],choices:[["sensor in data","sensor not in data","verdi not in data"],["data.append(verdi)","data[sensor] = verdi","data[sensor].append(verdi)"]],
    explanation:"Opprett én liste første gang sensoren opptrer, og legg alle målingene til i den lista."},
  {topic:8,title:"Les tall fra semikolonfil",prompt:"Hver linje i filen har formatet navn;verdi med gyldig heltall i andre felt. Fullfør les_total som skal returnere summen av verdiene.",
    template:'def les_total(filnavn):\n    total = 0\n    with open(filnavn, encoding="utf-8") as fil:\n        for linje in fil:\n            deler = {0}\n            total += {1}\n    return total',
    answers:['linje.strip().split(";")',"int(deler[1])"],choices:[['linje.strip().split(";")','linje.split(",")','fil.read()'],["int(deler[0])","int(deler[1])","deler[1]"]],
    explanation:"Del ved semikolon. Indeks 1 er det andre feltet. Konverter det til int før addisjon."},
  {topic:10,title:"Finn kolonnemaksimum",prompt:"Fullfør kolonnemaks(A) som returnerer én maksimumsverdi per kolonne i et ikke-tomt NumPy-array av heltall med to dimensjoner.",
    template:"def kolonnemaks(A):\n    resultat = []\n    for j in range({0}):\n        resultat.append({1})\n    return resultat",
    answers:["A.shape[1]","int(A[:, j].max())"],choices:[["A.shape[0]","A.shape[1]","len(A)"],["int(A[j, :].max())","int(A[:, j].max())","int(A.max())"]],
    explanation:"shape[1] er antall kolonner. A[:, j] velger alle radene i kolonne j. Her antas arrayet å inneholde heltall."},
  {topic:11,title:"Plott en måleserie",prompt:"Fullfør tegn(tid, verdi). Lag en linjegraf med akseetikettene «Tid» og «Verdi», og returner figur og akse.",
    template:'import matplotlib.pyplot as plt\n\ndef tegn(tid, verdi):\n    fig, ax = {0}\n    {1}\n    ax.set_xlabel("Tid")\n    ax.set_ylabel("Verdi")\n    return fig, ax',
    answers:["plt.subplots()","ax.plot(tid, verdi)"],choices:[["plt.show()","plt.subplots()","plt.plot()"],["ax.plot(verdi, tid)","ax.plot(tid, verdi)","ax.bar(tid, verdi)"]],
    explanation:"subplots returnerer figur og akse. Tid er x-aksen og verdi er y-aksen."}
  ,{topic:5,title:"Flat ut en matrise",prompt:"Fullfør flat_ut(rader) som legger elementene fra alle radene etter hverandre i én ny liste.",
    template:"def flat_ut(rader):\n    svar = []\n    for rad in rader:\n        for verdi in rad:\n            {0}\n    {1}",
    answers:["svar.append(verdi)","return svar"],choices:[["svar.append(rad)","svar.append(verdi)","svar = verdi"],["return rad","return svar","print(svar)"]],
    explanation:"Den indre løkken går over de enkelte elementene. Returner etter at alle radene er behandlet."}
  ,{topic:9,title:"Konverter med standardverdi",prompt:"Fullfør til_heltall(tekst, standard). Returner et heltall når teksten kan konverteres, ellers standardverdien.",
    template:"def til_heltall(tekst, standard):\n    try:\n        {0}\n    except {1}:\n        return standard",
    answers:["return int(tekst)","ValueError"],choices:[["return tekst","print(int(tekst))","return int(tekst)"],["IndexError","ValueError","ZeroDivisionError"]],
    explanation:"int konverterer teksten. Ugyldig talltekst gir ValueError."}
  ,{topic:3,title:"Bruk en funksjon på hvert tall",prompt:"Fullfør bruk(tall, f). Returner en ny liste der funksjonen f er kalt på hvert element.",
    template:"def bruk(tall, f):\n    svar = []\n    for x in tall:\n        svar.append({0})\n    {1}",
    answers:["f(x)","return svar"],choices:[["f","f(x)","x(f)"],["return f","return tall","return svar"]],
    explanation:"f er en funksjon. f(x) er returverdien når den kalles med det aktuelle elementet."}
  ,{topic:6,title:"Behold unike tall i rekkefølge",prompt:"Fullfør unike(tall) som fjerner duplikater og beholder rekkefølgen til første forekomst.",
    template:"def unike(tall):\n    sett = set()\n    svar = []\n    for x in tall:\n        if {0}:\n            svar.append(x)\n            {1}\n    return svar",
    answers:["x not in sett","sett.add(x)"],choices:[["x in sett","x not in sett","x not in tall"],["sett.append(x)","sett.add(x)","sett.remove(x)"]],
    explanation:"Mengden holder orden på tidligere elementer, mens lista beholder rekkefølgen."}
  ,{topic:1,title:"Numerisk derivert",prompt:"Fullfør derivert(f, x, h) som beregner den fremoverrettede differansekvotienten (f(x+h) − f(x))/h. h er et positivt tall.",
    template:"def derivert(f, x, h):\n    teller = {0}\n    return {1}",
    answers:["f(x + h) - f(x)","teller / h"],choices:[["f(x + h) - f(x)","f(x) - f(x + h)","f(x + h) / f(x)"],["teller * h","teller / h","teller // h"]],
    explanation:"Beregn funksjonsendringen i telleren, og del så på steglengden. En svært liten h kan likevel gi stor avrundingsfeil."}
  ,{topic:0,title:"Skill timer og minutter",prompt:"Fullfør tidsdeler(total) som returnerer (timer, minutter) fra et ikke-negativt antall minutter. tidsdeler(125) skal gi (2, 5).",
    template:"def tidsdeler(total):\n    timer = {0}\n    minutter = {1}\n    return timer, minutter",
    answers:["total // 60","total % 60"],choices:[["total / 60","total // 60","total % 60"],["total // 60","total * 60","total % 60"]],
    explanation:"Heltallsdivisjon teller hele timer. Modulo gir minuttene som er igjen."}
];
FillTasks.forEach((task,i) => Practice.push({
  ...task,id:"f-"+(i+1),topic:Topics[task.topic],type:"fill",points:5,
  rows:task.answers.map((answer,index)=>({label:"Felt "+(index+1),answer,options:task.choices[index]}))
}));
