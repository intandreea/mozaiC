// Capitolul „Date și tipuri de date. Operații de I/O” — Setul 1 de laborator (toate problemele).
// Recomandate în fișă: 1, 4, 5, 7, 9, 2 și 3. Recapitularea vine din cursurile 1, 2 și 3.
// Fiecare cerință e un program mic (setul 1 e înainte de funcții și de instrucțiunile de control).
import { c, prog, prob, inp, INCLUDES } from './helpers.mjs';

const recapitulare = `
### Algoritm și program

- **Algoritmul** este o metodă de rezolvare a unei probleme: o succesiune clară, fără ambiguități, de operații pe care executantul le poate îndeplini. Se descrie prin **schemă logică** (desen) sau **pseudocod** (enunțuri în limbaj natural: „Citește n”, „Afișează suma”).
- Etapele rezolvării unei probleme: analiza (date de intrare, date de ieșire), proiectarea, implementarea, testarea și validarea, întreținerea.
- **C** este un limbaj de nivel mediu: are construcțiile unui limbaj de nivel înalt, dar permite și control direct asupra memoriei și hardware-ului.

### Etapele creării unui program C

1. **Editarea**: se scrie programul sursă (\`exemplu.c\`).
2. **Compilarea** (cu o preprocesare la început): sursa se traduce în cod obiect. Aici apar **erorile de sintaxă**.
3. **Editarea de legături** (link-editarea): se adaugă funcțiile din biblioteci și rezultă executabilul. Aici apar erorile de tipul „funcție nedefinită”.
4. **Lansarea în execuție**: se citesc datele, se fac calculele, se afișează rezultatele. **Erorile de logică** se văd abia aici, ca rezultate greșite.

### Structura unui program

~~~c
#include <stdio.h>               // directivă: biblioteca de intrare/ieșire

int main(void)                   // orice program are o funcție main
{
    int nr1, nr2, rezultat;      // declarații de variabile
    scanf("%d%d", &nr1, &nr2);   // citire: & = adresa variabilei
    rezultat = nr1 + nr2;        // atribuire
    printf("Suma este: %d\\n", rezultat);
    return 0;
}
~~~

- Variabilele se declară **înainte** de a fi folosite; o variabilă neinițializată are o valoare oarecare.
- Comentariile: \`/* ... */\` sau \`// ...\`. Cuvintele-cheie (\`int\`, \`if\`, \`for\`, \`return\`…) nu pot fi folosite ca nume.

### Tipuri de date

- **Întregi:** \`char\` (1 octet), \`short\`, \`int\`, \`long\`, fiecare și în varianta \`unsigned\` (fără semn, doar valori ≥ 0).
- **Reali:** \`float\` (~7 cifre semnificative), \`double\` (~16 cifre), \`long double\`.
- **Caracter:** \`char\` memorează **codul** caracterului (ASCII): \`c = 'a';\` este același lucru cu \`c = 97;\`. Literele sunt consecutive: \`'a' + 1 == 'b'\`.
- \`sizeof(tip)\` dă numărul de octeți ai tipului; valorile maxime sunt în \`limits.h\` (\`INT_MAX\`, \`CHAR_MAX\`…) și \`float.h\` (\`FLT_MAX\`, \`DBL_MAX\`).
- Dimensiunile depind de compilator: în cursuri \`int\` are 2 octeți, la compilatoarele moderne (și aici) are 4.

### Constante

- întregi: \`25\` (zecimal), \`031\` (octal, începe cu 0), \`0x1F\` (hexazecimal); sufixe \`u\`, \`l\`: \`13u\`, \`117L\`;
- reale: \`3.2\` (\`double\`), \`3.2f\` (\`float\`), \`0.312e5\` (= 31200.0);
- caracter: \`'A'\`, \`'7'\`, secvențe escape: \`'\\n'\` (linie nouă), \`'\\t'\` (tab), \`'\\\\'\`, \`'\\''\`, \`'\\0'\`;
- șir de caractere: \`"Buna ziua"\`.

### Formate pentru \`printf\` și \`scanf\`

- \`%d\` / \`%i\`: întreg zecimal; \`%o\`: octal; \`%x\`: hexazecimal; \`%u\`: \`unsigned\`; \`%ld\`, \`%lu\`: \`long\`;
- \`%c\`: caracter; \`%s\`: șir de caractere;
- \`%f\`: \`float\` (la \`printf\`, și \`double\`); \`%lf\`: \`double\` la \`scanf\`; \`%e\`: notație științifică (mantisă și exponent); \`%g\`: forma cea mai scurtă;
- lățime și precizie: \`%7d\` (aliniat la dreapta pe 7 poziții), \`%-7d\` (aliniat la stânga), \`%6.2f\` (6 poziții, dintre care 2 zecimale), \`%.3f\` (3 zecimale).
- Un format nepotrivit cu tipul (de exemplu \`%d\` pentru un \`float\`) dă rezultate greșite, fără mesaj de eroare.

### Conversii

- \`(int)x\` păstrează doar partea întreagă a unui real (trunchiere): \`(int)-21.147\` este \`-21\`.
- Împărțirea a doi întregi dă un întreg: \`13 / 2\` este \`6\`. Pentru rezultat real, unul dintre operanzi trebuie să fie real: \`13 / 2.0\` sau \`(double)a / b\`.
`;

