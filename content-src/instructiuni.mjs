// Capitolul „Operatori și instrucțiuni” — Setul 2 de laborator (toate problemele).
// Recomandate în fișă: 1, 3, 6, 9, 10, 11, 13; marcate cu *: 2 și 3. Recapitularea vine din cursul 4 (părțile 1 și 2).
// Fiecare cerință e un program (setul 2 e înainte de funcții).
import { c, prog, prob, inp } from './helpers.mjs';

const recapitulare = `
### Operatori și expresii

- O **expresie** combină operanzi și operatori și are o valoare. Ordinea operațiilor e dată de **prioritatea** operatorilor; parantezele o pot schimba oricând.
- Prioritate, de la mare la mic (pe scurt): \`()\` \`[]\` \`.\` \`->\` → unari (\`!\`, \`-\`, \`++\`, \`--\`, \`(tip)\`, \`sizeof\`, \`*\`, \`&\`) → \`*\` \`/\` \`%\` → \`+\` \`-\` → \`<\` \`<=\` \`>\` \`>=\` → \`==\` \`!=\` → \`&&\` → \`||\` → \`? :\` → \`=\` \`+=\` \`-=\`… → \`,\`.
- **Aritmetici:** \`+ - * /\` și \`%\` (restul împărțirii întregi: \`7 % 4\` este \`3\`). \`/\` între doi întregi dă un întreg.
- **Atribuire compusă:** \`a += b\` înseamnă \`a = a + b\` (la fel \`-=\`, \`*=\`, \`/=\`, \`%=\`).
- **Relaționali:** \`<\`, \`<=\`, \`>\`, \`>=\`, \`==\` (egal; **nu** \`=\`!), \`!=\`. Rezultatul e \`1\` (adevărat) sau \`0\` (fals).
- **Logici:** \`!\` (negare), \`&&\` (și), \`||\` (sau). În C, **0 înseamnă fals**, orice altă valoare înseamnă adevărat. La \`&&\` și \`||\`, al doilea operand se evaluează doar dacă e nevoie.
- **Incrementare:** \`i++\` (folosește valoarea, apoi o crește) și \`++i\` (o crește, apoi o folosește). Nu folosi aceeași variabilă de două ori într-o expresie în care o și modifici.
- **Operatorul condițional:** \`max = (a > b) ? a : b;\`
- **Realii nu se compară cu \`==\`:** \`3.0 * (1.0 / 3.0) == 1.0\` poate fi fals din cauza rotunjirilor. Se scrie \`fabs(x - y) < 1e-7\`.

### Instrucțiunea \`if\`

~~~c
if (x > 0)
    printf("pozitiv\\n");
else if (x < 0)
    printf("negativ\\n");
else
    printf("zero\\n");
~~~

- Greșeala clasică: \`if (k = 5)\` **atribuie** 5 lui \`k\` (și condiția e mereu adevărată); comparația e \`if (k == 5)\`.
- \`else\` se leagă de cel mai apropiat \`if\` fără \`else\`; folosește acolade când ai dubii.

### Instrucțiunea \`switch\`

~~~c
switch (zi) {
case 1:
    printf("luni\\n");
    break;                 // fără break, execuția continuă cu cazul următor
case 2:
    printf("marti\\n");
    break;
default:
    printf("eroare\\n");
}
~~~

### Instrucțiuni repetitive

~~~c
while (conditie) { ... }          // test inițial: poate să nu se execute deloc

do { ... } while (conditie);      // test final: se execută cel puțin o dată

for (i = 1; i <= n; i++) { ... }  // inițializare; condiție; pas
~~~

- \`do … while\` e potrivit pentru **validarea datelor**: ceri din nou valoarea cât timp e greșită.
- \`break\` iese imediat din buclă (sau din \`switch\`); \`continue\` sare la următoarea repetare.
- \`goto eticheta;\` sare la o etichetă din aceeași funcție. Se folosește foarte rar, de exemplu pentru ieșirea din mai multe bucle imbricate.

### Tipare care apar des

- **Suma / produsul:** un acumulator pornit de la 0 (pentru sumă) sau 1 (pentru produs).
- **Cifrele unui număr:** \`n % 10\` e ultima cifră, \`n / 10\` o șterge.
- **Citirea până la o valoare-terminator:** \`scanf("%d", &x); while (x != 0) { …; scanf("%d", &x); }\`
- **Număr prim:** caută un divizor \`d\` cu \`2 ≤ d\` și \`d * d ≤ n\`; dacă nu există (și \`n ≥ 2\`), \`n\` e prim.
`;

