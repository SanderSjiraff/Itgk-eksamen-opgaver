"use strict";

const Readable = {
  "s26-1": {prompt:"Velg datatypen til hvert uttrykk. Velg ERROR dersom uttrykket gir en feil."},
  "s26-2": {prompt:"Velg om uttrykket lagres som heltall, eksakt flyttall, ikke eksakt flyttall eller gir ERROR."},
  "s26-3": {prompt:"Velg riktig alternativ om lister, tupler og mengder i hvert felt."},
  "s26-4": {prompt:"Finn utskriften fra hvert kodefragment.",code:
`# 1
my_list = [5, 2, 4]
my_list.extend([1, 2])
print(my_list)

# 2
a = {1, 2, 3, 4, 5}
b = {3, 4, 5, 6, 7}
print(a.difference({1, 2}).issubset(b))

# 3
d = {"A": [1, 3, 0], "B": [5, 7, 6], "C": [8, 5, 3]}
print(list(d.keys()))

# 4
my_list = [1, 2, 4, 2, 1]
print(list(set(my_list).difference({3, 4, 7})).count(2))`},
  "s26-5": {prompt:"Hva skrives ut? Fyll inn én utskrift per felt.",code:
`x = 1
y = x
x = 2
print(y)

a = [1, 2]
b = a
b[1] = 0
print(a)

c = [1, 2]
d = c + [3]
c[1] = 0
print(c)
print(d)`},
  "s26-6": {prompt:"Finn resultatet av hvert slice-uttrykk. Variablene er definert nedenfor.",code:
`t = (3, 0, 2, 5, 4, 6, 8, 7)
s = "PYTHONIC"
k = [3, 2, 1, 5, 7, 0, 9, 8]
arr = np.array([5, 4, 3, 2, 1, 7, 8, 9])
st = "ABCDEFGH"`},
  "s26-8": {prompt:"Velg alle utsagn som er sanne om håndtering av unntak i Python."},
  "s26-9": {prompt:"Oppgi verdien til s etter hver iterasjon. De tre første feltene gjelder A, de to siste gjelder B.",code:
`# A
def f(L, a):
    s = 0
    for c in L:
        s *= a
        s += c
    return s

L = [1, 2, 3]
a = 10
print(f(L, a))

# B
def g(L, a):
    s = 1
    for c in L:
        s *= a + c
    return s

L = [1, 2]
a = 10
print(g(L, a))`},
  "s26-14": {prompt:"Koden inneholder fire feil. Tenk at du retter den aktuelle feilen før du fortsetter til neste spørsmål.",code:
`matrix = []
total_sum = 0

f = open("tall.txt")
for line in f:
    num_list = line.split()
    for element in num_list:
        element = int(element)
    matrix.append(num_list)
    total_sum =+ sum(num_list)
    f.close()

print("Total sum:" total_sum)`},
  "h25a-1": {prompt:"Velg resultatets datatype, eller ERROR ved feil.",code:'s = "snart"\nt = [1, 2, "JUL"]\nN = None'},
  "h25b-1": {prompt:"Velg resultatets datatype, eller ERROR ved feil.",code:'u = [1.0, 2, "Feliz"]\nv = "Navidad"\nN = "None"'},
  "h25a-2": {prompt:"Velg hvordan hvert uttrykk representeres i Python."},
  "h25b-2": {prompt:"Velg hvordan hvert uttrykk representeres i Python."},
  "h25a-3": {prompt:"Koden under brukes til numerisk derivasjon med mindre og mindre h. Ta stilling til påstandene.",code:
`def f(x):
    return x**2

x = 2
for n in range(1, 62, 5):
    h = 2**(-n)
    approx = (f(x + h) - f(x)) / h
    exact = 2 * x
    error = abs(approx - exact)
    print(h, approx, exact, error)`},
  "h25b-3": {prompt:"Matematisk er sin(2kπ) = 0 og cos(2kπ) = 1 for heltall k. Vurder påstandene om flyttallsberegningene.",code:
`import math
for n in range(1, 30, 4):
    a = math.sin(2**n * math.pi)
    b = math.cos(2**n * math.pi)
    print(n, a, b, 1.0 - a**2)`},
  "h25a-4": {prompt:"Velg hva som skrives ut, og hva funksjonen returnerer. ERROR betyr at et unntak ikke blir håndtert.",code:
`def do_stuff(x):
    try:
        number = int(x)
        result = 100 / number
        return result
    except ValueError:
        return -1
    finally:
        print("Done.")`},
  "h25b-4": {prompt:"Skriv det funksjonen skriver ut for hvert kall.",code:
`def do_stuff2(s):
    try:
        x = float(s)
        y = (x**2 - x) / (x - 1)
    except ZeroDivisionError:
        y = 1.0
    except Exception:
        y = -1.0
    finally:
        print(y)`}
};
for (const id of ["h25a-5", "h25b-5"]) {
  Readable[id] = {prompt:"Finn tallene som inngår i hvert slice. Siste felt gjelder tilordningene nederst.",code:
`arr = np.array([
    [11, 12, 13, 14, 15],
    [21, 22, 23, 24, 25],
    [31, 32, 33, 34, 35],
    [41, 42, 43, 44, 45],
    [51, 52, 53, 54, 55]
])

temp = arr[:, 1].copy()
arr[:, 1] = arr[:, 2]
arr[:, 2] = temp`};
}
