// Capitolul „Tablouri” — Setul 3 de laborator (problemele recomandate: 1, 2, 3, 6, 7, 9).
// Studenții nu au făcut încă funcții, deci taskurile sunt de tip `fragment` (cod scris direct în main).
// În `exemplu`, {{iesire}} se înlocuiește la build cu output-ul primului test vizibil.
import { c, harness, readVector, readSquare, readMatrix, printVector, printMatrix, inp } from './helpers.mjs';

const recapitulare = `
### Tipul tablou (din curs, cap. 5)

Un tablou are un **număr fix** de elemente, toate de **același tip**, memorate în celule de memorie **consecutive**; un element se accesează prin poziția lui (indice).

~~~c
#define N 10
int t[N];                         // dimensiunea: o constantă întreagă
int x[5] = {3, -5, 0, 18, -7};    // declarare cu inițializare
double y[5] = {3.7, -10.25};      // restul elementelor primesc 0
char cuvant[] = {'S', 'a', 'l', 'u', 't'};   // dimensiunea (5) o calculează compilatorul
int k = sizeof(x) / sizeof(x[0]); // numărul de elemente ale tabloului: 5
~~~

- Dimensiunea trebuie să fie cunoscută la compilare: \`int n; int x[n];\` nu e o soluție bună (în standardul vechi nici nu e permisă). Se declară un tablou suficient de mare și se folosesc doar primele \`n\` elemente.
- Un tablou, ca întreg, **nu** se poate atribui (\`a = b\`) și nu se poate compara (\`a == b\`): se lucrează element cu element.
- Un element se folosește ca orice variabilă de tipul respectiv: \`scanf("%d", &v[i])\`, \`suma += v[i]\`.

### Vectori (tablouri unidimensionale)

~~~c
int v[100];   // loc pentru cel mult 100 de elemente
int n;        // câte elemente folosim de fapt
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%d", &v[i]);
~~~

- Indicii încep de la **0**: elementele sunt \`v[0]\`, \`v[1]\`, …, \`v[n-1]\`.
- \`v[n]\` **nu** face parte din vector. Accesul în afara lui nu dă eroare, dar strică alte date.
- Dimensiunea din declarație (\`100\`) e fixă; \`n\` spune câte elemente folosești.

### Afișarea pe o singură linie

~~~c
for (int i = 0; i < n; i++)
    printf("%d ", v[i]);
printf("\\n");
~~~

### Matrice (tablouri bidimensionale)

~~~c
int a[10][10], m, n;   // m linii, n coloane
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        scanf("%d", &a[i][j]);
~~~

- În memorie, elementele unei matrice sunt puse linie după linie (ultimul indice variază cel mai repede).
- Declarare cu inițializare: \`int m[2][4] = {{10, 3, 15, -7}, {4, -3, 2, 62}};\`. Elementele neprecizate primesc 0. Se poate omite **doar prima** dimensiune: \`int c[][3] = {{1, 2, 3}, {4, 5, 6}};\`.

Într-o matrice pătratică \`n × n\`:

- diagonala principală: \`i == j\`
- diagonala secundară: \`i + j == n - 1\`, adică elementul \`a[i][n - 1 - i]\`
- deasupra diagonalei principale: \`i < j\`; sub ea: \`i > j\`
- conturul: \`i == 0 || i == n - 1 || j == 0 || j == n - 1\`

### Tipare care apar des

- **Construirea unui vector nou:** un contor \`k\` pornește de la 0, iar pentru fiecare element bun scrii \`w[k] = v[i]; k++;\` (sau scurt: \`w[k++] = v[i];\`).
- **Eliminarea „pe loc”:** muți elementele pe care le păstrezi spre începutul vectorului, cu un al doilea indice \`k\`, apoi \`n = k;\`.
- **Interschimbarea a două valori:** \`aux = x; x = y; y = aux;\`
- **Conversia în altă bază** (exemplu din curs): cifrele se obțin ca resturi, \`rez[k++] = nr % baza; nr /= baza;\`, și se afișează în ordine inversă.
- **Paritatea:** \`x % 2 == 0\` înseamnă par. Pentru impar scrie \`x % 2 != 0\`, nu \`x % 2 == 1\`: la numere negative \`x % 2\` este \`-1\`.

### Despre teste

Output-ul tău se compară exact cu cel așteptat, așa că respectă formatul din enunț. Spațiile de la sfârșitul liniilor nu contează.
`;