const P = o => prob({ ...o });
const NOIN = '(nimic: programul nu citește date)';
const lines = (...xs) => xs.join('\n') + '\n';

// ================================================================ 1
const p1 = P({
  id: 'tipul-caracterului', titlu: 'Literă mare, literă mică, cifră sau alt caracter', sursa: 'Setul 2, problema 1', recomandat: true,
  enunt: 'Se citește un caracter de la tastatură și se testează dacă este literă mare, literă mică, cifră sau alt caracter.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește un caracter și afișează `litera mare`, `litera mica`, `cifra` sau `alt caracter`.',
    intrare: 'Un caracter (diferit de spațiu).', iesire: 'Unul dintre cele patru mesaje.',
    indiciu: 'Literele mari sunt între `\'A\'` și `\'Z\'`: `if (c >= \'A\' && c <= \'Z\')`. La fel pentru literele mici și cifre.',
    main: c`char c;
scanf(" %c", &c);
if (c >= 'A' && c <= 'Z')
    printf("litera mare\n");
else if (c >= 'a' && c <= 'z')
    printf("litera mica\n");
else if (c >= '0' && c <= '9')
    printf("cifra\n");
else
    printf("alt caracter\n");`,
    teste: [{ input: 'G\n' }, { input: 'q\n' }, { input: '7\n', ascuns: true }, { input: '?\n', ascuns: true }, { input: 'Z\n', ascuns: true }],
  })],
});

// ================================================================ 2*
const p2 = P({
  id: 'tipul-triunghiului', titlu: 'Ce fel de triunghi?', sursa: 'Setul 2, problema 2*', recomandat: false, greu: true,
  enunt: 'Se citesc 3 numere întregi. Se evaluează dacă pot fi laturile unui triunghi și, dacă da, se afișează ce tip de triunghi este (echilateral, dreptunghic, isoscel, oarecare).',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `a b c` și afișează:\n\n- `nu formeaza un triunghi`, dacă nu sunt toate pozitive sau dacă vreuna e mai mare sau egală cu suma celorlalte două;\n- altfel, primul tip potrivit din lista: `echilateral`, `dreptunghic isoscel`, `dreptunghic`, `isoscel`, `oarecare`.',
    intrare: 'Trei numere întregi.', iesire: 'Un mesaj.',
    indiciu: 'Triunghiul e dreptunghic dacă pătratul unei laturi e egal cu suma pătratelor celorlalte două (verifică toate trei variantele). E isoscel dacă două laturi sunt egale.',
    main: c`int a, b, c;
scanf("%d%d%d", &a, &b, &c);
if (a <= 0 || b <= 0 || c <= 0 || a >= b + c || b >= a + c || c >= a + b) {
    printf("nu formeaza un triunghi\n");
} else {
    int dr = a * a == b * b + c * c || b * b == a * a + c * c || c * c == a * a + b * b;
    int is = a == b || b == c || a == c;
    if (a == b && b == c)
        printf("echilateral\n");
    else if (dr && is)
        printf("dreptunghic isoscel\n");
    else if (dr)
        printf("dreptunghic\n");
    else if (is)
        printf("isoscel\n");
    else
        printf("oarecare\n");
}`,
    teste: [{ input: inp([3, 4, 5]) }, { input: inp([1, 2, 3]) }, { input: inp([5, 5, 5]), ascuns: true }, { input: inp([5, 5, 8]), ascuns: true }, { input: inp([4, 6, 7]), ascuns: true }, { input: inp([13, 5, 12]), ascuns: true }, { input: inp([0, 4, 4]), ascuns: true }],
  })],
});

