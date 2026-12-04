const Variants = [
  {
    "id": "v-0-1",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 1",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 7\nb = 3\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-1",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 1",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 3 / 2**3\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.375"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-1",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 1",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(1, 10):\n    if n % 3 == 1:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "12"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-1",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 1",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 4\ny = beregn(x, 2)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 12"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-1",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 1",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'MIKROBRIKKE'\nprint(tekst[1:10:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "IRBIK"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-1",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 1",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [1, 3, 5]\nb = a[:]\nb[1] += 1\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[1, 3, 5, 4]",
          "[1,3,5,4]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-1",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 1",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(1, 8))\nb = set(range(4, 11))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 6"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-1",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 1",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [1, 2, 1, 3, 2, 1]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[1], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-1",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 1",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['1\\n', \"\\n\", '5\\n', '10\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 16"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-1",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 1",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"1\", \"feil\", \"0\", \"3\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "15"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-1",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 1",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[1, 3, 5], [2, 4, 6]])\nprint(A.sum(axis=1).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[9, 12]",
          "[9,12]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-1",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 1",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(1, 13, 2))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "6"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-2",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 2",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 8\nb = 4\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "2"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-2",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 2",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 5 / 2**4\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.3125"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-2",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 2",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(2, 11):\n    if n % 3 == 2:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "15"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-2",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 2",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 5\ny = beregn(x, 3)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "5 16"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-2",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 2",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'PROGRAMMERING'\nprint(tekst[2:13:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "ORMEIG"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-2",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 2",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [2, 4, 6]\nb = a[:]\nb[1] += 2\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[2, 4, 6, 6]",
          "[2,4,6,6]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-2",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 2",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(2, 9))\nb = set(range(5, 12))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 9"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-2",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 2",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [2, 3, 2, 4, 3, 2]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[2], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-2",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 2",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['2\\n', \"\\n\", '6\\n', '11\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 19"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-2",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 2",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"2\", \"feil\", \"0\", \"4\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "8"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-2",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 2",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[2, 4, 6], [3, 5, 7]])\nprint(A.sum(axis=0).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[5, 9, 13]",
          "[5,9,13]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-2",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 2",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(2, 14, 3))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-3",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 3",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 9\nb = 5\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "9"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-3",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 3",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 7 / 2**5\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.21875"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-3",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 3",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(3, 12):\n    if n % 3 == 0:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "18"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-3",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 3",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 6\ny = beregn(x, 4)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "6 20"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-3",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 3",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'SIGNALBEHANDLING'\nprint(tekst[0:15:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "SGABHNLN"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-3",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 3",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [3, 5, 7]\nb = a[:]\nb[1] += 3\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[3, 5, 7, 8]",
          "[3,5,7,8]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-3",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 3",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(3, 10))\nb = set(range(6, 13))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 12"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-3",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 3",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [3, 4, 3, 5, 4, 3]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[3], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-3",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 3",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['3\\n', \"\\n\", '7\\n', '12\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 22"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-3",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 3",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"3\", \"feil\", \"0\", \"5\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "5"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-3",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 3",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[3, 5, 7], [4, 6, 8]])\nprint(A.sum(axis=1).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[15, 18]",
          "[15,18]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-3",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 3",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(3, 15, 1))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "12"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-4",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 4",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 10\nb = 2\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "5"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-4",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 4",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 9 / 2**6\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.140625"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-4",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 4",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(4, 13):\n    if n % 3 == 1:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "21"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-4",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 4",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 7\ny = beregn(x, 5)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "7 24"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-4",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 4",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'ELEKTRONIKK'\nprint(tekst[1:11:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "LKRNK"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-4",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 4",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [4, 6, 8]\nb = a[:]\nb[1] += 4\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[4, 6, 8, 10]",
          "[4,6,8,10]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-4",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 4",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(4, 11))\nb = set(range(7, 14))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 15"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-4",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 4",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [4, 5, 4, 6, 5, 4]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[4], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-4",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 4",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['4\\n', \"\\n\", '8\\n', '13\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 25"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-4",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 4",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"4\", \"feil\", \"0\", \"6\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-4",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 4",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[4, 6, 8], [5, 7, 9]])\nprint(A.sum(axis=0).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[9, 13, 17]",
          "[9,13,17]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-4",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 4",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(4, 16, 2))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "6"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-5",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 5",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 11\nb = 3\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "7"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-5",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 5",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 11 / 2**7\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.0859375"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-5",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 5",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(5, 14):\n    if n % 3 == 2:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "24"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-5",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 5",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 8\ny = beregn(x, 1)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "8 18"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-5",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 5",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'KRETSKORT'\nprint(tekst[2:8:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "ESO"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-5",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 5",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [5, 7, 9]\nb = a[:]\nb[1] += 5\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[5, 7, 9, 12]",
          "[5,7,9,12]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-5",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 5",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(5, 12))\nb = set(range(8, 15))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 18"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-5",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 5",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [5, 6, 5, 7, 6, 5]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[5], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-5",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 5",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['5\\n', \"\\n\", '9\\n', '14\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 28"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-5",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 5",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"5\", \"feil\", \"0\", \"7\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "2"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-5",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 5",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[5, 7, 9], [6, 8, 10]])\nprint(A.sum(axis=1).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[21, 24]",
          "[21,24]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-5",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 5",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(5, 17, 3))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-6",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 6",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 12\nb = 4\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "3"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-6",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 6",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 13 / 2**8\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.05078125"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-6",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 6",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(6, 15):\n    if n % 3 == 0:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "27"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-6",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 6",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 9\ny = beregn(x, 2)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "9 22"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-6",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 6",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'MIKROBRIKKE'\nprint(tekst[0:11:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "MKORKE"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-6",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 6",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [6, 8, 10]\nb = a[:]\nb[1] += 6\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[6, 8, 10, 14]",
          "[6,8,10,14]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-6",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 6",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(6, 13))\nb = set(range(9, 16))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 21"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-6",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 6",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [6, 7, 6, 8, 7, 6]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[6], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-6",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 6",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['6\\n', \"\\n\", '10\\n', '15\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 31"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-6",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 6",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"6\", \"feil\", \"0\", \"8\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "2"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-6",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 6",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[6, 8, 10], [7, 9, 11]])\nprint(A.sum(axis=0).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[13, 17, 21]",
          "[13,17,21]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-6",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 6",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(6, 18, 1))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "12"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-7",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 7",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 13\nb = 5\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "8"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-7",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 7",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 15 / 2**9\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.029296875"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-7",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 7",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(7, 16):\n    if n % 3 == 1:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "30"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-7",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 7",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 10\ny = beregn(x, 3)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "10 26"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-7",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 7",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'PROGRAMMERING'\nprint(tekst[1:12:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "RGAMRN"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-7",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 7",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [7, 9, 11]\nb = a[:]\nb[1] += 7\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[7, 9, 11, 16]",
          "[7,9,11,16]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-7",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 7",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(7, 14))\nb = set(range(10, 17))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 24"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-7",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 7",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [7, 8, 7, 9, 8, 7]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[7], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-7",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 7",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['7\\n', \"\\n\", '11\\n', '16\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 34"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-7",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 7",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"7\", \"feil\", \"0\", \"9\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "1"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-7",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 7",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[7, 9, 11], [8, 10, 12]])\nprint(A.sum(axis=1).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[27, 30]",
          "[27,30]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-7",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 7",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(7, 19, 2))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "6"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-8",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 8",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 14\nb = 2\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "7"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-8",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 8",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 17 / 2**10\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.0166015625"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-8",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 8",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(8, 17):\n    if n % 3 == 2:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "33"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-8",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 8",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 11\ny = beregn(x, 4)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "11 30"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-8",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 8",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'SIGNALBEHANDLING'\nprint(tekst[2:16:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "GABHNLN"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-8",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 8",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [8, 10, 12]\nb = a[:]\nb[1] += 8\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[8, 10, 12, 18]",
          "[8,10,12,18]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-8",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 8",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(8, 15))\nb = set(range(11, 18))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 27"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-8",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 8",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [8, 9, 8, 10, 9, 8]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[8], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-8",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 8",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['8\\n', \"\\n\", '12\\n', '17\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 37"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-8",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 8",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"8\", \"feil\", \"0\", \"10\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "1"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-8",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 8",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[8, 10, 12], [9, 11, 13]])\nprint(A.sum(axis=0).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[17, 21, 25]",
          "[17,21,25]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-8",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 8",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(8, 20, 3))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-9",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 9",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 15\nb = 3\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "5"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-9",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 9",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 19 / 2**11\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.00927734375"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-9",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 9",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(9, 18):\n    if n % 3 == 0:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "36"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-9",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 9",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 12\ny = beregn(x, 5)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "12 34"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-9",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 9",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'ELEKTRONIKK'\nprint(tekst[0:10:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "EETOI"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-9",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 9",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [9, 11, 13]\nb = a[:]\nb[1] += 9\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[9, 11, 13, 20]",
          "[9,11,13,20]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-9",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 9",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(9, 16))\nb = set(range(12, 19))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 30"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-9",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 9",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [9, 10, 9, 11, 10, 9]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[9], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-9",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 9",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['9\\n', \"\\n\", '13\\n', '18\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 40"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-9",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 9",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"9\", \"feil\", \"0\", \"11\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "1"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-9",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 9",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[9, 11, 13], [10, 12, 14]])\nprint(A.sum(axis=1).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[33, 36]",
          "[33,36]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-9",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 9",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(9, 21, 1))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "12"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  },
  {
    "id": "v-0-10",
    "family": "Operatorrekkef\u00f8lge",
    "title": "Operatorrekkef\u00f8lge \u00b7 variant 10",
    "topic": "Datatyper og operatorer",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv heltallet.",
    "code": "a = 16\nb = 4\nprint(a // b + a % b * 2)",
    "rows": [
      {
        "label": "Svar",
        "answer": "4"
      }
    ],
    "explanation": "Divisjon og rest beregnes f\u00f8rst. Resten dobles f\u00f8r resultatene legges sammen."
  },
  {
    "id": "v-1-10",
    "family": "Eksakt bin\u00e6rbr\u00f8k",
    "title": "Eksakt bin\u00e6rbr\u00f8k \u00b7 variant 10",
    "topic": "Flyttall og numerikk",
    "points": 5,
    "type": "rows",
    "prompt": "Hvilket tall skrives ut?",
    "code": "x = 21 / 2**12\nprint(x)",
    "rows": [
      {
        "label": "Svar",
        "answer": "0.005126953125"
      }
    ],
    "explanation": "Nevneren er en toerpotens. Disse sm\u00e5 tallene kan lagres eksakt som bin\u00e6re flyttall."
  },
  {
    "id": "v-2-10",
    "family": "L\u00f8kke med filtrering",
    "title": "L\u00f8kke med filtrering \u00b7 variant 10",
    "topic": "L\u00f8kker og betingelser",
    "points": 5,
    "type": "rows",
    "prompt": "Hva blir total? Skriv utskriften.",
    "code": "total = 0\nfor n in range(10, 19):\n    if n % 3 == 1:\n        total += n\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "39"
      }
    ],
    "explanation": "Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten."
  },
  {
    "id": "v-3-10",
    "family": "Retur og lokal verdi",
    "title": "Retur og lokal verdi \u00b7 variant 10",
    "topic": "Funksjoner",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "def beregn(x, steg):\n    x += steg\n    return x * 2\nx = 13\ny = beregn(x, 1)\nprint(x, y)",
    "rows": [
      {
        "label": "Svar",
        "answer": "13 28"
      }
    ],
    "explanation": "Heltallet x utenfor funksjonen endres ikke n\u00e5r den lokale parameteren f\u00e5r ny verdi."
  },
  {
    "id": "v-4-10",
    "family": "Slicing av tekst",
    "title": "Slicing av tekst \u00b7 variant 10",
    "topic": "Strenger og slicing",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Svar uten anf\u00f8rselstegn.",
    "code": "tekst = 'KRETSKORT'\nprint(tekst[1:9:2])",
    "rows": [
      {
        "label": "Svar",
        "answer": "RTKR"
      }
    ],
    "explanation": "Start ved f\u00f8rste indeks, hopp to plasser for hvert tegn og stopp f\u00f8r sluttindeksen."
  },
  {
    "id": "v-5-10",
    "family": "Listekopi og sideeffekt",
    "title": "Listekopi og sideeffekt \u00b7 variant 10",
    "topic": "Lister og 2D-lister",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Bruk Python-format for lista.",
    "code": "a = [10, 12, 14]\nb = a[:]\nb[1] += 10\na.append(b[1])\nprint(a)",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[10, 12, 14, 22]",
          "[10,12,14,22]"
        ]
      }
    ],
    "explanation": "a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b."
  },
  {
    "id": "v-6-10",
    "family": "Snitt og differanse",
    "title": "Snitt og differanse \u00b7 variant 10",
    "topic": "Mengder",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "a = set(range(10, 17))\nb = set(range(13, 20))\nprint(len(a & b), sum(a - b))",
    "rows": [
      {
        "label": "Svar",
        "answer": "4 33"
      }
    ],
    "explanation": "Snittet best\u00e5r av felles elementer. Differansen a - b best\u00e5r bare av elementene som er unike for a."
  },
  {
    "id": "v-7-10",
    "family": "Telling med dictionary",
    "title": "Telling med dictionary \u00b7 variant 10",
    "topic": "Ordb\u00f8ker",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv tallene p\u00e5 \u00e9n linje.",
    "code": "telling = {}\nfor n in [10, 11, 10, 12, 11, 10]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[10], len(telling))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 3"
      }
    ],
    "explanation": "get(n, 0) gir null ved f\u00f8rste forekomst. len teller ulike n\u00f8kler."
  },
  {
    "id": "v-8-10",
    "family": "Filinnhold som linjer",
    "title": "Filinnhold som linjer \u00b7 variant 10",
    "topic": "Filer",
    "points": 5,
    "type": "rows",
    "prompt": "linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene p\u00e5 \u00e9n linje.",
    "code": "linjer = ['10\\n', \"\\n\", '14\\n', '19\\n']\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))",
    "rows": [
      {
        "label": "Svar",
        "answer": "3 43"
      }
    ],
    "explanation": "strip() blir en tom streng for blanke linjer. int h\u00e5ndterer linjeskift rundt gyldige heltall."
  },
  {
    "id": "v-9-10",
    "family": "Unntak i en l\u00f8kke",
    "title": "Unntak i en l\u00f8kke \u00b7 variant 10",
    "topic": "Unntak",
    "points": 5,
    "type": "rows",
    "prompt": "Hva skrives ut? Skriv sluttverdien.",
    "code": "total = 0\nfor tekst in [\"10\", \"feil\", \"0\", \"12\"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)",
    "rows": [
      {
        "label": "Svar",
        "answer": "1"
      }
    ],
    "explanation": "Ugyldig tekst g\u00e5r til ValueError. Null som divisor g\u00e5r til ZeroDivisionError. L\u00f8kken fortsetter etter h\u00e5ndterte feil."
  },
  {
    "id": "v-10-10",
    "family": "NumPy og akser",
    "title": "NumPy og akser \u00b7 variant 10",
    "topic": "NumPy",
    "points": 5,
    "type": "rows",
    "prompt": "Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].",
    "code": "import numpy as np\nA = np.array([[10, 12, 14], [11, 13, 15]])\nprint(A.sum(axis=0).tolist())",
    "rows": [
      {
        "label": "Svar",
        "answer": [
          "[21, 25, 29]",
          "[21,25,29]"
        ]
      }
    ],
    "explanation": "axis=0 gir \u00e9n sum per kolonne. axis=1 gir \u00e9n sum per rad."
  },
  {
    "id": "v-11-10",
    "family": "Plottets datapunkter",
    "title": "Plottets datapunkter \u00b7 variant 10",
    "topic": "Matplotlib",
    "points": 5,
    "type": "rows",
    "prompt": "Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.",
    "code": "import matplotlib.pyplot as plt\nx = list(range(10, 22, 2))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()",
    "rows": [
      {
        "label": "Svar",
        "answer": "6"
      }
    ],
    "explanation": "Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt."
  }
];
Practice.push(...Variants);