const P = o => prob({ ...o });
const one = (o, extra = {}) => prog({ ...o, ...extra });
const NOIN = '(nimic: programul nu citește date)';

// ================================================================ 1
const s1 = P({
  id: 'caracter-si-cod', titlu: 'Un caracter și codul său ASCII', sursa: 'Setul 1, problema 1', recomandat: true,
  enunt: 'Se citește un caracter de tip literă de la tastatură. Se cere:',
  cerinte: [
    'afișarea caracterului împreună cu codul său ASCII;',
    'afișarea următorului caracter în ordine lexicografică;',
    'afișarea literelor `abcde`, cu o singură variabilă și o singură linie de program;',
    'afișarea celei de-a 16-a litere mari din alfabet, cu o expresie care conține caracterul `\'A\'`.',
  ],
  taskuri: [
    one({
      id: 't1', titlu: 'Caracterul și codul lui',
      enunt: 'Citește o literă și afișează-o împreună cu codul ei ASCII, exact în forma:\n\n`Codul ASCII al caracterului a = 97`',
      intrare: 'O literă.', iesire: 'Linia de mai sus.',
      indiciu: 'Același `char` se afișează cu `%c` (ca literă) și cu `%d` (ca număr): `printf("Codul ASCII al caracterului %c = %d\\n", c, c);`.',
      main: 'char c;\nscanf(" %c", &c);\nprintf("Codul ASCII al caracterului %c = %d\\n", c, c);',
      teste: [{ input: 'a\n' }, { input: 'Z\n' }, { input: 'm\n', ascuns: true }],
    }),
    one({
      id: 't2', titlu: 'Caracterul următor',
      enunt: 'Citește o literă și afișează `urmatorul caracter: X`, unde `X` este caracterul care urmează după ea în tabelul ASCII.',
      intrare: 'O literă.', iesire: 'Linia `urmatorul caracter: …`.',
      indiciu: 'Un caracter e un număr, deci `c + 1` este codul caracterului următor.',
      main: 'char c;\nscanf(" %c", &c);\nprintf("urmatorul caracter: %c\\n", c + 1);',
      teste: [{ input: 'a\n' }, { input: 'K\n' }, { input: 'z\n', ascuns: true }],
    }),
    one({
      id: 't3', titlu: 'Literele abcde',
      enunt: 'Afișează `abcde`, pornind de la principiul de la punctul b): folosește **o singură variabilă** de tip `char` și **o singură linie** de program pentru afișare.',
      intrare: NOIN, iesire: 'Linia `abcde`.',
      indiciu: 'Cu `char c = \'a\';` toate cele cinci litere sunt `c`, `c + 1`, …, `c + 4`, toate într-un singur `printf` cu cinci `%c`.',
      main: "char c = 'a';\nprintf(\"%c%c%c%c%c\\n\", c, c + 1, c + 2, c + 3, c + 4);",
      teste: [{ input: '' }],
    }),
    one({
      id: 't4', titlu: 'A 16-a literă mare',
      enunt: 'Afișează a 16-a literă mare din alfabet, folosind o expresie care conține caracterul `\'A\'`.',
      intrare: NOIN, iesire: 'Litera cerută, pe o linie.',
      indiciu: '`\'A\'` e prima literă, deci a 16-a este cu 15 poziții mai departe.',
      main: "printf(\"%c\\n\", 'A' + 15);",
      teste: [{ input: '' }],
    }),
  ],
});