// ================================================================ 3*
const p3 = P({
  id: 'numar-prim', titlu: 'Număr prim', sursa: 'Setul 2, problema 3*', recomandat: true, greu: true,
  enunt: 'Se testează dacă un număr natural introdus de la tastatură este prim.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `n` și afișează `n este prim` sau `n nu este prim` (cu valoarea lui `n`). Numerele 0 și 1 nu sunt prime.',
    intrare: 'Un număr natural `n`.', iesire: 'Un mesaj.',
    indiciu: 'Cauți un divizor `d` de la 2, cât timp `d * d <= n`. Dacă găsești unul, numărul nu e prim (te poți opri cu `break`).',
    main: c`int n, prim;
scanf("%d", &n);
prim = n >= 2;
for (int d = 2; d * d <= n; d++)
    if (n % d == 0) {
        prim = 0;
        break;
    }
printf("%d %s\n", n, prim ? "este prim" : "nu este prim");`,
    teste: [{ input: '17\n' }, { input: '21\n' }, { input: '1\n', ascuns: true }, { input: '2\n', ascuns: true }, { input: '9973\n', ascuns: true }, { input: '1000000\n', ascuns: true }],
  })],
});

// ================================================================ 4
const p4 = P({
  id: 'pare-mai-mici-ca-n', titlu: 'Numerele pare mai mici decât n', sursa: 'Setul 2, problema 4', recomandat: false,
  enunt: 'Se găsesc și se afișează toate numerele naturale pare mai mici decât `n` (`n` citit de la tastatură).',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `n` și afișează pe o linie `pare:` urmat de numerele naturale pare mai mici decât `n` (începând cu 0), fiecare precedat de un spațiu.',
    intrare: 'Un număr natural `n`.', iesire: 'Linia `pare: …`.',
    indiciu: 'Un `for` care pornește de la 0 și crește cu 2: `for (i = 0; i < n; i += 2)`.',
    main: 'int n;\nscanf("%d", &n);\nprintf("pare:");\nfor (int i = 0; i < n; i += 2)\n    printf(" %d", i);\nprintf("\\n");',
    teste: [{ input: '10\n' }, { input: '1\n' }, { input: '0\n', ascuns: true }, { input: '7\n', ascuns: true }],
  })],
});

