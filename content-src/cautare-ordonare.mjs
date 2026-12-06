// Capitolul „Căutare și ordonare” — Setul 4 de laborator (toate problemele) + „Problema 1 – Timpi de alergare”.
// Recomandate în fișă: 1, 2, 5, 7, 9 și 10. Setul 4 e înainte de funcții, deci pașii sunt fragmente;
// „Timpi de alergare” cere explicit funcții.
import { c, frag, fn, prog, prob, schelet, readVector, readSquare, readMatrix, printVector, printMatrix, inp } from './helpers.mjs';

const recapitulare = `
### Căutarea unei valori

- **Vector neordonat:** parcurgi toate elementele (căutare secvențială). Te poți opri la prima apariție sau poți număra toate aparițiile.
- **Vector ordonat:** căutarea binară înjumătățește la fiecare pas zona în care poate fi valoarea:

~~~c
int st = 0, dr = n - 1, poz = -1;
while (st <= dr && poz == -1) {
    int m = (st + dr) / 2;
    if (v[m] == x) poz = m;
    else if (v[m] < x) st = m + 1;
    else dr = m - 1;
}
~~~

### Metoda bulelor (varianta optimizată)

Compari elementele vecine și le interschimbi când nu sunt în ordine. Repeți până la o trecere fără nicio interschimbare:

~~~c
int schimbat;
do {
    schimbat = 0;
    for (int i = 0; i < n - 1; i++)
        if (v[i] > v[i + 1]) {
            int aux = v[i]; v[i] = v[i + 1]; v[i + 1] = aux;
            schimbat = 1;
        }
} while (schimbat);
~~~

- Pentru ordine **descrescătoare** schimbi doar comparația: \`v[i] < v[i + 1]\`.
- Metoda bulelor nu schimbă ordinea elementelor egale.

### Sortarea prin selecție

Pentru fiecare poziție \`i\`, cauți cel mai mic element dintre \`v[i]\`, …, \`v[n-1]\` și îl aduci pe poziția \`i\`:

~~~c
for (int i = 0; i < n - 1; i++) {
    int k = i;
    for (int j = i + 1; j < n; j++)
        if (v[j] < v[k]) k = j;
    int aux = v[i]; v[i] = v[k]; v[k] = aux;
}
~~~

### Inserarea într-un vector ordonat

Muți spre dreapta elementele mai mari decât \`x\`, pornind de la sfârșit, apoi pui \`x\` în locul eliberat:

~~~c
int i = n - 1;
while (i >= 0 && v[i] > x) {
    v[i + 1] = v[i];
    i--;
}
v[i + 1] = x;
n++;
~~~

### Interclasarea a doi vectori ordonați

Compari primele elemente încă nefolosite din cei doi vectori și îl copiezi pe cel mai mic. Când unul se termină, copiezi restul celuilalt.
`;