// ================================================================ 2
const readF = 'float x, y;\nscanf("%f%f", &x, &y);';
const F2 = [[-23.462, 2.315], [1.5, 0.125], [100.007, -0.333]];
const s2 = P({
  id: 'valori-reale', titlu: 'Valori de tip float și formatele lor', sursa: 'Setul 1, problema 2', recomandat: true,
  enunt: 'De la tastatură se introduc 2 valori de tip `float`, cu câte 3 zecimale (de exemplu `-23.462` și `2.315`). Se cere afișarea lor în diferite formate. (Punctul d din fișă, citirea unui `float` cu `%d`, produce valori fără sens și nu poate fi testat: încearcă-l pe calculatorul tău.)',
  cerinte: [
    'afișarea valorilor cu 3, 5 și 2 zecimale;',
    'afișarea în format mantisă-exponent;',
    'afișarea sumei ca valoare de tip întreg;',
    'afișarea valorii 5 în forma `5.000`.',
  ],
  taskuri: [
    one({
      id: 't1', titlu: 'Cu 3, 5 și 2 zecimale',
      enunt: 'Citește cele două valori și afișează-le pe trei linii: întâi cu 3 zecimale, apoi cu 5, apoi cu 2, separate printr-un spațiu. Ce observi la ultima linie?',
      intrare: 'Două valori reale.', iesire: 'Trei linii.',
      indiciu: '`%.3f`, `%.5f`, `%.2f`. La 2 zecimale valoarea se **rotunjește**; la 5 zecimale apar cifre care nu erau în valoarea introdusă (reprezentarea internă e aproximativă).',
      main: `${readF}\nprintf("%.3f %.3f\\n", x, y);\nprintf("%.5f %.5f\\n", x, y);\nprintf("%.2f %.2f\\n", x, y);`,
      teste: F2.map((v, i) => ({ input: inp(v), ascuns: i === 2 })),
    }),
    one({
      id: 't2', titlu: 'Mantisă și exponent',
      enunt: 'Citește cele două valori și afișează-le în format mantisă-exponent, separate printr-un spațiu.',
      intrare: 'Două valori reale.', iesire: 'O linie.',
      indiciu: 'Formatul `%e`: `-23.462` se afișează `-2.346200e+01`, adică `-2.3462 · 10¹`.',
      main: `${readF}\nprintf("%e %e\\n", x, y);`,
      teste: F2.map((v, i) => ({ input: inp(v), ascuns: i === 2 })),
    }),
    one({
      id: 't3', titlu: 'Suma ca întreg',
      enunt: 'Citește cele două valori și afișează `suma ca intreg: S`, unde `S` este suma lor convertită la tipul `int`. Ce observi?',
      intrare: 'Două valori reale.', iesire: 'Linia `suma ca intreg: …`.',
      indiciu: 'Conversia `(int)(x + y)` păstrează doar partea întreagă (nu rotunjește!): `-21.147` devine `-21`.',
      main: `${readF}\nprintf("suma ca intreg: %d\\n", (int)(x + y));`,
      teste: F2.map((v, i) => ({ input: inp(v), ascuns: i === 2 })),
    }),
    one({
      id: 't4', titlu: '5 ca 5.000',
      enunt: 'Afișează valoarea 5 în forma `5.000`.',
      intrare: NOIN, iesire: 'Linia `5.000`.',
      indiciu: '`printf("%d", …)` nu are zecimale; ai nevoie de un real (`5.0`) și de formatul `%.3f`.',
      main: 'printf("%.3f\\n", 5.0);',
      teste: [{ input: '' }],
    }),
  ],
});

// ================================================================ 3
const s3 = P({
  id: 'baze-de-numeratie', titlu: 'Dublul unui număr în bazele 10, 8 și 16', sursa: 'Setul 1, problema 3', recomandat: true,
  enunt: 'Se citește un număr întreg și se afișează dublul lui în baza 10, în baza 8 și în baza 16. Programul se testează, pe rând, cu valorile 3, 4, 7 și 8: observă valorile afișate.',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Citește `n` și afișează `zecimal: Z, octal: O, hexazecimal: H` pentru valoarea `2 · n`.',
    intrare: 'Un număr întreg `n ≥ 0`.', iesire: 'O linie.',
    indiciu: 'Formatele `%d`, `%o` și `%x` afișează aceeași valoare în bazele 10, 8 și 16.',
    main: 'int n;\nscanf("%d", &n);\nprintf("zecimal: %d, octal: %o, hexazecimal: %x\\n", 2 * n, 2 * n, 2 * n);',
    teste: [{ input: '3\n' }, { input: '4\n' }, { input: '7\n', ascuns: true }, { input: '8\n', ascuns: true }, { input: '100\n', ascuns: true }],
  })],
});