// ================================================================ 5
const p5 = P({
  id: 'fibonacci', titlu: 'Șirul lui Fibonacci', sursa: 'Setul 2, problema 5', recomandat: false,
  enunt: 'Șirul lui Fibonacci: `F0 = 0`, `F1 = 1`, `Fk = Fk-1 + Fk-2` pentru `k > 1`. Se cere:',
  cerinte: ['afișarea primilor `n` termeni;', 'variantă: afișarea termenilor mai mici decât o valoare `v`.'],
  taskuri: [
    prog({
      id: 't1', titlu: 'Primii n termeni',
      enunt: 'Citește `n` și afișează pe o linie primii `n` termeni (`F0`, …, `Fn-1`), separați prin câte un spațiu.',
      intrare: 'Un număr natural `n`, `1 ≤ n ≤ 40`.', iesire: 'O linie cu termenii.',
      indiciu: 'Ții minte doar ultimii doi termeni, `a` și `b`. La fiecare pas: afișezi `a`, apoi `urm = a + b; a = b; b = urm;`.',
      main: 'int n, a = 0, b = 1;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    printf(i == 0 ? "%d" : " %d", a);\n    int urm = a + b;\n    a = b;\n    b = urm;\n}\nprintf("\\n");',
      teste: [{ input: '10\n' }, { input: '1\n' }, { input: '40\n', ascuns: true }],
    }),
    prog({
      id: 't2', titlu: 'Termenii mai mici decât v',
      enunt: 'Citește `v` și afișează pe o linie termenii șirului care sunt mai mici decât `v`, separați prin câte un spațiu.',
      intrare: 'Un număr natural `v`, `1 ≤ v ≤ 1000000000`.', iesire: 'O linie cu termenii.',
      indiciu: 'Acum nu știi dinainte câți termeni sunt: folosește `while (a < v)`.',
      main: 'int v, a = 0, b = 1, primul = 1;\nscanf("%d", &v);\nwhile (a < v) {\n    printf(primul ? "%d" : " %d", a);\n    primul = 0;\n    int urm = a + b;\n    a = b;\n    b = urm;\n}\nprintf("\\n");',
      teste: [{ input: '50\n' }, { input: '1\n' }, { input: '1000000000\n', ascuns: true }, { input: '2\n', ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const p6 = P({
  id: 'negative-pozitive', titlu: 'Câte negative și câte pozitive', sursa: 'Setul 2, problema 6', recomandat: true,
  enunt: 'Se citește o secvență de valori numerice, până la întâlnirea valorii 0. Se calculează și se afișează câte valori negative, respectiv pozitive au fost citite. Se cer variante pentru valori întregi și pentru valori reale (atenție la compararea cu zero a valorilor reale).',
  cerinte: ['varianta cu valori întregi;', 'varianta cu valori reale.'],
  taskuri: [
    prog({
      id: 't1', titlu: 'Valori întregi',
      enunt: 'Citește numere întregi până la 0 (care nu se numără) și afișează `negative: x` și `pozitive: y`, pe două linii.',
      intrare: 'Numere întregi, ultimul fiind 0.', iesire: 'Cele două linii.',
      indiciu: 'Citești primul număr înainte de buclă, apoi `while (x != 0) { …; scanf("%d", &x); }`.',
      main: 'int x, neg = 0, poz = 0;\nscanf("%d", &x);\nwhile (x != 0) {\n    if (x < 0)\n        neg++;\n    else\n        poz++;\n    scanf("%d", &x);\n}\nprintf("negative: %d\\npozitive: %d\\n", neg, poz);',
      teste: [{ input: inp([3, -2, 7, -8, -1, 0]) }, { input: '0\n' }, { input: inp([5, 5, 5, 0]), ascuns: true }],
    }),
    prog({
      id: 't2', titlu: 'Valori reale',
      enunt: 'Aceeași cerință, pentru numere reale: citește până la valoarea 0 și afișează `negative: x` și `pozitive: y`.',
      intrare: 'Numere reale, ultimul fiind 0.', iesire: 'Cele două linii.',
      indiciu: 'Valoarea citită `0` (sau `0.0`) este exact 0, deci aici comparația `x != 0` funcționează. Atenție însă la reali obținuți din calcule: aceia se compară cu o toleranță, `fabs(x) < 1e-9`.',
      main: 'double x;\nint neg = 0, poz = 0;\nscanf("%lf", &x);\nwhile (x != 0) {\n    if (x < 0)\n        neg++;\n    else\n        poz++;\n    scanf("%lf", &x);\n}\nprintf("negative: %d\\npozitive: %d\\n", neg, poz);',
      teste: [{ input: inp([2.5, -0.5, -3.14, 0.001, 0]) }, { input: '0.0\n' }, { input: inp([-1e-3, 0]), ascuns: true }],
    }),
  ],
});

// ================================================================ 7
const p7 = P({
  id: 'validare-do-while', titlu: 'Validarea datelor cu do … while', sursa: 'Setul 2, problema 7', recomandat: false,
  enunt: 'Se folosește instrucțiunea `do … while` pentru a forța utilizatorul să introducă date corecte. De exemplu, un număr natural nu poate fi negativ.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește numere întregi, cu `do … while`, până când se introduce unul nenegativ. Afișează `valori respinse: k` (câte valori negative au fost introduse înainte) și `valoare acceptata: n`.',
    intrare: 'Zero sau mai multe numere negative, urmate de un număr ≥ 0.', iesire: 'Cele două linii.',
    indiciu: '`do { scanf("%d", &n); if (n < 0) respinse++; } while (n < 0);`',
    main: 'int n, respinse = 0;\ndo {\n    scanf("%d", &n);\n    if (n < 0)\n        respinse++;\n} while (n < 0);\nprintf("valori respinse: %d\\nvaloare acceptata: %d\\n", respinse, n);',
    teste: [{ input: inp([-3, -1, 5]) }, { input: '0\n' }, { input: inp([-7, 12]), ascuns: true }],
  })],
});

// ================================================================ 8
const p8 = P({
  id: 'continuati-d-n', titlu: '„Doriți să continuați? D/N”', sursa: 'Setul 2, problema 8', recomandat: false,
  enunt: 'Aceeași idee ca la problema 7: `do … while` se folosește pentru a cere utilizatorului opțiunea de a continua sau de a încheia programul („Doriți să continuați? D/N”).',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Programul repetă: citește un număr întreg `x` și afișează `patratul lui x este y`; apoi citește un răspuns. Un răspuns care nu e `D`, `d`, `N` sau `n` se ignoră și se citește altul, până la unul valid. La `N`/`n`, programul afișează `program incheiat` și se oprește; la `D`/`d` reia de la început.',
    intrare: 'Alternativ: un număr, apoi unul sau mai multe caractere-răspuns (separate prin spații sau linii noi).', iesire: 'O linie pentru fiecare număr, apoi `program incheiat`.',
    indiciu: 'Două bucle `do … while`: una exterioară (cât timp răspunsul e D/d) și una interioară, pentru citirea răspunsului (cât timp nu e unul dintre cele 4 caractere valide).',
    main: c`int x;
char r;
do {
    scanf("%d", &x);
    printf("patratul lui %d este %d\n", x, x * x);
    do {
        scanf(" %c", &r);
    } while (r != 'D' && r != 'd' && r != 'N' && r != 'n');
} while (r == 'D' || r == 'd');
printf("program incheiat\n");`,
    teste: [{ input: lines('3', 'D', '-4', 'x', 'y', 'n') }, { input: lines('7', 'N') }, { input: lines('1', 'd', '2', 'D', '3', 'q', 'N'), ascuns: true }],
  })],
});

// ================================================================ 9
const p9 = P({
  id: 'suma-factorialelor', titlu: 'Suma factorialelor', sursa: 'Setul 2, problema 9', recomandat: true,
  enunt: 'Pentru `n` citit de la tastatură, să se calculeze și să se afișeze suma `S = 1 + 1·2 + 1·2·3 + … + n!`.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `n` și afișează `S = …`.',
    intrare: 'Un număr natural `n`, `1 ≤ n ≤ 12`.', iesire: 'Linia `S = …`.',
    indiciu: 'Nu calcula fiecare factorial de la zero: `k! = (k-1)! · k`. Într-o singură buclă actualizezi produsul și îl adaugi la sumă.',
    main: 'int n;\nlong p = 1, s = 0;\nscanf("%d", &n);\nfor (int k = 1; k <= n; k++) {\n    p *= k;\n    s += p;\n}\nprintf("S = %ld\\n", s);',
    teste: [{ input: '3\n' }, { input: '1\n' }, { input: '12\n', ascuns: true }, { input: '5\n', ascuns: true }],
  })],
});

