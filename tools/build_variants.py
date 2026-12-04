"""Build deterministic practice variants and verify their answers with Python."""
import contextlib
import io
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
questions = []
topics = ['Datatyper og operatorer', 'Flyttall og numerikk', 'Løkker og betingelser', 'Funksjoner',
          'Strenger og slicing', 'Lister og 2D-lister', 'Mengder', 'Ordbøker', 'Filer', 'Unntak', 'NumPy', 'Matplotlib']


def add(topic, family, variant, prompt, program, explanation, printed=True, answer=None):
    if printed:
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            exec(program, {})
        answer = output.getvalue().strip()
    questions.append(dict(id=f'v-{topic}-{variant}', family=family, title=f'{family} · variant {variant}',
                          topic=topics[topic], points=5, type='rows', prompt=prompt, code=program,
                          rows=[dict(label='Svar', answer=answer)], explanation=explanation))


for i in range(1, 11):
    add(0, 'Operatorrekkefølge', i, 'Hva skrives ut? Skriv heltallet.',
        f'a = {i+6}\nb = {i%4+2}\nprint(a // b + a % b * 2)',
        'Divisjon og rest beregnes først. Resten dobles før resultatene legges sammen.')
    numerator, exponent = 2*i+1, i+2
    add(1, 'Eksakt binærbrøk', i, 'Hvilket tall skrives ut?',
        f'x = {numerator} / 2**{exponent}\nprint(x)',
        'Nevneren er en toerpotens. Disse små tallene kan lagres eksakt som binære flyttall.')
    add(2, 'Løkke med filtrering', i, 'Hva blir total? Skriv utskriften.',
        f'total = 0\nfor n in range({i}, {i+9}):\n    if n % 3 == {i%3}:\n        total += n\nprint(total)',
        'Stoppverdien i range er eksklusiv. Summer bare de tallene som har den angitte resten.')
    add(3, 'Retur og lokal verdi', i, 'Hva skrives ut? Svar med begge tallene på én linje.',
        f'def beregn(x, steg):\n    x += steg\n    return x * 2\nx = {i+3}\ny = beregn(x, {i%5+1})\nprint(x, y)',
        'Heltallet x utenfor funksjonen endres ikke når den lokale parameteren får ny verdi.')
    word = ['KRETSKORT','MIKROBRIKKE','PROGRAMMERING','SIGNALBEHANDLING','ELEKTRONIKK'][i%5]
    add(4, 'Slicing av tekst', i, 'Hva skrives ut? Svar uten anførselstegn.',
        f'tekst = {word!r}\nprint(tekst[{i%3}:{len(word)-i%2}:2])',
        'Start ved første indeks, hopp to plasser for hvert tegn og stopp før sluttindeksen.')
    add(5, 'Listekopi og sideeffekt', i, 'Hva skrives ut? Bruk Python-format for lista.',
        f'a = [{i}, {i+2}, {i+4}]\nb = a[:]\nb[1] += {i}\na.append(b[1])\nprint(a)',
        'a[:] lager en ny ytre liste. Endringen i b[1] endrer ikke a[1]. append legger til verdien fra b.')
    add(6, 'Snitt og differanse', i, 'Hva skrives ut? Skriv tallene på én linje.',
        f'a = set(range({i}, {i+7}))\nb = set(range({i+3}, {i+10}))\nprint(len(a & b), sum(a - b))',
        'Snittet består av felles elementer. Differansen a - b består bare av elementene som er unike for a.')
    add(7, 'Telling med dictionary', i, 'Hva skrives ut? Skriv tallene på én linje.',
        f'telling = {{}}\nfor n in [{i}, {i+1}, {i}, {i+2}, {i+1}, {i}]:\n    telling[n] = telling.get(n, 0) + 1\nprint(telling[{i}], len(telling))',
        'get(n, 0) gir null ved første forekomst. len teller ulike nøkler.')
    add(8, 'Filinnhold som linjer', i,
        'linjer er resultatet av fil.readlines(). Hva skrives ut? Svar med begge tallene på én linje.',
        f'linjer = [{str(i)+chr(10)!r}, "\\n", {str(i+4)+chr(10)!r}, {str(i+9)+chr(10)!r}]\nverdier = [int(linje) for linje in linjer if linje.strip()]\nprint(len(verdier), sum(verdier))',
        'strip() blir en tom streng for blanke linjer. int håndterer linjeskift rundt gyldige heltall.')
    add(9, 'Unntak i en løkke', i, 'Hva skrives ut? Skriv sluttverdien.',
        f'total = 0\nfor tekst in ["{i}", "feil", "0", "{i+2}"]:\n    try:\n        total += 12 // int(tekst)\n    except ValueError:\n        total += 1\n    except ZeroDivisionError:\n        total -= 2\nprint(total)',
        'Ugyldig tekst går til ValueError. Null som divisor går til ZeroDivisionError. Løkken fortsetter etter håndterte feil.')
    a = [[i, i+2, i+4], [i+1, i+3, i+5]]
    add(10, 'NumPy og akser', i,
        'Skriv resultatet som en Python-liste, for eksempel [1, 2, 3].',
        f'import numpy as np\nA = np.array({a!r})\nprint(A.sum(axis={i%2}).tolist())',
        'axis=0 gir én sum per kolonne. axis=1 gir én sum per rad.', printed=False,
        answer=str([sum(row[j] for row in a) for j in range(3)] if i%2==0 else [sum(row) for row in a]))
    add(11, 'Plottets datapunkter', i,
        'Denne koden tegner en linjegraf. Hvor mange datapunkter har kurven? Svar med et heltall.',
        f'import matplotlib.pyplot as plt\nx = list(range({i}, {i+12}, {i%3+1}))\ny = [n**2 for n in x]\nfig, ax = plt.subplots()\nax.plot(x, y)\nplt.show()',
        'Hver verdi i x gir ett datapunkt. Tell elementene i range med eksklusivt stoppunkt.',
        printed=False, answer=str(len(range(i, i+12, i%3+1))))

# One answer per line can have harmless alternate spacing in list syntax.
for question in questions:
    row = question['rows'][0]
    answer = row['answer']
    if answer.startswith('['):
        row['answer'] = [answer, answer.replace(', ', ',')]

(root / 'variants.js').write_text('const Variants = ' + json.dumps(questions, ensure_ascii=True, indent=2) + ';\nPractice.push(...Variants);\n', encoding='utf-8')
print(f'Built {len(questions)} variants in 12 exercise families.')