// ---------------------------------------------------------------- Problema 1
const p1 = {
  id: 'prelucrari-vector',
  titlu: 'Prelucrări pe un vector',
  sursa: 'Setul 3, problema 1',
  recomandat: true,
  enunt: 'Se citește un vector `v` cu `n` numere întregi și o valoare `prag`. Se cere:',
  cerinte: [
    'să se afișeze valorile mai mari decât pragul și pozițiile lor;',
    'să se afișeze valorile de pe pozițiile pare;',
    'să se elimine toate valorile 0, fără a folosi un tablou suplimentar;',
    'să se înlocuiască fiecare element cu numărul său de divizori;',
    'programul complet, care reunește punctele a)–d).',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Valorile peste prag',
      enunt: 'Afișează, pe câte o linie, fiecare element al lui `v` care este **strict mai mare** decât `prag`, în forma `v[i] = valoare`, în ordinea din vector.\n\nDacă niciun element nu depășește pragul, afișează `niciun element peste prag`.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit: elementele `v[0]`, …, `v[n-1]`' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'prag', tip: 'int', rol: 'valoarea cu care compari' },
      ],
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru `n = 5`, `v = 4 9 -2 12 9` și `prag = 8` se afișează:\n{{iesire}}',
      indiciu: 'Parcurge vectorul cu `for (int i = 0; i < n; i++)`. Ca să știi la final dacă ai găsit ceva, ține un contor pornit de la 0 și crește-l la fiecare element afișat.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, prag;', read: readVector() + '\nscanf("%d", &prag);' }),
      solutie: c`int gasite = 0;
for (int i = 0; i < n; i++)
    if (v[i] > prag) {
        printf("v[%d] = %d\n", i, v[i]);
        gasite++;
    }
if (gasite == 0)
    printf("niciun element peste prag\n");
`,
      teste: [
        { input: inp(5, [4, 9, -2, 12, 9], 8) },
        { input: inp(3, [1, 2, 3], 10) },
        { input: inp(1, [-5], -6), ascuns: true },
        { input: inp(4, [7, 7, 7, 7], 7), ascuns: true },
        { input: inp(6, [0, -3, 100, 0, 5, 6], 0), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Valorile de pe poziții pare',
      enunt: 'Afișează pe o singură linie textul `pozitii pare:` urmat de elementele aflate pe pozițiile pare `0, 2, 4, …`, fiecare precedat de un spațiu.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
      ],
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru `n = 5` și `v = 4 9 -2 12 9` se afișează:\n{{iesire}}',
      indiciu: 'Nu trebuie să verifici fiecare poziție: pornește de la `i = 0` și crește `i` cu 2 (`i += 2`).',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n;', read: readVector() }),
      solutie: c`printf("pozitii pare:");
for (int i = 0; i < n; i += 2)
    printf(" %d", v[i]);
printf("\n");
`,
      teste: [
        { input: inp(5, [4, 9, -2, 12, 9]) },
        { input: inp(1, [7]) },
        { input: inp(6, [1, 2, 3, 4, 5, 6]), ascuns: true },
        { input: inp(2, [-1, -2]), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Eliminarea zerourilor',
      enunt: 'Elimină din `v` toate valorile `0`, **fără un tablou suplimentar**: mută elementele nenule spre începutul lui `v`, păstrându-le ordinea, și actualizează `n`.\n\nAi grijă la zerourile consecutive.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit; îl modifici' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente; la final trebuie să fie numărul de elemente rămase' },
      ],
      iesire: '**Nu afișa nimic.** Modifică doar `v` și `n`; după codul tău, `main`-ul ascuns afișează `fara zero:` și vectorul.',
      exemplu: 'Pentru `n = 6` și `v = 1 0 0 5 0 3`, la final `n = 3`, `v = 1 5 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Folosește un al doilea indice `k`, pornit de la 0, care arată unde scrii următorul element păstrat: pentru fiecare `v[i] != 0`, scrie `v[k] = v[i]` și crește `k`. La final, `n = k`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n;', read: readVector(), after: printVector('fara zero') }),
      solutie: c`int k = 0;
for (int i = 0; i < n; i++)
    if (v[i] != 0)
        v[k++] = v[i];
n = k;
`,
      teste: [
        { input: inp(6, [1, 0, 0, 5, 0, 3]) },
        { input: inp(3, [0, 0, 0]) },
        { input: inp(4, [1, 2, 3, 4]), ascuns: true },
        { input: inp(7, [0, -1, 0, 0, 2, 0, 0]), ascuns: true },
        { input: inp(1, [0]), ascuns: true },
      ],
    },
    {
      id: 't4', tip: 'fragment', titlu: 'Numărul de divizori',
      enunt: 'Înlocuiește fiecare element `v[i]` cu numărul divizorilor pozitivi ai lui. Pentru numere negative folosește valoarea absolută (`-4` are aceiași divizori ca `4`), iar pentru `0` scrie `0`.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit; îl modifici' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`; elementele au cel mult 5 cifre' },
      ],
      iesire: '**Nu afișa nimic.** Modifică doar `v`; `main`-ul ascuns afișează apoi `divizori:` și vectorul.',
      exemplu: 'Pentru `n = 5` și `v = 1 6 7 12 -4`, vectorul devine `1 4 2 6 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Pentru fiecare element, calculează valoarea absolută `x`, apoi numără valorile `d` de la 1 la `x` pentru care `x % d == 0`. Numără într-o variabilă separată și scrie rezultatul în `v[i]` abia la final, altfel strici valoarea în timp ce o folosești.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n;', read: readVector(), after: printVector('divizori') }),
      solutie: c`for (int i = 0; i < n; i++) {
    int x = v[i] < 0 ? -v[i] : v[i];
    int nr = 0;
    for (int d = 1; d <= x; d++)
        if (x % d == 0)
            nr++;
    v[i] = nr;
}
`,
      teste: [
        { input: inp(5, [1, 6, 7, 12, -4]) },
        { input: inp(3, [0, 1, 100]) },
        { input: inp(4, [-1, 36, 97, 1000]), ascuns: true },
        { input: inp(2, [99991, 65536]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Scrie programul complet, folosind codul de la punctele anterioare (e deja pus în `main`, fiecare în blocul lui).\n\nCitește `n`, cele `n` elemente ale lui `v` și `prag`. Afișează, în ordine:\n\n- valorile peste prag (ca la punctul a);\n- linia `pozitii pare:` (punctul b);\n- linia `fara zero:` urmată de vectorul fără zerouri (punctul c);\n- linia `divizori:` urmată de vectorul **de la punctul c)**, în care fiecare element a fost înlocuit cu numărul său de divizori (punctul d).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente, pe a treia `prag`.',
      iesire: 'Liniile de la punctele a), b), c), d), în această ordine.',
      indiciu: 'Codul de la punctele c) și d) nu afișa nimic, pentru că o făcea `main`-ul ascuns. Acum trebuie să adaugi tu afișarea după fiecare dintre ele.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], n, prag;

    // citește n, cele n elemente ale lui v, apoi prag


    // a) valorile peste prag
    {
        {{cod:t1}}
    }
    // b) valorile de pe poziții pare
    {
        {{cod:t2}}
    }
    // c) eliminarea zerourilor
    {
        {{cod:t3}}
    }
    // afișează "fara zero:" și vectorul


    // d) numărul de divizori
    {
        {{cod:t4}}
    }
    // afișează "divizori:" și vectorul


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], n, prag;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);
    scanf("%d", &prag);

    // a)
    int gasite = 0;
    for (int i = 0; i < n; i++)
        if (v[i] > prag) {
            printf("v[%d] = %d\n", i, v[i]);
            gasite++;
        }
    if (gasite == 0)
        printf("niciun element peste prag\n");

    // b)
    printf("pozitii pare:");
    for (int i = 0; i < n; i += 2)
        printf(" %d", v[i]);
    printf("\n");

    // c)
    int k = 0;
    for (int i = 0; i < n; i++)
        if (v[i] != 0)
            v[k++] = v[i];
    n = k;
    printf("fara zero:");
    for (int i = 0; i < n; i++)
        printf(" %d", v[i]);
    printf("\n");

    // d)
    for (int i = 0; i < n; i++) {
        int x = v[i] < 0 ? -v[i] : v[i];
        int nr = 0;
        for (int d = 1; d <= x; d++)
            if (x % d == 0)
                nr++;
        v[i] = nr;
    }
    printf("divizori:");
    for (int i = 0; i < n; i++)
        printf(" %d", v[i]);
    printf("\n");

    return 0;
}
`,
      teste: [
        { input: inp(7, [4, 0, 9, -2, 0, 12, 9], 8) },
        { input: inp(3, [0, 0, 0], -5) },
        { input: inp(1, [17], 17), ascuns: true },
        { input: inp(8, [-6, 0, 28, 0, 0, 1, 2, 0], 1), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 2
const p2 = {
  id: 'pare-impare',
  titlu: 'Elementele pare și impare',
  sursa: 'Setul 3, problema 2',
  recomandat: true,
  enunt: 'Fiind dat un vector `v` cu `n` numere întregi, construiește și afișează alți doi vectori, cu elementele în ordinea în care apar în `v`:',
  cerinte: [
    'vectorul care conține numai elementele pare;',
    'vectorul care conține numai elementele impare;',
    'programul complet, care afișează cei doi vectori.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Vectorul elementelor pare',
      enunt: 'Copiază în vectorul `par` elementele pare ale lui `v`, în ordinea în care apar, și setează `np` la numărul lor.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente din `v`, `1 ≤ n ≤ 100`' },
        { nume: 'par', tip: 'int par[100]', rol: 'vectorul pe care îl construiești (gol la început)' },
        { nume: 'np', tip: 'int', rol: 'câte elemente are `par`; pornește de la `0`' },
      ],
      iesire: '**Nu afișa nimic.** Completează `par` și `np`; `main`-ul ascuns afișează `pare:` și vectorul.',
      exemplu: 'Pentru `n = 6` și `v = 3 8 -4 7 0 -3`, la final `par = 8 -4 0` și `np = 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Pentru fiecare `v[i]` par (`v[i] % 2 == 0`): `par[np] = v[i]; np++;`',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, par[100], np = 0;', read: readVector(), after: printVector('pare', 'par', 'np') }),
      solutie: c`for (int i = 0; i < n; i++)
    if (v[i] % 2 == 0)
        par[np++] = v[i];
`,
      teste: [
        { input: inp(6, [3, 8, -4, 7, 0, -3]) },
        { input: inp(3, [1, 3, 5]) },
        { input: inp(4, [2, 4, 6, 8]), ascuns: true },
        { input: inp(5, [-10, -9, -8, -7, -6]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Vectorul elementelor impare',
      enunt: 'La fel, pentru elementele impare: copiază-le în `imp` și setează `ni` la numărul lor.\n\nAtenție la numerele **negative**.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente din `v`, `1 ≤ n ≤ 100`' },
        { nume: 'imp', tip: 'int imp[100]', rol: 'vectorul pe care îl construiești' },
        { nume: 'ni', tip: 'int', rol: 'câte elemente are `imp`; pornește de la `0`' },
      ],
      iesire: '**Nu afișa nimic.** Completează `imp` și `ni`; `main`-ul ascuns afișează `impare:` și vectorul.',
      exemplu: 'Pentru `n = 6` și `v = 3 8 -4 7 0 -3`, la final `imp = 3 7 -3` și `ni = 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'În C, `-3 % 2` este `-1`, nu `1`. Deci condiția `v[i] % 2 == 1` ratează numerele impare negative; folosește `v[i] % 2 != 0`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, imp[100], ni = 0;', read: readVector(), after: printVector('impare', 'imp', 'ni') }),
      solutie: c`for (int i = 0; i < n; i++)
    if (v[i] % 2 != 0)
        imp[ni++] = v[i];
`,
      teste: [
        { input: inp(6, [3, 8, -4, 7, 0, -3]) },
        { input: inp(3, [2, 4, 6]) },
        { input: inp(5, [-10, -9, -8, -7, -6]), ascuns: true },
        { input: inp(4, [1, -1, 1, -1]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n` și vectorul `v`, construiește cei doi vectori și afișează-i pe două linii: `pare:` urmat de elementele pare și `impare:` urmat de cele impare, fiecare element precedat de un spațiu. Dacă un vector e gol, linia conține doar eticheta.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Linia `pare: …`, apoi linia `impare: …`.',
      indiciu: 'Afișarea unui vector care poate fi gol: `printf("pare:");`, apoi în buclă `printf(" %d", par[i]);`, apoi `printf("\\n");`. Dacă `np` e 0, bucla nu face nimic.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], n;
    int par[100], np = 0;
    int imp[100], ni = 0;

    // citește n și v


    {
        {{cod:t1}}
    }
    {
        {{cod:t2}}
    }

    // afișează cei doi vectori


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], n;
    int par[100], np = 0;
    int imp[100], ni = 0;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);

    for (int i = 0; i < n; i++) {
        if (v[i] % 2 == 0)
            par[np++] = v[i];
        else
            imp[ni++] = v[i];
    }

    printf("pare:");
    for (int i = 0; i < np; i++)
        printf(" %d", par[i]);
    printf("\n");
    printf("impare:");
    for (int i = 0; i < ni; i++)
        printf(" %d", imp[i]);
    printf("\n");
    return 0;
}
`,
      teste: [
        { input: inp(6, [3, 8, -4, 7, 0, -3]) },
        { input: inp(1, [5]) },
        { input: inp(4, [2, 4, 6, 8]), ascuns: true },
        { input: inp(9, [-1, -2, -3, -4, -5, 10, 11, 12, 13]), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 3
const countHarness = c`for (int i = 0; i < n; i++) {
    cnt[i] = 0;
    for (int j = 0; j < n; j++)
        if (v[j] == v[i])
            cnt[i]++;
}`;

const p3 = {
  id: 'cele-mai-frecvente',
  titlu: 'Valorile cele mai frecvente',
  sursa: 'Setul 3, problema 3',
  recomandat: true,
  enunt: 'Se dă un vector `v` cu `n` numere întregi (pozitive, negative sau zero). Se cer valorile care apar de cele mai multe ori; dacă sunt mai multe, se afișează toate. Pașii:',
  cerinte: [
    'calculează de câte ori apare fiecare element;',
    'află numărul maxim de apariții;',
    'afișează valorile cu acest număr de apariții, fiecare o singură dată;',
    'programul complet.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'De câte ori apare fiecare element',
      enunt: 'Completează vectorul `cnt`, astfel încât `cnt[i]` să fie numărul de apariții ale valorii `v[i]` în tot vectorul `v`.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'cnt', tip: 'int cnt[100]', rol: 'vectorul pe care îl completezi (valorile inițiale sunt oarecare!)' },
      ],
      iesire: '**Nu afișa nimic.** Completează `cnt`; `main`-ul ascuns afișează `aparitii:` și `cnt`.',
      exemplu: 'Pentru `n = 6` și `v = 5 -2 5 0 -2 5`, `cnt = 3 2 3 1 2 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Două bucle una în alta: pentru fiecare `i`, pornești `cnt[i]` de la 0 și îl crești pentru fiecare `j` cu `v[j] == v[i]`.',
      cod_initial: '',
      // cnt is filled with garbage on purpose, so forgetting cnt[i] = 0 is caught
      harness: harness({ decl: 'int v[100], n, cnt[100];', read: readVector() + '\nfor (int i = 0; i < 100; i++)\n    cnt[i] = 7 * i + 3;', after: printVector('aparitii', 'cnt') }),
      solutie: countHarness + '\n',
      teste: [
        { input: inp(6, [5, -2, 5, 0, -2, 5]) },
        { input: inp(1, [42]) },
        { input: inp(5, [0, 0, 0, 0, 0]), ascuns: true },
        { input: inp(7, [1, 2, 3, 4, 3, 2, 1]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Numărul maxim de apariții',
      enunt: 'Vectorul `cnt` este deja calculat (ca la punctul a). Pune în variabila `maxim` cea mai mare valoare din `cnt`.',
      variabile: [
        { nume: 'cnt', tip: 'int cnt[100]', rol: '`cnt[i]` = de câte ori apare `v[i]` în vector (deja calculat)' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'maxim', tip: 'int', rol: 'rezultatul, pe care îl calculezi tu' },
      ],
      iesire: '**Nu afișa nimic.** Setează `maxim`; `main`-ul ascuns afișează `maxim:` și valoarea.',
      exemplu: 'Pentru `cnt = 3 2 3 1 2 3`, `maxim = 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Pornește cu `maxim = cnt[0]`, apoi compară cu fiecare element următor.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, cnt[100], maxim = -1;', read: readVector() + '\n' + countHarness, after: 'printf("maxim: %d\\n", maxim);' }),
      solutie: c`maxim = cnt[0];
for (int i = 1; i < n; i++)
    if (cnt[i] > maxim)
        maxim = cnt[i];
`,
      teste: [
        { input: inp(6, [5, -2, 5, 0, -2, 5]) },
        { input: inp(4, [1, 2, 3, 4]) },
        { input: inp(5, [9, 9, 9, 9, 9]), ascuns: true },
        { input: inp(7, [1, 2, 2, 3, 3, 3, 0]), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Afișarea valorilor',
      enunt: 'Afișează pe o linie textul `valori:` urmat de fiecare valoare cu `maxim` apariții, **o singură dată**, în ordinea primei apariții în `v`. Fiecare valoare e precedată de un spațiu.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente' },
        { nume: 'cnt', tip: 'int cnt[100]', rol: 'de câte ori apare fiecare `v[i]` (deja calculat)' },
        { nume: 'maxim', tip: 'int', rol: 'cel mai mare număr de apariții (deja calculat)' },
      ],
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru `v = 5 -2 5 0 -2 7 -2 5` (unde `5` și `-2` apar de câte 3 ori) se afișează:\n{{iesire}}',
      indiciu: 'O valoare cu `cnt[i] == maxim` apare de mai multe ori în vector. Ca s-o afișezi o singură dată, afișeaz-o doar la prima ei apariție: verifică să nu existe `j < i` cu `v[j] == v[i]`.',
      cod_initial: '',
      harness: harness({
        decl: 'int v[100], n, cnt[100], maxim;',
        read: readVector() + '\n' + countHarness + '\nmaxim = cnt[0];\nfor (int i = 1; i < n; i++)\n    if (cnt[i] > maxim)\n        maxim = cnt[i];',
      }),
      solutie: c`printf("valori:");
for (int i = 0; i < n; i++) {
    if (cnt[i] != maxim)
        continue;
    int primaData = 1;
    for (int j = 0; j < i; j++)
        if (v[j] == v[i])
            primaData = 0;
    if (primaData)
        printf(" %d", v[i]);
}
printf("\n");
`,
      teste: [
        { input: inp(8, [5, -2, 5, 0, -2, 7, -2, 5]) },
        { input: inp(4, [1, 2, 3, 4]) },
        { input: inp(1, [0]), ascuns: true },
        { input: inp(9, [-1, 0, 0, -1, 4, 4, -1, 0, 4]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n` și vectorul `v`. Afișează pe prima linie `maxim:` urmat de numărul maxim de apariții, iar pe a doua linie `valori:` urmat de valorile cu acest număr de apariții, fiecare o singură dată, în ordinea primei apariții.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Linia `maxim: k`, apoi linia `valori: …`.',
      indiciu: 'Pașii 1 și 2 nu afișau nimic; după ei, afișează tu linia `maxim: …`. Pasul 3 afișează deja linia `valori: …`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], n, cnt[100], maxim;

    // citește n și v


    {
        {{cod:t1}}
    }
    {
        {{cod:t2}}
    }
    // afișează "maxim: ..."


    {
        {{cod:t3}}
    }
    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], n, cnt[100], maxim;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);

    for (int i = 0; i < n; i++) {
        cnt[i] = 0;
        for (int j = 0; j < n; j++)
            if (v[j] == v[i])
                cnt[i]++;
    }

    maxim = cnt[0];
    for (int i = 1; i < n; i++)
        if (cnt[i] > maxim)
            maxim = cnt[i];
    printf("maxim: %d\n", maxim);

    printf("valori:");
    for (int i = 0; i < n; i++) {
        if (cnt[i] != maxim)
            continue;
        int primaData = 1;
        for (int j = 0; j < i; j++)
            if (v[j] == v[i])
                primaData = 0;
        if (primaData)
            printf(" %d", v[i]);
    }
    printf("\n");
    return 0;
}
`,
      teste: [
        { input: inp(8, [5, -2, 5, 0, -2, 7, -2, 5]) },
        { input: inp(3, [-7, 0, 7]) },
        { input: inp(6, [0, 0, 1, 1, 0, 1]), ascuns: true },
        { input: inp(10, [3, -3, 3, -3, 2, 2, 2, -3, 3, 1]), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Setul 3, problema 4
const solIdentice = c`identice = 1;
for (int i = 1; i < n; i++)
    if (v[i] != v[0])
        identice = 0;
`;
const solDiferite = c`diferite = 1;
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        if (v[i] == v[j])
            diferite = 0;
`;

const pIdentice = {
  id: 'diferite-identice',
  titlu: 'Toate diferite sau toate identice',
  sursa: 'Setul 3, problema 4',
  recomandat: false,
  enunt: 'Se dă un vector `v` cu `n` numere întregi. Se cere să se afișeze un mesaj care spune dacă valorile sunt „toate diferite” (diferite între ele), „toate identice” sau „oarecare” (altfel). Pașii:',
  cerinte: [
    'verifică dacă toate valorile sunt identice;',
    'verifică dacă toate valorile sunt diferite între ele;',
    'programul complet, care afișează mesajul potrivit.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Toate identice?',
      enunt: 'Setează `identice` la `1` dacă toate elementele lui `v` sunt egale între ele, și la `0` în caz contrar.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'identice', tip: 'int', rol: 'rezultatul: `1` = toate identice, `0` = nu' },
      ],
      iesire: '**Nu afișa nimic.** Setează `identice`; `main`-ul ascuns afișează `identice = …`.',
      exemplu: 'Pentru `v = 4 4 4 4`, toate valorile sunt egale, deci se afișează:\n{{iesire}}',
      indiciu: 'Nu trebuie să compari fiecare pereche: ajunge să compari fiecare element cu primul, `v[0]`. Pornește cu `identice = 1` și pune `0` la prima diferență.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, identice = -1;', read: readVector(), after: 'printf("identice = %d\\n", identice);' }),
      solutie: solIdentice,
      teste: [
        { input: inp(4, [4, 4, 4, 4]) },
        { input: inp(3, [4, 4, 5]) },
        { input: inp(1, [-8]), ascuns: true },
        { input: inp(5, [0, 1, 0, 0, 0]), ascuns: true },
        { input: inp(2, [-3, -3]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Toate diferite?',
      enunt: 'Setează `diferite` la `1` dacă **nicio** valoare nu apare de două ori în `v`, și la `0` în caz contrar.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'diferite', tip: 'int', rol: 'rezultatul: `1` = toate diferite, `0` = nu' },
      ],
      iesire: '**Nu afișa nimic.** Setează `diferite`; `main`-ul ascuns afișează `diferite = …`.',
      exemplu: 'Pentru `v = 3 -1 7 0`, nicio valoare nu se repetă, deci se afișează:\n{{iesire}}',
      indiciu: 'Aici trebuie comparate toate perechile: pentru fiecare `i`, compară `v[i]` cu toate `v[j]` cu `j > i`. Dacă găsești o pereche egală, `diferite = 0`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, diferite = -1;', read: readVector(), after: 'printf("diferite = %d\\n", diferite);' }),
      solutie: solDiferite,
      teste: [
        { input: inp(4, [3, -1, 7, 0]) },
        { input: inp(5, [1, 2, 3, 4, 1]) },
        { input: inp(1, [6]), ascuns: true },
        { input: inp(3, [9, 9, 9]), ascuns: true },
        { input: inp(6, [10, 20, 30, 40, 30, 50]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n` și vectorul `v` și afișează unul dintre mesajele:\n\n- `toate identice`, dacă toate valorile sunt egale;\n- `toate diferite`, dacă nicio valoare nu se repetă;\n- `oarecare`, în celelalte cazuri.\n\nUn vector cu un singur element se consideră `toate identice`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Unul dintre mesajele `toate identice`, `toate diferite`, `oarecare`.',
      indiciu: 'Pentru `n = 1` ambele verificări dau `1`. Ca să afișezi `toate identice`, verifică întâi `identice`, apoi `diferite`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], n, identice, diferite;

    // citește n și v


    {
        {{cod:t1}}
    }
    {
        {{cod:t2}}
    }

    // afișează mesajul


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], n, identice, diferite;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);

` + [solIdentice, solDiferite].map(s => s.trimEnd().split('\n').map(l => '    ' + l).join('\n') + '\n').join('') + c`
    if (identice)
        printf("toate identice\n");
    else if (diferite)
        printf("toate diferite\n");
    else
        printf("oarecare\n");
    return 0;
}
`,
      teste: [
        { input: inp(4, [3, -1, 7, 0]) },
        { input: inp(3, [5, 5, 5]) },
        { input: inp(5, [1, 2, 1, 3, 4]), ascuns: true },
        { input: inp(1, [0]), ascuns: true },
        { input: inp(2, [7, -7]), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 3b (Setul 3, problema 5*)
const exDistincte = [6, [-23, -23, 1000, 3, 1000, -400]];

const pDistincte = {
  id: 'valori-distincte',
  titlu: 'Valorile distincte',
  sursa: 'Setul 3, problema 5*',
  recomandat: false,
  greu: true,
  enunt: 'Se dă un vector `v` cu `n` numere întregi. De exemplu, pentru `v = -23 -23 1000 3 1000 -400`, valorile distincte sunt `-23 1000 3 -400` (4 valori), iar cele care apar o singură dată sunt `3 -400`. Se cere:',
  cerinte: [
    'verificarea faptului că un element a mai apărut înaintea lui în vector;',
    'construirea vectorului cu valorile distincte, în ordinea primei apariții;',
    'variantă: construirea vectorului cu valorile care apar o singură dată;',
    'programul complet, care afișează câte valori distincte sunt, care sunt acestea și care apar o singură dată.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'A mai apărut înainte?',
      enunt: 'Setează `gasit` la `1` dacă valoarea `v[i]` mai apare pe o poziție **înaintea** lui `i` (adică există `j < i` cu `v[j] == v[i]`), și la `0` în caz contrar.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'i', tip: 'int', rol: 'poziția elementului verificat, `0 ≤ i < n`' },
        { nume: 'gasit', tip: 'int', rol: 'rezultatul: `1` = a mai apărut, `0` = e prima apariție' },
      ],
      iesire: '**Nu afișa nimic.** Setează `gasit`; `main`-ul ascuns afișează `gasit = …`.',
      exemplu: 'Pentru `v = -23 -23 1000 3 1000 -400` și `i = 4`, valoarea `v[4] = 1000` a mai apărut pe poziția 2, deci se afișează:\n{{iesire}}',
      indiciu: 'Pornește cu `gasit = 0` și parcurge doar pozițiile `j` de la 0 la `i - 1`. Dacă `v[j] == v[i]`, pune `gasit = 1`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, i, gasit = -1;', read: readVector() + '\nscanf("%d", &i);', after: 'printf("gasit = %d\\n", gasit);' }),
      solutie: c`gasit = 0;
for (int j = 0; j < i; j++)
    if (v[j] == v[i])
        gasit = 1;
`,
      teste: [
        { input: inp(...exDistincte, 4) },
        { input: inp(...exDistincte, 3) },
        { input: inp(...exDistincte, 0), ascuns: true },
        { input: inp(5, [1, 2, 3, 4, 1], 4), ascuns: true },
        { input: inp(3, [0, 5, 0], 1), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Vectorul valorilor distincte',
      enunt: 'Construiește vectorul `d` cu valorile distincte din `v`, fiecare o singură dată, în ordinea primei apariții, și setează `nd` la numărul lor.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'd', tip: 'int d[100]', rol: 'vectorul pe care îl construiești' },
        { nume: 'nd', tip: 'int', rol: 'câte elemente are `d`; pornește de la `0`' },
      ],
      iesire: '**Nu afișa nimic.** Completează `d` și `nd`; `main`-ul ascuns afișează `distincte:` și vectorul.',
      exemplu: 'Pentru `v = -23 -23 1000 3 1000 -400`, `d = -23 1000 3 -400`, `nd = 4`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Pentru fiecare `i`, folosește verificarea de la punctul a): dacă `v[i]` **nu** a mai apărut înainte, e prima lui apariție, deci îl adaugi: `d[nd++] = v[i];`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, d[100], nd = 0;', read: readVector(), after: printVector('distincte', 'd', 'nd') }),
      solutie: c`for (int i = 0; i < n; i++) {
    int gasit = 0;
    for (int j = 0; j < i; j++)
        if (v[j] == v[i])
            gasit = 1;
    if (!gasit)
        d[nd++] = v[i];
}
`,
      teste: [
        { input: inp(...exDistincte) },
        { input: inp(4, [7, 7, 7, 7]) },
        { input: inp(5, [1, 2, 3, 4, 5]), ascuns: true },
        { input: inp(8, [0, -1, 0, 2, -1, 2, 3, 0]), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Valorile care apar o singură dată',
      enunt: 'Variantă: construiește vectorul `u` doar cu valorile care apar **exact o dată** în `v`, în ordinea din `v`, și setează `nu` la numărul lor.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'u', tip: 'int u[100]', rol: 'vectorul pe care îl construiești' },
        { nume: 'nu', tip: 'int', rol: 'câte elemente are `u`; pornește de la `0`' },
      ],
      iesire: '**Nu afișa nimic.** Completează `u` și `nu`; `main`-ul ascuns afișează `unice:` și vectorul.',
      exemplu: 'Pentru `v = -23 -23 1000 3 1000 -400`, `u = 3 -400`, `nu = 2`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'De data asta nu ajunge să te uiți înainte: pentru fiecare `v[i]` numără aparițiile în **tot** vectorul (`j` de la 0 la `n - 1`). Îl adaugi doar dacă a apărut exact o dată.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, u[100], nu = 0;', read: readVector(), after: printVector('unice', 'u', 'nu') }),
      solutie: c`for (int i = 0; i < n; i++) {
    int aparitii = 0;
    for (int j = 0; j < n; j++)
        if (v[j] == v[i])
            aparitii++;
    if (aparitii == 1)
        u[nu++] = v[i];
}
`,
      teste: [
        { input: inp(...exDistincte) },
        { input: inp(4, [7, 7, 7, 7]) },
        { input: inp(5, [1, 2, 3, 4, 5]), ascuns: true },
        { input: inp(8, [0, -1, 0, 2, -1, 9, 3, 0]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n` și vectorul `v`. Afișează pe trei linii:\n\n- `numar distincte:` urmat de numărul valorilor distincte;\n- `distincte:` urmat de valorile distincte, în ordinea primei apariții;\n- `unice:` urmat de valorile care apar o singură dată.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Cele trei linii, în ordinea de mai sus.',
      indiciu: 'Punctele b) și c) nu afișau nimic; după ele trebuie să afișezi tu `nd`, vectorul `d` și vectorul `u`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], n;
    int d[100], nd = 0;
    int u[100], nu = 0;

    // citește n și v


    {
        {{cod:t2}}
    }
    {
        {{cod:t3}}
    }

    // afișează cele trei linii


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], n;
    int d[100], nd = 0;
    int u[100], nu = 0;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);

    for (int i = 0; i < n; i++) {
        int inainte = 0, aparitii = 0;
        for (int j = 0; j < n; j++)
            if (v[j] == v[i]) {
                aparitii++;
                if (j < i)
                    inainte = 1;
            }
        if (!inainte)
            d[nd++] = v[i];
        if (aparitii == 1)
            u[nu++] = v[i];
    }

    printf("numar distincte: %d\n", nd);
    printf("distincte:");
    for (int i = 0; i < nd; i++)
        printf(" %d", d[i]);
    printf("\n");
    printf("unice:");
    for (int i = 0; i < nu; i++)
        printf(" %d", u[i]);
    printf("\n");
    return 0;
}
`,
      teste: [
        { input: inp(...exDistincte) },
        { input: inp(1, [5]) },
        { input: inp(6, [2, 2, 2, 2, 2, 2]), ascuns: true },
        { input: inp(10, [4, -4, 4, 0, 9, -4, 0, 1, 8, 8]), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 4 (Setul 3, problema 6)
const rotRight1 = c`int aux = v[n - 1];
for (int i = n - 1; i > 0; i--)
    v[i] = v[i - 1];
v[0] = aux;
`;

const p4 = {
  id: 'permutare-circulara',
  titlu: 'Permutarea circulară',
  sursa: 'Setul 3, problema 6',
  recomandat: true,
  enunt: 'Fiind dat un vector `v` cu `n` elemente și un număr natural `p`, se cere:',
  cerinte: [
    'permutarea circulară a elementelor cu o poziție la dreapta;',
    'permutarea circulară cu `p` poziții la dreapta;',
    'variantă: permutarea circulară cu `p` poziții la stânga;',
    'programul complet, care afișează ambele variante.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Rotirea la dreapta cu o poziție',
      enunt: 'Permută circular elementele lui `v` cu **o poziție la dreapta**: fiecare element se mută cu o poziție spre dreapta, iar ultimul element ajunge pe prima poziție.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit; îl modifici' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
      ],
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `rezultat:` și vectorul.',
      exemplu: 'Pentru `v = 1 2 3 4 5`, vectorul devine `5 1 2 3 4`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Salvează ultimul element într-o variabilă `aux`, apoi mută elementele spre dreapta **de la sfârșit spre început** (`v[i] = v[i - 1]`), ca să nu suprascrii valori pe care încă nu le-ai mutat. La final, `v[0] = aux`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n;', read: readVector(), after: printVector('rezultat') }),
      solutie: rotRight1,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5]) },
        { input: inp(1, [9]) },
        { input: inp(2, [-1, 1]), ascuns: true },
        { input: inp(6, [10, 0, 0, 20, 30, -5]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Rotirea la dreapta cu p poziții',
      enunt: 'Permută circular elementele lui `v` cu `p` poziții la dreapta. Atenție: `p` poate fi mai mare decât `n`.',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit; îl modifici' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'p', tip: 'int', rol: 'cu câte poziții rotești, `0 ≤ p ≤ 1000`' },
      ],
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `dreapta:` și vectorul.',
      exemplu: 'Pentru `v = 1 2 3 4 5` și `p = 2`, vectorul devine `4 5 1 2 3`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Rotirea cu `n` poziții readuce vectorul la forma inițială, deci ajunge să rotești cu `p % n`. Cel mai simplu: repetă de `p % n` ori codul de la punctul a).',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, p;', read: readVector() + '\nscanf("%d", &p);', after: printVector('dreapta') }),
      solutie: c`int pasi = p % n;
for (int k = 0; k < pasi; k++) {
    int aux = v[n - 1];
    for (int i = n - 1; i > 0; i--)
        v[i] = v[i - 1];
    v[0] = aux;
}
`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5], 2) },
        { input: inp(3, [7, 8, 9], 0) },
        { input: inp(4, [1, 2, 3, 4], 9), ascuns: true },
        { input: inp(1, [5], 1000), ascuns: true },
        { input: inp(6, [6, 5, 4, 3, 2, 1], 6), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Rotirea la stânga cu p poziții',
      enunt: 'Acum în sens invers: permută circular elementele lui `v` cu `p` poziții **la stânga** (primul element ajunge pe ultima poziție).',
      variabile: [
        { nume: 'v', tip: 'int v[100]', rol: 'vectorul, deja citit; îl modifici' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' },
        { nume: 'p', tip: 'int', rol: 'cu câte poziții rotești, `0 ≤ p ≤ 1000`' },
      ],
      iesire: '**Nu afișa nimic.** Modifică `v`; `main`-ul ascuns afișează `stanga:` și vectorul.',
      exemplu: 'Pentru `v = 1 2 3 4 5` și `p = 2`, vectorul devine `3 4 5 1 2`, iar `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Oglindă a punctului b): salvezi `v[0]`, muți elementele spre stânga de la început spre sfârșit (`v[i] = v[i + 1]`) și pui valoarea salvată pe `v[n - 1]`.',
      cod_initial: '',
      harness: harness({ decl: 'int v[100], n, p;', read: readVector() + '\nscanf("%d", &p);', after: printVector('stanga') }),
      solutie: c`int pasi = p % n;
for (int k = 0; k < pasi; k++) {
    int aux = v[0];
    for (int i = 0; i < n - 1; i++)
        v[i] = v[i + 1];
    v[n - 1] = aux;
}
`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5], 2) },
        { input: inp(2, [8, 9], 1) },
        { input: inp(4, [1, 2, 3, 4], 7), ascuns: true },
        { input: inp(3, [-1, -2, -3], 0), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n`, vectorul `v` și `p`. Afișează pe o linie `dreapta:` urmat de vectorul rotit cu `p` poziții la dreapta, apoi pe a doua linie `stanga:` urmat de vectorul **inițial** rotit cu `p` poziții la stânga.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente, pe a treia `p` (`0 ≤ p ≤ 1000`).',
      iesire: 'Linia `dreapta: …`, apoi linia `stanga: …`.',
      indiciu: 'Prima rotire modifică `v`. Ca a doua să pornească tot de la vectorul inițial, fă la început o copie `w` a lui `v`, iar înainte de a doua rotire copiază `w` înapoi în `v`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int v[100], w[100], n, p;

    // citește n, v și p; păstrează o copie a lui v în w


    {
        {{cod:t2}}
    }
    // afișează "dreapta:" și vectorul; apoi readu v la forma inițială


    {
        {{cod:t3}}
    }
    // afișează "stanga:" și vectorul


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int v[100], w[100], n, p;

    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
        w[i] = v[i];
    }
    scanf("%d", &p);

    for (int k = 0; k < p % n; k++) {
        int aux = v[n - 1];
        for (int i = n - 1; i > 0; i--)
            v[i] = v[i - 1];
        v[0] = aux;
    }
    printf("dreapta:");
    for (int i = 0; i < n; i++)
        printf(" %d", v[i]);
    printf("\n");

    for (int i = 0; i < n; i++)
        v[i] = w[i];
    for (int k = 0; k < p % n; k++) {
        int aux = v[0];
        for (int i = 0; i < n - 1; i++)
            v[i] = v[i + 1];
        v[n - 1] = aux;
    }
    printf("stanga:");
    for (int i = 0; i < n; i++)
        printf(" %d", v[i]);
    printf("\n");
    return 0;
}
`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5], 2) },
        { input: inp(4, [10, 20, 30, 40], 5) },
        { input: inp(1, [3], 7), ascuns: true },
        { input: inp(7, [7, 6, 5, 4, 3, 2, 1], 3), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 5 (Setul 3, problema 7)
const sqVars = [
  { nume: 'a', tip: 'int a[10][10]', rol: 'matricea, deja citită: `a[i][j]` cu `0 ≤ i, j < n`' },
  { nume: 'n', tip: 'int', rol: 'numărul de linii = numărul de coloane, `1 ≤ n ≤ 10`' },
];
const m3 = inp(3, [1, 2, 3], [4, 5, 6], [7, 8, 9]);
const m4 = inp(4, [1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]);
const m1 = inp(1, [42]);
const m2 = inp(2, [-1, 2], [3, -4]);
const m5 = inp(5, [5, 4, 3, 2, 1], [0, 0, 0, 0, 0], [1, -1, 1, -1, 1], [9, 8, 7, 6, 5], [2, 2, 2, 2, 2]);

const solMatrice = c`printf("matricea:\n");
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++)
        printf("%d ", a[i][j]);
    printf("\n");
}
`;
const solDiag = c`printf("diagonala principala:");
for (int i = 0; i < n; i++)
    printf(" %d", a[i][i]);
printf("\n");
printf("diagonala secundara:");
for (int i = 0; i < n; i++)
    printf(" %d", a[i][n - 1 - i]);
printf("\n");
`;
const solTri = c`printf("deasupra diagonalei:");
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        printf(" %d", a[i][j]);
printf("\n");
printf("sub diagonala:");
for (int i = 1; i < n; i++)
    for (int j = 0; j < i; j++)
        printf(" %d", a[i][j]);
printf("\n");
`;
const solContur = c`printf("contur:");
for (int j = 0; j < n; j++)
    printf(" %d", a[0][j]);
for (int i = 1; i < n; i++)
    printf(" %d", a[i][n - 1]);
if (n > 1) {
    for (int j = n - 2; j >= 0; j--)
        printf(" %d", a[n - 1][j]);
    for (int i = n - 2; i >= 1; i--)
        printf(" %d", a[i][0]);
}
printf("\n");
printf("interior:");
for (int i = 1; i < n - 1; i++)
    for (int j = 1; j < n - 1; j++)
        printf(" %d", a[i][j]);
printf("\n");
`;
const solSpirala = c`printf("spirala:");
int sus = 0, jos = n - 1, st = 0, dr = n - 1;
while (sus <= jos && st <= dr) {
    for (int j = st; j <= dr; j++)
        printf(" %d", a[sus][j]);
    for (int i = sus + 1; i <= jos; i++)
        printf(" %d", a[i][dr]);
    if (sus < jos)
        for (int j = dr - 1; j >= st; j--)
            printf(" %d", a[jos][j]);
    if (st < dr)
        for (int i = jos - 1; i > sus; i--)
            printf(" %d", a[i][st]);
    sus++;
    jos--;
    st++;
    dr--;
}
printf("\n");
`;
const sqHarness = harness({ decl: 'int a[10][10], n;', read: readSquare() });

const p5 = {
  id: 'matrice-patratica',
  titlu: 'Parcurgeri într-o matrice pătratică',
  sursa: 'Setul 3, problema 7',
  recomandat: true,
  enunt: 'Se citește o matrice pătratică `a` cu `n` linii și `n` coloane. Se cere să se afișeze:',
  cerinte: [
    'valorile matricei;',
    'valorile de pe diagonala principală și de pe diagonala secundară;',
    'valorile de deasupra și de sub diagonala principală;',
    'elementele de pe contur și cele din interiorul conturului;',
    'valorile matricei, în spirală;',
    'programul complet, care afișează toate punctele de mai sus.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Afișarea matricei',
      enunt: 'Afișează linia `matricea:`, apoi matricea: câte o linie de matrice pe un rând, cu elementele separate prin spații.',
      variabile: sqVars,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru `n = 3` și matricea cu elementele `1 … 9`, linie cu linie, se afișează:\n{{iesire}}',
      indiciu: 'Două bucle: cea exterioară pe linii (`i`), cea interioară pe coloane (`j`). După fiecare linie a matricei, afișează `\\n`.',
      cod_initial: '',
      harness: sqHarness,
      solutie: solMatrice,
      teste: [{ input: m3 }, { input: m1 }, { input: m4, ascuns: true }, { input: m2, ascuns: true }],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Diagonalele',
      enunt: 'Afișează pe o linie `diagonala principala:` urmat de elementele diagonalei principale, de sus în jos. Pe linia următoare afișează `diagonala secundara:` urmat de elementele diagonalei secundare, tot de sus în jos. Fiecare element e precedat de un spațiu.',
      variabile: sqVars,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru matricea\n```\n1 2 3\n4 5 6\n7 8 9\n```\nse afișează:\n{{iesire}}',
      indiciu: 'Nu ai nevoie de două bucle: pe linia `i`, elementul diagonalei principale este `a[i][i]`, iar cel al diagonalei secundare este `a[i][n - 1 - i]`.',
      cod_initial: '',
      harness: sqHarness,
      solutie: solDiag,
      teste: [{ input: m3 }, { input: m1 }, { input: m4, ascuns: true }, { input: m5, ascuns: true }],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Deasupra și sub diagonala principală',
      enunt: 'Afișează pe o linie `deasupra diagonalei:` urmat de elementele aflate strict deasupra diagonalei principale (`i < j`), iar pe a doua linie `sub diagonala:` urmat de elementele aflate strict sub ea (`i > j`). Elementele se parcurg linie cu linie, de la stânga la dreapta.',
      variabile: sqVars,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru matricea\n```\n1 2 3\n4 5 6\n7 8 9\n```\nse afișează:\n{{iesire}}',
      indiciu: 'Poți parcurge toată matricea și afișa doar elementele cu `i < j`. Mai eficient, pornește bucla interioară direct de la `j = i + 1`.',
      cod_initial: '',
      harness: sqHarness,
      solutie: solTri,
      teste: [{ input: m3 }, { input: m1 }, { input: m4, ascuns: true }, { input: m2, ascuns: true }],
    },
    {
      id: 't4', tip: 'fragment', titlu: 'Conturul și interiorul', greu: true,
      enunt: 'Afișează pe o linie `contur:` urmat de elementele de pe contur, **în sensul acelor de ceasornic**, pornind din colțul din stânga sus, fiecare o singură dată. Pe a doua linie afișează `interior:` urmat de celelalte elemente, linie cu linie.',
      variabile: sqVars,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru matricea\n```\n 1  2  3  4\n 5  6  7  8\n 9 10 11 12\n13 14 15 16\n```\nse afișează:\n{{iesire}}',
      indiciu: 'Parcurge conturul în 4 bucăți, fără să repeți colțurile: linia `0` de la stânga la dreapta; coloana `n - 1` de sus în jos, fără primul element; linia `n - 1` de la dreapta la stânga, fără ultimul element; coloana `0` de jos în sus, fără capete. Ai grijă la `n = 1`: atunci conturul are un singur element.',
      cod_initial: '',
      harness: sqHarness,
      solutie: solContur,
      teste: [{ input: m4 }, { input: m1 }, { input: m3, ascuns: true }, { input: m2, ascuns: true }, { input: m5, ascuns: true }],
    },
    {
      id: 't5', tip: 'fragment', titlu: 'Spirala', greu: true,
      enunt: 'Afișează pe o linie `spirala:` urmat de toate elementele matricei, parcurse **în spirală**: conturul exterior în sensul acelor de ceasornic (ca la punctul d), apoi conturul următor, spre interior, și tot așa până la centru. Fiecare element apare o singură dată.',
      variabile: sqVars,
      iesire: 'Afișează rezultatul direct, cu `printf`.',
      exemplu: 'Pentru matricea\n```\n 1  2  3  4\n 5  6  7  8\n 9 10 11 12\n13 14 15 16\n```\nse afișează:\n{{iesire}}',
      indiciu: 'Ține patru limite: `sus`, `jos`, `st`, `dr` (prima/ultima linie și prima/ultima coloană încă neparcurse). Cât timp `sus <= jos` și `st <= dr`, parcurgi conturul dreptunghiului dintre ele ca la punctul d), apoi strângi limitele: `sus++`, `jos--`, `st++`, `dr--`. Atenție la ultimul inel când are o singură linie sau o singură coloană: nu afișa elementele de două ori.',
      cod_initial: '',
      harness: sqHarness,
      solutie: solSpirala,
      teste: [{ input: m4 }, { input: m1 }, { input: m3, ascuns: true }, { input: m2, ascuns: true }, { input: m5, ascuns: true }],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `n` și matricea `a`, apoi afișează, în ordine, tot ce ai afișat la punctele a)–e).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 10`), apoi `n` linii cu câte `n` numere întregi.',
      iesire: 'Liniile de la punctele a), b), c), d) și e), în această ordine.',
      indiciu: 'Ai deja toate bucățile; trebuie doar să citești matricea la început.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int a[10][10], n;

    // citește n și matricea


    {
        {{cod:t1}}
    }
    {
        {{cod:t2}}
    }
    {
        {{cod:t3}}
    }
    {
        {{cod:t4}}
    }
    {
        {{cod:t5}}
    }
    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int a[10][10], n;

    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

` + [solMatrice, solDiag, solTri, solContur, solSpirala].map(s => '    {\n' + s.trimEnd().split('\n').map(l => '        ' + l).join('\n') + '\n    }\n').join('') + c`    return 0;
}
`,
      teste: [{ input: m3 }, { input: m2 }, { input: m4, ascuns: true }, { input: m1, ascuns: true }, { input: m5, ascuns: true }],
    },
  ],
};

// ---------------------------------------------------------------- Setul 3, problema 8
const solSuma = c`for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        s[i][j] = a[i][j] + b[i][j];
`;
const solProdus = c`for (int i = 0; i < m; i++)
    for (int j = 0; j < q; j++) {
        c[i][j] = 0;
        for (int k = 0; k < n; k++)
            c[i][j] += a[i][k] * b[k][j];
    }
`;
const readAB = readMatrix() + '\n' + readMatrix('b', 'p', 'q');
const garbage = name => `for (int i = 0; i < 10; i++)\n    for (int j = 0; j < 10; j++)\n        ${name}[i][j] = 11 * i - 7 * j + 5;`;
const A23 = [[2, 3], [1, 2, 3], [4, 5, 6]];

const pOperatii = {
  id: 'suma-produs-matrice',
  titlu: 'Suma și produsul a două matrice',
  sursa: 'Setul 3, problema 8',
  recomandat: false,
  enunt: 'Se citesc două matrice: `a`, cu `m` linii și `n` coloane, și `b`, cu `p` linii și `q` coloane. Se cere:',
  cerinte: [
    'calcularea matricei sumă `a + b` (când au aceleași dimensiuni);',
    'calcularea matricei produs `a * b` (când `n == p`);',
    'verificarea dacă cele două operații se pot efectua;',
    'programul complet, care afișează `a + b` și `a * b` sau mesajul că operația nu se poate efectua.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Suma a două matrice',
      enunt: 'Calculează în matricea `s` suma matricelor `a` și `b`: `s[i][j] = a[i][j] + b[i][j]`.',
      variabile: [
        { nume: 'a', tip: 'int a[10][10]', rol: 'prima matrice, deja citită' },
        { nume: 'b', tip: 'int b[10][10]', rol: 'a doua matrice, deja citită, cu aceleași dimensiuni ca `a`' },
        { nume: 'm', tip: 'int', rol: 'numărul de linii, `1 ≤ m ≤ 10`' },
        { nume: 'n', tip: 'int', rol: 'numărul de coloane, `1 ≤ n ≤ 10`' },
        { nume: 's', tip: 'int s[10][10]', rol: 'matricea sumă, pe care o completezi' },
      ],
      iesire: '**Nu afișa nimic.** Completează `s`; `main`-ul ascuns afișează apoi matricea `s`.',
      exemplu: 'Pentru\n```\na = 1 2 3     b = 1 1 1\n    4 5 6         0 0 -6\n```\n`main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Două bucle, pe linii și pe coloane, ca la citirea unei matrice. Fiecare element al lui `s` depinde doar de elementele de pe aceeași poziție din `a` și `b`.',
      cod_initial: '',
      harness: harness({ decl: 'int a[10][10], b[10][10], s[10][10], m, n, p, q;', read: readAB, after: printMatrix('s') }),
      solutie: solSuma,
      teste: [
        { input: inp(...A23, [2, 3], [1, 1, 1], [0, 0, -6]) },
        { input: inp([1, 1], [5], [1, 1], [-5]) },
        { input: inp([3, 2], [1, 2], [3, 4], [5, 6], [3, 2], [6, 5], [4, 3], [2, 1]), ascuns: true },
        { input: inp([1, 4], [1, 2, 3, 4], [1, 4], [10, 20, 30, 40]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Produsul a două matrice',
      enunt: 'Calculează în matricea `c` produsul `a * b`, unde `a` are `m` linii și `n` coloane, iar `b` are `n` linii și `q` coloane. Rezultatul are `m` linii și `q` coloane:\n\n`c[i][j] = a[i][0] * b[0][j] + a[i][1] * b[1][j] + … + a[i][n-1] * b[n-1][j]`',
      variabile: [
        { nume: 'a', tip: 'int a[10][10]', rol: 'prima matrice, `m × n`, deja citită' },
        { nume: 'b', tip: 'int b[10][10]', rol: 'a doua matrice, `n × q`, deja citită' },
        { nume: 'm', tip: 'int', rol: 'numărul de linii ale lui `a`' },
        { nume: 'n', tip: 'int', rol: 'numărul de coloane ale lui `a` = numărul de linii ale lui `b`' },
        { nume: 'q', tip: 'int', rol: 'numărul de coloane ale lui `b`' },
        { nume: 'c', tip: 'int c[10][10]', rol: 'matricea produs, pe care o completezi (valorile inițiale sunt oarecare!)' },
      ],
      iesire: '**Nu afișa nimic.** Completează `c`; `main`-ul ascuns afișează apoi matricea `c` (`m` linii, `q` coloane).',
      exemplu: 'Pentru\n```\na = 1 2 3     b = 1 0\n    4 5 6         0 1\n                  1 1\n```\n`main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Trei bucle: `i` pe liniile lui `a`, `j` pe coloanele lui `b`, iar `k` de la 0 la `n - 1` pentru suma. Nu uita să pornești fiecare `c[i][j]` de la 0 înainte de a aduna.',
      cod_initial: '',
      harness: harness({ decl: 'int a[10][10], b[10][10], c[10][10], m, n, p, q;', read: readAB + '\n' + garbage('c'), after: printMatrix('c', 'm', 'q') }),
      solutie: solProdus,
      teste: [
        { input: inp(...A23, [3, 2], [1, 0], [0, 1], [1, 1]) },
        { input: inp([1, 1], [3], [1, 1], [-4]) },
        { input: inp([2, 2], [1, 2], [3, 4], [2, 2], [5, 6], [7, 8]), ascuns: true },
        { input: inp([1, 3], [1, 2, 3], [3, 1], [4], [5], [6]), ascuns: true },
        { input: inp([3, 1], [1], [2], [3], [1, 3], [1, -1, 2]), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Se pot efectua operațiile?',
      enunt: 'Setează `pot_suma` la `1` dacă `a + b` se poate calcula (matricele au aceleași dimensiuni), altfel la `0`. Setează `pot_produs` la `1` dacă `a * b` se poate calcula (numărul de coloane ale lui `a` este egal cu numărul de linii ale lui `b`), altfel la `0`.',
      variabile: [
        { nume: 'm', tip: 'int', rol: 'numărul de linii ale lui `a`' },
        { nume: 'n', tip: 'int', rol: 'numărul de coloane ale lui `a`' },
        { nume: 'p', tip: 'int', rol: 'numărul de linii ale lui `b`' },
        { nume: 'q', tip: 'int', rol: 'numărul de coloane ale lui `b`' },
        { nume: 'pot_suma', tip: 'int', rol: 'rezultat: `1` sau `0`' },
        { nume: 'pot_produs', tip: 'int', rol: 'rezultat: `1` sau `0`' },
      ],
      iesire: '**Nu afișa nimic.** Setează cele două variabile; `main`-ul ascuns le afișează.',
      exemplu: 'Pentru `m = 2`, `n = 3`, `p = 3`, `q = 2`, suma nu se poate face (dimensiuni diferite), dar produsul da, deci se afișează:\n{{iesire}}',
      indiciu: 'Fiecare rezultat e o singură condiție. În C, o comparație are valoarea 1 sau 0, deci poți scrie direct `pot_suma = (m == p && n == q);`.',
      cod_initial: '',
      harness: harness({ decl: 'int m, n, p, q, pot_suma = -1, pot_produs = -1;', read: 'scanf("%d%d%d%d", &m, &n, &p, &q);', after: 'printf("pot_suma = %d\\npot_produs = %d\\n", pot_suma, pot_produs);' }),
      solutie: c`pot_suma = (m == p && n == q);
pot_produs = (n == p);
`,
      teste: [
        { input: inp([2, 3, 3, 2]) },
        { input: inp([2, 2, 2, 2]) },
        { input: inp([1, 4, 1, 4]), ascuns: true },
        { input: inp([3, 2, 4, 5]), ascuns: true },
        { input: inp([5, 1, 1, 7]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește cele două matrice. Apoi:\n\n- dacă `a + b` se poate calcula, afișează linia `a+b:` urmată de matricea sumă; altfel afișează `nu se poate efectua a+b`;\n- dacă `a * b` se poate calcula, afișează linia `a*b:` urmată de matricea produs; altfel afișează `nu se poate efectua a*b`.\n\nMatricele se afișează câte o linie pe rând, cu elementele separate prin spații.',
      intrare: 'Pe prima linie `m n`, apoi `m` linii cu câte `n` numere (matricea `a`); apoi `p q` și `p` linii cu câte `q` numere (matricea `b`). Toate dimensiunile sunt între 1 și 10.',
      iesire: 'Rezultatul pentru `a + b`, apoi cel pentru `a * b`.',
      indiciu: 'Folosește punctul c) ca să decizi ce afișezi. Pentru produs, matricea rezultat are `m` linii și `q` coloane; în codul de la punctul b) `n` e și numărul de linii ale lui `b`, ceea ce e adevărat doar când `n == p`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int a[10][10], b[10][10], s[10][10], c[10][10];
    int m, n, p, q, pot_suma, pot_produs;

    // citește a (m, n și elementele), apoi b (p, q și elementele)


    {
        {{cod:t3}}
    }

    // a+b: dacă se poate, calculează (codul de mai jos) și afișează; altfel afișează mesajul
    {
        {{cod:t1}}
    }

    // a*b: la fel
    {
        {{cod:t2}}
    }

    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int a[10][10], b[10][10], s[10][10], c[10][10];
    int m, n, p, q;

    scanf("%d%d", &m, &n);
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    scanf("%d%d", &p, &q);
    for (int i = 0; i < p; i++)
        for (int j = 0; j < q; j++)
            scanf("%d", &b[i][j]);

    if (m == p && n == q) {
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                s[i][j] = a[i][j] + b[i][j];
        printf("a+b:\n");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++)
                printf("%d ", s[i][j]);
            printf("\n");
        }
    } else {
        printf("nu se poate efectua a+b\n");
    }

    if (n == p) {
        for (int i = 0; i < m; i++)
            for (int j = 0; j < q; j++) {
                c[i][j] = 0;
                for (int k = 0; k < n; k++)
                    c[i][j] += a[i][k] * b[k][j];
            }
        printf("a*b:\n");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < q; j++)
                printf("%d ", c[i][j]);
            printf("\n");
        }
    } else {
        printf("nu se poate efectua a*b\n");
    }
    return 0;
}
`,
      teste: [
        { input: inp(...A23, [3, 2], [1, 0], [0, 1], [1, 1]) },
        { input: inp([2, 2], [1, 2], [3, 4], [2, 2], [1, 0], [0, 1]) },
        { input: inp(...A23, [2, 3], [1, 1, 1], [1, 1, 1]), ascuns: true },
        { input: inp([1, 2], [1, 2], [3, 1], [1], [2], [3]), ascuns: true },
        { input: inp([1, 1], [7], [1, 1], [-2]), ascuns: true },
      ],
    },
  ],
};

// ---------------------------------------------------------------- Problema 6 (Setul 3, problema 9)
const mnVars = [
  { nume: 'a', tip: 'int a[10][10]', rol: 'matricea, deja citită; o modifici' },
  { nume: 'm', tip: 'int', rol: 'numărul de linii, `1 ≤ m ≤ 10`' },
  { nume: 'n', tip: 'int', rol: 'numărul de coloane, `1 ≤ n ≤ 10`' },
];
const solCol = c`for (int i = 0; i < m; i++) {
    int aux = a[i][c1];
    a[i][c1] = a[i][c2];
    a[i][c2] = aux;
}
`;
const solLin = c`for (int j = 0; j < n; j++) {
    int aux = a[l1][j];
    a[l1][j] = a[l2][j];
    a[l2][j] = aux;
}
`;
const mat34 = [[3, 4], [1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];

const p6 = {
  id: 'interschimbare-coloane',
  titlu: 'Interschimbarea a două coloane',
  sursa: 'Setul 3, problema 9',
  recomandat: true,
  enunt: 'Se citește o matrice `a` cu `m` linii și `n` coloane, indicii `c1`, `c2` a două coloane și indicii `l1`, `l2` a două linii (indicii se numără de la 0). Se cere:',
  cerinte: [
    'interschimbarea coloanelor `c1` și `c2`;',
    'variantă: interschimbarea liniilor `l1` și `l2`;',
    'verificarea indicilor citiți (pot fi greșiți);',
    'programul complet, care face ambele interschimbări și afișează matricea.',
  ],
  taskuri: [
    {
      id: 't1', tip: 'fragment', titlu: 'Interschimbarea a două coloane',
      enunt: 'Interschimbă coloanele `c1` și `c2` ale matricei: pe fiecare linie `i`, schimbă între ele `a[i][c1]` și `a[i][c2]`.',
      variabile: [...mnVars,
        { nume: 'c1', tip: 'int', rol: 'indicele primei coloane, `0 ≤ c1 < n`' },
        { nume: 'c2', tip: 'int', rol: 'indicele celei de-a doua coloane, `0 ≤ c2 < n`' }],
      iesire: '**Nu afișa nimic.** Modifică `a`; `main`-ul ascuns afișează apoi matricea.',
      exemplu: 'Pentru matricea\n```\n1 2 3 4\n5 6 7 8\n9 10 11 12\n```\nși `c1 = 0`, `c2 = 2`, `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'O singură buclă, pe linii. Pe fiecare linie faci o interschimbare obișnuită cu o variabilă `aux`.',
      cod_initial: '',
      harness: harness({ decl: 'int a[10][10], m, n, c1, c2;', read: readMatrix() + '\nscanf("%d%d", &c1, &c2);', after: printMatrix() }),
      solutie: solCol,
      teste: [
        { input: inp(...mat34, [0, 2]) },
        { input: inp([2, 2], [1, 2], [3, 4], [1, 1]) },
        { input: inp([1, 3], [7, 8, 9], [2, 0]), ascuns: true },
        { input: inp([4, 2], [1, -1], [2, -2], [3, -3], [4, -4], [1, 0]), ascuns: true },
      ],
    },
    {
      id: 't2', tip: 'fragment', titlu: 'Interschimbarea a două linii',
      enunt: 'Varianta pentru linii: interschimbă liniile `l1` și `l2` ale matricei.',
      variabile: [...mnVars,
        { nume: 'l1', tip: 'int', rol: 'indicele primei linii, `0 ≤ l1 < m`' },
        { nume: 'l2', tip: 'int', rol: 'indicele celei de-a doua linii, `0 ≤ l2 < m`' }],
      iesire: '**Nu afișa nimic.** Modifică `a`; `main`-ul ascuns afișează apoi matricea.',
      exemplu: 'Pentru matricea\n```\n1 2 3 4\n5 6 7 8\n9 10 11 12\n```\nși `l1 = 0`, `l2 = 2`, `main`-ul ascuns afișează:\n{{iesire}}',
      indiciu: 'Exact ca la punctul a), dar bucla merge pe coloane (`j`) și schimbi `a[l1][j]` cu `a[l2][j]`.',
      cod_initial: '',
      harness: harness({ decl: 'int a[10][10], m, n, l1, l2;', read: readMatrix() + '\nscanf("%d%d", &l1, &l2);', after: printMatrix() }),
      solutie: solLin,
      teste: [
        { input: inp(...mat34, [0, 2]) },
        { input: inp([1, 3], [4, 5, 6], [0, 0]) },
        { input: inp([3, 1], [1], [2], [3], [2, 1]), ascuns: true },
        { input: inp([2, 3], [1, 2, 3], [4, 5, 6], [1, 0]), ascuns: true },
      ],
    },
    {
      id: 't3', tip: 'fragment', titlu: 'Verificarea indicilor',
      enunt: 'Indicii citiți de la tastatură pot fi greșiți. Setează `ok` la `1` dacă **ambii** indici `x` și `y` sunt între `0` și `lim - 1`, și la `0` în caz contrar.',
      variabile: [
        { nume: 'x', tip: 'int', rol: 'primul indice (orice număr întreg)' },
        { nume: 'y', tip: 'int', rol: 'al doilea indice (orice număr întreg)' },
        { nume: 'lim', tip: 'int', rol: 'numărul de linii sau de coloane, `lim ≥ 1`' },
        { nume: 'ok', tip: 'int', rol: 'rezultatul: `1` = indici valizi, `0` = invalizi' },
      ],
      iesire: '**Nu afișa nimic.** Setează `ok`; `main`-ul ascuns afișează `ok = …`.',
      exemplu: 'Pentru `x = 0`, `y = 4` și `lim = 4`, indicele `4` nu e valid (indicii merg de la 0 la 3), deci `ok = 0` și se afișează:\n{{iesire}}',
      indiciu: 'Un indice `x` e valid dacă `x >= 0 && x < lim`. Combină condițiile pentru `x` și `y` cu `&&`.',
      cod_initial: '',
      harness: harness({ decl: 'int x, y, lim, ok = -1;', read: 'scanf("%d%d%d", &x, &y, &lim);', after: 'printf("ok = %d\\n", ok);' }),
      solutie: c`ok = (x >= 0 && x < lim && y >= 0 && y < lim);
`,
      teste: [
        { input: inp([0, 4, 4]) },
        { input: inp([1, 2, 3]) },
        { input: inp([-1, 0, 5]), ascuns: true },
        { input: inp([0, 0, 1]), ascuns: true },
        { input: inp([3, 9, 10]), ascuns: true },
        { input: inp([2, -7, 3]), ascuns: true },
      ],
    },
    {
      id: 'final', tip: 'program', titlu: 'Programul complet',
      enunt: 'Citește `m`, `n`, matricea, apoi `c1 c2` și `l1 l2`.\n\nDacă indicii coloanelor sunt valizi, interschimbă coloanele; altfel afișează `coloane invalide`. Apoi, dacă indicii liniilor sunt valizi, interschimbă liniile; altfel afișează `linii invalide`. La final afișează matricea, câte o linie pe rând.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere, apoi o linie cu `c1 c2` și una cu `l1 l2`.',
      iesire: 'Eventualele mesaje `coloane invalide` / `linii invalide`, apoi matricea finală.',
      indiciu: 'Codul de la punctul c) lucrează cu `x`, `y`, `lim` și `ok`. Îl poți folosi de două ori: o dată cu `x = c1`, `y = c2`, `lim = n`, apoi cu `x = l1`, `y = l2`, `lim = m`.',
      cod_initial: c`#include <stdio.h>

int main(void)
{
    int a[10][10], m, n, c1, c2, l1, l2;
    int x, y, lim, ok;

    // citește m, n, matricea, c1, c2, l1, l2


    // coloanele: verifică indicii, apoi interschimbă sau afișează "coloane invalide"
    {
        {{cod:t3}}
    }
    {
        {{cod:t1}}
    }

    // liniile: la fel
    {
        {{cod:t2}}
    }

    // afișează matricea


    return 0;
}
`,
      solutie: c`#include <stdio.h>

int main(void)
{
    int a[10][10], m, n, c1, c2, l1, l2;

    scanf("%d%d", &m, &n);
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    scanf("%d%d", &c1, &c2);
    scanf("%d%d", &l1, &l2);

    if (c1 >= 0 && c1 < n && c2 >= 0 && c2 < n) {
        for (int i = 0; i < m; i++) {
            int aux = a[i][c1];
            a[i][c1] = a[i][c2];
            a[i][c2] = aux;
        }
    } else {
        printf("coloane invalide\n");
    }

    if (l1 >= 0 && l1 < m && l2 >= 0 && l2 < m) {
        for (int j = 0; j < n; j++) {
            int aux = a[l1][j];
            a[l1][j] = a[l2][j];
            a[l2][j] = aux;
        }
    } else {
        printf("linii invalide\n");
    }

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++)
            printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}
`,
      teste: [
        { input: inp(...mat34, [0, 3], [1, 2]) },
        { input: inp([2, 2], [1, 2], [3, 4], [0, 5], [0, 1]) },
        { input: inp([3, 3], [1, 2, 3], [4, 5, 6], [7, 8, 9], [-1, 0], [3, 0]), ascuns: true },
        { input: inp([1, 1], [5], [0, 0], [0, 0]), ascuns: true },
        { input: inp([2, 4], [1, 2, 3, 4], [5, 6, 7, 8], [3, 0], [2, 1]), ascuns: true },
      ],
    },
  ],
};

export default {
  id: 'tablouri',
  titlu: 'Tablouri',
  sursa: 'Setul 3 de laborator',
  recapitulare,
  // în ordinea din fișa de laborator (Setul 3: 1–9)
  probleme: [p1, p2, p3, pIdentice, pDistincte, p4, p5, pOperatii, p6],
};