// ================================================================ 10
const p10 = P({
  id: 'cifrele-numarului', titlu: 'Cifrele unui număr', sursa: 'Setul 2, problema 10', recomandat: true,
  enunt: 'Să se determine și să se afișeze cifrele unui număr natural `n` citit de la tastatură.',
  cerinte: ['cifrele, în ordinea în care se obțin (de la ultima la prima);', 'cifrele în ordinea din număr (de la prima la ultima).'],
  taskuri: [
    prog({
      id: 't1', titlu: 'De la ultima la prima',
      enunt: 'Citește `n` și afișează `cifre:` urmat de cifrele lui, de la ultima la prima, fiecare precedată de un spațiu. Pentru `n = 0` se afișează o singură cifră, `0`.',
      intrare: 'Un număr natural `n`.', iesire: 'Linia `cifre: …`.',
      indiciu: 'Ultima cifră este `n % 10`, iar `n /= 10` o șterge. Folosește `do … while`, ca să tratezi corect și `n = 0`.',
      main: 'int n;\nscanf("%d", &n);\nprintf("cifre:");\ndo {\n    printf(" %d", n % 10);\n    n /= 10;\n} while (n > 0);\nprintf("\\n");',
      teste: [{ input: '2047\n' }, { input: '0\n' }, { input: '5\n', ascuns: true }, { input: '1000000000\n', ascuns: true }],
    }),
    prog({
      id: 't2', titlu: 'De la prima la ultima',
      enunt: 'Citește `n` și afișează `cifre:` urmat de cifrele lui, în ordinea din număr.',
      intrare: 'Un număr natural `n`.', iesire: 'Linia `cifre: …`.',
      indiciu: 'Află cea mai mare putere a lui 10 cel mult egală cu `n` (`p`), apoi: cifra este `n / p % 10`, iar `p /= 10`, până când `p` devine 0.',
      main: 'int n, p = 1;\nscanf("%d", &n);\nwhile (p <= n / 10)\n    p *= 10;\nprintf("cifre:");\nwhile (p > 0) {\n    printf(" %d", n / p % 10);\n    p /= 10;\n}\nprintf("\\n");',
      teste: [{ input: '2047\n' }, { input: '0\n' }, { input: '9\n', ascuns: true }, { input: '1000000000\n', ascuns: true }],
    }),
  ],
});

