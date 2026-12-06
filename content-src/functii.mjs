// Capitolul „Funcții definite de utilizator” — Setul 5 de laborator (toate problemele)
// + „Setul 5 suplimentar” (7 probleme). Recomandate în fișă: 1, 5 și 6.
// Regula setului: fără tablouri ca parametri; rezultatele multiple se transmit prin referință (pointeri).
import { c, fn, prog, prob, inp } from './helpers.mjs';

const recapitulare = `
### Definirea și apelul unei funcții

~~~c
int maxim(int a, int b)        // tip_rezultat nume(parametri)
{
    if (a > b)
        return a;              // return oprește funcția și dă rezultatul
    return b;
}

int main(void)
{
    int x = maxim(3, 7);       // apelul: argumentele se copiază în parametri
    printf("%d\\n", maxim(x, 10));
    return 0;
}
~~~

- O funcție trebuie **declarată înainte** de a fi folosită: o definești deasupra lui \`main\` sau scrii deasupra un prototip, \`int maxim(int a, int b);\`.
- O funcție \`void\` nu returnează nimic; \`return;\` (fără valoare) o oprește.
- Variabilele declarate într-o funcție sunt **locale**: există doar cât rulează funcția.

### Parametri transmiși prin valoare

Funcția primește o **copie**: dacă modifică parametrul, variabila din \`main\` rămâne neschimbată.

### Parametri transmiși prin referință (pointeri)

Pentru ca funcția să modifice o variabilă din \`main\` (sau să dea mai multe rezultate), primește **adresa** ei:

~~~c
void imparte(int a, int b, int *cat, int *rest)
{
    *cat = a / b;              // scrie la adresa primită
    *rest = a % b;
}
...
int q, r;
imparte(17, 5, &q, &r);        // se transmit adresele: q = 3, r = 2
~~~

- În funcție, \`*cat\` este variabila de la adresa primită. Pentru incrementare scrie \`(*cat)++\`, cu paranteze.
- Un tipar frecvent: funcția **returnează** 1 sau 0 (s-a putut / nu s-a putut), iar rezultatele propriu-zise le pune prin pointeri.

### Cifrele unui număr

~~~c
while (n > 0) {
    int cifra = n % 10;        // ultima cifră
    n /= 10;                   // o șterge
}
~~~
`;

const T = n => ({ nume: 'n', tip: 'int', rol: n });

// ================================================================ 1
const solPal = c`int palindrom(int n)
{
    int invers = 0, copie = n;
    while (copie > 0) {
        invers = invers * 10 + copie % 10;
        copie /= 10;
    }
    return invers == n;
}
`;
const loopT = call => c`int t, x;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d", &x);
    ${call}
}`;
const p1 = prob({
  id: 'palindrom',
  titlu: 'Număr palindrom',
  sursa: 'Setul 5, problema 1',
  recomandat: true,
  enunt: 'Un număr natural este palindrom dacă este egal cu numărul obținut prin scrierea cifrelor sale în ordine inversă (de exemplu `15651`, `23532`). Se cere o funcție care verifică dacă un număr este palindrom, testată într-un program C.',
  cerinte: ['funcția care verifică dacă un număr e palindrom;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția palindrom',
      enunt: 'Scrie funcția `palindrom`, care returnează `1` dacă `n` este palindrom și `0` altfel.',
      semnatura: 'int palindrom(int n)',
      parametri: [T('numărul verificat, `0 ≤ n ≤ 999999999`')],
      returneaza: { tip: 'int', rol: '`1` dacă `n` e palindrom, altfel `0`' },
      indiciu: 'Construiești inversul: `invers = invers * 10 + n % 10; n /= 10;`. Lucrează pe o copie a lui `n`, ca la final să poți compara inversul cu numărul inițial.',
      solutie: solPal,
      main: loopT('printf("%d: %d\\n", x, palindrom(x));'),
      teste: [{ input: inp(4, 15651, 15652, 7, 10) }, { input: inp(2, 1221, 123) }, { input: inp(3, 0, 1001, 1010), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `t`, apoi `t` numere naturale. Pentru fiecare număr `x` afișează, pe câte o linie, `x este palindrom` sau `x nu este palindrom`.',
      intrare: 'Pe prima linie `t` (`1 ≤ t ≤ 20`), apoi cele `t` numere.',
      iesire: 'Câte o linie pentru fiecare număr.',
      indiciu: 'Funcția se apelează în buclă, câte o dată pentru fiecare număr citit.',
      main: loopT('printf("%d %s\\n", x, palindrom(x) ? "este palindrom" : "nu este palindrom");'),
      teste: [{ input: inp(3, 15651, 23534, 9) }, { input: inp(1, 100) }, { input: inp(4, 11, 12321, 12312, 0), ascuns: true }],
    }),
  ],
});

// ================================================================ 2
const solPerfect = c`int perfect(int n)
{
    int s = 0;
    for (int d = 1; d < n; d++)
        if (n % d == 0)
            s += d;
    return n > 1 && s == n;
}
`;
const p2 = prob({
  id: 'numar-perfect',
  titlu: 'Număr perfect',
  sursa: 'Setul 5, problema 2',
  recomandat: false,
  enunt: 'Un număr perfect este un număr natural egal cu suma divizorilor săi, din care se exclude numărul însuși. De exemplu, `6 = 1 + 2 + 3` și `28 = 1 + 2 + 4 + 7 + 14`. Se cere o funcție care verifică dacă un număr este perfect.',
  cerinte: ['funcția care verifică dacă un număr e perfect;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția perfect',
      enunt: 'Scrie funcția `perfect`, care returnează `1` dacă `n` este perfect și `0` altfel. Numărul `1` nu este perfect (nu are divizori mai mici decât el).',
      semnatura: 'int perfect(int n)',
      parametri: [T('numărul verificat, `1 ≤ n ≤ 100000`')],
      returneaza: { tip: 'int', rol: '`1` dacă `n` e perfect, altfel `0`' },
      indiciu: 'Aduni divizorii `d` cu `1 ≤ d < n` (adică `n % d == 0`) și compari suma cu `n`.',
      solutie: solPerfect,
      main: loopT('printf("%d: %d\\n", x, perfect(x));'),
      teste: [{ input: inp(4, 6, 28, 12, 1) }, { input: inp(2, 496, 500) }, { input: inp(3, 8128, 2, 8127), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `t`, apoi `t` numere naturale, și afișează pentru fiecare `x este perfect` sau `x nu este perfect`.',
      intrare: 'Pe prima linie `t` (`1 ≤ t ≤ 20`), apoi cele `t` numere.',
      iesire: 'Câte o linie pentru fiecare număr.',
      indiciu: 'Ca la problema 1: o buclă în care citești și apelezi funcția.',
      main: loopT('printf("%d %s\\n", x, perfect(x) ? "este perfect" : "nu este perfect");'),
      teste: [{ input: inp(3, 6, 10, 28) }, { input: inp(1, 1) }, { input: inp(2, 496, 495), ascuns: true }],
    }),
  ],
});

