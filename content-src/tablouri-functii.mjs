// Capitolul „Tablouri și funcții. Alocare dinamică” — Setul 6 de laborator (toate problemele).
// Recomandate în fișă: 3, 4, 5, 6, 8, 10, 13, 15 și 18. Problema 19 (exerciții din manual) nu e inclusă.
import { c, fn, prog, prob, readVector, readMatrix, printVector, printMatrix, inp, indent } from './helpers.mjs';

const recapitulare = `
### Un vector ca parametru

~~~c
int suma(int v[], int n)      // la fel de bine: int suma(int *v, int n)
{
    int s = 0;
    for (int i = 0; i < n; i++)
        s += v[i];
    return s;
}
...
int x = suma(v, n);           // se transmite numele vectorului (adresa lui), fără []
~~~

- Funcția primește **adresa** primului element, nu o copie a vectorului. Dacă funcția modifică \`v[i]\`, modificarea se vede și în \`main\`.
- Funcția nu știe câte elemente are vectorul: \`n\` se transmite separat.
- \`int v[]\` și \`int *v\` înseamnă același lucru la parametri; \`v[i]\` este \`*(v + i)\`.

### Mai multe rezultate: parametri transmiși prin referință (pointeri)

~~~c
void min_max(int v[], int n, int *mn, int *mx)
{
    *mn = *mx = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *mn) *mn = v[i];
        if (v[i] > *mx) *mx = v[i];
    }
}
...
int a, b;
min_max(v, n, &a, &b);        // se transmit adresele lui a și b
~~~

- Dacă funcția schimbă **numărul de elemente**, primește \`int *n\` și scrie \`(*n)--;\` sau \`*n = k;\`. În \`main\` se apelează cu \`&n\`.

### Matrice ca parametru

~~~c
void afiseaza(int a[][10], int m, int n);   // numărul de coloane (10) trebuie precizat
~~~

- \`a[i]\` este linia \`i\`, adică un vector: o poți da unei funcții care lucrează cu vectori, ca \`sorteaza(a[i], n)\`.

### Alocarea dinamică (\`stdlib.h\`)

~~~c
int *v = malloc(n * sizeof(int));        // n elemente, valori nedefinite
double *w = calloc(m, sizeof(double));   // m elemente, toate 0
v = realloc(v, (n + k) * sizeof(int));   // mărește zona (poate muta datele!)
free(v);                                 // eliberează memoria la final
~~~

- Memoria alocată dinamic (în heap) rămâne valabilă și după ce funcția care a alocat-o se termină, până la \`free\`.
- Un pointer returnat de \`realloc\` poate fi diferit de cel vechi: folosește-l pe cel nou.
`;