const V = [
  { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
  { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
];
const VM = [{ ...V[0], rol: 'vectorul, deja citit; îl modifici' }, V[1]];
const decV = 'int v[100], n;';
const readM = c`scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%d", &v[i]);`;
const printV = (label = 'rezultat') => printVector(label);

// ================================================================ 1
const solCresc = c`cresc = 1;
for (int i = 0; i < n - 1; i++)
    if (v[i] > v[i + 1])
        cresc = 0;
`;
const solDesc = c`desc = 1;
for (int i = 0; i < n - 1; i++)
    if (v[i] < v[i + 1])
        desc = 0;
`;
const p1 = prob({
  id: 'tipul-ordonarii',
  titlu: 'Crescător, descrescător, constant sau oarecare',
  sursa: 'Setul 4, problema 1',
  recomandat: true,
  enunt: 'Se citește un șir de numere întregi. Se verifică dacă este ordonat crescător, descrescător, este constant (toate valorile identice) sau nu este ordonat, și se afișează un mesaj potrivit. Pașii:',
  cerinte: ['verifică dacă șirul e ordonat crescător;', 'verifică dacă șirul e ordonat descrescător;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Este crescător?',
      enunt: 'Setează `cresc` la `1` dacă fiecare element este mai mic sau egal cu următorul (`v[i] <= v[i + 1]`), și la `0` altfel.',
      variabile: [...V, { nume: 'cresc', tip: 'int', rol: 'rezultatul: `1` sau `0`' }],
      iesire: '**Nu afișa nimic.** Setează `cresc`; `main`-ul ascuns afișează `cresc = …`.',
      indiciu: 'Pornești cu `cresc = 1` și pui `0` la prima pereche de vecini în care `v[i] > v[i + 1]`.',
      decl: 'int v[100], n, cresc = -1;', read: readVector(), after: 'printf("cresc = %d\\n", cresc);',
      solutie: solCresc,
      teste: [{ input: inp(5, [1, 3, 3, 7, 9]) }, { input: inp(4, [1, 3, 2, 4]) }, { input: inp(1, [5]), ascuns: true }, { input: inp(3, [9, 5, 1]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Este descrescător?',
      enunt: 'Setează `desc` la `1` dacă fiecare element este mai mare sau egal cu următorul, și la `0` altfel.',
      variabile: [...V, { nume: 'desc', tip: 'int', rol: 'rezultatul: `1` sau `0`' }],
      iesire: '**Nu afișa nimic.** Setează `desc`; `main`-ul ascuns afișează `desc = …`.',
      indiciu: 'Ca la punctul a), cu comparația inversă.',
      decl: 'int v[100], n, desc = -1;', read: readVector(), after: 'printf("desc = %d\\n", desc);',
      solutie: solDesc,
      teste: [{ input: inp(4, [9, 5, 5, 1]) }, { input: inp(3, [1, 2, 1]) }, { input: inp(2, [4, 4]), ascuns: true }, { input: inp(3, [1, 2, 3]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` numere și afișează unul dintre mesajele `constant`, `crescator`, `descrescator` sau `oarecare`. Un șir cu toate valorile egale (inclusiv cu un singur element) este `constant`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere.',
      iesire: 'Unul dintre cele patru mesaje.',
      indiciu: 'Un șir constant e și crescător, și descrescător (cu `<=`), deci verifică întâi cazul în care ambele variabile sunt 1.',
      cod_initial: schelet('int v[100], n, cresc, desc;', ['// citește n și v', 't1', 't2', '// afișează mesajul']),
      main: c`int v[100], n, cresc, desc;
${readVector()}
${solCresc}${solDesc}if (cresc && desc)
    printf("constant\n");
else if (cresc)
    printf("crescator\n");
else if (desc)
    printf("descrescator\n");
else
    printf("oarecare\n");`,
      teste: [{ input: inp(5, [1, 3, 3, 7, 9]) }, { input: inp(3, [4, 4, 4]) }, { input: inp(4, [8, 6, 6, 2]), ascuns: true }, { input: inp(4, [1, 3, 2, 4]), ascuns: true }, { input: inp(1, [7]), ascuns: true }],
    }),
  ],
});

// ================================================================ 2
const solMedia = c`int s = 0;
for (int i = 0; i < n; i++)
    s += v[i];
media = (double)s / n;
`;
const solApartine = c`gasit = 0;
for (int i = 0; i < n; i++)
    if (v[i] == media)
        gasit = 1;
`;
const solMinPoz = c`int minim = v[0];
for (int i = 1; i < n; i++)
    if (v[i] < minim)
        minim = v[i];
printf("minim: %d\n", minim);
printf("pozitii:");
for (int i = 0; i < n; i++)
    if (v[i] == minim)
        printf(" %d", i);
printf("\n");
`;
const p2 = prob({
  id: 'media-si-minimul',
  titlu: 'Media și minimul unui vector',
  sursa: 'Setul 4, problema 2',
  recomandat: true,
  enunt: 'Fiind dat un vector `v` cu `n` numere întregi, se cere:',
  cerinte: [
    'calcularea mediei aritmetice a valorilor;',
    'verificarea dacă media aparține vectorului;',
    'valoarea minimă și pozițiile pe care apare;',
    'programul complet.',
  ],
  taskuri: [
    frag({
      id: 't1', titlu: 'Media aritmetică',
      enunt: 'Pune în variabila reală `media` media aritmetică a elementelor lui `v`.',
      variabile: [...V, { nume: 'media', tip: 'double', rol: 'rezultatul' }],
      iesire: '**Nu afișa nimic.** Setează `media`; `main`-ul ascuns o afișează cu 2 zecimale.',
      indiciu: 'Calculezi suma într-un `int`, apoi împarți. Atenție: `s / n` între două `int`-uri pierde zecimalele; scrie `(double)s / n`.',
      decl: 'int v[100], n;\ndouble media = -1;', read: readVector(), after: 'printf("media = %.2f\\n", media);',
      solutie: solMedia,
      teste: [{ input: inp(4, [1, 2, 3, 5]) }, { input: inp(3, [2, 4, 6]) }, { input: inp(2, [-1, 2]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Aparține media vectorului?',
      enunt: 'Media e deja calculată în `media`. Setează `gasit` la `1` dacă există un element egal cu media, și la `0` altfel.',
      variabile: [...V, { nume: 'media', tip: 'double', rol: 'media aritmetică (deja calculată)' }, { nume: 'gasit', tip: 'int', rol: 'rezultatul: `1` sau `0`' }],
      iesire: '**Nu afișa nimic.** Setează `gasit`; `main`-ul ascuns afișează `gasit = …`.',
      indiciu: 'Compari fiecare `v[i]` cu `media`. Un `int` se poate compara direct cu un `double`.',
      decl: 'int v[100], n, gasit = -1;\ndouble media;', read: readVector() + '\n' + solMedia.replace('int s = 0;', 'int s = 0;').trimEnd(), after: 'printf("gasit = %d\\n", gasit);',
      solutie: solApartine,
      teste: [{ input: inp(3, [2, 4, 6]) }, { input: inp(4, [1, 2, 3, 5]) }, { input: inp(5, [5, 5, 5, 5, 5]), ascuns: true }, { input: inp(2, [1, 2]), ascuns: true }],
    }),
    frag({
      id: 't3', titlu: 'Minimul și pozițiile lui',
      enunt: 'Afișează linia `minim:` urmată de valoarea minimă, apoi linia `pozitii:` urmată de toate pozițiile (de la 0) pe care apare minimul.',
      variabile: V,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      indiciu: 'Două parcurgeri: una pentru minim, una pentru poziții.',
      decl: decV, read: readVector(),
      solutie: solMinPoz,
      teste: [{ input: inp(6, [4, -2, 7, -2, 5, 0]) }, { input: inp(1, [3]) }, { input: inp(4, [9, 9, 9, 9]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește vectorul și afișează: `media:` urmat de medie (2 zecimale); `media apartine vectorului` sau `media nu apartine vectorului`; apoi liniile `minim:` și `pozitii:` de la punctul c).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere.',
      iesire: 'Patru linii, în ordinea de mai sus.',
      indiciu: 'După punctul a) afișezi media cu `%.2f`; după b) afișezi mesajul potrivit.',
      cod_initial: schelet('int v[100], n, gasit;\ndouble media;', ['// citește n și v', 't1', 't2', '// afișează media și mesajul', 't3']),
      main: c`int v[100], n, gasit;
double media;
${readVector()}
${solMedia}${solApartine}printf("media: %.2f\n", media);
printf("%s\n", gasit ? "media apartine vectorului" : "media nu apartine vectorului");
${solMinPoz}`,
      teste: [{ input: inp(3, [2, 4, 6]) }, { input: inp(4, [1, 2, 3, 5]) }, { input: inp(6, [4, -2, 7, -2, 5, 0]), ascuns: true }, { input: inp(1, [8]), ascuns: true }],
    }),
  ],
});

// ================================================================ 3*
const solSecv = c`start = 0;
lung = 1;
int s = 0;
for (int i = 1; i < n; i++) {
    if (v[i] <= v[i - 1])
        s = i;
    if (i - s + 1 > lung) {
        lung = i - s + 1;
        start = s;
    }
}
`;
const p3 = prob({
  id: 'secventa-crescatoare',
  titlu: 'Cea mai lungă secvență crescătoare',
  sursa: 'Setul 4, problema 3*',
  recomandat: false,
  greu: true,
  enunt: 'Se cere cea mai lungă secvență de elemente **consecutive** dintr-un vector, ordonate strict crescător. Secvența determinată se afișează.',
  cerinte: ['determinarea începutului și lungimii secvenței;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Începutul și lungimea',
      enunt: 'Pune în `start` poziția de început și în `lung` lungimea celei mai lungi secvențe de elemente consecutive strict crescătoare (`v[i] < v[i + 1]`). Dacă sunt mai multe la fel de lungi, alege-o pe prima.',
      variabile: [...V, { nume: 'start', tip: 'int', rol: 'poziția de început (rezultat)' }, { nume: 'lung', tip: 'int', rol: 'lungimea (rezultat)' }],
      iesire: '**Nu afișa nimic.** Setează `start` și `lung`; `main`-ul ascuns le afișează.',
      exemplu: 'Pentru `v = 5 1 3 4 2 6 7 8 0`, cea mai lungă secvență este `2 6 7 8`, care începe la poziția 4, deci se afișează:\n{{iesire}}',
      indiciu: 'Ține minte începutul `s` al secvenței curente. Când `v[i] <= v[i - 1]`, o secvență nouă începe la `i`. La fiecare pas, lungimea secvenței curente este `i - s + 1`; dacă e mai mare decât `lung`, actualizezi `lung` și `start`.',
      decl: 'int v[100], n, start = -1, lung = -1;', read: readVector(), after: 'printf("start = %d, lungime = %d\\n", start, lung);',
      solutie: solSecv,
      teste: [{ input: inp(9, [5, 1, 3, 4, 2, 6, 7, 8, 0]) }, { input: inp(4, [4, 3, 2, 1]) }, { input: inp(6, [1, 2, 3, 1, 2, 3]), ascuns: true }, { input: inp(5, [1, 1, 2, 2, 3]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește vectorul și afișează `secventa:` urmat de elementele celei mai lungi secvențe strict crescătoare de elemente consecutive (prima, la egalitate).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere.',
      iesire: 'Linia `secventa: …`.',
      indiciu: 'După punctul a), afișezi elementele de la `start` la `start + lung - 1`.',
      cod_initial: schelet('int v[100], n, start, lung;', ['// citește n și v', 't1', '// afișează secvența']),
      main: c`int v[100], n, start, lung;
${readVector()}
${solSecv}printf("secventa:");
for (int i = start; i < start + lung; i++)
    printf(" %d", v[i]);
printf("\n");`,
      teste: [{ input: inp(9, [5, 1, 3, 4, 2, 6, 7, 8, 0]) }, { input: inp(1, [7]) }, { input: inp(7, [3, 2, 1, 0, -1, 5, 6]), ascuns: true }],
    }),
  ],
});

// ================================================================ 4
const solImpare = c`for (int i = 0; i < na; i++)
    if (a[i] % 2 != 0)
        x[nx++] = a[i];
`;
const solMerge = c`int i = 0, j = 0;
while (i < na && j < nb) {
    if (a[i] <= b[j])
        c[nc++] = a[i++];
    else
        c[nc++] = b[j++];
}
while (i < na)
    c[nc++] = a[i++];
while (j < nb)
    c[nc++] = b[j++];
`;
const readAB = `${readVector('a', 'na')}\n${readVector('b', 'nb')}`;
const p4 = prob({
  id: 'interclasare-impare',
  titlu: 'Interclasarea valorilor impare',
  sursa: 'Setul 4, problema 4',
  recomandat: false,
  enunt: 'Se dau doi vectori ordonați crescător. Se cere interclasarea lor într-un singur vector ordonat, folosind doar valorile impare pe care aceștia le conțin.',
  cerinte: ['păstrarea doar a valorilor impare dintr-un vector;', 'interclasarea a doi vectori ordonați;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Doar valorile impare',
      enunt: 'Copiază în vectorul `x` valorile impare din `a`, în aceeași ordine, și setează `nx` la numărul lor.',
      variabile: [{ nume: 'a', tip: 'int a[100]', rol: 'vectorul, deja citit' }, { nume: 'na', tip: 'int', rol: 'numărul de elemente din `a`' },
        { nume: 'x', tip: 'int x[100]', rol: 'vectorul pe care îl construiești' }, { nume: 'nx', tip: 'int', rol: 'câte elemente are `x`; pornește de la 0' }],
      iesire: '**Nu afișa nimic.** Completează `x` și `nx`; `main`-ul ascuns afișează `impare:` și vectorul.',
      indiciu: 'Pentru numere negative, `a[i] % 2` poate fi `-1`, deci condiția corectă este `a[i] % 2 != 0`.',
      decl: 'int a[100], na, x[100], nx = 0;', read: readVector('a', 'na'), after: printVector('impare', 'x', 'nx'),
      solutie: solImpare,
      teste: [{ input: inp(6, [-3, 0, 1, 4, 7, 8]) }, { input: inp(2, [2, 4]) }, { input: inp(3, [1, 3, 5]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Interclasarea',
      enunt: 'Vectorii `a` și `b` sunt ordonați crescător. Construiește în `c` vectorul ordonat crescător care conține toate elementele lor (interclasare) și setează `nc`.',
      variabile: [{ nume: 'a', tip: 'int a[100]', rol: 'primul vector, ordonat crescător' }, { nume: 'na', tip: 'int', rol: 'numărul de elemente din `a` (poate fi 0)' },
        { nume: 'b', tip: 'int b[100]', rol: 'al doilea vector, ordonat crescător' }, { nume: 'nb', tip: 'int', rol: 'numărul de elemente din `b` (poate fi 0)' },
        { nume: 'c', tip: 'int c[200]', rol: 'vectorul rezultat' }, { nume: 'nc', tip: 'int', rol: 'câte elemente are `c`; pornește de la 0' }],
      iesire: '**Nu afișa nimic.** Completează `c` și `nc`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      indiciu: 'Doi indici, `i` în `a` și `j` în `b`. Cât timp ambii vectori mai au elemente, copiezi în `c` pe cel mai mic dintre `a[i]` și `b[j]`. La final copiezi ce a rămas din vectorul care nu s-a terminat. Nu sorta la final!',
      decl: 'int a[100], na, b[100], nb, c[200], nc = 0;', read: readAB, after: printVector('rezultat', 'c', 'nc'),
      solutie: solMerge,
      teste: [{ input: inp(3, [1, 4, 9], 4, [2, 3, 10, 12]) }, { input: inp(0, '', 2, [5, 6]) }, { input: inp(3, [1, 1, 1], 2, [1, 2]), ascuns: true }, { input: inp(2, [-5, 7], 3, [-9, -5, 100]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește doi vectori ordonați crescător. Păstrează din fiecare doar valorile impare și interclasează-le. Afișează `rezultat:` urmat de vectorul obținut.',
      intrare: 'Pe prima linie `na`, pe a doua cele `na` elemente; pe a treia `nb`, pe a patra cele `nb` elemente (ambii vectori ordonați crescător).',
      iesire: 'Linia `rezultat: …` (doar eticheta, dacă nu există valori impare).',
      indiciu: 'Aplici codul de la a) de două ori (pentru `a` → `x` și pentru `b` → `y`), apoi interclasezi `x` cu `y`, ca la b).',
      cod_initial: schelet('int a[100], na, b[100], nb, x[100], nx = 0, y[100], ny = 0, c[200], nc = 0;',
        ['// citește a și b', '// păstrează în x valorile impare din a și în y pe cele din b (codul de la a):', 't1',
          '// interclasează x cu y în c (codul de la b lucrează cu a și b: adaptează-l):', 't2', '// afișează rezultatul']),
      main: c`int a[100], na, b[100], nb, x[100], nx = 0, y[100], ny = 0, c[200], nc = 0;
${readAB}
for (int i = 0; i < na; i++)
    if (a[i] % 2 != 0)
        x[nx++] = a[i];
for (int i = 0; i < nb; i++)
    if (b[i] % 2 != 0)
        y[ny++] = b[i];
int i = 0, j = 0;
while (i < nx && j < ny) {
    if (x[i] <= y[j])
        c[nc++] = x[i++];
    else
        c[nc++] = y[j++];
}
while (i < nx)
    c[nc++] = x[i++];
while (j < ny)
    c[nc++] = y[j++];
${printVector('rezultat', 'c', 'nc')}`,
      teste: [{ input: inp(5, [1, 2, 5, 8, 9], 4, [3, 4, 5, 11]) }, { input: inp(2, [2, 4], 1, [6]) }, { input: inp(4, [-7, -3, 0, 15], 3, [-5, 1, 2]), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const solBule = c`int schimbat;
do {
    schimbat = 0;
    for (int i = 0; i < n - 1; i++)
        if (v[i] < v[i + 1]) {
            int aux = v[i];
            v[i] = v[i + 1];
            v[i + 1] = aux;
            schimbat = 1;
        }
} while (schimbat);
`;
const solSelectie = c`for (int i = 0; i < n - 1; i++) {
    int k = i;
    for (int j = i + 1; j < n; j++)
        if (v[j] > v[k])
            k = j;
    int aux = v[i];
    v[i] = v[k];
    v[k] = aux;
}
`;
const p5 = prob({
  id: 'ordonare-doua-metode',
  titlu: 'Ordonarea descrescătoare prin două metode',
  sursa: 'Setul 4, problema 5',
  recomandat: true,
  enunt: 'Se citește un vector `v` cu `n` numere întregi. Se cere ordonarea lui descrescătoare prin cel puțin două metode:',
  cerinte: ['metoda bulelor;', 'sortarea prin selecție;', 'programul complet, care le folosește pe amândouă.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Metoda bulelor',
      enunt: 'Ordonează descrescător vectorul `v` prin **metoda bulelor**, în varianta optimizată: repeți trecerile prin vector (`do … while`) până la o trecere fără nicio interschimbare.',
      variabile: VM,
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      indiciu: 'O variabilă `schimbat` pusă pe 0 la începutul fiecărei treceri și pe 1 la fiecare interschimbare. Pentru ordine descrescătoare interschimbi când `v[i] < v[i + 1]`. Vezi recapitularea.',
      decl: decV, read: readVector(), after: printV(),
      solutie: solBule,
      teste: [{ input: inp(6, [3, 9, -1, 9, 0, 4]) }, { input: inp(1, [5]) }, { input: inp(5, [1, 2, 3, 4, 5]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Sortarea prin selecție',
      enunt: 'Ordonează descrescător vectorul `v` prin **selecție**: pentru fiecare poziție `i`, cauți cel mai mare element dintre `v[i]`, …, `v[n-1]` și îl interschimbi cu `v[i]`.',
      variabile: VM,
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      indiciu: 'În bucla interioară ții minte doar **poziția** `k` a maximului, iar interschimbarea o faci o singură dată, după bucla interioară.',
      decl: decV, read: readVector(), after: printV(),
      solutie: solSelectie,
      teste: [{ input: inp(6, [3, 9, -1, 9, 0, 4]) }, { input: inp(2, [1, 2]) }, { input: inp(5, [5, 4, 3, 2, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește vectorul. Ordonează-l descrescător prin metoda bulelor și afișează `bule:` urmat de vector. Apoi ordonează **vectorul inițial** prin selecție și afișează `selectie:` urmat de vector.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere.',
      iesire: 'Liniile `bule: …` și `selectie: …` (cu același conținut).',
      indiciu: 'Fă o copie `w` a vectorului imediat după citire; înainte de a doua sortare, copiază `w` înapoi în `v`.',
      cod_initial: schelet('int v[100], w[100], n;', ['// citește n și v, apoi copiază v în w', 't1', '// afișează "bule:" și v, apoi copiază w înapoi în v', 't2', '// afișează "selectie:" și v']),
      main: c`int v[100], w[100], n;
${readVector()}
for (int i = 0; i < n; i++)
    w[i] = v[i];
${solBule}${printVector('bule')}
for (int i = 0; i < n; i++)
    v[i] = w[i];
${solSelectie}${printVector('selectie')}`,
      teste: [{ input: inp(6, [3, 9, -1, 9, 0, 4]) }, { input: inp(3, [-5, -6, -4]) }, { input: inp(1, [0]), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const solMinMax = c`minim = maxim = a[0][0];
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        if (a[i][j] < minim)
            minim = a[i][j];
        if (a[i][j] > maxim)
            maxim = a[i][j];
    }
`;
const solDiagMax = c`for (int i = 0; i < n; i++)
    a[i][i] = maxim;
`;
const solSubSec = c`for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        if (i + j > n - 1)
            a[i][j] = minim;
`;
const SQ = [
  { nume: 'a', tip: 'int a[10][10]', rol: 'matricea pătratică, deja citită' },
  { nume: 'n', tip: 'int', rol: 'numărul de linii = numărul de coloane, `1 ≤ n ≤ 10`' },
];
const readSqMinMax = readSquare() + '\n' + solMinMax.trimEnd();
const sq3 = inp(3, [4, 9, 2], [3, 5, 7], [8, 1, 6]);
const sq4 = inp(4, [1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]);
const p6 = prob({
  id: 'minim-maxim-matrice',
  titlu: 'Minimul și maximul unei matrice pătratice',
  sursa: 'Setul 4, problema 6',
  recomandat: false,
  enunt: 'Se citește o matrice pătratică `a[n][n]`. Se cere:',
  cerinte: [
    'valoarea minimă și valoarea maximă din matrice;',
    'înlocuirea elementelor de pe diagonala principală cu valoarea maximă;',
    'înlocuirea elementelor de sub diagonala secundară cu valoarea minimă;',
    'programul complet.',
  ],
  taskuri: [
    frag({
      id: 't1', titlu: 'Minimul și maximul',
      enunt: 'Pune în `minim` și `maxim` cea mai mică și cea mai mare valoare din matrice.',
      variabile: [...SQ, { nume: 'minim', tip: 'int', rol: 'rezultat' }, { nume: 'maxim', tip: 'int', rol: 'rezultat' }],
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează cele două valori.',
      indiciu: 'Pornești ambele variabile de la `a[0][0]` și parcurgi toată matricea.',
      decl: 'int a[10][10], n, minim, maxim;', read: readSquare(), after: 'printf("minim = %d, maxim = %d\\n", minim, maxim);',
      solutie: solMinMax,
      teste: [{ input: sq3 }, { input: inp(1, [-4]) }, { input: sq4, ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Diagonala principală ← maximul',
      enunt: 'Înlocuiește elementele de pe diagonala principală cu valoarea `maxim` (deja calculată).',
      variabile: [{ ...SQ[0], rol: 'matricea; o modifici' }, SQ[1], { nume: 'maxim', tip: 'int', rol: 'valoarea maximă (deja calculată)' }],
      iesire: '**Nu afișa nimic.** Modifică `a`; `main`-ul ascuns o afișează.',
      indiciu: 'Pe diagonala principală `i == j`, deci o singură buclă: `a[i][i] = maxim;`.',
      decl: 'int a[10][10], n, minim, maxim;', read: readSqMinMax, after: printMatrix('a', 'n', 'n'),
      solutie: solDiagMax,
      teste: [{ input: sq3 }, { input: inp(1, [-4]) }, { input: sq4, ascuns: true }],
    }),
    frag({
      id: 't3', titlu: 'Sub diagonala secundară ← minimul',
      enunt: 'Înlocuiește elementele aflate **strict sub** diagonala secundară cu valoarea `minim` (deja calculată).',
      variabile: [{ ...SQ[0], rol: 'matricea; o modifici' }, SQ[1], { nume: 'minim', tip: 'int', rol: 'valoarea minimă (deja calculată)' }],
      iesire: '**Nu afișa nimic.** Modifică `a`; `main`-ul ascuns o afișează.',
      indiciu: 'Pe diagonala secundară `i + j == n - 1`; sub ea, `i + j > n - 1`.',
      decl: 'int a[10][10], n, minim, maxim;', read: readSqMinMax, after: printMatrix('a', 'n', 'n'),
      solutie: solSubSec,
      teste: [{ input: sq3 }, { input: inp(1, [-4]) }, { input: sq4, ascuns: true }],
    }),
    prog({
      enunt: 'Citește matricea. Afișează `minim: …` și `maxim: …`, apoi linia `b):` și matricea de la punctul b), apoi linia `c):` și matricea obținută aplicând punctul c) **matricei inițiale**.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 10`), apoi `n` linii cu câte `n` numere.',
      iesire: 'Liniile `minim:`, `maxim:`, `b):`, matricea, `c):`, matricea.',
      indiciu: 'Punctul b) modifică matricea, deci fă o copie `b` imediat după citire și refă `a` din ea înainte de punctul c).',
      cod_initial: schelet('int a[10][10], b[10][10], n, minim, maxim;', ['// citește n și a, apoi copiază a în b', 't1', '// afișează minim și maxim', 't2', '// afișează "b):" și matricea, apoi copiază b înapoi în a', 't3', '// afișează "c):" și matricea']),
      main: c`int a[10][10], b[10][10], n, minim, maxim;
${readSquare()}
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        b[i][j] = a[i][j];
${solMinMax}printf("minim: %d\nmaxim: %d\n", minim, maxim);
${solDiagMax}printf("b):\n");
${printMatrix('a', 'n', 'n')}
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        a[i][j] = b[i][j];
${solSubSec}printf("c):\n");
${printMatrix('a', 'n', 'n')}`,
      teste: [{ input: sq3 }, { input: inp(2, [5, -1], [0, 3]) }, { input: sq4, ascuns: true }, { input: inp(1, [7]), ascuns: true }],
    }),
  ],
});

// ================================================================ 7
const solPareVec = c`for (int i = 0; i < n - 1; i++) {
    if (v[i] % 2 != 0)
        continue;
    for (int j = i + 1; j < n; j++)
        if (v[j] % 2 == 0 && v[i] > v[j]) {
            int aux = v[i];
            v[i] = v[j];
            v[j] = aux;
        }
}
`;
const solPareMat = c`for (int l = 0; l < m; l += 2)
    for (int i = 0; i < n - 1; i++) {
        if (a[l][i] % 2 != 0)
            continue;
        for (int j = i + 1; j < n; j++)
            if (a[l][j] % 2 == 0 && a[l][i] > a[l][j]) {
                int aux = a[l][i];
                a[l][i] = a[l][j];
                a[l][j] = aux;
            }
    }
`;
const M = [
  { nume: 'a', tip: 'int a[10][10]', rol: 'matricea, deja citită; o modifici' },
  { nume: 'm', tip: 'int', rol: 'numărul de linii, `1 ≤ m ≤ 10`' },
  { nume: 'n', tip: 'int', rol: 'numărul de coloane, `1 ≤ n ≤ 10`' },
];
const mat7 = inp([4, 5], [8, 3, 2, 7, 4], [6, 1, 4, 9, 2], [10, 5, 4, 8, 6], [3, 2, 1, 0, 9]);
const p7 = prob({
  id: 'pare-pe-linii-pare',
  titlu: 'Elementele pare de pe liniile cu număr par',
  sursa: 'Setul 4, problema 7',
  recomandat: true,
  enunt: 'Se citește o matrice cu `m` linii și `n` coloane, cu elemente întregi. Se cere ordonarea crescătoare a elementelor pare de pe liniile cu număr par (`0, 2, 4, …`): elementele pare își schimbă locurile între ele, iar cele impare rămân pe loc.',
  cerinte: ['ordonarea elementelor pare ale unui vector;', 'aceeași operație pe liniile cu număr par ale matricei;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Elementele pare ale unui vector',
      enunt: 'Ordonează crescător **doar elementele pare** ale lui `v`: ele se rearanjează pe pozițiile pe care se află elemente pare, iar elementele impare rămân pe pozițiile lor.',
      variabile: VM,
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      exemplu: 'Pentru `v = 8 3 2 7 4`, elementele pare `8 2 4` devin `2 4 8` pe pozițiile 0, 2, 4, deci se afișează:\n{{iesire}}',
      indiciu: 'Sortare prin interschimbare, dar compari doar perechi în care **ambele** elemente sunt pare (sari peste `i` sau `j` când elementul e impar).',
      decl: decV, read: readVector(), after: printV(),
      solutie: solPareVec,
      teste: [{ input: inp(5, [8, 3, 2, 7, 4]) }, { input: inp(3, [1, 3, 5]) }, { input: inp(6, [10, -2, 7, 0, 4, 9]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Pe liniile cu număr par ale matricei',
      enunt: 'Aplică operația de la punctul a) pe fiecare linie cu număr par (`0, 2, 4, …`) a matricei `a`.',
      variabile: M,
      iesire: '**Nu afișa nimic.** Modifică `a`; `main`-ul ascuns afișează matricea.',
      indiciu: 'O buclă exterioară `for (int l = 0; l < m; l += 2)`, iar în interior codul de la a), în care `v[i]` devine `a[l][i]`.',
      decl: 'int a[10][10], m, n;', read: readMatrix(), after: printMatrix(),
      solutie: solPareMat,
      teste: [{ input: mat7 }, { input: inp([1, 4], [6, 4, 2, 0]) }, { input: inp([3, 3], [2, 1, 0], [8, 6, 4], [5, 4, 3]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește matricea, ordonează crescător elementele pare de pe liniile cu număr par și afișează matricea rezultată.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea, câte o linie pe rând, cu elementele separate prin spații.',
      indiciu: 'Ai deja prelucrarea de la b); mai trebuie citirea și afișarea.',
      cod_initial: schelet('int a[10][10], m, n;', ['// citește m, n și matricea', 't2', '// afișează matricea']),
      main: c`int a[10][10], m, n;
${readMatrix()}
${solPareMat}${printMatrix()}`,
      teste: [{ input: mat7 }, { input: inp([2, 2], [4, 2], [9, 8]) }, { input: inp([3, 3], [2, 1, 0], [8, 6, 4], [5, 4, 3]), ascuns: true }],
    }),
  ],
});

// ================================================================ 8*
const solPminPmax = c`pmin = pmax = 0;
for (int i = 1; i < n; i++) {
    if (v[i] < v[pmin])
        pmin = i;
    if (v[i] > v[pmax])
        pmax = i;
}
`;
const solPortiune = c`for (int i = st; i < dr; i++)
    for (int j = i + 1; j <= dr; j++)
        if (v[i] > v[j]) {
            int aux = v[i];
            v[i] = v[j];
            v[j] = aux;
        }
`;
const p8 = prob({
  id: 'intre-minim-si-maxim',
  titlu: 'Ordonarea între minim și maxim',
  sursa: 'Setul 4, problema 8*',
  recomandat: false,
  greu: true,
  enunt: 'Se citește un vector `v` cu `n` numere întregi. Se cere ordonarea crescătoare a elementelor aflate între poziția elementului minim și poziția elementului maxim. Dacă minimul și maximul ocupă poziții consecutive, se afișează mesajul `Nu se poate ordona`.',
  cerinte: ['pozițiile minimului și maximului;', 'ordonarea elementelor dintre două poziții date;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Pozițiile minimului și maximului',
      enunt: 'Pune în `pmin` și `pmax` pozițiile **primei** apariții a minimului, respectiv a maximului.',
      variabile: [...V, { nume: 'pmin', tip: 'int', rol: 'rezultat' }, { nume: 'pmax', tip: 'int', rol: 'rezultat' }],
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează cele două poziții.',
      indiciu: 'Ține minte direct pozițiile: compari `v[i]` cu `v[pmin]`, strict, ca să rămână prima apariție.',
      decl: 'int v[100], n, pmin = -1, pmax = -1;', read: readVector(), after: 'printf("pmin = %d, pmax = %d\\n", pmin, pmax);',
      solutie: solPminPmax,
      teste: [{ input: inp(7, [5, 9, 3, 1, 8, 2, 4]) }, { input: inp(3, [2, 2, 2]) }, { input: inp(5, [1, 7, 1, 7, 0]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Ordonarea unei porțiuni',
      enunt: 'Ordonează crescător doar elementele `v[st]`, `v[st + 1]`, …, `v[dr]` (inclusiv capetele); restul vectorului rămâne neschimbat.',
      variabile: [...VM, { nume: 'st', tip: 'int', rol: 'poziția de început' }, { nume: 'dr', tip: 'int', rol: 'poziția de sfârșit, `st ≤ dr < n`' }],
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      indiciu: 'Orice sortare, cu indicii limitați la intervalul `st` … `dr` în loc de `0` … `n - 1`.',
      decl: 'int v[100], n, st, dr;', read: readVector() + '\nscanf("%d%d", &st, &dr);', after: printV(),
      solutie: solPortiune,
      teste: [{ input: inp(7, [5, 9, 3, 1, 8, 2, 4], [2, 5]) }, { input: inp(3, [3, 2, 1], [1, 1]) }, { input: inp(5, [5, 4, 3, 2, 1], [0, 4]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește vectorul. Ordonează crescător elementele aflate **strict între** pozițiile minimului și maximului (prima apariție a fiecăruia) și afișează `rezultat:` urmat de vector. Dacă între ele nu e niciun element (poziții consecutive sau aceeași poziție), afișează `Nu se poate ordona`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere.',
      iesire: 'Linia `rezultat: …` sau mesajul `Nu se poate ordona`.',
      indiciu: 'Minimul poate fi și după maxim. Fie `st` cea mai mică și `dr` cea mai mare dintre cele două poziții: ordonezi de la `st + 1` la `dr - 1`, dacă `dr - st > 1`.',
      cod_initial: schelet('int v[100], n, pmin, pmax, st, dr;', ['// citește n și v', 't1', '// calculează st și dr; dacă nu e nimic între ele, afișează mesajul', 't2', '// afișează rezultatul']),
      main: c`int v[100], n, pmin, pmax;
${readVector()}
${solPminPmax}int st = pmin < pmax ? pmin : pmax;
int dr = pmin < pmax ? pmax : pmin;
if (dr - st <= 1) {
    printf("Nu se poate ordona\n");
} else {
    st++;
    dr--;
    for (int i = st; i < dr; i++)
        for (int j = i + 1; j <= dr; j++)
            if (v[i] > v[j]) {
                int aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
    ${printVector('rezultat').split('\n').join('\n    ')}
}`,
      teste: [{ input: inp(8, [3, 9, 7, 2, 8, 5, 1, 4]) }, { input: inp(4, [3, 1, 9, 2]) }, { input: inp(6, [9, 4, 6, 5, 2, 0]), ascuns: true }, { input: inp(7, [5, 9, 3, 1, 8, 2, 4]), ascuns: true }, { input: inp(1, [4]), ascuns: true }],
    }),
  ],
});

// ================================================================ 9
const solInsert = c`int i = n - 1;
while (i >= 0 && v[i] > x) {
    v[i + 1] = v[i];
    i--;
}
v[i + 1] = x;
n++;
`;
const solCitOrd = c`ordonat = 1;
for (int i = 0; i < n; i++) {
    scanf("%d", &v[i]);
    if (i > 0 && v[i] < v[i - 1]) {
        ordonat = 0;
        break;
    }
}
`;
const p9 = prob({
  id: 'inserare-in-vector-ordonat',
  titlu: 'Citire ordonată și inserare',
  sursa: 'Setul 4, problema 9',
  recomandat: true,
  enunt: 'Se citește un vector astfel încât valorile să fie ordonate crescător; condiția se verifică pe măsură ce valorile sunt citite, nu după citirea întregului vector. Dacă vectorul a fost citit corect, se citește o valoare `x` și se inserează în vector astfel încât acesta să rămână ordonat (nu se acceptă adăugare urmată de ordonare). Pașii:',
  cerinte: ['inserarea unei valori într-un vector ordonat;', 'citirea cu verificarea ordinii;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Inserarea unei valori',
      enunt: 'Vectorul `v` e ordonat crescător. Inserează valoarea `x` astfel încât vectorul să rămână ordonat, și crește `n` cu 1. **Nu** adăuga la sfârșit și apoi sorta.',
      variabile: [{ ...V[0], rol: 'vectorul ordonat crescător (are loc pentru încă un element)' }, { ...V[1], rol: 'numărul de elemente; crește cu 1' }, { nume: 'x', tip: 'int', rol: 'valoarea inserată' }],
      iesire: '**Nu afișa nimic.** Modifică `v` și `n`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      indiciu: 'Pornești de la ultimul element și, cât timp e mai mare decât `x`, îl muți o poziție la dreapta. Pui `x` în locul rămas liber. Vezi recapitularea.',
      decl: 'int v[101], n, x;', read: readVector() + '\nscanf("%d", &x);', after: printV(),
      solutie: solInsert,
      teste: [{ input: inp(5, [1, 3, 5, 7, 9], 6) }, { input: inp(3, [2, 4, 6], 1) }, { input: inp(3, [2, 4, 6], 10), ascuns: true }, { input: inp(4, [1, 2, 2, 3], 2), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Citirea cu verificare',
      enunt: '`n` a fost deja citit. Citește pe rând cele `n` valori în `v`. Imediat ce citești o valoare mai mică decât cea dinaintea ei, pune `ordonat = 0` și **oprește citirea**. Dacă toate valorile sunt în ordine (egalitatea e permisă), `ordonat` trebuie să fie `1`.',
      variabile: [{ nume: 'v', tip: 'int v[101]', rol: 'vectorul în care citești' }, { nume: 'n', tip: 'int', rol: 'câte valori ar trebui citite (deja citit)' }, { nume: 'ordonat', tip: 'int', rol: 'rezultatul: `1` sau `0`' }],
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează `ordonat = …`.',
      indiciu: 'În bucla de citire, după `scanf`, compari `v[i]` cu `v[i - 1]` (doar pentru `i > 0`) și ieși cu `break` dacă ordinea e încălcată.',
      decl: 'int v[101], n, ordonat = -1;', read: 'scanf("%d", &n);', after: 'printf("ordonat = %d\\n", ordonat);',
      solutie: solCitOrd,
      teste: [{ input: inp(4, [1, 3, 3, 8]) }, { input: inp(5, [2, 5, 4, 6, 7]) }, { input: inp(1, [9]), ascuns: true }, { input: inp(3, [3, 2, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și valorile, verificând ordinea pe măsură ce le citești. Dacă o valoare e mai mică decât cea dinaintea ei, afișează `valorile nu sunt in ordine crescatoare` și oprește programul. Altfel citește `x`, inserează-l păstrând ordinea și afișează `rezultat:` urmat de vector.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` valori, pe a treia `x` (doar dacă valorile sunt ordonate).',
      iesire: 'Mesajul de eroare sau linia `rezultat: …`.',
      indiciu: 'După punctul b), dacă `ordonat` e 0, afișezi mesajul și ieși din program cu `return 0;`.',
      cod_initial: schelet('int v[101], n, x, ordonat;', ['// citește n', 't2', '// dacă vectorul nu e ordonat, afișează mesajul și oprește programul (return 0;)', '// citește x', 't1', '// afișează "rezultat:" și vectorul']),
      main: c`int v[101], n, x, ordonat;
scanf("%d", &n);
${solCitOrd}if (!ordonat) {
    printf("valorile nu sunt in ordine crescatoare\n");
    return 0;
}
scanf("%d", &x);
${solInsert}${printV()}`,
      teste: [{ input: inp(5, [1, 3, 5, 7, 9], 6) }, { input: inp(4, [1, 3, 2, 4]) }, { input: inp(2, [5, 5], 5), ascuns: true }, { input: inp(3, [-4, 0, 4], -9), ascuns: true }],
    }),
  ],
});

// ================================================================ 10
const solPozOk = c`ok = 1;
for (int i = 0; i < p; i++)
    if (poz[i] < 0 || poz[i] >= n)
        ok = 0;
`;
const solValori = c`printf("valori:");
for (int i = 0; i < p; i++)
    printf(" %d", v[poz[i]]);
printf("\n");
`;
const readVP = `${readVector()}\n${readVector('poz', 'p')}`;
const VP = [...V, { nume: 'poz', tip: 'int poz[100]', rol: 'vectorul de poziții, deja citit' }, { nume: 'p', tip: 'int', rol: 'numărul de poziții' }];
const ex10 = [6, [-4, 23, 15, 7, -20, 33], 4, [2, 0, 5, 1]];
const p10 = prob({
  id: 'valori-de-pe-pozitii',
  titlu: 'Valorile de pe pozițiile date',
  sursa: 'Setul 4, problema 10',
  recomandat: true,
  enunt: 'Se citesc doi vectori cu numere întregi: `v`, cu `n` componente, și `poz`, cu `p` componente. Se cere afișarea valorilor din `v` aflate pe pozițiile date de `poz`. De exemplu, pentru `v = -4 23 15 7 -20 33` și `poz = 2 0 5 1` se afișează `15 -4 33 23`. Pozițiile trebuie să fie valide (între `0` și `n - 1`).',
  cerinte: ['verificarea pozițiilor;', 'afișarea valorilor de pe pozițiile date;', 'programul complet.'],
  taskuri: [
    frag({
      id: 't1', titlu: 'Verificarea pozițiilor',
      enunt: 'Setează `ok` la `1` dacă toate valorile din `poz` sunt poziții valide în `v` (adică `0 ≤ poz[i] ≤ n - 1`), și la `0` altfel.',
      variabile: [...VP, { nume: 'ok', tip: 'int', rol: 'rezultatul: `1` sau `0`' }],
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează `ok = …`.',
      indiciu: 'Pornești cu `ok = 1` și îl faci 0 la prima poziție negativă sau mai mare decât `n - 1`.',
      decl: 'int v[100], n, poz[100], p, ok = -1;', read: readVP, after: 'printf("ok = %d\\n", ok);',
      solutie: solPozOk,
      teste: [{ input: inp(...ex10) }, { input: inp(3, [1, 2, 3], 2, [0, 3]) }, { input: inp(3, [1, 2, 3], 1, [-1]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Afișarea valorilor',
      enunt: 'Toate pozițiile sunt valide. Afișează pe o linie `valori:` urmat de `v[poz[0]]`, `v[poz[1]]`, …, fiecare precedat de un spațiu.',
      variabile: VP,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      indiciu: 'Un indice poate fi el însuși un element de vector: `v[poz[i]]`.',
      decl: 'int v[100], n, poz[100], p;', read: readVP,
      solutie: solValori,
      teste: [{ input: inp(...ex10) }, { input: inp(1, [7], 3, [0, 0, 0]) }, { input: inp(4, [1, 2, 3, 4], 4, [3, 2, 1, 0]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește cei doi vectori. Dacă toate pozițiile sunt valide, afișează linia `valori: …`; altfel afișează `pozitii invalide`.',
      intrare: 'Pe prima linie `n`, pe a doua cele `n` elemente ale lui `v`; pe a treia `p`, pe a patra cele `p` poziții.',
      iesire: 'Linia `valori: …` sau mesajul `pozitii invalide`.',
      indiciu: 'Codul de la a) decide dacă rulezi codul de la b).',
      cod_initial: schelet('int v[100], n, poz[100], p, ok;', ['// citește v și poz', 't1', '// dacă pozițiile nu sunt valide, afișează mesajul; altfel afișează valorile:', 't2']),
      main: c`int v[100], n, poz[100], p, ok;
${readVP}
${solPozOk}if (!ok) {
    printf("pozitii invalide\n");
} else {
    ${solValori.trimEnd().split('\n').join('\n    ')}
}`,
      teste: [{ input: inp(...ex10) }, { input: inp(3, [1, 2, 3], 2, [0, 3]) }, { input: inp(2, [9, 8], 3, [1, 1, 0]), ascuns: true }],
    }),
  ],
});

// ================================================================ 11
const solLiniiCresc = c`for (int l = 0; l < m; l++)
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (a[l][i] > a[l][j]) {
                int aux = a[l][i];
                a[l][i] = a[l][j];
                a[l][j] = aux;
            }
`;
const solColCresc = c`for (int k = 0; k < n; k++)
    for (int i = 0; i < m - 1; i++)
        for (int j = i + 1; j < m; j++)
            if (a[i][k] > a[j][k]) {
                int aux = a[i][k];
                a[i][k] = a[j][k];
                a[j][k] = aux;
            }
`;
const solPermCol = c`for (int i = 0; i < n - 1; i++)
    for (int j = i + 1; j < n; j++)
        if (a[0][i] > a[0][j])
            for (int l = 0; l < m; l++) {
                int aux = a[l][i];
                a[l][i] = a[l][j];
                a[l][j] = aux;
            }
`;
const mat11 = inp([3, 4], [7, 2, 9, 4], [1, 8, 3, 6], [5, 0, 2, 11]);
const p11 = prob({
  id: 'ordonare-in-matrice',
  titlu: 'Ordonarea liniilor și coloanelor unei matrice',
  sursa: 'Setul 4, problema 11',
  recomandat: false,
  enunt: 'Exersarea metodelor de ordonare pe o matrice cu `m` linii și `n` coloane:',
  cerinte: [
    'ordonarea crescătoare a fiecărei linii;',
    'ordonarea crescătoare a fiecărei coloane;',
    'permutarea coloanelor astfel încât prima linie să fie ordonată crescător;',
    'programul complet.',
  ],
  taskuri: [
    frag({
      id: 't1', titlu: 'Fiecare linie, crescător',
      enunt: 'Ordonează crescător elementele fiecărei linii a matricei.',
      variabile: M,
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează matricea.',
      indiciu: 'O buclă pe linii (`l`), iar în interior o sortare a elementelor `a[l][0]`, …, `a[l][n-1]`.',
      decl: 'int a[10][10], m, n;', read: readMatrix(), after: printMatrix(),
      solutie: solLiniiCresc,
      teste: [{ input: mat11 }, { input: inp([1, 3], [3, 1, 2]) }, { input: inp([2, 2], [4, 3], [2, 1]), ascuns: true }],
    }),
    frag({
      id: 't2', titlu: 'Fiecare coloană, crescător',
      enunt: 'Ordonează crescător elementele fiecărei coloane a matricei (de sus în jos).',
      variabile: M,
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează matricea.',
      indiciu: 'Acum coloana `k` e fixă, iar indicii sortării merg pe linii: compari `a[i][k]` cu `a[j][k]`.',
      decl: 'int a[10][10], m, n;', read: readMatrix(), after: printMatrix(),
      solutie: solColCresc,
      teste: [{ input: mat11 }, { input: inp([3, 1], [3], [1], [2]) }, { input: inp([2, 2], [4, 3], [2, 1]), ascuns: true }],
    }),
    frag({
      id: 't3', titlu: 'Permutarea coloanelor', greu: true,
      enunt: 'Permută **coloanele întregi** ale matricei astfel încât, la final, prima linie să aibă elementele ordonate crescător. Fiecare coloană își păstrează elementele, doar își schimbă locul.',
      variabile: M,
      iesire: '**Nu afișa nimic.** `main`-ul ascuns afișează matricea.',
      exemplu: 'Pentru matricea\n```\n7 2 9 4\n1 8 3 6\n5 0 2 11\n```\nprima linie ordonată este `2 4 7 9`, deci coloanele ajung în ordinea 1, 3, 0, 2 și se afișează:\n{{iesire}}',
      indiciu: 'Sortezi după valorile din prima linie, dar când trebuie să interschimbi `a[0][i]` cu `a[0][j]`, interschimbi de fapt toate elementele coloanelor `i` și `j` (o buclă pe linii).',
      decl: 'int a[10][10], m, n;', read: readMatrix(), after: printMatrix(),
      solutie: solPermCol,
      teste: [{ input: mat11 }, { input: inp([2, 3], [3, 1, 2], [30, 10, 20]) }, { input: inp([1, 4], [4, 3, 2, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește matricea. Afișează linia `linii:` și matricea cu liniile ordonate, linia `coloane:` și matricea **inițială** cu coloanele ordonate, apoi linia `permutare:` și matricea **inițială** cu coloanele permutate ca la punctul c).',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Cele trei matrice, fiecare precedată de eticheta ei.',
      indiciu: 'Fă o copie `b` după citire și refă `a` din ea înainte de fiecare prelucrare.',
      cod_initial: schelet('int a[10][10], b[10][10], m, n;', ['// citește matricea și copiaz-o în b', 't1', '// afișează "linii:" și a, apoi copiază b înapoi în a', 't2', '// afișează "coloane:" și a, apoi copiază b înapoi în a', 't3', '// afișează "permutare:" și a']),
      main: c`int a[10][10], b[10][10], m, n;
${readMatrix()}
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        b[i][j] = a[i][j];
${solLiniiCresc}printf("linii:\n");
${printMatrix()}
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        a[i][j] = b[i][j];
${solColCresc}printf("coloane:\n");
${printMatrix()}
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        a[i][j] = b[i][j];
${solPermCol}printf("permutare:\n");
${printMatrix()}`,
      teste: [{ input: mat11 }, { input: inp([2, 2], [2, 1], [0, 3]) }, { input: inp([3, 3], [3, 2, 1], [6, 5, 4], [9, 8, 7]), ascuns: true }],
    }),
  ],
});

// ================================================================ Problema 1 – Timpi de alergare
const solSortTimp = c`void sorteaza(int v[], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++)
            if (v[i] > v[i + 1]) {
                int aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                schimbat = 1;
            }
    } while (schimbat);
}
`;
const solClasament = c`void clasament(int timp[], int n, int id)
{
    int copie[20];
    for (int i = 0; i < n; i++)
        copie[i] = timp[i];
    sorteaza(copie, n);
    int t = timp[id - 1], loc = 0;
    while (copie[loc] != t)
        loc++;
    printf("jucatorul %d: locul %d, timp %d\n", id, loc + 1, t);
}
`;
const solAdauga = c`void adauga(int timp[], int *n, int t)
{
    timp[*n] = t;
    (*n)++;
}
`;
const T10 = [58, 61, 55, 61, 70, 55, 63, 59, 55, 66];
const readT = c`int timp[20], n = 10;
for (int i = 0; i < n; i++)
    scanf("%d", &timp[i]);`;
const pTimpi = prob({
  id: 'timpi-de-alergare',
  titlu: 'Timpi de alergare',
  sursa: 'Problema 1 – Timpi de alergare',
  recomandat: true,
  enunt: 'La o probă de alergare participă 10 jucători, identificați prin numerele `1, 2, …, 10`, în ordinea înscrierii. Timpii lor sunt memorați într-un vector inițial neordonat: elementul de pe poziția `i - 1` este timpul jucătorului `i`. Ulterior, la probă se poate înscrie un jucător nou. Ordonarea se face prin **metoda bulelor**, varianta optimizată (`do … while` și o variabilă `schimbat`). Nu se folosesc variabile globale, iar citirea datelor și apelurile de funcții se fac doar în `main`. Se cere:',
  cerinte: [
    'funcția care ordonează crescător un vector (metoda bulelor optimizată);',
    'funcția care afișează poziția în clasament și timpul unui jucător dat;',
    'funcția care adaugă timpul unui jucător nou;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Metoda bulelor',
      enunt: 'Scrie funcția `sorteaza`, care ordonează crescător vectorul prin metoda bulelor, varianta optimizată: trecerile se repetă (`do … while`) până la o trecere fără nicio interschimbare, semnalată de o variabilă `schimbat`.',
      semnatura: 'void sorteaza(int v[], int n)',
      parametri: [{ nume: 'v', tip: 'int v[]', rol: 'vectorul, pe care îl ordonezi' }, { nume: 'n', tip: 'int', rol: 'numărul de elemente' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică vectorul primit.' },
      indiciu: 'Compari `v[i]` cu `v[i + 1]` și le interschimbi dacă `v[i] > v[i + 1]`, punând `schimbat = 1`. Bucla `do … while (schimbat)` se oprește la prima trecere fără interschimbări.',
      solutie: solSortTimp,
      main: c`${readT}
sorteaza(timp, n);
${printVector('sortat', 'timp')}`,
      teste: [{ input: inp(T10) }, { input: inp([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) }, { input: inp([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Clasamentul unui jucător',
      enunt: 'Scrie funcția `clasament`, care afișează `jucatorul id: locul L, timp T` pentru jucătorul `id`.\n\nLocul se află pe o **copie ordonată** a vectorului (vectorul `timp` nu trebuie modificat, ca identificatorii să rămână asociați timpilor). Jucătorii cu același timp au același loc: locul este poziția primei apariții a timpului în copia ordonată, plus 1. De exemplu, dacă 3 jucători au cel mai bun timp, toți sunt pe locul 1, iar următorul timp e pe locul 4.\n\nFuncția `sorteaza` de la punctul a) e deja în editor.',
      semnatura: 'void clasament(int timp[], int n, int id)',
      parametri: [{ nume: 'timp', tip: 'int timp[]', rol: 'timpii, în ordinea înscrierii (nu se modifică)' }, { nume: 'n', tip: 'int', rol: 'numărul de jucători' },
        { nume: 'id', tip: 'int', rol: 'identificatorul jucătorului, `1 ≤ id ≤ n` (timpul lui e `timp[id - 1]`)' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Copiezi vectorul într-un vector local, îl sortezi cu `sorteaza`, apoi cauți prima poziție pe care apare `timp[id - 1]`.',
      cod_initial: '{{cod:t1}}\n\nvoid clasament(int timp[], int n, int id)\n{\n    \n}\n',
      solutie: solSortTimp + '\n' + solClasament,
      main: c`${readT}
int id;
scanf("%d", &id);
clasament(timp, n, id);
${printVector('timpi neschimbati', 'timp')}`,
      teste: [{ input: inp(T10, 4) }, { input: inp(T10, 3) }, { input: inp(T10, 5), ascuns: true }, { input: inp(T10, 8), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Un jucător nou',
      enunt: 'Scrie funcția `adauga`, care adaugă timpul `t` al unui jucător nou după ultimul element existent și crește numărul de jucători. Vectorul **nu** se reordonează.',
      semnatura: 'void adauga(int timp[], int *n, int t)',
      parametri: [{ nume: 'timp', tip: 'int timp[]', rol: 'timpii (are loc pentru încă un element)' }, { nume: 'n', tip: 'int *', rol: 'adresa numărului de jucători; crește cu 1' },
        { nume: 't', tip: 'int', rol: 'timpul jucătorului nou' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică vectorul și `*n`.' },
      indiciu: 'Noul element merge pe poziția `*n`; apoi `(*n)++`.',
      solutie: solAdauga,
      main: c`${readT}
int t;
scanf("%d", &t);
adauga(timp, &n, t);
printf("%d jucatori\n", n);
${printVector('timpi', 'timp')}`,
      teste: [{ input: inp(T10, 57) }, { input: inp(T10, 100) }],
    }),
    prog({
      foloseste: ['t2', 't3'],
      enunt: 'Citește cei 10 timpi, identificatorul `id` al unui jucător și timpul unui jucător nou. Afișează clasamentul jucătorului `id` (punctul b), adaugă jucătorul nou (punctul c), afișează `timpi:` urmat de vectorul cu 11 elemente, apoi clasamentul jucătorului nou (identificatorul 11).',
      intrare: 'Pe prima linie cei 10 timpi (numere naturale), pe a doua `id` (`1 ≤ id ≤ 10`), pe a treia timpul jucătorului nou.',
      iesire: 'Trei linii: clasamentul lui `id`, `timpi: …`, clasamentul jucătorului 11.',
      indiciu: 'Vectorul trebuie declarat în `main` cu loc pentru cel puțin 11 elemente. Fără variabile globale: totul se transmite prin parametri.',
      main: c`int timp[20], n = 10, id, t;
for (int i = 0; i < n; i++)
    scanf("%d", &timp[i]);
scanf("%d%d", &id, &t);
clasament(timp, n, id);
adauga(timp, &n, t);
${printVector('timpi', 'timp')}
clasament(timp, n, 11);`,
      teste: [{ input: inp(T10, 4, 57) }, { input: inp(T10, 3, 50) }, { input: inp(T10, 5, 70), ascuns: true }, { input: inp([60, 60, 60, 60, 60, 60, 60, 60, 60, 60], 10, 61), ascuns: true }],
    }),
  ],
});

export default {
  id: 'cautare-ordonare',
  titlu: 'Căutare și ordonare',
  sursa: 'Setul 4 de laborator',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, pTimpi],
};