// ================================================================ 3
const solOrdine = c`char ordine(int a, int b, int c)
{
    if (a == b && b == c)
        return 'I';
    if (a <= b && b <= c)
        return 'C';
    if (a >= b && b >= c)
        return 'D';
    return 'N';
}
`;
const solOrdineCod = c`int ordine_cod(int a, int b, int c)
{
    if (a == b && b == c)
        return 3;
    if (a <= b && b <= c)
        return 1;
    if (a >= b && b >= c)
        return 2;
    return 0;
}
`;
const ABC = [{ nume: 'a', tip: 'int', rol: 'prima valoare' }, { nume: 'b', tip: 'int', rol: 'a doua valoare' }, { nume: 'c', tip: 'int', rol: 'a treia valoare' }];
const loop3 = call => c`int t, a, b, c;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d%d%d", &a, &b, &c);
    ${call}
}`;
const SETS3 = [6, [1, 2, 3], [9, 4, 4], [5, 5, 5], [2, 8, 1], [1, 1, 2], [-3, -2, -7]];
const p3 = prob({
  id: 'ordinea-a-trei-valori',
  titlu: 'Ordinea a trei valori',
  sursa: 'Setul 5, problema 3',
  recomandat: false,
  enunt: 'Se cere o funcție care analizează 3 valori întregi și verifică dacă, în ordinea dată, sunt ordonate crescător, descrescător, sunt identice sau sunt neordonate. Funcția se testează într-un program care se execută în buclă, pentru mai multe seturi de câte 3 valori.',
  cerinte: [
    'funcția care returnează rezultatul ca un caracter (`C`, `D`, `I`, `N`);',
    'variantă: funcția care returnează rezultatul ca un număr întreg;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Rezultat de tip caracter',
      enunt: 'Scrie funcția `ordine`, care returnează:\n\n- `\'I\'` dacă cele trei valori sunt identice;\n- `\'C\'` dacă sunt ordonate crescător (`a ≤ b ≤ c`);\n- `\'D\'` dacă sunt ordonate descrescător (`a ≥ b ≥ c`);\n- `\'N\'` altfel.',
      semnatura: 'char ordine(int a, int b, int c)',
      parametri: ABC,
      returneaza: { tip: 'char', rol: 'unul dintre caracterele `C`, `D`, `I`, `N`' },
      indiciu: 'Verifică întâi cazul `I`: trei valori egale îndeplinesc și condiția de la `C`, și pe cea de la `D`.',
      solutie: solOrdine,
      main: loop3('printf("%d %d %d: %c\\n", a, b, c, ordine(a, b, c));'),
      teste: [{ input: inp(...SETS3) }, { input: inp(1, [0, 0, 1]) }, { input: inp(3, [3, 2, 1], [1, 3, 2], [7, 7, 6]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Variantă: rezultat întreg',
      enunt: 'Scrie funcția `ordine_cod`, cu același rol, care returnează un număr cu semnificația: `1` = crescător, `2` = descrescător, `3` = identice, `0` = neordonate.',
      semnatura: 'int ordine_cod(int a, int b, int c)',
      parametri: ABC,
      returneaza: { tip: 'int', rol: '`1`, `2`, `3` sau `0`, cu semnificația din enunț' },
      indiciu: 'Aceleași condiții, în aceeași ordine, ca la punctul a).',
      solutie: solOrdineCod,
      main: loop3('printf("%d %d %d: %d\\n", a, b, c, ordine_cod(a, b, c));'),
      teste: [{ input: inp(...SETS3) }, { input: inp(2, [4, 4, 4], [9, 0, 9]) }],
    }),
    prog({
      foloseste: ['t1'],
      enunt: 'Citește `t`, apoi `t` seturi de câte 3 valori. Pentru fiecare set afișează, pe câte o linie, litera dată de funcția `ordine`.',
      intrare: 'Pe prima linie `t` (`1 ≤ t ≤ 20`), apoi `t` linii cu câte 3 numere întregi.',
      iesire: 'Câte o literă pe linie: `C`, `D`, `I` sau `N`.',
      indiciu: 'Un `char` se afișează cu `%c`.',
      main: loop3('printf("%c\\n", ordine(a, b, c));'),
      teste: [{ input: inp(...SETS3) }, { input: inp(2, [10, 20, 20], [0, -1, 1]) }, { input: inp(3, [8, 8, 8], [8, 8, 9], [9, 8, 8]), ascuns: true }],
    }),
  ],
});

// ================================================================ 4
const solMajuscule = c`int majuscule(char *a, char *b, char *c)
{
    if (*a < 'a' || *a > 'z' || *b < 'a' || *b > 'z' || *c < 'a' || *c > 'z')
        return 0;
    *a = *a & ~32;
    *b = *b & ~32;
    *c = *c & ~32;
    return 1;
}
`;
const solMinuscule = c`int minuscule(char *a, char *b, char *c)
{
    if (*a < 'A' || *a > 'Z' || *b < 'A' || *b > 'Z' || *c < 'A' || *c > 'Z')
        return 0;
    *a = *a | 32;
    *b = *b | 32;
    *c = *c | 32;
    return 1;
}
`;
const CH3 = which => [
  { nume: 'a', tip: 'char *', rol: `adresa primului caracter (îl transformi în literă ${which})` },
  { nume: 'b', tip: 'char *', rol: 'adresa celui de-al doilea caracter' },
  { nume: 'c', tip: 'char *', rol: 'adresa celui de-al treilea caracter' },
];
const read3c = c`char a, b, c;
scanf(" %c %c %c", &a, &b, &c);`;
const p4 = prob({
  id: 'litere-mari',
  titlu: 'Trei caractere transformate în litere mari',
  sursa: 'Setul 5, problema 4',
  recomandat: false,
  enunt: 'Se cere o funcție care transformă 3 caractere, primite ca parametri, în literele mari corespunzătoare, dacă acest lucru este posibil. Funcția transmite programului apelant și informația că s-a putut sau nu realiza conversia. În caz de succes, programul afișează literele mari obținute; în caz de eșec, un mesaj lămuritor.',
  cerinte: ['funcția de transformare în litere mari;', 'variantă: transformarea în litere mici;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Litere mari',
      enunt: 'Scrie funcția `majuscule`. Dacă toate cele trei caractere sunt litere mici (`\'a\'` … `\'z\'`), le transformă în literele mari corespunzătoare și returnează `1`. Altfel nu modifică nimic și returnează `0`.',
      semnatura: 'int majuscule(char *a, char *b, char *c)',
      parametri: CH3('mare'),
      returneaza: { tip: 'int', rol: '`1` dacă conversia s-a făcut, `0` dacă nu e posibilă' },
      indiciu: 'Literele mari și mici diferă doar prin bitul de valoare 32 (`\'a\' - \'A\' == 32`). Operația de „mascare” `*a & ~32` șterge acel bit; la fel de bine merge `*a - \'a\' + \'A\'`. Verifică întâi toate trei caracterele, ca să nu le modifici pe jumătate.',
      solutie: solMajuscule,
      main: c`${read3c}
int r = majuscule(&a, &b, &c);
printf("%d %c%c%c\n", r, a, b, c);`,
      teste: [{ input: inp(['a', 'b', 'c']) }, { input: inp(['x', '7', 'z']) }, { input: inp(['A', 'b', 'c']), ascuns: true }, { input: inp(['q', 'w', 'e']), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Variantă: litere mici',
      enunt: 'Scrie funcția `minuscule`, care transformă trei litere mari în literele mici corespunzătoare, în aceleași condiții: dacă unul dintre caractere nu e literă mare, nu modifică nimic și returnează `0`.',
      semnatura: 'int minuscule(char *a, char *b, char *c)',
      parametri: CH3('mică'),
      returneaza: { tip: 'int', rol: '`1` dacă conversia s-a făcut, `0` dacă nu e posibilă' },
      indiciu: 'Aici aprinzi bitul de valoare 32: `*a | 32` (sau `*a - \'A\' + \'a\'`).',
      solutie: solMinuscule,
      main: c`${read3c}
int r = minuscule(&a, &b, &c);
printf("%d %c%c%c\n", r, a, b, c);`,
      teste: [{ input: inp(['A', 'B', 'C']) }, { input: inp(['A', 'b', 'C']) }, { input: inp(['Z', 'Y', 'X']), ascuns: true }],
    }),
    prog({
      foloseste: ['t1'],
      enunt: 'Citește trei caractere. Dacă funcția `majuscule` reușește conversia, afișează `litere mari:` urmat de cele trei litere, lipite (de exemplu `litere mari: ABC`). Altfel afișează `conversia nu este posibila`.',
      intrare: 'Trei caractere, separate prin spații.',
      iesire: 'Linia `litere mari: …` sau mesajul de eroare.',
      indiciu: 'Pentru citire: `scanf(" %c %c %c", &a, &b, &c);`. Spațiile din format sar peste spațiile dintre caractere.',
      main: c`${read3c}
if (majuscule(&a, &b, &c))
    printf("litere mari: %c%c%c\n", a, b, c);
else
    printf("conversia nu este posibila\n");`,
      teste: [{ input: inp(['a', 'n', 'a']) }, { input: inp(['a', '#', 'b']) }, { input: inp(['m', 'Z', 'k']), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const solCifre3 = c`void cifre(int x, int *nr, int *c1, int *c2, int *c3)
{
    if (x < 0)
        x = -x;
    *c1 = *c2 = *c3 = -1;
    if (x >= 100) {
        *nr = 3;
        *c1 = x / 100;
        *c2 = x / 10 % 10;
        *c3 = x % 10;
    } else if (x >= 10) {
        *nr = 2;
        *c1 = x / 10;
        *c2 = x % 10;
    } else {
        *nr = 1;
        *c1 = x;
    }
}
`;
const p5 = prob({
  id: 'cifrele-unui-numar',
  titlu: 'Cifrele unui număr de cel mult 3 cifre',
  sursa: 'Setul 5, problema 5',
  recomandat: true,
  enunt: 'Se cere o funcție care primește un număr întreg format din cel mult 3 cifre (condiția se verifică în `main`, la citire) și transmite ca rezultate, utilizabile după încheierea execuției ei: numărul de cifre și cifrele propriu-zise. Rezultatele se afișează din `main`.',
  cerinte: ['funcția cu rezultate transmise prin referință;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția cifre',
      enunt: 'Scrie funcția `cifre`, care pune în `*nr` numărul de cifre ale lui `x`, iar în `*c1`, `*c2`, `*c3` cifrele lui, **de la stânga la dreapta**. Pozițiile nefolosite primesc `-1`. Pentru un număr negativ se lucrează cu valoarea lui absolută; `0` are o cifră.',
      semnatura: 'void cifre(int x, int *nr, int *c1, int *c2, int *c3)',
      parametri: [
        { nume: 'x', tip: 'int', rol: 'numărul, `-999 ≤ x ≤ 999`' },
        { nume: 'nr', tip: 'int *', rol: 'adresa variabilei pentru numărul de cifre' },
        { nume: 'c1', tip: 'int *', rol: 'adresa variabilei pentru prima cifră' },
        { nume: 'c2', tip: 'int *', rol: 'adresa variabilei pentru a doua cifră (sau -1)' },
        { nume: 'c3', tip: 'int *', rol: 'adresa variabilei pentru a treia cifră (sau -1)' }],
      returneaza: { tip: 'void', rol: 'Rezultatele ajung în `main` prin cei patru pointeri.' },
      exemplu: 'Pentru `x = 207`: `*nr = 3`, `*c1 = 2`, `*c2 = 0`, `*c3 = 7`. Pentru `x = 45`: `*nr = 2`, `*c1 = 4`, `*c2 = 5`, `*c3 = -1`.',
      indiciu: 'Tratează separat cele trei cazuri (`x ≥ 100`, `x ≥ 10`, restul). Cifra sutelor este `x / 100`, a zecilor `x / 10 % 10`, a unităților `x % 10`.',
      solutie: solCifre3,
      main: c`int x, nr = 0, a = 0, b = 0, c = 0;
scanf("%d", &x);
cifre(x, &nr, &a, &b, &c);
printf("nr=%d c1=%d c2=%d c3=%d\n", nr, a, b, c);`,
      teste: [{ input: inp(207) }, { input: inp(45) }, { input: inp(0), ascuns: true }, { input: inp(-930), ascuns: true }, { input: inp(9), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un număr întreg. Dacă are mai mult de 3 cifre, afișează `numar invalid`. Altfel apelează funcția și afișează din `main` linia `cifre: k`, apoi, pe linia următoare, cele `k` cifre separate prin spații.',
      intrare: 'Un număr întreg.',
      iesire: 'Mesajul `numar invalid` sau cele două linii.',
      indiciu: 'Un număr are cel mult 3 cifre dacă `-999 ≤ x ≤ 999`. La afișare, cifrele cu valoarea -1 nu se afișează.',
      main: c`int x, nr, a, b, c;
scanf("%d", &x);
if (x < -999 || x > 999) {
    printf("numar invalid\n");
} else {
    cifre(x, &nr, &a, &b, &c);
    printf("cifre: %d\n", nr);
    printf("%d", a);
    if (nr >= 2)
        printf(" %d", b);
    if (nr == 3)
        printf(" %d", c);
    printf("\n");
}`,
      teste: [{ input: inp(207) }, { input: inp(1234) }, { input: inp(-56), ascuns: true }, { input: inp(0), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const solCifrePare = c`int cifre_pare(int n, int *rez)
{
    int p = 1, gasit = 0;
    *rez = 0;
    while (n > 0) {
        int cif = n % 10;
        if (cif % 2 == 0) {
            *rez += cif * p;
            p *= 10;
            gasit = 1;
        }
        n /= 10;
    }
    return gasit;
}
`;
const p6 = prob({
  id: 'cifrele-pare',
  titlu: 'Numărul format din cifrele pare',
  sursa: 'Setul 5, problema 6',
  recomandat: true,
  enunt: 'Se cere o funcție care analizează un număr întreg strict pozitiv și, dacă este posibil, construiește un alt număr, format doar din cifrele pare ale celui inițial. Funcția are 2 parametri (cele două numere) și returnează o valoare care arată dacă noul număr a putut fi construit.',
  cerinte: ['funcția care construiește numărul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția cifre_pare',
      enunt: 'Scrie funcția `cifre_pare`, care pune în `*rez` numărul format din cifrele pare ale lui `n`, în ordinea în care apar, și returnează `1`. Dacă `n` nu are nicio cifră pară, returnează `0`. Exemplu: din `2567` se obține `26`, iar din `2045`, `204`.',
      semnatura: 'int cifre_pare(int n, int *rez)',
      parametri: [T('numărul analizat, `n ≥ 1`'), { nume: 'rez', tip: 'int *', rol: 'adresa variabilei în care pui numărul construit' }],
      returneaza: { tip: 'int', rol: '`1` dacă numărul a putut fi construit, `0` dacă `n` nu are cifre pare' },
      indiciu: 'Cifrele se extrag de la dreapta (`n % 10`). Ca să păstrezi ordinea, adaugi fiecare cifră pară în față: `*rez += cifra * p;`, unde `p` este 1, 10, 100, …',
      solutie: solCifrePare,
      main: c`int n, rez = -1;
scanf("%d", &n);
int ok = cifre_pare(n, &rez);
printf("%d %d\n", ok, rez);`,
      teste: [{ input: inp(2567) }, { input: inp(1357) }, { input: inp(2045), ascuns: true }, { input: inp(8), ascuns: true }, { input: inp(105), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n`. Dacă numărul a putut fi construit, afișează `numarul obtinut din N este R`. Altfel afișează `din N nu se poate obtine niciun numar`.',
      intrare: 'Un număr întreg strict pozitiv.',
      iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Testezi valoarea returnată de funcție: `if (cifre_pare(n, &r)) …`.',
      main: c`int n, r;
scanf("%d", &n);
if (cifre_pare(n, &r))
    printf("numarul obtinut din %d este %d\n", n, r);
else
    printf("din %d nu se poate obtine niciun numar\n", n);`,
      teste: [{ input: inp(2567) }, { input: inp(1357) }, { input: inp(864), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 1: RGB
const solValid = c`int valid(int r, int g, int b)
{
    return r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255;
}
`;
const RGBok = 'r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255';
const solIntens = c`int intensitate(int r, int g, int b, double *I)
{
    if (${RGBok})
        return 0;
    *I = (r + g + b) / 3.0;
    return 1;
}
`;
const solDomin = c`int dominanta(int r, int g, int b, char *c)
{
    if (${RGBok})
        return 0;
    if (r >= g && r >= b)
        *c = 'R';
    else if (g >= b)
        *c = 'G';
    else
        *c = 'B';
    return 1;
}
`;
const solSatur = c`int saturatie(int r, int g, int b, int *sat, int *gri)
{
    const int T = 5;
    if (${RGBok})
        return 0;
    int max = r, min = r;
    if (g > max) max = g;
    if (b > max) max = b;
    if (g < min) min = g;
    if (b < min) min = b;
    *sat = max - min;
    *gri = abs(r - g) <= T && abs(g - b) <= T && abs(r - b) <= T;
    return 1;
}
`;
const RGB = [{ nume: 'r', tip: 'int', rol: 'intensitatea roșului' }, { nume: 'g', tip: 'int', rol: 'intensitatea verdelui' }, { nume: 'b', tip: 'int', rol: 'intensitatea albastrului' }];
const readRGB = 'int r, g, b;\nscanf("%d%d%d", &r, &g, &b);';
const RGBtests = [[200, 120, 40], [100, 103, 98], [300, 0, 0], [0, 0, 0], [255, 255, 255], [10, 200, 200], [5, -1, 9], [0, 0, 255]];
const s1 = prob({
  id: 'culori-rgb',
  titlu: 'Culori RGB',
  sursa: 'Setul 5 suplimentar, problema 1',
  recomandat: false,
  enunt: 'O culoare în format RGB este dată prin trei valori întregi `R`, `G`, `B` (intensități în intervalul `[0, 255]`). Fără a folosi tablouri ca parametri, se cer funcțiile:',
  cerinte: [
    'validarea valorilor;',
    'intensitatea medie, transmisă prin referință;',
    'componenta dominantă, transmisă prin referință;',
    'saturația și indicatorul „gri”, transmise prin referință;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Validarea',
      enunt: 'Scrie funcția `valid`, care returnează `1` dacă fiecare dintre `r`, `g`, `b` este în intervalul `[0, 255]`, și `0` altfel.',
      semnatura: 'int valid(int r, int g, int b)', parametri: RGB,
      returneaza: { tip: 'int', rol: '`1` dacă valorile sunt valide, altfel `0`' },
      indiciu: 'O singură expresie cu `&&` pentru cele șase comparații.',
      solutie: solValid,
      main: `${readRGB}\nprintf("%d\\n", valid(r, g, b));`,
      teste: [{ input: inp(RGBtests[0]) }, { input: inp(RGBtests[2]) }, { input: inp(RGBtests[6]), ascuns: true }, { input: inp(RGBtests[4]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Intensitatea medie',
      enunt: 'Scrie funcția `intensitate`, care pune în `*I` intensitatea medie `(R + G + B) / 3` (număr real) și returnează `1`. Dacă valorile nu sunt valide, nu calculează nimic și returnează `0`.',
      semnatura: 'int intensitate(int r, int g, int b, double *I)',
      parametri: [...RGB, { nume: 'I', tip: 'double *', rol: 'adresa variabilei pentru intensitatea medie' }],
      returneaza: { tip: 'int', rol: '`1` dacă datele sunt valide, altfel `0`' },
      indiciu: 'Verifici validitatea cu aceeași condiție ca la punctul a). Pentru împărțirea reală: `/ 3.0`.',
      solutie: solIntens,
      main: `${readRGB}\ndouble I = -1;\nint ok = intensitate(r, g, b, &I);\nprintf("%d %.2f\\n", ok, I);`,
      teste: [{ input: inp(RGBtests[0]) }, { input: inp(RGBtests[2]) }, { input: inp(RGBtests[1]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Componenta dominantă',
      enunt: 'Scrie funcția `dominanta`, care pune în `*c` caracterul `\'R\'`, `\'G\'` sau `\'B\'` al celei mai mari componente și returnează `1` (sau `0` pentru date invalide). La egalitate, regula de departajare este `R > G > B`: de exemplu, dacă `R == G` și sunt maxime, rezultatul e `\'R\'`.',
      semnatura: 'int dominanta(int r, int g, int b, char *c)',
      parametri: [...RGB, { nume: 'c', tip: 'char *', rol: 'adresa variabilei pentru caracterul componentei dominante' }],
      returneaza: { tip: 'int', rol: '`1` dacă datele sunt valide, altfel `0`' },
      indiciu: 'Folosește `>=` în comparații, în ordinea R, G, B: `R` câștigă dacă `r >= g && r >= b`; altfel `G` dacă `g >= b`; altfel `B`.',
      solutie: solDomin,
      main: `${readRGB}\nchar c = '?';\nint ok = dominanta(r, g, b, &c);\nprintf("%d %c\\n", ok, c);`,
      teste: [{ input: inp(RGBtests[0]) }, { input: inp(RGBtests[5]) }, { input: inp(RGBtests[7]), ascuns: true }, { input: inp(RGBtests[3]), ascuns: true }, { input: inp(RGBtests[6]), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Saturația și nuanța gri',
      enunt: 'Scrie funcția `saturatie`, care pune în `*sat` diferența dintre maximul și minimul celor trei componente, iar în `*gri` valoarea `1` dacă nuanța e „gri” și `0` altfel. Nuanța e gri dacă `|R − G| ≤ T`, `|G − B| ≤ T` și `|R − B| ≤ T`, unde toleranța `T = 5` este o constantă definită în funcție. Funcția returnează `1`, sau `0` pentru date invalide.',
      semnatura: 'int saturatie(int r, int g, int b, int *sat, int *gri)',
      parametri: [...RGB, { nume: 'sat', tip: 'int *', rol: 'adresa variabilei pentru saturație' }, { nume: 'gri', tip: 'int *', rol: 'adresa indicatorului gri (1 / 0)' }],
      returneaza: { tip: 'int', rol: '`1` dacă datele sunt valide, altfel `0`' },
      indiciu: 'O constantă în funcție: `const int T = 5;`. Valoarea absolută a unui `int`: `abs(x)` din `stdlib.h`.',
      solutie: solSatur,
      main: `${readRGB}\nint s = -1, gri = -1;\nint ok = saturatie(r, g, b, &s, &gri);\nprintf("%d %d %d\\n", ok, s, gri);`,
      teste: [{ input: inp(RGBtests[0]) }, { input: inp(RGBtests[1]) }, { input: inp(RGBtests[4]), ascuns: true }, { input: inp(RGBtests[2]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `R`, `G`, `B` și afișează, apelând pe rând funcțiile:\n\n- `valori RGB valide` sau `valori RGB nu sunt valide` (în al doilea caz programul se oprește);\n- `intensitate: I`, cu 2 zecimale;\n- `dominanta: C`;\n- `saturatie: S`;\n- `gri: 1` sau `gri: 0`.',
      intrare: 'Trei numere întregi `R G B`.',
      iesire: 'Liniile de mai sus.',
      indiciu: 'Funcțiile b)–d) returnează 1 sau 0, dar după ce ai verificat validitatea în `main` știi că vor reuși.',
      main: c`int r, g, b, sat, gri;
double I;
char c;
scanf("%d%d%d", &r, &g, &b);
if (!valid(r, g, b)) {
    printf("valori RGB nu sunt valide\n");
    return 0;
}
printf("valori RGB valide\n");
intensitate(r, g, b, &I);
dominanta(r, g, b, &c);
saturatie(r, g, b, &sat, &gri);
printf("intensitate: %.2f\n", I);
printf("dominanta: %c\n", c);
printf("saturatie: %d\n", sat);
printf("gri: %d\n", gri);`,
      teste: [{ input: inp(RGBtests[0]) }, { input: inp(RGBtests[2]) }, { input: inp(RGBtests[1]), ascuns: true }, { input: inp(RGBtests[4]), ascuns: true }, { input: inp(RGBtests[5]), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 2: CO2
const solCateg = c`char categorie(int g)
{
    const int MAXIM = 500;
    if (g < 0 || g > MAXIM)
        return 'X';
    if (g < 95)
        return 'A';
    if (g <= 120)
        return 'B';
    if (g <= 160)
        return 'C';
    return 'D';
}
`;
const s2 = prob({
  id: 'categorie-poluare',
  titlu: 'Categoria de poluare',
  sursa: 'Setul 5 suplimentar, problema 2',
  recomandat: false,
  enunt: 'Se cere o funcție care primește emisiile de dioxid de carbon ale unui autovehicul (în g/km) și returnează un caracter ce precizează categoria de poluare, verificând și dacă valoarea este validă. Pragurile și valoarea maximă admisă sunt constante definite în funcție.',
  cerinte: ['funcția care determină categoria;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția categorie',
      enunt: 'Scrie funcția `categorie`, care returnează:\n\n- `\'A\'` pentru emisii sub 95 g/km;\n- `\'B\'` pentru 95–120 g/km;\n- `\'C\'` pentru 121–160 g/km;\n- `\'D\'` pentru peste 160 g/km;\n- `\'X\'` pentru o valoare invalidă (negativă sau mai mare de 500).',
      semnatura: 'char categorie(int g)',
      parametri: [{ nume: 'g', tip: 'int', rol: 'emisiile, în g/km' }],
      returneaza: { tip: 'char', rol: '`A`, `B`, `C`, `D` sau `X`' },
      indiciu: 'Verifică întâi cazul invalid, apoi pragurile în ordine crescătoare. Atenție la capete: 95 e `B`, 120 e `B`, 121 e `C`, 160 e `C`.',
      solutie: solCateg,
      main: c`int t, g;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d", &g);
    printf("%d: %c\n", g, categorie(g));
}`,
      teste: [{ input: inp(5, 80, 95, 120, 121, 200) }, { input: inp(3, -5, 501, 500) }, { input: inp(4, 0, 94, 160, 161), ascuns: true }],
    }),
    prog({
      enunt: 'Citește emisiile și afișează `Categoria de poluare este C` (cu litera potrivită) sau, pentru o valoare invalidă, `Valoare invalida pentru emisiile CO2`.',
      intrare: 'Un număr întreg (g/km).',
      iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Salvează rezultatul funcției într-un `char` și compară-l cu `\'X\'`.',
      main: c`int g;
scanf("%d", &g);
char c = categorie(g);
if (c == 'X')
    printf("Valoare invalida pentru emisiile CO2\n");
else
    printf("Categoria de poluare este %c\n", c);`,
      teste: [{ input: inp(118) }, { input: inp(-1) }, { input: inp(161), ascuns: true }, { input: inp(94), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 3: parcare
const solCost = c`int cost_parcare(int minute)
{
    const int TARIF_FIX = 5, TARIF_SUPL = 3, PLAFON = 30;
    int cost = TARIF_FIX;
    if (minute > 30)
        cost += TARIF_SUPL * ((minute - 30 + 29) / 30);
    if (cost > PLAFON)
        cost = PLAFON;
    return cost;
}
`;
const s3 = prob({
  id: 'cost-parcare',
  titlu: 'Costul parcării',
  sursa: 'Setul 5 suplimentar, problema 3',
  recomandat: false,
  enunt: 'Se cere o funcție care primește durata staționării (în minute) și returnează costul total al parcării în lei, după reguli definite prin constante în interiorul ei: primele 30 de minute costă un tarif fix de 5 lei; fiecare tranșă **începută** de 30 de minute suplimentare adaugă 3 lei; costul total nu poate depăși plafonul zilnic de 30 de lei.',
  cerinte: ['funcția care calculează costul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția cost_parcare',
      enunt: 'Scrie funcția `cost_parcare`, care returnează costul pentru `minute` minute de staționare, după regulile din enunț. De exemplu: 20 min → 5 lei, 31 min → 8 lei, 60 min → 8 lei, 61 min → 11 lei.',
      semnatura: 'int cost_parcare(int minute)',
      parametri: [{ nume: 'minute', tip: 'int', rol: 'durata staționării, `minute ≥ 1`' }],
      returneaza: { tip: 'int', rol: 'costul, în lei' },
      indiciu: 'Numărul de tranșe **începute** din `x` minute este `(x + 29) / 30` (împărțire întreagă rotunjită în sus). Aplică plafonul la final.',
      solutie: solCost,
      main: c`int t, m;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d", &m);
    printf("%d min: %d lei\n", m, cost_parcare(m));
}`,
      teste: [{ input: inp(4, 20, 31, 60, 61) }, { input: inp(2, 30, 1440) }, { input: inp(3, 1, 270, 300), ascuns: true }],
    }),
    prog({
      enunt: 'Citește durata staționării, în minute, și afișează `cost: X lei`.',
      intrare: 'Un număr întreg pozitiv.',
      iesire: 'Linia `cost: X lei`.',
      indiciu: 'Un singur apel de funcție.',
      main: c`int m;
scanf("%d", &m);
printf("cost: %d lei\n", cost_parcare(m));`,
      teste: [{ input: inp(95) }, { input: inp(10) }, { input: inp(5000), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 4: baza b
const solBaza = c`int in_baza10(int n, int b)
{
    int rez = 0, p = 1;
    while (n > 0) {
        int cif = n % 10;
        if (cif >= b)
            return -1;
        rez += cif * p;
        p *= b;
        n /= 10;
    }
    return rez;
}
`;
const s4 = prob({
  id: 'conversie-baza-10',
  titlu: 'Conversia din baza b în baza 10',
  sursa: 'Setul 5 suplimentar, problema 4',
  recomandat: false,
  enunt: 'Se cere o funcție care primește un număr întreg pozitiv `n` (de cel mult 6 cifre), scris în baza `b` (`2 ≤ b < 10`), și baza `b`. Funcția convertește numărul în baza 10 și returnează valoarea obținută, sau `-1` dacă `n` conține cifre care nu sunt valide în baza `b` (de exemplu, cifra 8 pentru `b = 2`). Exemplu: pentru `n = 1011` și `b = 2`, rezultatul este `11`.',
  cerinte: ['funcția de conversie;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția in_baza10',
      enunt: 'Scrie funcția `in_baza10`, care returnează valoarea în baza 10 a numărului `n`, scris în baza `b`, sau `-1` dacă vreo cifră a lui `n` este `≥ b`.',
      semnatura: 'int in_baza10(int n, int b)',
      parametri: [{ nume: 'n', tip: 'int', rol: 'numărul scris în baza `b` (cel mult 6 cifre)' }, { nume: 'b', tip: 'int', rol: 'baza, `2 ≤ b ≤ 9`' }],
      returneaza: { tip: 'int', rol: 'valoarea în baza 10, sau `-1`' },
      indiciu: 'Iei cifrele de la dreapta (`n % 10`) și le înmulțești cu puterile bazei: 1, b, b², … De exemplu, 1011 în baza 2 = 1·1 + 1·2 + 0·4 + 1·8 = 11.',
      solutie: solBaza,
      main: c`int t, n, b;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d%d", &n, &b);
    printf("%d (baza %d) -> %d\n", n, b, in_baza10(n, b));
}`,
      teste: [{ input: inp(3, [1011, 2], [777, 8], [128, 2]) }, { input: inp(2, [0, 5], [12, 3]) }, { input: inp(3, [100000, 9], [222222, 3], [5, 5]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și `b`. Afișează `valoarea in baza 10: V` sau, dacă numărul are cifre invalide, `numarul contine cifre invalide pentru baza b` (cu valoarea lui `b`).',
      intrare: 'Două numere: `n` și `b`.',
      iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Compari rezultatul funcției cu `-1`.',
      main: c`int n, b;
scanf("%d%d", &n, &b);
int v = in_baza10(n, b);
if (v == -1)
    printf("numarul contine cifre invalide pentru baza %d\n", b);
else
    printf("valoarea in baza 10: %d\n", v);`,
      teste: [{ input: inp([1011, 2]) }, { input: inp([1021, 2]) }, { input: inp([654321, 7]), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 5: călătorie
const solCalatorie = c`int calatorie(double dist, double viteza, double cost_km, int *ore, double *cost)
{
    if (viteza <= 0 || dist <= 0)
        return 0;
    *ore = (int)(dist / viteza);
    *cost = dist * cost_km;
    return 1;
}
`;
const s5 = prob({
  id: 'calatorie',
  titlu: 'Timpul și costul unei călătorii',
  sursa: 'Setul 5 suplimentar, problema 5',
  recomandat: false,
  enunt: 'Se cere o funcție care primește distanța parcursă (km), viteza medie (km/h) și costul mediu pe kilometru (lei/km). După execuția ei trebuie să poată fi folosite timpul total de călătorie, în ore (valoare întreagă), și costul total al deplasării, în lei (valoare reală). Funcția returnează `1` dacă a putut calcula și `0` pentru date invalide (viteza ≤ 0 sau distanța ≤ 0).',
  cerinte: ['funcția cu rezultate transmise prin referință;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția calatorie',
      enunt: 'Scrie funcția `calatorie`, care pune în `*ore` partea întreagă a timpului de călătorie (`dist / viteza`) și în `*cost` costul total (`dist · cost_km`), apoi returnează `1`. Pentru date invalide nu modifică nimic și returnează `0`.',
      semnatura: 'int calatorie(double dist, double viteza, double cost_km, int *ore, double *cost)',
      parametri: [{ nume: 'dist', tip: 'double', rol: 'distanța, în km' }, { nume: 'viteza', tip: 'double', rol: 'viteza medie, în km/h' },
        { nume: 'cost_km', tip: 'double', rol: 'costul pe km, în lei' },
        { nume: 'ore', tip: 'int *', rol: 'adresa variabilei pentru timpul în ore (întreg)' }, { nume: 'cost', tip: 'double *', rol: 'adresa variabilei pentru costul total' }],
      returneaza: { tip: 'int', rol: '`1` pentru calcul reușit, `0` pentru date invalide' },
      indiciu: 'Partea întreagă a unui `double`: conversia `(int)(dist / viteza)`.',
      solutie: solCalatorie,
      main: c`double d, v, c, cost = -1;
int ore = -1;
scanf("%lf%lf%lf", &d, &v, &c);
int ok = calatorie(d, v, c, &ore, &cost);
printf("%d %d %.2f\n", ok, ore, cost);`,
      teste: [{ input: inp([250, 80, 0.75]) }, { input: inp([100, 0, 1]) }, { input: inp([90, 90, 1.5]), ascuns: true }, { input: inp([-5, 60, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește distanța, viteza și costul pe km. Dacă funcția reușește, afișează `timp: X ore` și `cost: Y lei` (cu 2 zecimale). Altfel afișează `Date invalide pentru calcul.`',
      intrare: 'Trei numere reale: distanța, viteza, costul pe km.',
      iesire: 'Cele două linii sau mesajul de eroare.',
      indiciu: 'Rezultatele se afișează doar dacă funcția a returnat 1.',
      main: c`double d, v, c, cost;
int ore;
scanf("%lf%lf%lf", &d, &v, &c);
if (calatorie(d, v, c, &ore, &cost)) {
    printf("timp: %d ore\n", ore);
    printf("cost: %.2f lei\n", cost);
} else {
    printf("Date invalide pentru calcul.\n");
}`,
      teste: [{ input: inp([250, 80, 0.75]) }, { input: inp([0, 50, 2]) }, { input: inp([1000, 120.5, 0.6]), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 6: poziția cifrei
const solPozCifra = c`int pozitie_cifra(int n, int c, int *poz)
{
    int p = 0;
    do {
        if (n % 10 == c) {
            *poz = p;
            return 1;
        }
        n /= 10;
        p++;
    } while (n > 0);
    return 0;
}
`;
const s6 = prob({
  id: 'pozitia-unei-cifre',
  titlu: 'Poziția unei cifre într-un număr',
  sursa: 'Setul 5 suplimentar, problema 6',
  recomandat: false,
  enunt: 'Se cere o funcție care primește un număr întreg pozitiv `n` și o cifră `c` și verifică dacă cifra apare în număr. Dacă apare, funcția returnează `1` și furnizează poziția primei apariții, numărând de la dreapta la stânga, începând cu poziția `0` (cifra unităților). Altfel returnează `0`. Exemplu: pentru `n = 527357` și `c = 3`, poziția este `2`.',
  cerinte: ['funcția care caută cifra;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția pozitie_cifra',
      enunt: 'Scrie funcția `pozitie_cifra`, care caută cifra `c` în `n`, de la dreapta la stânga. La prima apariție pune poziția ei în `*poz` și returnează `1`. Dacă cifra nu apare, returnează `0`.',
      semnatura: 'int pozitie_cifra(int n, int c, int *poz)',
      parametri: [{ nume: 'n', tip: 'int', rol: 'numărul, `n ≥ 0`' }, { nume: 'c', tip: 'int', rol: 'cifra căutată, `0 ≤ c ≤ 9`' }, { nume: 'poz', tip: 'int *', rol: 'adresa variabilei pentru poziție' }],
      returneaza: { tip: 'int', rol: '`1` dacă cifra apare, altfel `0`' },
      indiciu: 'Extragi cifrele cu `n % 10` și `n /= 10`, numărând pașii. Atenție la `n = 0`: are o cifră, `0`; o buclă `do … while` o tratează corect.',
      solutie: solPozCifra,
      main: c`int n, c, poz = -1;
scanf("%d%d", &n, &c);
int ok = pozitie_cifra(n, c, &poz);
printf("%d %d\n", ok, poz);`,
      teste: [{ input: inp([527357, 3]) }, { input: inp([527357, 9]) }, { input: inp([527357, 7]), ascuns: true }, { input: inp([0, 0]), ascuns: true }, { input: inp([1000, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și `c`. Afișează `cifra C apare pe pozitia P` sau `cifra nu apare in numar`.',
      intrare: 'Două numere: `n` și cifra `c`.',
      iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Poziția se folosește doar dacă funcția a returnat 1.',
      main: c`int n, c, poz;
scanf("%d%d", &n, &c);
if (pozitie_cifra(n, c, &poz))
    printf("cifra %d apare pe pozitia %d\n", c, poz);
else
    printf("cifra nu apare in numar\n");`,
      teste: [{ input: inp([527357, 3]) }, { input: inp([12, 5]) }, { input: inp([90001, 0]), ascuns: true }],
    }),
  ],
});

// ================================================================ suplimentar 7: data calendaristică
const solDataValida = c`int data_valida(int z, int l, int a)
{
    int zile[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    if ((a % 4 == 0 && a % 100 != 0) || a % 400 == 0)
        zile[1] = 29;
    return a >= 1 && l >= 1 && l <= 12 && z >= 1 && z <= zile[l - 1];
}
`;
const solZileRamase = c`int zile_ramase(int z, int l, int a, int *r)
{
    int zile[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    if (!data_valida(z, l, a))
        return 0;
    if ((a % 4 == 0 && a % 100 != 0) || a % 400 == 0)
        zile[1] = 29;
    *r = zile[l - 1] - z;
    for (int i = l; i < 12; i++)
        *r += zile[i];
    return 1;
}
`;
const ZLA = [{ nume: 'z', tip: 'int', rol: 'ziua' }, { nume: 'l', tip: 'int', rol: 'luna' }, { nume: 'a', tip: 'int', rol: 'anul' }];
const s7 = prob({
  id: 'data-calendaristica',
  titlu: 'Data calendaristică',
  sursa: 'Setul 5 suplimentar, problema 7',
  recomandat: false,
  enunt: 'Se cer două funcții care prelucrează o dată calendaristică, dată prin zi, lună și an, ținând cont de numărul diferit de zile al lunilor și de luna februarie în anii bisecți. Un an e bisect dacă se împarte la 4 și nu se împarte la 100, sau dacă se împarte la 400.',
  cerinte: ['verificarea validității datei;', 'numărul de zile rămase până la sfârșitul anului (prin referință);', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Data e validă?',
      enunt: 'Scrie funcția `data_valida`, care returnează `1` dacă ziua, luna și anul formează o dată validă (anul ≥ 1), și `0` altfel.',
      semnatura: 'int data_valida(int z, int l, int a)', parametri: ZLA,
      returneaza: { tip: 'int', rol: '`1` dacă data e validă, altfel `0`' },
      indiciu: 'Un vector local cu numărul de zile al fiecărei luni (nu e parametru, deci e permis). Pentru an bisect, februarie are 29 de zile.',
      solutie: solDataValida,
      main: c`int t, z, l, a;
scanf("%d", &t);
for (int k = 0; k < t; k++) {
    scanf("%d%d%d", &z, &l, &a);
    printf("%02d.%02d.%d: %d\n", z, l, a, data_valida(z, l, a));
}`,
      teste: [{ input: inp(5, [29, 2, 2024], [29, 2, 2023], [31, 4, 2025], [15, 13, 2020], [1, 1, 2000]) }, { input: inp(2, [29, 2, 1900], [29, 2, 2000]) }, { input: inp(3, [0, 5, 2020], [31, 12, 1999], [30, 6, 2021]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Zile rămase până la sfârșitul anului',
      enunt: 'Scrie funcția `zile_ramase`. Dacă data e validă, pune în `*r` numărul de zile rămase până la sfârșitul anului (pentru 31 decembrie, `0`; pentru 30 decembrie, `1`) și returnează `1`. Altfel returnează `0`.\n\nFuncția `data_valida` de la punctul a) e deja în editor.',
      semnatura: 'int zile_ramase(int z, int l, int a, int *r)',
      parametri: [...ZLA, { nume: 'r', tip: 'int *', rol: 'adresa variabilei pentru numărul de zile rămase' }],
      returneaza: { tip: 'int', rol: '`1` dacă data e validă, altfel `0`' },
      indiciu: 'Zilele rămase din luna curentă sunt `zile_luna - z`; la ele aduni zilele tuturor lunilor următoare.',
      cod_initial: '{{cod:t1}}\n\nint zile_ramase(int z, int l, int a, int *r)\n{\n    \n}\n',
      solutie: solDataValida + '\n' + solZileRamase,
      main: c`int z, l, a, r = -1;
scanf("%d%d%d", &z, &l, &a);
int ok = zile_ramase(z, l, a, &r);
printf("%d %d\n", ok, r);`,
      teste: [{ input: inp([30, 12, 2025]) }, { input: inp([1, 1, 2024]) }, { input: inp([31, 2, 2024]), ascuns: true }, { input: inp([1, 3, 2023]), ascuns: true }],
    }),
    prog({
      foloseste: ['t2'],
      enunt: 'Citește ziua, luna și anul. Afișează `data valida` sau `data nu este valida`; dacă data e validă, afișează și `zile ramase: R`.',
      intrare: 'Trei numere: zi, lună, an.',
      iesire: 'Una sau două linii.',
      indiciu: 'Codul de la b) conține și `data_valida`.',
      main: c`int z, l, a, r;
scanf("%d%d%d", &z, &l, &a);
if (!data_valida(z, l, a)) {
    printf("data nu este valida\n");
} else {
    zile_ramase(z, l, a, &r);
    printf("data valida\n");
    printf("zile ramase: %d\n", r);
}`,
      teste: [{ input: inp([6, 12, 2026]) }, { input: inp([29, 2, 2025]) }, { input: inp([29, 2, 2024]), ascuns: true }, { input: inp([31, 12, 2000]), ascuns: true }],
    }),
  ],
});

export default {
  id: 'functii',
  titlu: 'Funcții definite de utilizator',
  sursa: 'Setul 5 de laborator și Setul 5 suplimentar',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, s1, s2, s3, s4, s5, s6, s7],
};