// ================================================================ 4
const s4 = P({
  id: 'dimensiuni-tipuri', titlu: 'Dimensiunea și valoarea maximă a tipurilor', sursa: 'Setul 1, problema 4', recomandat: true,
  includes: INCLUDES + '#include <limits.h>\n#include <float.h>\n',
  enunt: 'Se cere dimensiunea reprezentării interne (numărul de octeți) și valoarea maximă ce poate fi reprezentată pentru tipurile de date: `char`, `unsigned char`, `int`, `unsigned int`, `long int`, `unsigned long int`, `float`, `double`, `long double`. Se folosesc operatorul `sizeof` și constantele din `limits.h` și `float.h`.',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Afișează, pe câte o linie, `tip: N octeti, maxim M`, pentru tipurile din enunț, în aceeași ordine. Pentru `float` și `double`, maximul se afișează cu `%e`. Pentru `long double` afișează doar `long double: N octeti`.\n\nValorile sunt cele ale compilatorului din aplicație (WebAssembly, 32 de biți). Pe calculatorul tău pot fi altele: compară-le!',
    intrare: NOIN, iesire: '9 linii, de forma `int: 4 octeti, maxim 2147483647`.',
    indiciu: '`sizeof(int)` are tipul `size_t`, care se afișează cu `%zu` (sau convertit: `(int)sizeof(int)` cu `%d`). Constantele: `CHAR_MAX`, `UCHAR_MAX`, `INT_MAX`, `UINT_MAX` (`%u`), `LONG_MAX` (`%ld`), `ULONG_MAX` (`%lu`), `FLT_MAX`, `DBL_MAX`.',
    main: c`printf("char: %zu octeti, maxim %d\n", sizeof(char), CHAR_MAX);
printf("unsigned char: %zu octeti, maxim %d\n", sizeof(unsigned char), UCHAR_MAX);
printf("int: %zu octeti, maxim %d\n", sizeof(int), INT_MAX);
printf("unsigned int: %zu octeti, maxim %u\n", sizeof(unsigned int), UINT_MAX);
printf("long int: %zu octeti, maxim %ld\n", sizeof(long int), LONG_MAX);
printf("unsigned long int: %zu octeti, maxim %lu\n", sizeof(unsigned long int), ULONG_MAX);
printf("float: %zu octeti, maxim %e\n", sizeof(float), FLT_MAX);
printf("double: %zu octeti, maxim %e\n", sizeof(double), DBL_MAX);
printf("long double: %zu octeti\n", sizeof(long double));`,
    teste: [{ input: '' }],
  })],
});

// ================================================================ 5
const s5 = P({
  id: 'sume-de-doua', titlu: 'Toate sumele de câte două numere', sursa: 'Setul 1, problema 5', recomandat: true,
  enunt: 'Fiind date 3 numere pozitive, citite de la tastatură, să se afișeze toate sumele posibile de câte 2 numere, cu termenii sumei. De exemplu, pentru `3 15 20` se afișează `3+15=18 15+20=35 3+20=23`.',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Citește trei numere întregi `a b c` și afișează pe o linie `a+b=… b+c=… a+c=…`, separate prin câte un spațiu, ca în exemplu.',
    intrare: 'Trei numere întregi pozitive.', iesire: 'O linie cu cele trei sume.',
    indiciu: 'Un singur `printf` cu nouă valori: `printf("%d+%d=%d %d+%d=%d %d+%d=%d\\n", a, b, a + b, …);`.',
    main: 'int a, b, c;\nscanf("%d%d%d", &a, &b, &c);\nprintf("%d+%d=%d %d+%d=%d %d+%d=%d\\n", a, b, a + b, b, c, b + c, a, c, a + c);',
    teste: [{ input: inp([3, 15, 20]) }, { input: inp([1, 1, 1]) }, { input: inp([100, 250, 7]), ascuns: true }],
  })],
});

// ================================================================ 6
const s6 = P({
  id: 'perimetrul-dreptunghiului', titlu: 'Perimetrul unui dreptunghi', sursa: 'Setul 1, problema 6', recomandat: false,
  enunt: 'De la tastatură se introduc lungimea și lățimea unui dreptunghi. Să se afișeze cuvântul `perimetru` urmat de valoarea perimetrului.',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Citește lungimea și lățimea (numere reale) și afișează `perimetru P`, cu 2 zecimale.',
    intrare: 'Două numere reale.', iesire: 'Linia `perimetru …`.',
    indiciu: 'Perimetrul este `2 · (L + l)`. Citirea unui `double` se face cu `%lf`, afișarea cu `%.2f`.',
    main: 'double L, l;\nscanf("%lf%lf", &L, &l);\nprintf("perimetru %.2f\\n", 2 * (L + l));',
    teste: [{ input: inp([12.5, 4]) }, { input: inp([1, 1]) }, { input: inp([0.25, 3.333]), ascuns: true }],
  })],
});