// ================================================================ 11
const p11 = P({
  id: 'tabla-inmultirii', titlu: 'Tabla înmulțirii', sursa: 'Setul 2, problema 11', recomandat: true,
  enunt: 'Să se afișeze, tabelat, tabla înmulțirii cu numere de la 1 la 10.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Afișează 10 linii. Linia `i` conține produsele `ixj=p` pentru `j` de la 1 la 10, separate prin câte un caracter tab (`\\t`). De exemplu, prima linie începe cu `1x1=1`, `1x2=2`, … și se termină cu `1x10=10`.',
    intrare: NOIN, iesire: '10 linii.',
    indiciu: 'Două bucle `for` una în alta: `i` pentru linii, `j` pentru coloane. După fiecare linie, `\\n`.',
    main: 'for (int i = 1; i <= 10; i++) {\n    for (int j = 1; j <= 10; j++)\n        printf("%dx%d=%d\\t", i, j, i * j);\n    printf("\\n");\n}',
    teste: [{ input: '' }],
  })],
});

// ================================================================ 12
const p12 = P({
  id: 'patrate-de-numere', titlu: 'Pătrate de numere', sursa: 'Setul 2, problema 12', recomandat: false,
  enunt: 'Se citește un număr natural `n`. Să se afișeze `n` pătrate, ca în exemplul pentru `n = 3`:\n```\n1\n2 2\n2 2\n3 3 3\n3 3 3\n3 3 3\n```',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `n` și afișează, pentru fiecare `k` de la 1 la `n`, `k` linii cu câte `k` valori egale cu `k`, separate prin spații.',
    intrare: 'Un număr natural `n`, `1 ≤ n ≤ 9`.', iesire: 'Pătratele, ca în exemplu.',
    indiciu: 'Trei bucle: `k` (pătratul), apoi liniile pătratului, apoi elementele unei linii.',
    main: 'int n;\nscanf("%d", &n);\nfor (int k = 1; k <= n; k++)\n    for (int l = 0; l < k; l++) {\n        for (int j = 0; j < k; j++)\n            printf(j == 0 ? "%d" : " %d", k);\n        printf("\\n");\n    }',
    teste: [{ input: '3\n' }, { input: '1\n' }, { input: '5\n', ascuns: true }],
  })],
});

// ================================================================ 13
const ZILE = ['luni', 'marti', 'miercuri', 'joi', 'vineri', 'sambata', 'duminica'];
const solSwitch = c`int z;
scanf("%d", &z);
switch (z) {
${ZILE.map((d, i) => `case ${i + 1}:\n    printf("${d}\\n");\n    break;`).join('\n')}
default:
    printf("eroare\n");
}`;
const solIf = c`int z;
scanf("%d", &z);
${ZILE.map((d, i) => `${i ? 'else ' : ''}if (z == ${i + 1})\n    printf("${d}\\n");`).join('\n')}
else
    printf("eroare\n");`;