// ---------------------------------------------------------------- descrieri reutilizate
const V = { nume: 'v', tip: 'int v[]', rol: 'vectorul (adresa primului element)' };
const N = { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' };
const A = { nume: 'a', tip: 'int a[][10]', rol: 'matricea (cel mult 10 × 10)' };

const readV = c`int v[100], n;
${readVector()}`;

// ================================================================ 1
const p1 = prob({
  id: 'perechi-identice',
  titlu: 'Perechi consecutive identice',
  sursa: 'Setul 6, problema 1',
  recomandat: false,
  enunt: 'Fiind dat un vector cu numere întregi, se cere câte perechi de elemente consecutive identice există în vector. De exemplu, pentru `-2 3 3 3 5 -7 -7 9` există 3 perechi.',
  cerinte: ['funcția care numără perechile;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția perechi',
      enunt: 'Scrie funcția `perechi`, care returnează numărul de poziții `i` pentru care `v[i] == v[i + 1]`.',
      semnatura: 'int perechi(int v[], int n)',
      parametri: [V, N],
      returneaza: { tip: 'int', rol: 'numărul de perechi de elemente consecutive identice' },
      indiciu: 'Compari fiecare element cu următorul, deci `i` merge până la `n - 2` (condiția `i < n - 1`), ca să nu ieși din vector cu `v[i + 1]`.',
      solutie: c`int perechi(int v[], int n)
{
    int k = 0;
    for (int i = 0; i < n - 1; i++)
        if (v[i] == v[i + 1])
            k++;
    return k;
}
`,
      main: c`${readV}
printf("perechi: %d\n", perechi(v, n));`,
      teste: [
        { input: inp(8, [-2, 3, 3, 3, 5, -7, -7, 9]) },
        { input: inp(3, [1, 2, 3]) },
        { input: inp(1, [5]), ascuns: true },
        { input: inp(5, [0, 0, 0, 0, 0]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește `n` și vectorul, apoi afișează `perechi:` urmat de numărul de perechi, folosind funcția de la punctul a).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Linia `perechi: k`.',
      indiciu: 'În `main` declari vectorul, îl citești și apelezi `perechi(v, n)`. La apel nu pui `[]` după `v`.',
      main: c`${readV}
printf("perechi: %d\n", perechi(v, n));`,
      teste: [
        { input: inp(8, [-2, 3, 3, 3, 5, -7, -7, 9]) },
        { input: inp(2, [4, 4]) },
        { input: inp(6, [1, 1, 2, 2, 1, 1]), ascuns: true },
        { input: inp(4, [1, 2, 1, 2]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 2
const p2 = prob({
  id: 'maxim-impar',
  titlu: 'Maximul elementelor impare',
  sursa: 'Setul 6, problema 2',
  recomandat: false,
  enunt: 'Se dă un vector de numere naturale. Se cere valoarea maximă dintre elementele impare. De exemplu, pentru `3 6 7 1 2` rezultatul este `7`.',
  cerinte: ['funcția care determină maximul impar;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția max_impar',
      enunt: 'Scrie funcția `max_impar`, care returnează cea mai mare valoare impară din vector, sau `-1` dacă vectorul nu are elemente impare.',
      semnatura: 'int max_impar(int v[], int n)',
      parametri: [{ ...V, rol: 'vectorul de numere naturale' }, N],
      returneaza: { tip: 'int', rol: 'maximul elementelor impare, sau `-1` dacă nu există niciunul' },
      indiciu: 'Pornește cu `max = -1`: orice număr impar e mai mare decât -1, deci prima valoare impară găsită îl va înlocui. Dacă nu găsești niciuna, rămâne -1.',
      solutie: c`int max_impar(int v[], int n)
{
    int max = -1;
    for (int i = 0; i < n; i++)
        if (v[i] % 2 == 1 && v[i] > max)
            max = v[i];
    return max;
}
`,
      main: c`${readV}
printf("%d\n", max_impar(v, n));`,
      teste: [
        { input: inp(5, [3, 6, 7, 1, 2]) },
        { input: inp(3, [2, 4, 8]) },
        { input: inp(1, [9]), ascuns: true },
        { input: inp(6, [11, 0, 99, 100, 98, 97]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește `n` și vectorul. Afișează `maxim impar: x` sau, dacă nu există elemente impare, `nu exista elemente impare`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere naturale.',
      iesire: 'Una dintre liniile de mai sus.',
      indiciu: 'Salvează rezultatul funcției într-o variabilă și verifică dacă e `-1`.',
      main: c`${readV}
int m = max_impar(v, n);
if (m == -1)
    printf("nu exista elemente impare\n");
else
    printf("maxim impar: %d\n", m);`,
      teste: [
        { input: inp(5, [3, 6, 7, 1, 2]) },
        { input: inp(2, [0, 2]) },
        { input: inp(4, [1, 1, 1, 1]), ascuns: true },
        { input: inp(3, [4, 13, 8]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 3
const solNumara = c`void numara(int v[], int n, int *poz, int *neg, int *nul)
{
    *poz = *neg = *nul = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] > 0)
            (*poz)++;
        else if (v[i] < 0)
            (*neg)++;
        else
            (*nul)++;
    }
}
`;
const p3 = prob({
  id: 'pozitive-negative-nule',
  titlu: 'Pozitive, negative și nule',
  sursa: 'Setul 6, problema 3',
  recomandat: true,
  enunt: 'Se cere o funcție care numără câte elemente pozitive, negative și nule are un vector de numere întregi. Cele trei rezultate se transmit către `main`, care le afișează.',
  cerinte: ['funcția cu trei rezultate (parametri transmiși prin referință);', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția numara',
      enunt: 'Scrie funcția `numara`, care pune în `*poz`, `*neg` și `*nul` numărul de elemente pozitive (`> 0`), negative (`< 0`) și egale cu 0 din vector.',
      semnatura: 'void numara(int v[], int n, int *poz, int *neg, int *nul)',
      parametri: [V, N,
        { nume: 'poz', tip: 'int *', rol: 'adresa variabilei în care pui numărul de elemente pozitive' },
        { nume: 'neg', tip: 'int *', rol: 'adresa variabilei pentru elementele negative' },
        { nume: 'nul', tip: 'int *', rol: 'adresa variabilei pentru elementele egale cu 0' }],
      returneaza: { tip: 'void', rol: 'Rezultatele ajung în `main` prin cei trei pointeri.' },
      indiciu: 'Întâi pune `*poz = *neg = *nul = 0;` (variabilele din `main` pot avea orice valoare). Pentru a crește valoarea de la o adresă scrie `(*poz)++`, cu paranteze: `*poz++` ar muta pointerul.',
      solutie: solNumara,
      main: c`${readV}
int a = 77, b = 77, z = 77;
numara(v, n, &a, &b, &z);
printf("pozitive: %d\nnegative: %d\nnule: %d\n", a, b, z);`,
      teste: [
        { input: inp(6, [3, -1, 0, 7, -5, 0]) },
        { input: inp(1, [0]) },
        { input: inp(4, [1, 2, 3, 4]), ascuns: true },
        { input: inp(5, [-1, -2, 0, -3, -4]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește vectorul, apelează funcția `numara` și afișează din `main` cele trei rezultate, pe linii separate: `pozitive: …`, `negative: …`, `nule: …`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Trei linii, în ordinea de mai sus.',
      indiciu: 'Declari în `main` trei variabile `int` și le transmiți adresele: `numara(v, n, &p, &q, &z);`.',
      main: c`${readV}
int p, q, z;
numara(v, n, &p, &q, &z);
printf("pozitive: %d\n", p);
printf("negative: %d\n", q);
printf("nule: %d\n", z);`,
      teste: [
        { input: inp(6, [3, -1, 0, 7, -5, 0]) },
        { input: inp(3, [-9, -9, -9]) },
        { input: inp(1, [12]), ascuns: true },
        { input: inp(7, [0, 1, 0, -1, 0, 2, 0]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 4
const solApare = c`int apare(int v[], int n, int x)
{
    for (int i = 0; i < n; i++)
        if (v[i] == x)
            return 1;
    return 0;
}
`;
const solComune = solApare + '\n' + c`int comune(int a[], int na, int b[], int nb, int c[])
{
    int nc = 0;
    for (int i = 0; i < na; i++)
        if (apare(b, nb, a[i]) && !apare(c, nc, a[i]))
            c[nc++] = a[i];
    return nc;
}
`;
const readAB = c`int a[100], na, b[100], nb;
${readVector('a', 'na')}
${readVector('b', 'nb')}`;
const p4 = prob({
  id: 'elemente-comune',
  titlu: 'Elementele comune a doi vectori',
  sursa: 'Setul 6, problema 4',
  recomandat: true,
  enunt: 'Se dau doi vectori neordonați, care pot avea numere diferite de elemente. Se cere extragerea elementelor lor comune într-un al treilea vector. Se poate ca vectorii să nu aibă niciun element comun.',
  cerinte: [
    'funcția care verifică dacă o valoare apare într-un vector;',
    'funcția care construiește vectorul elementelor comune;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția apare',
      enunt: 'Scrie funcția `apare`, care returnează `1` dacă valoarea `x` se află în vectorul `v` și `0` în caz contrar.',
      semnatura: 'int apare(int v[], int n, int x)',
      parametri: [V, { ...N, rol: 'numărul de elemente (poate fi și 0)' }, { nume: 'x', tip: 'int', rol: 'valoarea căutată' }],
      returneaza: { tip: 'int', rol: '`1` dacă `x` apare în vector, altfel `0`' },
      indiciu: 'Poți returna `1` imediat ce găsești valoarea; dacă bucla se termină fără să o găsească, returnezi `0`.',
      solutie: solApare,
      main: c`${readV}
int x;
scanf("%d", &x);
printf("%d\n", apare(v, n, x));`,
      teste: [
        { input: inp(5, [4, -2, 9, 0, 7], 9) },
        { input: inp(3, [1, 2, 3], 5) },
        { input: inp(1, [0], 0), ascuns: true },
        { input: inp(4, [8, 8, 8, 8], -8), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Funcția comune',
      enunt: 'Scrie funcția `comune`, care pune în vectorul `c` valorile care apar atât în `a`, cât și în `b`, **fiecare o singură dată**, în ordinea în care apar în `a`. Funcția returnează numărul de elemente din `c`.\n\nFuncția `apare` de la punctul a) e deja în editor; o poți folosi.',
      semnatura: 'int comune(int a[], int na, int b[], int nb, int c[])',
      parametri: [
        { nume: 'a', tip: 'int a[]', rol: 'primul vector' },
        { nume: 'na', tip: 'int', rol: 'numărul de elemente din `a`' },
        { nume: 'b', tip: 'int b[]', rol: 'al doilea vector' },
        { nume: 'nb', tip: 'int', rol: 'numărul de elemente din `b`' },
        { nume: 'c', tip: 'int c[]', rol: 'vectorul rezultat, pe care îl completezi' }],
      returneaza: { tip: 'int', rol: 'numărul de elemente comune (puse în `c`)' },
      indiciu: 'Pentru fiecare `a[i]`: îl adaugi în `c` dacă apare în `b` **și** nu apare deja în `c` (cu `apare(c, nc, a[i])`).',
      cod_initial: '{{cod:t1}}\n\nint comune(int a[], int na, int b[], int nb, int c[])\n{\n    \n}\n',
      solutie: solComune,
      main: c`${readAB}
int r[100];
int nr = comune(a, na, b, nb, r);
${printVector('comune', 'r', 'nr')}`,
      teste: [
        { input: inp(6, [5, 1, 8, 1, 3, 9], 4, [9, 1, 2, 9]) },
        { input: inp(3, [1, 2, 3], 2, [4, 5]) },
        { input: inp(4, [7, 7, 7, 7], 1, [7]), ascuns: true },
        { input: inp(5, [-1, 0, 1, 2, 3], 5, [3, 2, 1, 0, -1]), ascuns: true },
      ],
    }),
    prog({
      foloseste: ['t2'],
      enunt: 'Citește cei doi vectori și afișează din `main` linia `comune:` urmată de elementele comune. Dacă nu există niciun element comun, afișează `nu exista elemente comune`.',
      intrare: 'Pe prima linie `na`, pe a doua cele `na` elemente; pe a treia `nb`, pe a patra cele `nb` elemente (`1 ≤ na, nb ≤ 100`).',
      iesire: 'Linia `comune: …` sau mesajul `nu exista elemente comune`.',
      indiciu: 'Codul de la punctul b) conține deja și funcția `apare`. Rezultatul lui `comune` îți spune dacă vectorul a putut fi creat (dacă e 0, nu).',
      main: c`${readAB}
int r[100];
int nr = comune(a, na, b, nb, r);
if (nr == 0) {
    printf("nu exista elemente comune\n");
} else {
    ${indent(printVector('comune', 'r', 'nr'), 4).trimStart()}
}`,
      teste: [
        { input: inp(6, [5, 1, 8, 1, 3, 9], 4, [9, 1, 2, 9]) },
        { input: inp(2, [1, 2], 2, [3, 4]) },
        { input: inp(1, [6], 3, [6, 6, 6]), ascuns: true },
        { input: inp(5, [10, 20, 30, 20, 10], 3, [30, 10, 50]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 5
const solMinim = c`int minim(int v[], int n)
{
    int m = v[0];
    for (int i = 1; i < n; i++)
        if (v[i] < m)
            m = v[i];
    return m;
}
`;
const solPozMin = c`int pozitii_minim(int v[], int n, int poz[])
{
    int m = v[0], k = 0;
    for (int i = 1; i < n; i++)
        if (v[i] < m)
            m = v[i];
    for (int i = 0; i < n; i++)
        if (v[i] == m)
            poz[k++] = i;
    return k;
}
`;
const p5 = prob({
  id: 'pozitiile-minimului',
  titlu: 'Pozițiile minimului',
  sursa: 'Setul 6, problema 5',
  recomandat: true,
  enunt: 'Se cere o funcție care determină pozițiile pe care se află valoarea minimă dintr-un vector de numere întregi și le pune într-un alt vector, afișat apoi din `main`. Pozițiile se numără de la 0.',
  cerinte: ['funcția care returnează valoarea minimă;', 'funcția care construiește vectorul pozițiilor minimului;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția minim',
      enunt: 'Scrie funcția `minim`, care returnează cea mai mică valoare din vector.',
      semnatura: 'int minim(int v[], int n)',
      parametri: [V, N],
      returneaza: { tip: 'int', rol: 'valoarea minimă din vector' },
      indiciu: 'Pornește cu `m = v[0]`, nu cu 0: dacă toate valorile sunt pozitive, 0 ar fi un minim greșit.',
      solutie: solMinim,
      main: c`${readV}
printf("minim: %d\n", minim(v, n));`,
      teste: [
        { input: inp(6, [4, -2, 7, -2, 5, 0]) },
        { input: inp(3, [5, 6, 7]) },
        { input: inp(1, [-9]), ascuns: true },
        { input: inp(4, [3, 3, 3, 1]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Funcția pozitii_minim',
      enunt: 'Scrie funcția `pozitii_minim`, care pune în vectorul `poz` toate pozițiile pe care apare valoarea minimă din `v`, în ordine crescătoare, și returnează câte sunt.',
      semnatura: 'int pozitii_minim(int v[], int n, int poz[])',
      parametri: [V, N, { nume: 'poz', tip: 'int poz[]', rol: 'vectorul în care pui pozițiile' }],
      returneaza: { tip: 'int', rol: 'numărul de poziții puse în `poz`' },
      indiciu: 'Două parcurgeri: prima găsește minimul (ca la punctul a), a doua adaugă în `poz` fiecare `i` cu `v[i] == minim`.',
      solutie: solPozMin,
      main: c`${readV}
int poz[100];
int k = pozitii_minim(v, n, poz);
${printVector('pozitii', 'poz', 'k')}`,
      teste: [
        { input: inp(6, [4, -2, 7, -2, 5, 0]) },
        { input: inp(3, [5, 6, 7]) },
        { input: inp(4, [1, 1, 1, 1]), ascuns: true },
        { input: inp(5, [9, 8, 7, 6, 5]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește vectorul. Afișează pe prima linie `minim:` urmat de valoarea minimă, iar pe a doua `pozitii:` urmat de pozițiile ei.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Liniile `minim: …` și `pozitii: …`.',
      indiciu: 'Ai ambele funcții; în `main` le apelezi și afișezi vectorul de poziții cu o buclă.',
      main: c`${readV}
int poz[100];
int k = pozitii_minim(v, n, poz);
printf("minim: %d\n", minim(v, n));
${printVector('pozitii', 'poz', 'k')}`,
      teste: [
        { input: inp(6, [4, -2, 7, -2, 5, 0]) },
        { input: inp(1, [3]) },
        { input: inp(5, [0, 0, 1, 0, 2]), ascuns: true },
        { input: inp(4, [-1, -5, -5, -1]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 6
const solElimina = c`void elimina(int v[], int *n, int x)
{
    int k = 0;
    for (int i = 0; i < *n; i++)
        if (v[i] != x)
            v[k++] = v[i];
    *n = k;
}
`;
const p6 = prob({
  id: 'eliminare-prim-element',
  titlu: 'Eliminarea aparițiilor primului element',
  sursa: 'Setul 6, problema 6',
  recomandat: true,
  enunt: 'Se cere o funcție care elimină din vector toate aparițiile primului element. De exemplu, `-3 4 -5 -3 -3 6` devine `4 -5 6`. Vectorul se citește în `main`, iar după apel se afișează tot din `main`.',
  cerinte: ['funcția care elimină toate aparițiile unei valori (modifică și numărul de elemente);', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția elimina',
      enunt: 'Scrie funcția `elimina`, care elimină din `v` toate aparițiile valorii `x`, păstrând ordinea celorlalte elemente, și actualizează numărul de elemente prin pointerul `n`.',
      semnatura: 'void elimina(int v[], int *n, int x)',
      parametri: [V,
        { nume: 'n', tip: 'int *', rol: 'adresa variabilei cu numărul de elemente; după apel trebuie să conțină numărul de elemente rămase' },
        { nume: 'x', tip: 'int', rol: 'valoarea de eliminat' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e vectorul modificat și noul `*n`.' },
      indiciu: 'Ca la eliminarea zerourilor din capitolul Tablouri: un al doilea indice `k` arată unde scrii următorul element păstrat. Lucrezi cu `*n` (valoarea), nu cu `n` (adresa); la final `*n = k;`.',
      solutie: solElimina,
      main: c`${readV}
int x;
scanf("%d", &x);
elimina(v, &n, x);
${printVector('rezultat')}`,
      teste: [
        { input: inp(6, [-3, 4, -5, -3, -3, 6], -3) },
        { input: inp(3, [1, 2, 3], 9) },
        { input: inp(4, [5, 5, 5, 5], 5), ascuns: true },
        { input: inp(5, [2, 1, 2, 1, 2], 1), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește vectorul, elimină toate aparițiile primului element (`v[0]`) cu funcția `elimina` și afișează `rezultat:` urmat de vectorul rămas.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` elemente.',
      iesire: 'Linia `rezultat: …` (doar eticheta, dacă nu rămâne niciun element).',
      indiciu: 'Apelul este `elimina(v, &n, v[0]);`. Valoarea `v[0]` se copiază în parametrul `x` în momentul apelului, deci nu contează că `v[0]` se schimbă în timpul eliminării.',
      main: c`${readV}
elimina(v, &n, v[0]);
${printVector('rezultat')}`,
      teste: [
        { input: inp(6, [-3, 4, -5, -3, -3, 6]) },
        { input: inp(3, [7, 7, 7]) },
        { input: inp(1, [4]), ascuns: true },
        { input: inp(7, [0, 1, 0, 2, 0, 3, 0]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 7
const solSepara = c`void separa(int v[], int n, int par[], int *np, int imp[], int *ni)
{
    *np = *ni = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] % 2 == 0)
            par[(*np)++] = v[i];
        else
            imp[(*ni)++] = v[i];
    }
}
`;
const p7 = prob({
  id: 'separa-pare-impare',
  titlu: 'Pare și impare, cu o funcție',
  sursa: 'Setul 6, problema 7',
  recomandat: false,
  enunt: 'Fiind dat un vector de numere naturale, se cere o funcție care construiește alți doi vectori: primul cu elementele pare, al doilea cu elementele impare ale vectorului inițial. Vectorii se afișează din `main`.',
  cerinte: ['funcția care construiește cei doi vectori;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția separa',
      enunt: 'Scrie funcția `separa`, care copiază elementele pare ale lui `v` în `par` și pe cele impare în `imp`, în ordinea în care apar, și pune în `*np` și `*ni` câte elemente au cei doi vectori.',
      semnatura: 'void separa(int v[], int n, int par[], int *np, int imp[], int *ni)',
      parametri: [{ ...V, rol: 'vectorul de numere naturale' }, N,
        { nume: 'par', tip: 'int par[]', rol: 'vectorul elementelor pare (îl completezi)' },
        { nume: 'np', tip: 'int *', rol: 'adresa variabilei cu numărul de elemente pare' },
        { nume: 'imp', tip: 'int imp[]', rol: 'vectorul elementelor impare (îl completezi)' },
        { nume: 'ni', tip: 'int *', rol: 'adresa variabilei cu numărul de elemente impare' }],
      returneaza: { tip: 'void', rol: 'Rezultatele sunt cei doi vectori și numerele lor de elemente.' },
      indiciu: 'Pornește cu `*np = *ni = 0;`. Pentru a adăuga un element: `par[*np] = v[i]; (*np)++;`.',
      solutie: solSepara,
      main: c`${readV}
int par[100], imp[100], np = -1, ni = -1;
separa(v, n, par, &np, imp, &ni);
${printVector('pare', 'par', 'np')}
${printVector('impare', 'imp', 'ni')}`,
      teste: [
        { input: inp(6, [3, 8, 4, 7, 0, 5]) },
        { input: inp(2, [1, 3]) },
        { input: inp(1, [2]), ascuns: true },
        { input: inp(5, [10, 11, 12, 13, 14]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește vectorul, construiește cei doi vectori cu funcția `separa` și afișează-i din `main` pe două linii: `pare: …` și `impare: …`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 100`), pe a doua cele `n` numere naturale.',
      iesire: 'Liniile `pare: …` și `impare: …`.',
      indiciu: 'Declari în `main` doi vectori și două contoare, apoi `separa(v, n, par, &np, imp, &ni);`.',
      main: c`${readV}
int par[100], imp[100], np, ni;
separa(v, n, par, &np, imp, &ni);
${printVector('pare', 'par', 'np')}
${printVector('impare', 'imp', 'ni')}`,
      teste: [
        { input: inp(6, [3, 8, 4, 7, 0, 5]) },
        { input: inp(3, [2, 4, 6]) },
        { input: inp(4, [9, 9, 9, 9]), ascuns: true },
        { input: inp(7, [1, 2, 3, 4, 5, 6, 7]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 8
const solRot1 = c`void roteste_dreapta(int v[], int n)
{
    int aux = v[n - 1];
    for (int i = n - 1; i > 0; i--)
        v[i] = v[i - 1];
    v[0] = aux;
}
`;
const solRotP = c`void roteste(int v[], int n, int p)
{
    for (int k = 0; k < p % n; k++) {
        int aux = v[n - 1];
        for (int i = n - 1; i > 0; i--)
            v[i] = v[i - 1];
        v[0] = aux;
    }
}
`;
const solRotSt = c`void roteste_stanga(int v[], int n, int p)
{
    for (int k = 0; k < p % n; k++) {
        int aux = v[0];
        for (int i = 0; i < n - 1; i++)
            v[i] = v[i + 1];
        v[n - 1] = aux;
    }
}
`;
const readA = c`int a[10][10], m, n;
${readMatrix()}`;
const mat = (m, n, rows) => [[m, n], ...rows];
const M34 = mat(3, 4, [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]);
const p8 = prob({
  id: 'permutare-linii',
  titlu: 'Permutarea circulară a liniilor unei matrice',
  sursa: 'Setul 6, problema 8',
  recomandat: true,
  enunt: 'Se cere o funcție care permută circular la dreapta elementele unui vector, folosită apoi pentru a permuta circular la dreapta fiecare linie `i` a unei matrice cu exact `i` poziții (liniile se numără de la 0). Variantă: permutarea circulară la stânga.',
  cerinte: [
    'funcția care permută un vector la dreapta cu o poziție;',
    'funcția care permută un vector la dreapta cu `p` poziții;',
    'variantă: funcția care permută un vector la stânga cu `p` poziții;',
    'programul complet, pentru o matrice.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Rotire la dreapta cu o poziție',
      enunt: 'Scrie funcția `roteste_dreapta`, care permută circular elementele vectorului cu o poziție la dreapta (ultimul element ajunge primul).',
      semnatura: 'void roteste_dreapta(int v[], int n)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl modifici' }, N],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul primit.' },
      indiciu: 'Salvezi `v[n - 1]`, muți elementele spre dreapta de la sfârșit spre început, apoi pui valoarea salvată în `v[0]`.',
      solutie: solRot1,
      main: c`${readV}
roteste_dreapta(v, n);
${printVector('rezultat')}`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5]) },
        { input: inp(1, [7]) },
        { input: inp(3, [-1, 0, 1]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Rotire la dreapta cu p poziții',
      enunt: 'Scrie funcția `roteste`, care permută circular elementele vectorului cu `p` poziții la dreapta (`p ≥ 0`, poate fi mai mare decât `n`).',
      semnatura: 'void roteste(int v[], int n, int p)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl modifici' }, N, { nume: 'p', tip: 'int', rol: 'numărul de poziții, `0 ≤ p ≤ 1000`' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul primit.' },
      indiciu: 'E suficient să rotești cu `p % n` poziții; repetă rotirea cu o poziție de atâtea ori.',
      solutie: solRotP,
      main: c`${readV}
int p;
scanf("%d", &p);
roteste(v, n, p);
${printVector('rezultat')}`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5], 2) },
        { input: inp(3, [1, 2, 3], 0) },
        { input: inp(4, [1, 2, 3, 4], 9), ascuns: true },
        { input: inp(1, [5], 1000), ascuns: true },
      ],
    }),
    fn({
      id: 't3', titlu: 'Rotire la stânga cu p poziții',
      enunt: 'Scrie funcția `roteste_stanga`, care permută circular elementele vectorului cu `p` poziții la stânga (primul element ajunge ultimul).',
      semnatura: 'void roteste_stanga(int v[], int n, int p)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl modifici' }, N, { nume: 'p', tip: 'int', rol: 'numărul de poziții, `0 ≤ p ≤ 1000`' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul primit.' },
      indiciu: 'Oglinda punctului b): salvezi `v[0]`, muți elementele spre stânga și pui valoarea salvată în `v[n - 1]`.',
      solutie: solRotSt,
      main: c`${readV}
int p;
scanf("%d", &p);
roteste_stanga(v, n, p);
${printVector('rezultat')}`,
      teste: [
        { input: inp(5, [1, 2, 3, 4, 5], 2) },
        { input: inp(2, [8, 9], 1) },
        { input: inp(4, [1, 2, 3, 4], 7), ascuns: true },
      ],
    }),
    prog({
      foloseste: ['t2', 't3'],
      enunt: 'Citește o matrice cu `m` linii și `n` coloane. Afișează linia `dreapta:` și matricea în care fiecare linie `i` a fost permutată circular la dreapta cu `i` poziții. Apoi afișează linia `stanga:` și matricea **inițială** în care fiecare linie `i` a fost permutată la stânga cu `i` poziții.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Linia `dreapta:`, matricea, linia `stanga:`, matricea; fiecare linie a matricei pe un rând, cu elementele separate prin spații.',
      indiciu: 'Linia `i` a matricei, `a[i]`, este un vector de `n` elemente, deci poți scrie `roteste(a[i], n, i);`. Pentru a doua parte ai nevoie de o copie a matricei inițiale.',
      main: c`int a[10][10], b[10][10], m, n;
${readMatrix()}
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        b[i][j] = a[i][j];
for (int i = 0; i < m; i++)
    roteste(a[i], n, i);
printf("dreapta:\n");
${printMatrix()}
for (int i = 0; i < m; i++)
    roteste_stanga(b[i], n, i);
printf("stanga:\n");
${printMatrix('b')}`,
      teste: [
        { input: inp(...M34) },
        { input: inp(...mat(1, 3, [[4, 5, 6]])) },
        { input: inp(...mat(4, 2, [[1, 2], [3, 4], [5, 6], [7, 8]])), ascuns: true },
        { input: inp(...mat(3, 3, [[1, 0, 0], [0, 1, 0], [0, 0, 1]])), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 9
const solSL = c`double suma_linie(double a[][10], int n, int i)
{
    double s = 0;
    for (int j = 0; j < n; j++)
        s += a[i][j];
    return s;
}
`;
const solSC = c`double suma_coloana(double a[][10], int m, int j)
{
    double s = 0;
    for (int i = 0; i < m; i++)
        s += a[i][j];
    return s;
}
`;
const readD = c`double a[10][10];
int m, n;
scanf("%d%d", &m, &n);
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        scanf("%lf", &a[i][j]);`;
const D = { nume: 'a', tip: 'double a[][10]', rol: 'matricea de numere reale' };
const p9 = prob({
  id: 'suma-maxima-linie-coloana',
  titlu: 'Linia și coloana cu suma maximă',
  sursa: 'Setul 6, problema 9',
  recomandat: false,
  enunt: 'Fie `a` o matrice cu `m` linii și `n` coloane, cu elemente numere reale. Se cere linia `L` și coloana `C` pe care suma elementelor este maximă (indicii se numără de la 0).',
  cerinte: ['funcția care calculează suma unei linii;', 'funcția care calculează suma unei coloane;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Suma unei linii',
      enunt: 'Scrie funcția `suma_linie`, care returnează suma elementelor de pe linia `i` a matricei.',
      semnatura: 'double suma_linie(double a[][10], int n, int i)',
      parametri: [D, { nume: 'n', tip: 'int', rol: 'numărul de coloane' }, { nume: 'i', tip: 'int', rol: 'indicele liniei' }],
      returneaza: { tip: 'double', rol: 'suma elementelor de pe linia `i`' },
      indiciu: 'Linia `i` e fixă; parcurgi coloanele `j` de la 0 la `n - 1`.',
      solutie: solSL,
      main: c`${readD}
for (int i = 0; i < m; i++)
    printf("linia %d: %.2f\n", i, suma_linie(a, n, i));`,
      teste: [
        { input: inp([2, 3], [1.5, 2, -1], [0.25, 0.25, 4]) },
        { input: inp([1, 1], [-3.5]) },
        { input: inp([3, 2], [1, 1], [2.5, 2.5], [-1, 0.5]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Suma unei coloane',
      enunt: 'Scrie funcția `suma_coloana`, care returnează suma elementelor de pe coloana `j` a matricei.',
      semnatura: 'double suma_coloana(double a[][10], int m, int j)',
      parametri: [D, { nume: 'm', tip: 'int', rol: 'numărul de linii' }, { nume: 'j', tip: 'int', rol: 'indicele coloanei' }],
      returneaza: { tip: 'double', rol: 'suma elementelor de pe coloana `j`' },
      indiciu: 'Acum coloana `j` e fixă; parcurgi liniile `i`.',
      solutie: solSC,
      main: c`${readD}
for (int j = 0; j < n; j++)
    printf("coloana %d: %.2f\n", j, suma_coloana(a, m, j));`,
      teste: [
        { input: inp([2, 3], [1.5, 2, -1], [0.25, 0.25, 4]) },
        { input: inp([1, 1], [-3.5]) },
        { input: inp([3, 2], [1, 1], [2.5, 2.5], [-1, 0.5]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește matricea și afișează pe două linii `linia L (suma S)` și `coloana C (suma S)`, unde `L` și `C` sunt linia și coloana cu suma maximă, iar `S` suma lor, cu 2 zecimale. Dacă mai multe au aceeași sumă maximă, alege-o pe prima.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere reale.',
      iesire: 'Liniile `linia L (suma S)` și `coloana C (suma S)`.',
      indiciu: 'Citirea unui `double` se face cu `%lf`, iar afișarea cu 2 zecimale cu `%.2f`. Pentru maxim păstrezi și indicele, și suma.',
      main: c`${readD}
int L = 0, C = 0;
for (int i = 1; i < m; i++)
    if (suma_linie(a, n, i) > suma_linie(a, n, L))
        L = i;
for (int j = 1; j < n; j++)
    if (suma_coloana(a, m, j) > suma_coloana(a, m, C))
        C = j;
printf("linia %d (suma %.2f)\n", L, suma_linie(a, n, L));
printf("coloana %d (suma %.2f)\n", C, suma_coloana(a, m, C));`,
      teste: [
        { input: inp([2, 3], [1.5, 2, -1], [0.25, 0.25, 4]) },
        { input: inp([1, 1], [-3.5]) },
        { input: inp([3, 3], [1, 2, 3], [3, 2, 1], [0, 0, 7.5]), ascuns: true },
        { input: inp([2, 2], [-1, -2], [-3, -0.5]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 10
const solIdentici = c`int identici(int a[], int na, int b[], int nb)
{
    if (na != nb)
        return 0;
    for (int i = 0; i < na; i++)
        if (a[i] != b[i])
            return 0;
    return 1;
}
`;
const p10 = prob({
  id: 'vectori-identici',
  titlu: 'Vectori identici, matrice identice',
  sursa: 'Setul 6, problema 10',
  recomandat: true,
  enunt: 'Se cere o funcție care verifică dacă doi vectori sunt identici (ca număr de elemente și ca valori). Funcția se folosește apoi pentru a verifica dacă două matrice sunt identice.',
  cerinte: ['funcția care compară doi vectori;', 'programul complet, care compară două matrice.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția identici',
      enunt: 'Scrie funcția `identici`, care returnează `1` dacă vectorii `a` (cu `na` elemente) și `b` (cu `nb` elemente) au același număr de elemente și aceleași valori, pe aceleași poziții, și `0` în caz contrar.',
      semnatura: 'int identici(int a[], int na, int b[], int nb)',
      parametri: [
        { nume: 'a', tip: 'int a[]', rol: 'primul vector' }, { nume: 'na', tip: 'int', rol: 'numărul de elemente din `a`' },
        { nume: 'b', tip: 'int b[]', rol: 'al doilea vector' }, { nume: 'nb', tip: 'int', rol: 'numărul de elemente din `b`' }],
      returneaza: { tip: 'int', rol: '`1` dacă vectorii sunt identici, altfel `0`' },
      indiciu: 'Dacă numerele de elemente diferă, poți returna `0` direct. Altfel compari element cu element.',
      solutie: solIdentici,
      main: c`int a[100], na, b[100], nb;
${readVector('a', 'na')}
${readVector('b', 'nb')}
printf("%d\n", identici(a, na, b, nb));`,
      teste: [
        { input: inp(3, [1, 2, 3], 3, [1, 2, 3]) },
        { input: inp(3, [1, 2, 3], 3, [1, 2, 4]) },
        { input: inp(2, [5, 5], 3, [5, 5, 5]), ascuns: true },
        { input: inp(1, [0], 1, [0]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește două matrice și afișează `matrice identice` dacă au aceleași dimensiuni și aceleași elemente, altfel `matrice diferite`. Folosește funcția `identici` pentru a compara liniile.',
      intrare: 'Pe prima linie `m1 n1`, apoi prima matrice; apoi `m2 n2` și a doua matrice (dimensiuni între 1 și 10).',
      iesire: 'Mesajul `matrice identice` sau `matrice diferite`.',
      indiciu: 'Dacă numerele de linii diferă, matricele sunt diferite. Altfel compari linie cu linie: `identici(a[i], n1, b[i], n2)`; dacă `n1 != n2`, funcția returnează deja 0.',
      main: c`int a[10][10], b[10][10], m1, n1, m2, n2;
${readMatrix('a', 'm1', 'n1')}
${readMatrix('b', 'm2', 'n2')}
int la_fel = (m1 == m2);
for (int i = 0; i < m1 && la_fel; i++)
    if (!identici(a[i], n1, b[i], n2))
        la_fel = 0;
printf("%s\n", la_fel ? "matrice identice" : "matrice diferite");`,
      teste: [
        { input: inp([2, 2], [1, 2], [3, 4], [2, 2], [1, 2], [3, 4]) },
        { input: inp([2, 2], [1, 2], [3, 4], [2, 2], [1, 2], [3, 5]) },
        { input: inp([1, 3], [1, 2, 3], [3, 1], [1], [2], [3]), ascuns: true },
        { input: inp([2, 3], [0, 0, 0], [0, 0, 0], [2, 2], [0, 0], [0, 0]), ascuns: true },
        { input: inp([1, 1], [9], [1, 1], [9]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 11
const solCitMat = c`void citeste_matrice(int a[][10], int *m, int *n)
{
    scanf("%d%d", m, n);
    for (int i = 0; i < *m; i++)
        for (int j = 0; j < *n; j++)
            scanf("%d", &a[i][j]);
}
`;
const solCitVec = c`void citeste_vector(int v[], int *n)
{
    scanf("%d", n);
    for (int i = 0; i < *n; i++)
        scanf("%d", &v[i]);
}
`;
const solInloc = c`int inlocuieste_linie(int a[][10], int m, int n, int l, int v[], int nv)
{
    if (l < 0 || l >= m || nv != n)
        return 0;
    for (int j = 0; j < n; j++)
        a[l][j] = v[j];
    return 1;
}
`;
const p11 = prob({
  id: 'vector-in-matrice',
  titlu: 'Vectorul printre liniile matricei',
  sursa: 'Setul 6, problema 11',
  recomandat: false,
  enunt: 'Se cer funcții care citesc de la tastatură o matrice și un vector. Folosind funcția `identici` de la problema 10, se verifică dacă vectorul coincide cu una sau mai multe linii ale matricei. Variantă: dacă vectorul nu coincide cu nicio linie, el înlocuiește o linie dată a matricei, dacă e posibil.',
  cerinte: [
    'funcția care citește o matrice;',
    'funcția care citește un vector;',
    'programul complet, care afișează liniile egale cu vectorul;',
    'variantă: funcția care înlocuiește o linie a matricei cu vectorul.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea unei matrice',
      enunt: 'Scrie funcția `citeste_matrice`, care citește de la tastatură numărul de linii, numărul de coloane și apoi elementele matricei, linie cu linie.',
      semnatura: 'void citeste_matrice(int a[][10], int *m, int *n)',
      parametri: [{ ...A, rol: 'matricea în care citești' },
        { nume: 'm', tip: 'int *', rol: 'adresa variabilei în care pui numărul de linii' },
        { nume: 'n', tip: 'int *', rol: 'adresa variabilei în care pui numărul de coloane' }],
      returneaza: { tip: 'void', rol: 'Rezultatele sunt matricea și dimensiunile ei.' },
      indiciu: '`m` este deja o adresă, deci la `scanf` scrii `scanf("%d%d", m, n);`, fără `&`. În bucle folosești valorile, `*m` și `*n`.',
      solutie: solCitMat,
      main: c`int a[10][10], m, n;
citeste_matrice(a, &m, &n);
printf("%d linii, %d coloane\n", m, n);
${printMatrix()}`,
      teste: [
        { input: inp([2, 3], [1, 2, 3], [4, 5, 6]) },
        { input: inp([1, 1], [-5]) },
        { input: inp([3, 2], [1, 2], [3, 4], [5, 6]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Citirea unui vector',
      enunt: 'Scrie funcția `citeste_vector`, care citește numărul de elemente și apoi elementele vectorului.',
      semnatura: 'void citeste_vector(int v[], int *n)',
      parametri: [{ ...V, rol: 'vectorul în care citești' }, { nume: 'n', tip: 'int *', rol: 'adresa variabilei în care pui numărul de elemente' }],
      returneaza: { tip: 'void', rol: 'Rezultatele sunt vectorul și numărul lui de elemente.' },
      indiciu: 'La fel ca la punctul a): `scanf("%d", n);` (fără `&`), apoi bucla până la `*n`.',
      solutie: solCitVec,
      main: c`int v[100], n;
citeste_vector(v, &n);
printf("%d elemente\n", n);
${printVector('v')}`,
      teste: [
        { input: inp(4, [7, -1, 0, 3]) },
        { input: inp(1, [9]) },
        { input: inp(6, [1, 1, 2, 3, 5, 8]), ascuns: true },
      ],
    }),
    prog({
      extern: [{ ref: 'vectori-identici/t1', solutie: solIdentici }],
      enunt: 'Citește matricea și vectorul cu funcțiile de la a) și b). Dacă vectorul coincide cu unele linii, afișează `linii:` urmat de indicii lor (de la 0). Altfel afișează `vectorul nu apare in matrice`.\n\nFuncția `identici` de la problema 10 e adusă automat în editor (așa cum ai scris-o acolo).',
      intrare: 'Pe prima linie `m n`, apoi matricea; apoi `k` (numărul de elemente ale vectorului) și cele `k` elemente.',
      iesire: 'Linia `linii: …` sau mesajul `vectorul nu apare in matrice`.',
      indiciu: 'Compari vectorul cu fiecare linie: `identici(a[i], n, v, k)`. Ține minte într-o variabilă dacă ai găsit cel puțin o linie.',
      main: c`int a[10][10], m, n, v[100], k;
citeste_matrice(a, &m, &n);
citeste_vector(v, &k);
int gasite = 0;
for (int i = 0; i < m; i++)
    if (identici(a[i], n, v, k)) {
        if (gasite == 0)
            printf("linii:");
        printf(" %d", i);
        gasite++;
    }
if (gasite == 0)
    printf("vectorul nu apare in matrice");
printf("\n");`,
      teste: [
        { input: inp([3, 3], [1, 2, 3], [4, 5, 6], [1, 2, 3], 3, [1, 2, 3]) },
        { input: inp([2, 2], [1, 2], [3, 4], 2, [2, 1]) },
        { input: inp([2, 3], [1, 2, 3], [4, 5, 6], 2, [1, 2]), ascuns: true },
        { input: inp([3, 1], [5], [5], [5], 1, [5]), ascuns: true },
      ],
    }),
    fn({
      id: 't4', titlu: 'Înlocuirea unei linii', greu: true,
      enunt: 'Variantă: scrie funcția `inlocuieste_linie`, care înlocuiește linia `l` a matricei cu vectorul `v`, dacă acest lucru e posibil: `l` trebuie să fie o linie existentă, iar vectorul trebuie să aibă exact `n` elemente. Funcția returnează `1` dacă a făcut înlocuirea și `0` altfel (caz în care matricea rămâne neschimbată).',
      semnatura: 'int inlocuieste_linie(int a[][10], int m, int n, int l, int v[], int nv)',
      parametri: [{ ...A, rol: 'matricea, pe care o modifici' },
        { nume: 'm', tip: 'int', rol: 'numărul de linii' }, { nume: 'n', tip: 'int', rol: 'numărul de coloane' },
        { nume: 'l', tip: 'int', rol: 'linia de înlocuit (orice număr întreg)' },
        { nume: 'v', tip: 'int v[]', rol: 'vectorul cu valorile noi' }, { nume: 'nv', tip: 'int', rol: 'numărul de elemente din `v`' }],
      returneaza: { tip: 'int', rol: '`1` dacă înlocuirea s-a făcut, `0` dacă nu e posibilă' },
      indiciu: 'Verifică întâi condițiile (`0 ≤ l < m` și `nv == n`); doar dacă sunt îndeplinite copiezi `v[j]` în `a[l][j]`.',
      solutie: solInloc,
      main: c`int a[10][10], m, n, v[100], nv, l;
${readMatrix()}
${readVector('v', 'nv')}
scanf("%d", &l);
printf("rezultat: %d\n", inlocuieste_linie(a, m, n, l, v, nv));
${printMatrix()}`,
      teste: [
        { input: inp([2, 3], [1, 2, 3], [4, 5, 6], 3, [7, 8, 9], 1) },
        { input: inp([2, 3], [1, 2, 3], [4, 5, 6], 2, [7, 8], 0) },
        { input: inp([2, 2], [1, 2], [3, 4], 2, [0, 0], 2), ascuns: true },
        { input: inp([3, 1], [1], [2], [3], 1, [9], 0), ascuns: true },
        { input: inp([2, 2], [1, 2], [3, 4], 2, [5, 5], -1), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 12
const solSchimbVec = c`void interschimba(int a[], int b[], int n)
{
    for (int i = 0; i < n; i++) {
        int aux = a[i];
        a[i] = b[i];
        b[i] = aux;
    }
}
`;
const solSchimbCol = c`void interschimba_coloane(int a[][10], int m, int c1, int c2)
{
    for (int i = 0; i < m; i++) {
        int aux = a[i][c1];
        a[i][c1] = a[i][c2];
        a[i][c2] = aux;
    }
}
`;
const p12 = prob({
  id: 'interschimbare-vectori',
  titlu: 'Interschimbarea a doi vectori',
  sursa: 'Setul 6, problema 12',
  recomandat: false,
  enunt: 'Se cere o funcție care interschimbă valorile a doi vectori de aceeași dimensiune, folosită apoi pentru a interschimba două linii ale unei matrice. Se interschimbă și două coloane.',
  cerinte: [
    'funcția care interschimbă doi vectori;',
    'funcția care interschimbă două coloane ale unei matrice;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Interschimbarea a doi vectori',
      enunt: 'Scrie funcția `interschimba`, care schimbă între ele valorile vectorilor `a` și `b`, element cu element.',
      semnatura: 'void interschimba(int a[], int b[], int n)',
      parametri: [{ nume: 'a', tip: 'int a[]', rol: 'primul vector' }, { nume: 'b', tip: 'int b[]', rol: 'al doilea vector' },
        { nume: 'n', tip: 'int', rol: 'numărul de elemente al fiecăruia' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct cei doi vectori.' },
      indiciu: 'Pentru fiecare `i`, interschimbi `a[i]` cu `b[i]` printr-o variabilă `aux`.',
      solutie: solSchimbVec,
      main: c`int a[100], b[100], n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%d", &a[i]);
for (int i = 0; i < n; i++)
    scanf("%d", &b[i]);
interschimba(a, b, n);
${printVector('a', 'a')}
${printVector('b', 'b')}`,
      teste: [
        { input: inp(3, [1, 2, 3], [4, 5, 6]) },
        { input: inp(1, [7], [-7]) },
        { input: inp(4, [0, 0, 0, 0], [1, 2, 3, 4]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Interschimbarea a două coloane',
      enunt: 'Scrie funcția `interschimba_coloane`, care interschimbă coloanele `c1` și `c2` ale matricei.\n\nO coloană nu este un vector în memorie (elementele ei nu sunt consecutive), deci aici nu poți folosi funcția de la a).',
      semnatura: 'void interschimba_coloane(int a[][10], int m, int c1, int c2)',
      parametri: [{ ...A, rol: 'matricea, pe care o modifici' }, { nume: 'm', tip: 'int', rol: 'numărul de linii' },
        { nume: 'c1', tip: 'int', rol: 'prima coloană (indice valid)' }, { nume: 'c2', tip: 'int', rol: 'a doua coloană (indice valid)' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct matricea.' },
      indiciu: 'Pe fiecare linie `i`, interschimbi `a[i][c1]` cu `a[i][c2]`.',
      solutie: solSchimbCol,
      main: c`${readA}
int c1, c2;
scanf("%d%d", &c1, &c2);
interschimba_coloane(a, m, c1, c2);
${printMatrix()}`,
      teste: [
        { input: inp(...M34, [0, 3]) },
        { input: inp([2, 2], [1, 2], [3, 4], [1, 1]) },
        { input: inp([3, 3], [1, 2, 3], [4, 5, 6], [7, 8, 9], [2, 1]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește matricea, apoi indicii `l1 l2` a două linii și `c1 c2` a două coloane (toți valizi). Interschimbă liniile cu funcția de la a) și coloanele cu funcția de la b), apoi afișează matricea.',
      intrare: 'Pe prima linie `m n`, apoi matricea; apoi o linie cu `l1 l2` și una cu `c1 c2`.',
      iesire: 'Matricea finală, câte o linie pe rând.',
      indiciu: 'Liniile `a[l1]` și `a[l2]` sunt vectori de `n` elemente: `interschimba(a[l1], a[l2], n);`.',
      main: c`${readA}
int l1, l2, c1, c2;
scanf("%d%d%d%d", &l1, &l2, &c1, &c2);
interschimba(a[l1], a[l2], n);
interschimba_coloane(a, m, c1, c2);
${printMatrix()}`,
      teste: [
        { input: inp(...M34, [0, 2], [0, 1]) },
        { input: inp([2, 2], [1, 2], [3, 4], [0, 1], [0, 1]) },
        { input: inp([3, 2], [1, 2], [3, 4], [5, 6], [1, 1], [1, 0]), ascuns: true },
        { input: inp([1, 3], [7, 8, 9], [0, 0], [0, 2]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 13
const solSort = c`void sorteaza(int v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (v[i] > v[j]) {
                int aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
}
`;
const p13 = prob({
  id: 'ordonarea-liniilor',
  titlu: 'Ordonarea fiecărei linii',
  sursa: 'Setul 6, problema 13',
  recomandat: true,
  enunt: 'Se citește o matrice de numere întregi cu `m` linii și `n` coloane. Se cere o funcție care ordonează crescător un vector, folosită apoi pentru a ordona crescător fiecare linie a matricei.',
  cerinte: ['funcția care ordonează crescător un vector;', 'programul complet, pentru matrice.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția sorteaza',
      enunt: 'Scrie funcția `sorteaza`, care ordonează crescător elementele vectorului (cu orice metodă de sortare).',
      semnatura: 'void sorteaza(int v[], int n)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl ordonezi' }, N],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul.' },
      indiciu: 'Cea mai simplă metodă: pentru fiecare `i`, compari `v[i]` cu toate `v[j]`, `j > i`, și le interschimbi dacă `v[i] > v[j]`.',
      solutie: solSort,
      main: c`${readV}
sorteaza(v, n);
${printVector('sortat')}`,
      teste: [
        { input: inp(6, [5, -1, 3, 3, 0, 9]) },
        { input: inp(1, [4]) },
        { input: inp(5, [5, 4, 3, 2, 1]), ascuns: true },
        { input: inp(4, [-2, -2, -3, 10]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește matricea, ordonează crescător fiecare linie folosind funcția `sorteaza` și afișează matricea.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea, câte o linie pe rând.',
      indiciu: 'Linia `i` este vectorul `a[i]`: `sorteaza(a[i], n);`.',
      main: c`${readA}
for (int i = 0; i < m; i++)
    sorteaza(a[i], n);
${printMatrix()}`,
      teste: [
        { input: inp(...mat(3, 4, [[4, 3, 2, 1], [0, 5, -5, 1], [7, 7, 1, 7]])) },
        { input: inp([1, 1], [3]) },
        { input: inp(...mat(2, 5, [[9, 8, 7, 6, 5], [1, 3, 5, 2, 4]])), ascuns: true },
        { input: inp(...mat(4, 1, [[3], [1], [2], [0]])), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 14
const solSortDesc = c`void sorteaza_desc(int v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (v[i] < v[j]) {
                int aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
}
`;
const solSortPareDesc = c`void sorteaza_pare_desc(int v[], int n)
{
    for (int i = 0; i < n - 1; i++) {
        if (v[i] % 2 != 0)
            continue;
        for (int j = i + 1; j < n; j++)
            if (v[j] % 2 == 0 && v[i] < v[j]) {
                int aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
    }
}
`;
const M14 = mat(4, 5, [[3, 8, 2, 5, 6], [1, 9, 4, 7, 2], [10, 4, 7, 12, 3], [6, 5, 8, 1, 4]]);
const p14 = prob({
  id: 'ordonare-linii-pare',
  titlu: 'Ordonarea liniilor cu număr par',
  sursa: 'Setul 6, problema 14',
  recomandat: false,
  enunt: 'Variantă a problemei 13, pentru o matrice de numere întregi. Liniile cu număr par sunt liniile `0, 2, 4, …`.',
  cerinte: [
    'funcția care ordonează descrescător un vector;',
    'programul care ordonează descrescător liniile cu număr par;',
    'funcția care ordonează descrescător doar elementele pare ale unui vector;',
    'programul care ordonează descrescător elementele pare de pe liniile cu număr par.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Ordonare descrescătoare',
      enunt: 'Scrie funcția `sorteaza_desc`, care ordonează descrescător elementele vectorului.',
      semnatura: 'void sorteaza_desc(int v[], int n)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl ordonezi' }, N],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul.' },
      indiciu: 'Ca sortarea crescătoare, dar interschimbi când `v[i] < v[j]`.',
      solutie: solSortDesc,
      main: c`${readV}
sorteaza_desc(v, n);
${printVector('sortat')}`,
      teste: [
        { input: inp(6, [5, -1, 3, 3, 0, 9]) },
        { input: inp(1, [4]) },
        { input: inp(5, [1, 2, 3, 4, 5]), ascuns: true },
      ],
    }),
    prog({
      id: 'p1', titlu: 'Liniile pare, descrescător',
      foloseste: ['t1'],
      enunt: 'Citește matricea și ordonează descrescător liniile cu număr par (`0, 2, 4, …`), folosind funcția de la a). Afișează matricea.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea, câte o linie pe rând.',
      indiciu: 'Bucla pe linii poate merge din 2 în 2: `for (int i = 0; i < m; i += 2)`.',
      main: c`${readA}
for (int i = 0; i < m; i += 2)
    sorteaza_desc(a[i], n);
${printMatrix()}`,
      teste: [
        { input: inp(...M14) },
        { input: inp([1, 3], [1, 2, 3]) },
        { input: inp(...mat(3, 2, [[1, 2], [3, 4], [5, 6]])), ascuns: true },
      ],
    }),
    fn({
      id: 't3', titlu: 'Doar elementele pare, descrescător', greu: true,
      enunt: 'Scrie funcția `sorteaza_pare_desc`, care ordonează descrescător **doar elementele pare** ale vectorului: ele își schimbă locurile între ele, iar elementele impare rămân pe pozițiile lor.',
      semnatura: 'void sorteaza_pare_desc(int v[], int n)',
      parametri: [{ ...V, rol: 'vectorul, pe care îl modifici' }, N],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct vectorul.' },
      exemplu: 'Pentru `v = 3 8 2 5 6`, elementele pare `8 2 6` ajung în ordinea `8 6 2` pe pozițiile 1, 2 și 4, deci vectorul devine `3 8 6 5 2`.',
      indiciu: 'Aceeași sortare prin interschimbare, dar compari doar perechi în care **ambele** elemente sunt pare: sari peste `i` dacă `v[i]` e impar, și peste `j` dacă `v[j]` e impar.',
      solutie: solSortPareDesc,
      main: c`${readV}
sorteaza_pare_desc(v, n);
${printVector('rezultat')}`,
      teste: [
        { input: inp(5, [3, 8, 2, 5, 6]) },
        { input: inp(4, [1, 3, 5, 7]) },
        { input: inp(6, [2, 1, 4, 3, 6, 5]), ascuns: true },
        { input: inp(5, [-4, 7, 0, -2, 9]), ascuns: true },
      ],
    }),
    prog({
      id: 'p2', titlu: 'Elementele pare de pe liniile pare', greu: true,
      foloseste: ['t3'],
      enunt: 'Citește matricea și, pe fiecare linie cu număr par (`0, 2, 4, …`), ordonează descrescător doar elementele pare, folosind funcția de la c). Afișează matricea.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea, câte o linie pe rând.',
      indiciu: 'La fel ca la b), doar că apelezi `sorteaza_pare_desc(a[i], n)`.',
      main: c`${readA}
for (int i = 0; i < m; i += 2)
    sorteaza_pare_desc(a[i], n);
${printMatrix()}`,
      teste: [
        { input: inp(...M14) },
        { input: inp([1, 4], [1, 2, 3, 4]) },
        { input: inp(...mat(3, 3, [[2, 4, 6], [2, 4, 6], [6, 5, 4]])), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 15
const solSumaV = c`int suma(int v[], int n)
{
    int s = 0;
    for (int i = 0; i < n; i++)
        s += v[i];
    return s;
}
`;
const solSchimbLinii = c`void schimba_linii(int a[][10], int n, int i, int j)
{
    for (int k = 0; k < n; k++) {
        int aux = a[i][k];
        a[i][k] = a[j][k];
        a[j][k] = aux;
    }
}
`;
const p15 = prob({
  id: 'linii-dupa-suma',
  titlu: 'Liniile ordonate după sumă',
  sursa: 'Setul 6, problema 15',
  recomandat: true,
  enunt: 'Se citește o matrice de numere întregi cu `m` linii și `n` coloane. Se cere ordonarea liniilor matricei crescător după suma elementelor lor, folosind funcții potrivite.',
  cerinte: ['funcția care calculează suma unui vector;', 'funcția care interschimbă două linii ale matricei;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Suma unui vector',
      enunt: 'Scrie funcția `suma`, care returnează suma elementelor vectorului.',
      semnatura: 'int suma(int v[], int n)',
      parametri: [V, N],
      returneaza: { tip: 'int', rol: 'suma elementelor' },
      indiciu: 'Un acumulator pornit de la 0.',
      solutie: solSumaV,
      main: c`${readV}
printf("suma: %d\n", suma(v, n));`,
      teste: [{ input: inp(4, [1, 2, 3, 4]) }, { input: inp(1, [-7]) }, { input: inp(5, [10, -10, 3, -3, 0]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Interschimbarea a două linii',
      enunt: 'Scrie funcția `schimba_linii`, care interschimbă liniile `i` și `j` ale matricei (care are `n` coloane).',
      semnatura: 'void schimba_linii(int a[][10], int n, int i, int j)',
      parametri: [{ ...A, rol: 'matricea, pe care o modifici' }, { nume: 'n', tip: 'int', rol: 'numărul de coloane' },
        { nume: 'i', tip: 'int', rol: 'prima linie' }, { nume: 'j', tip: 'int', rol: 'a doua linie' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică direct matricea.' },
      indiciu: 'Pentru fiecare coloană `k`, interschimbi `a[i][k]` cu `a[j][k]`.',
      solutie: solSchimbLinii,
      main: c`${readA}
int i, j;
scanf("%d%d", &i, &j);
schimba_linii(a, n, i, j);
${printMatrix()}`,
      teste: [
        { input: inp(...M34, [0, 2]) },
        { input: inp([2, 1], [5], [6], [1, 0]) },
        { input: inp(...M34, [1, 1]), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește matricea și ordonează-i liniile crescător după suma elementelor. La sume egale, liniile își păstrează ordinea inițială. Afișează matricea.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea ordonată, câte o linie pe rând.',
      indiciu: 'Folosește metoda bulelor pe linii: compari `suma(a[i], n)` cu `suma(a[i + 1], n)` și, dacă prima e mai mare, `schimba_linii(a, n, i, i + 1)`. Metoda bulelor nu schimbă ordinea liniilor cu sume egale.',
      main: c`${readA}
int schimbat;
do {
    schimbat = 0;
    for (int i = 0; i < m - 1; i++)
        if (suma(a[i], n) > suma(a[i + 1], n)) {
            schimba_linii(a, n, i, i + 1);
            schimbat = 1;
        }
} while (schimbat);
${printMatrix()}`,
      teste: [
        { input: inp(...mat(3, 3, [[5, 5, 5], [1, 1, 1], [3, 3, 3]])) },
        { input: inp(...mat(4, 2, [[2, 2], [0, 4], [1, 0], [9, -9]])) },
        { input: inp([1, 3], [1, 2, 3]), ascuns: true },
        { input: inp(...mat(5, 2, [[10, 0], [-1, -1], [3, 4], [0, 0], [5, 5]])), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 16
const solMonoton = c`int strict_monoton(int v[], int n)
{
    int cresc = 1, desc = 1;
    for (int i = 0; i < n - 1; i++) {
        if (v[i] >= v[i + 1])
            cresc = 0;
        if (v[i] <= v[i + 1])
            desc = 0;
    }
    return cresc || desc;
}
`;
const solElimLinie = c`void elimina_linie(int a[][10], int *m, int n, int l)
{
    for (int i = l; i < *m - 1; i++)
        for (int j = 0; j < n; j++)
            a[i][j] = a[i + 1][j];
    (*m)--;
}
`;
const p16 = prob({
  id: 'eliminare-linii-neordonate',
  titlu: 'Eliminarea liniilor neordonate',
  sursa: 'Setul 6, problema 16',
  recomandat: false,
  enunt: 'Se citesc dimensiunile și valorile unei matrice. Se cere eliminarea din matrice a liniilor care nu au elementele ordonate strict crescător sau strict descrescător, apoi afișarea matricei rezultate.',
  cerinte: [
    'funcția care verifică dacă un vector e strict monoton;',
    'funcția care elimină o linie din matrice (modificând matricea inițială);',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Strict crescător sau strict descrescător?',
      enunt: 'Scrie funcția `strict_monoton`, care returnează `1` dacă elementele vectorului sunt ordonate strict crescător sau strict descrescător, și `0` altfel. Un vector cu un singur element se consideră ordonat.',
      semnatura: 'int strict_monoton(int v[], int n)',
      parametri: [V, N],
      returneaza: { tip: 'int', rol: '`1` dacă vectorul e strict crescător sau strict descrescător, altfel `0`' },
      indiciu: 'Ține două variabile, `cresc` și `desc`, pornite de la 1. O pereche cu `v[i] >= v[i + 1]` strică „strict crescător”; una cu `v[i] <= v[i + 1]` strică „strict descrescător”.',
      solutie: solMonoton,
      main: c`${readV}
printf("%d\n", strict_monoton(v, n));`,
      teste: [
        { input: inp(4, [3, 6, 9, 11]) },
        { input: inp(4, [2, 13, 4, 6]) },
        { input: inp(3, [6, 5, 4]), ascuns: true },
        { input: inp(3, [1, 1, 2]), ascuns: true },
        { input: inp(1, [5]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Eliminarea unei linii', greu: true,
      enunt: 'Scrie funcția `elimina_linie`, care elimină linia `l` din matrice: liniile de sub ea urcă o poziție, iar numărul de linii scade cu 1.',
      semnatura: 'void elimina_linie(int a[][10], int *m, int n, int l)',
      parametri: [{ ...A, rol: 'matricea, pe care o modifici' },
        { nume: 'm', tip: 'int *', rol: 'adresa variabilei cu numărul de linii (scade cu 1)' },
        { nume: 'n', tip: 'int', rol: 'numărul de coloane' }, { nume: 'l', tip: 'int', rol: 'linia eliminată, `0 ≤ l < *m`' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică matricea și `*m`.' },
      indiciu: 'Pentru fiecare linie `i` de la `l` la `*m - 2`, copiezi linia `i + 1` peste linia `i`. La final `(*m)--;`.',
      solutie: solElimLinie,
      main: c`${readA}
int l;
scanf("%d", &l);
elimina_linie(a, &m, n, l);
printf("%d linii\n", m);
${printMatrix()}`,
      teste: [
        { input: inp(...M34, 1) },
        { input: inp(...M34, 2) },
        { input: inp([1, 2], [1, 2], 0), ascuns: true },
        { input: inp(...M34, 0), ascuns: true },
      ],
    }),
    prog({
      enunt: 'Citește matricea și elimină liniile care nu sunt strict crescătoare sau strict descrescătoare. Afișează matricea rămasă sau, dacă nu rămâne nicio linie, mesajul `nicio linie`.',
      intrare: 'Pe prima linie `m n` (`1 ≤ m, n ≤ 10`), apoi `m` linii cu câte `n` numere.',
      iesire: 'Matricea rămasă sau mesajul `nicio linie`.',
      indiciu: 'Atenție la parcurgere: după ce elimini linia `i`, pe poziția `i` urcă linia următoare, care trebuie verificată și ea. Deci crești `i` doar când nu ai eliminat.',
      main: c`${readA}
int i = 0;
while (i < m) {
    if (!strict_monoton(a[i], n))
        elimina_linie(a, &m, n, i);
    else
        i++;
}
if (m == 0) {
    printf("nicio linie\n");
} else {
    ${indent(printMatrix(), 4).trimStart()}
}`,
      teste: [
        { input: inp(...mat(4, 4, [[4, 4, 0, 3], [6, 9, 11, 13], [2, 13, 4, 6], [6, 5, 4, 2]])) },
        { input: inp(...mat(2, 3, [[1, 1, 1], [3, 2, 2]])) },
        { input: inp(...mat(5, 3, [[1, 2, 3], [1, 2, 2], [0, 0, 1], [9, 5, 1], [7, 8, 9]])), ascuns: true },
        { input: inp(...mat(3, 1, [[4], [5], [6]])), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 17
const solCitDin = c`void citeste(double *v, int m)
{
    for (int i = 0; i < m; i++)
        scanf("%lf", &v[i]);
}
`;
const p17 = prob({
  id: 'vector-alocat-dinamic',
  titlu: 'Vector alocat dinamic cu calloc',
  sursa: 'Setul 6, problema 17*',
  recomandat: false,
  greu: true,
  enunt: 'În `main` se alocă dinamic, cu `calloc()`, un vector cu `m` numere reale (`m` citit de la tastatură). Valorile se citesc cu o funcție creată în acest scop, apoi se afișează din `main`. La sfârșit memoria se eliberează cu `free()`.',
  cerinte: ['funcția care citește valorile într-un vector alocat dinamic;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția citeste',
      enunt: 'Scrie funcția `citeste`, care citește de la tastatură `m` numere reale în vectorul de la adresa `v`. Memoria e deja alocată de `main`.',
      semnatura: 'void citeste(double *v, int m)',
      parametri: [{ nume: 'v', tip: 'double *', rol: 'adresa zonei alocate dinamic' }, { nume: 'm', tip: 'int', rol: 'numărul de valori' }],
      returneaza: { tip: 'void', rol: 'Valorile ajung direct în zona de memorie primită.' },
      indiciu: 'Un `double *` se folosește exact ca un vector: `scanf("%lf", &v[i]);`.',
      solutie: solCitDin,
      main: c`int m;
scanf("%d", &m);
double *v = calloc(m, sizeof(double));
citeste(v, m);
for (int i = 0; i < m; i++)
    printf("%.2f ", v[i]);
printf("\n");
free(v);`,
      teste: [{ input: inp(3, [1.5, -2, 3.25]) }, { input: inp(1, [0]) }, { input: inp(5, [0.1, 0.2, 0.3, 0.4, 0.5]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `m`, alocă dinamic cu `calloc` un vector de `m` numere reale, citește valorile cu funcția `citeste`, afișează-le pe o linie (cu 2 zecimale, separate prin spații), apoi eliberează memoria.',
      intrare: 'Pe prima linie `m` (`1 ≤ m ≤ 1000`), pe a doua cele `m` numere reale.',
      iesire: 'O linie cu cele `m` valori, cu câte 2 zecimale.',
      indiciu: '`double *v = calloc(m, sizeof(double));` alocă `m` elemente inițializate cu 0. Nu uita `free(v);` înainte de `return 0;` (testele nu pot verifica asta, dar e o regulă importantă).',
      main: c`int m;
scanf("%d", &m);
double *v = calloc(m, sizeof(double));
citeste(v, m);
for (int i = 0; i < m; i++)
    printf("%.2f ", v[i]);
printf("\n");
free(v);`,
      teste: [{ input: inp(3, [1.5, -2, 3.25]) }, { input: inp(2, [100, 0.005]) }, { input: inp(6, [1, 2, 3, 4, 5, 6.789]), ascuns: true }],
    }),
  ],
});

// ================================================================ 18
const solCitVecDin = c`int *citeste_vector(int *n)
{
    scanf("%d", n);
    int *v = malloc(*n * sizeof(int));
    for (int i = 0; i < *n; i++)
        scanf("%d", &v[i]);
    return v;
}
`;
const solAdauga = c`int *adauga(int *mare, int *nm, int *mic, int nmic)
{
    mare = realloc(mare, (*nm + nmic) * sizeof(int));
    for (int i = 0; i < nmic; i++)
        mare[*nm + i] = mic[i];
    *nm += nmic;
    return mare;
}
`;
const p18 = prob({
  id: 'concatenare-realloc',
  titlu: 'Adăugarea unui vector la altul, cu realloc',
  sursa: 'Setul 6, problema 18*',
  recomandat: true,
  greu: true,
  enunt: 'Se alocă dinamic memorie pentru doi vectori, citiți cu o funcție special creată. O a doua funcție adaugă valorile vectorului „mai mic” (cu mai puține elemente) după cele ale vectorului „mai mare”, redimensionându-l cu `realloc()`. Vectorul obținut se afișează din `main`, iar la final memoria se eliberează.',
  cerinte: ['funcția care alocă și citește un vector;', 'funcția care adaugă un vector la sfârșitul altuia, cu `realloc`;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Alocarea și citirea unui vector',
      enunt: 'Scrie funcția `citeste_vector`, care citește numărul de elemente `n`, alocă dinamic (cu `malloc`) spațiu pentru `n` întregi, citește elementele și returnează adresa zonei alocate.',
      semnatura: 'int *citeste_vector(int *n)',
      parametri: [{ nume: 'n', tip: 'int *', rol: 'adresa variabilei în care pui numărul de elemente citit' }],
      returneaza: { tip: 'int *', rol: 'adresa vectorului alocat dinamic (eliberat apoi de `main` cu `free`)' },
      indiciu: 'Un vector declarat local (`int v[100]`) dispare când funcția se termină, deci nu-i poți returna adresa. Memoria de la `malloc` rămâne valabilă: `int *v = malloc(*n * sizeof(int));`.',
      solutie: solCitVecDin,
      main: c`int n;
int *v = citeste_vector(&n);
printf("%d elemente:", n);
for (int i = 0; i < n; i++)
    printf(" %d", v[i]);
printf("\n");
free(v);`,
      teste: [{ input: inp(4, [5, -1, 0, 8]) }, { input: inp(1, [42]) }, { input: inp(6, [1, 2, 3, 4, 5, 6]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Adăugarea cu realloc',
      enunt: 'Scrie funcția `adauga`, care mărește cu `realloc` zona vectorului `mare` astfel încât să încapă încă `nmic` elemente, copiază la sfârșitul lui elementele vectorului `mic`, actualizează `*nm` și returnează noua adresă a vectorului mare.',
      semnatura: 'int *adauga(int *mare, int *nm, int *mic, int nmic)',
      parametri: [
        { nume: 'mare', tip: 'int *', rol: 'vectorul la care adaugi (alocat dinamic)' },
        { nume: 'nm', tip: 'int *', rol: 'adresa numărului de elemente al lui `mare`; crește cu `nmic`' },
        { nume: 'mic', tip: 'int *', rol: 'vectorul adăugat' },
        { nume: 'nmic', tip: 'int', rol: 'numărul de elemente al lui `mic`' }],
      returneaza: { tip: 'int *', rol: 'adresa vectorului mărit (poate fi diferită de `mare`!)' },
      indiciu: '`mare = realloc(mare, (*nm + nmic) * sizeof(int));` Apoi copiezi `mic[i]` în `mare[*nm + i]` și abia la final `*nm += nmic;`.',
      solutie: solAdauga,
      main: c`int na, nb;
scanf("%d", &na);
int *a = malloc(na * sizeof(int));
for (int i = 0; i < na; i++)
    scanf("%d", &a[i]);
scanf("%d", &nb);
int *b = malloc(nb * sizeof(int));
for (int i = 0; i < nb; i++)
    scanf("%d", &b[i]);
a = adauga(a, &na, b, nb);
printf("%d elemente:", na);
for (int i = 0; i < na; i++)
    printf(" %d", a[i]);
printf("\n");
free(a);
free(b);`,
      teste: [{ input: inp(3, [1, 2, 3], 2, [8, 9]) }, { input: inp(1, [5], 1, [6]) }, { input: inp(4, [0, 0, 0, 0], 3, [-1, -2, -3]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește doi vectori cu funcția de la a). Adaugă vectorul cu mai puține elemente la sfârșitul celui cu mai multe elemente, cu funcția de la b) (dacă au la fel de multe, adaugă-l pe al doilea la primul). Afișează `rezultat:` urmat de vectorul obținut și eliberează memoria.',
      intrare: 'Pe prima linie `na`, pe a doua cele `na` elemente; pe a treia `nb`, pe a patra cele `nb` elemente.',
      iesire: 'Linia `rezultat: …`.',
      indiciu: 'Compari `na` cu `nb` și apelezi `adauga` în varianta potrivită, păstrând pointerul returnat. La final, `free` pentru ambii vectori.',
      main: c`int na, nb;
int *a = citeste_vector(&na);
int *b = citeste_vector(&nb);
if (na >= nb) {
    a = adauga(a, &na, b, nb);
    ${indent(printVector('rezultat', 'a', 'na'), 4).trimStart()}
} else {
    b = adauga(b, &nb, a, na);
    ${indent(printVector('rezultat', 'b', 'nb'), 4).trimStart()}
}
free(a);
free(b);`,
      teste: [
        { input: inp(3, [1, 2, 3], 2, [8, 9]) },
        { input: inp(1, [7], 4, [1, 2, 3, 4]) },
        { input: inp(2, [5, 6], 2, [7, 8]), ascuns: true },
        { input: inp(1, [0], 1, [-1]), ascuns: true },
      ],
    }),
  ],
});

export default {
  id: 'tablouri-functii',
  titlu: 'Tablouri și funcții. Alocare dinamică',
  sursa: 'Setul 6 de laborator',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18],
};