// ================================================================ 7
const s7 = P({
  id: 'trei-consecutive', titlu: 'Trei numere consecutive', sursa: 'Setul 1, problema 7', recomandat: true,
  enunt: 'De la tastatură se introduce un număr natural `n ≥ 3`. Să se afișeze 3 numere consecutive crescătoare, astfel încât numărul din mijloc să fie `n`: întâi pe aceeași linie, apoi pe linii separate.',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Citește `n` și afișează `n-1 n n+1` pe o linie, apoi aceleași trei numere, câte unul pe linie. De exemplu, pentru 10:\n```\n9 10 11\n9\n10\n11\n```',
    intrare: 'Un număr natural `n ≥ 3`.', iesire: 'Patru linii.',
    indiciu: '`\\n` din `printf` trece la linie nouă: `printf("%d\\n%d\\n%d\\n", n - 1, n, n + 1);`.',
    main: 'int n;\nscanf("%d", &n);\nprintf("%d %d %d\\n", n - 1, n, n + 1);\nprintf("%d\\n%d\\n%d\\n", n - 1, n, n + 1);',
    teste: [{ input: '10\n' }, { input: '3\n' }, { input: '999\n', ascuns: true }],
  })],
});

// ================================================================ 8
const s8 = P({
  id: 'triunghi-de-caractere', titlu: 'Triunghiul de caractere', sursa: 'Setul 1, problema 8', recomandat: false,
  enunt: 'Să se afișeze triunghiul\n```\n*\n**\n***\n```\napoi să se citească un caracter de la tastatură și să se afișeze un triunghi asemănător, folosind caracterul introdus.',
  cerinte: ['triunghiul din steluțe;', 'triunghiul din caracterul citit.'],
  taskuri: [
    one({
      id: 't1', titlu: 'Triunghiul din steluțe',
      enunt: 'Afișează triunghiul din enunț: 3 linii, cu 1, 2 și 3 steluțe.',
      intrare: NOIN, iesire: 'Triunghiul.',
      indiciu: 'Fiecare linie e un șir de caractere în `printf`, urmat de `\\n`.',
      main: 'printf("*\\n**\\n***\\n");',
      teste: [{ input: '' }],
    }),
    one({
      id: 't2', titlu: 'Triunghiul din caracterul citit',
      enunt: 'Citește un caracter și afișează același triunghi, folosind caracterul citit în loc de steluță.',
      intrare: 'Un caracter (diferit de spațiu).', iesire: 'Triunghiul.',
      indiciu: '`%c` se poate repeta în același format: `printf("%c%c\\n", c, c);`.',
      main: 'char c;\nscanf(" %c", &c);\nprintf("%c\\n%c%c\\n%c%c%c\\n", c, c, c, c, c, c);',
      teste: [{ input: '#\n' }, { input: 'A\n' }],
    }),
  ],
});

// ================================================================ 9
const s9 = P({
  id: 'interschimbare-si-medie', titlu: 'Interschimbarea a două variabile', sursa: 'Setul 1, problema 9', recomandat: true,
  enunt: 'De la tastatură se introduc valorile a două variabile întregi `a` și `b`. Să se interschimbe valorile lor și să se afișeze noile valori și media lor aritmetică. De exemplu, pentru 5 și 8 se afișează `a=8`, `b=5`, `media=6.50`. Atenție la modul de afișare a mediei!',
  cerinte: ['programul complet.'],
  taskuri: [one({
    enunt: 'Citește `a` și `b`, interschimbă-le valorile (printr-o a treia variabilă) și afișează, pe trei linii, `a=…`, `b=…` și `media=…` (cu 2 zecimale).',
    intrare: 'Două numere întregi.', iesire: 'Trei linii.',
    indiciu: 'Interschimbarea: `aux = a; a = b; b = aux;`. Media a doi întregi trebuie calculată real: `(a + b) / 2.0`, altfel `13 / 2` dă `6`.',
    main: 'int a, b, aux;\nscanf("%d%d", &a, &b);\naux = a;\na = b;\nb = aux;\nprintf("a=%d\\nb=%d\\nmedia=%.2f\\n", a, b, (a + b) / 2.0);',
    teste: [{ input: inp([5, 8]) }, { input: inp([-3, 3]) }, { input: inp([7, 7]), ascuns: true }, { input: inp([0, -9]), ascuns: true }],
  })],
});

export default {
  id: 'date-tipuri',
  titlu: 'Date și tipuri de date. Operații de I/O',
  sursa: 'Setul 1 de laborator',
  recapitulare,
  probleme: [s1, s2, s3, s4, s5, s6, s7, s8, s9],
};