const T13 = ['1\n', '7\n', '3\n', '0\n', '8\n', '-2\n', '5\n'];
const p13 = P({
  id: 'zilele-saptamanii', titlu: 'Zilele săptămânii', sursa: 'Setul 2, problema 13', recomandat: true,
  enunt: 'Se citește un număr întreg: dacă este 1 se afișează `luni`, dacă este 2 `marti`, …, dacă este 7 `duminica`, iar dacă nu e între 1 și 7 se afișează `eroare`. Se scrie câte o variantă de program cu instrucțiunea `switch` și cu instrucțiunea `if`.',
  cerinte: ['varianta cu `switch`;', 'varianta cu `if`.'],
  taskuri: [
    prog({
      id: 't1', titlu: 'Cu switch',
      enunt: 'Scrie programul folosind instrucțiunea `switch`. Zilele se afișează fără diacritice: `luni`, `marti`, `miercuri`, `joi`, `vineri`, `sambata`, `duminica`.',
      intrare: 'Un număr întreg.', iesire: 'Ziua sau `eroare`.',
      indiciu: 'Un `case` pentru fiecare zi, fiecare terminat cu `break;`, și `default:` pentru `eroare`.',
      main: solSwitch,
      teste: T13.map((t, i) => ({ input: t, ascuns: i >= 3 })),
    }),
    prog({
      id: 't2', titlu: 'Cu if',
      enunt: 'Scrie același program folosind doar instrucțiuni `if … else`. (Testele nu pot verifica ce instrucțiune folosești; scopul e să compari cele două variante.)',
      intrare: 'Un număr întreg.', iesire: 'Ziua sau `eroare`.',
      indiciu: 'Un lanț `if … else if … else`, cu ultimul `else` pentru `eroare`.',
      main: solIf,
      teste: T13.map((t, i) => ({ input: t, ascuns: i >= 3 })),
    }),
  ],
});

// ================================================================ 14
const M14 = [inp(4, [3, 8, -1, 5]), inp(1, 7), inp(3, [1, 2, 2])];
const p14 = P({
  id: 'media-cu-trei-bucle', titlu: 'Media cu for, while și do … while', sursa: 'Setul 2, problema 14', recomandat: false,
  enunt: 'Se citesc de la tastatură `n` valori întregi și se calculează media lor aritmetică, întâi cu instrucțiunea `for`, apoi cu `while`, apoi cu `do … while`. Observă deosebirile și asemănările.',
  cerinte: ['varianta cu `for`;', 'varianta cu `while`;', 'varianta cu `do … while`.'],
  taskuri: [
    ['t1', 'Cu for', 'for (int i = 0; i < n; i++) {\n    scanf("%d", &x);\n    s += x;\n}'],
    ['t2', 'Cu while', 'int i = 0;\nwhile (i < n) {\n    scanf("%d", &x);\n    s += x;\n    i++;\n}'],
    ['t3', 'Cu do … while', 'int i = 0;\ndo {\n    scanf("%d", &x);\n    s += x;\n    i++;\n} while (i < n);'],
  ].map(([id, titlu, loop]) => prog({
    id, titlu,
    enunt: `Citește \`n\` și cele \`n\` valori și afișează \`media = M\`, cu 2 zecimale, folosind instrucțiunea ${titlu.slice(3)}.`,
    intrare: 'Pe prima linie `n` (`n ≥ 1`), pe a doua cele `n` valori întregi.', iesire: 'Linia `media = …`.',
    indiciu: 'Suma se acumulează într-un `int`; media se calculează real: `(double)s / n`. `do … while` se execută cel puțin o dată, deci e corect doar pentru `n ≥ 1`.',
    main: `int n, x, s = 0;\nscanf("%d", &n);\n${loop}\nprintf("media = %.2f\\n", (double)s / n);`,
    teste: M14.map((t, i) => ({ input: t, ascuns: i === 2 })),
  })),
});

export default {
  id: 'instructiuni',
  titlu: 'Operatori și instrucțiuni',
  sursa: 'Setul 2 de laborator',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14],
};
