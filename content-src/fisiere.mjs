// Capitolul 10 „Fișiere” — recapitularea din curs + problemele cu fișiere din lista de probleme propuse
// la șiruri de caractere (6, 18, 23, 24, 25, 26, 27, 31, 33, 34; 41 e identică cu 23).
// Testele dau fișierele de intrare în `fisiere`; fișierele pe care programul trebuie să le scrie sunt în
// `fisiere_iesire` (task) și se compară cu cele scrise de soluția de referință.
import { c, fn, prog, prob, INCLUDES_CTYPE } from './helpers.mjs';
import { probleme as setul12, exempleRezolvate } from './fisiere-setul12.mjs';

const recapitulare = `
### Fluxuri de date (streams)

Programul nu lucrează direct cu tastatura, ecranul sau discul, ci cu **fluxuri** de date. Trei sunt deschise automat:

- \`stdin\`: intrarea standard (tastatura);
- \`stdout\`: ieșirea standard (ecranul);
- \`stderr\`: ieșirea pentru mesaje de eroare (tot ecranul).

\`printf(...)\` este de fapt \`fprintf(stdout, ...)\`, iar \`scanf(...)\` este \`fscanf(stdin, ...)\`.

### Mod text și mod binar

- **Text:** o succesiune de linii terminate cu \`'\\n'\`; se citește și se scrie cu \`fgetc\`, \`fgets\`, \`fscanf\`, \`fprintf\`.
- **Binar:** o succesiune de octeți, exact ca în memorie; se citește și se scrie cu \`fread\` / \`fwrite\`.
- Un fișier se citește în același mod în care a fost creat.

### Deschiderea și închiderea unui fișier

~~~c
FILE *f = fopen("date.txt", "r");      // FILE e un tip din stdio.h
if (f == NULL) {                       // fișierul nu există sau nu poate fi deschis
    printf("Fisierul nu poate fi deschis\\n");
    return 1;                          // sau exit(1);
}
...
fclose(f);
~~~

Modurile de deschidere (pentru fișiere binare se adaugă \`b\`: \`"rb"\`, \`"wb"\`…):

- \`"r"\`: citire; fișierul trebuie să existe;
- \`"w"\`: scriere; fișierul e creat, iar dacă exista, **conținutul vechi se șterge**;
- \`"a"\`: adăugare la sfârșit;
- \`"r+"\`, \`"w+"\`, \`"a+"\`: citire și scriere.

Verifică **întotdeauna** dacă \`fopen\` a returnat \`NULL\`.

### Citire și scriere

~~~c
int c = fgetc(f);                 // un caracter, sau EOF (-1) la sfârșitul fișierului
fputc('x', g);

fgets(linie, 101, f);             // o linie (păstrează '\\n'); NULL la sfârșitul fișierului
fputs("text\\n", g);              // fputs NU adaugă '\\n' (spre deosebire de puts)

fscanf(f, "%d", &x);              // ca scanf; returnează câte valori a citit, sau EOF
fprintf(g, "%d\\n", x);           // ca printf
~~~

Tiparul de citire „până la sfârșitul fișierului”:

~~~c
while ((c = fgetc(f)) != EOF) ...            // caracter cu caracter (c trebuie să fie int!)
while (fgets(linie, 101, f) != NULL) ...      // linie cu linie
while (fscanf(f, "%s", cuvant) == 1) ...      // cuvânt cu cuvânt
~~~

- \`feof(f)\` devine adevărat abia **după** o citire eșuată, deci \`while (!feof(f))\` tinde să prelucreze ultimul element de două ori. Testează direct rezultatul funcției de citire, ca mai sus.

### Fișiere binare și acces direct

~~~c
fwrite(v, sizeof(v[0]), n, g);    // scrie n elemente din vectorul v
fread(v, sizeof(v[0]), n, f);     // citește n elemente; returnează câte a citit

fseek(f, 0L, SEEK_END);           // poziționare: SEEK_SET (început), SEEK_CUR, SEEK_END
long dim = ftell(f);              // poziția curentă, în octeți de la început
rewind(f);                        // înapoi la început
~~~

### Alte funcții

\`fflush(f)\` (golește bufferul), \`remove("nume")\` (șterge un fișier), \`rename("vechi", "nou")\`.

### Modificarea unui fișier existent

Ca să rescrii un fișier cu un conținut nou (de exemplu, sortat): îl deschizi cu \`"r"\`, citești tot în memorie și îl închizi; apoi îl redeschizi cu \`"w"\` și scrii noul conținut.

### Despre teste

Fișierele de intrare există deja în directorul curent al programului, cu numele din enunț. Fișierele scrise de program se compară cu cele așteptate (spațiile de la sfârșitul liniilor nu contează).
`;

const P = o => prob({ includes: INCLUDES_CTYPE, recomandat: false, propusa: true, ...o });
const src = n => `Probleme propuse (șiruri), problema ${n}`;
const voidR = rol => ({ tip: 'void', rol });
const FIS = { nume: 'f', tip: 'FILE *', rol: 'fișierul, deja deschis pentru citire' };
const T = (files, input = '', ascuns = false) => ({ input, fisiere: files, ...(ascuns ? { ascuns } : {}) });
const openOrExit = (name, mode = 'r', v = 'f') => c`FILE *${v} = fopen("${name}", "${mode}");
if (${v} == NULL) {
    printf("fisierul ${name} nu poate fi deschis\n");
    return 0;
}`;

// ================================================================ 6
const solFrecv = c`int frecventa_fisier(FILE *f, char c)
{
    int k = 0, ch;
    while ((ch = fgetc(f)) != EOF)
        if (tolower(ch) == tolower(c))
            k++;
    return k;
}
`;
const TXT6 = 'Ana are mere.\nAlina are pere si caise.\n';
const f6 = P({
  id: 'caracter-in-fisier', titlu: 'Un caracter într-un fișier', sursa: src(6),
  enunt: 'Se citește un text din fișierul `text.txt` și un caracter `c` de la tastatură. Să se determine de câte ori se găsește caracterul în text, fără a face distincție între literele mari și literele mici.',
  cerinte: ['funcția care numără caracterul într-un fișier deschis;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția frecventa_fisier',
      enunt: 'Scrie funcția `frecventa_fisier`, care citește caracter cu caracter fișierul `f`, până la sfârșit, și returnează de câte ori apare `c`, fără să țină cont de literele mari/mici.',
      semnatura: 'int frecventa_fisier(FILE *f, char c)', parametri: [FIS, { nume: 'c', tip: 'char', rol: 'caracterul căutat' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții' },
      indiciu: '`while ((ch = fgetc(f)) != EOF)`, cu `ch` de tip `int` (`EOF` este `-1`). Compari `tolower(ch)` cu `tolower(c)`.',
      solutie: solFrecv,
      main: c`char c;
scanf(" %c", &c);
FILE *f = fopen("text.txt", "r");
printf("%d\n", frecventa_fisier(f, c));
fclose(f);`,
      teste: [T({ 'text.txt': TXT6 }, 'a\n'), T({ 'text.txt': TXT6 }, 'z\n'), T({ 'text.txt': 'AAaa\n' }, 'A\n', true)],
    }),
    prog({
      enunt: 'Citește caracterul `c` de la tastatură, deschide fișierul `text.txt` și afișează `aparitii: k`. Dacă fișierul nu poate fi deschis, afișează `fisierul text.txt nu poate fi deschis`.',
      intrare: 'De la tastatură: caracterul `c` (diferit de spațiu). Fișierul `text.txt`: un text oarecare.',
      iesire: 'Pe ecran, linia `aparitii: k` sau mesajul de eroare.',
      indiciu: 'Testează `fopen(...) == NULL` înainte de a citi. Nu uita `fclose`.',
      main: c`char c;
scanf(" %c", &c);
${openOrExit('text.txt')}
printf("aparitii: %d\n", frecventa_fisier(f, c));
fclose(f);`,
      teste: [T({ 'text.txt': TXT6 }, 'a\n'), T({ 'text.txt': TXT6 }, 'E\n'), T({}, 'a\n', true), T({ 'text.txt': '' }, 'x\n', true)],
    }),
  ],
});

// ================================================================ 18
const solTrei = c`int trei_consecutive(char *w)
{
    int voc = 0, cons = 0;
    for (int i = 0; w[i] != '\0'; i++) {
        if (strchr("aeiouAEIOU", w[i]) != NULL) {
            voc++;
            cons = 0;
        } else if (isalpha(w[i])) {
            cons++;
            voc = 0;
        } else {
            voc = cons = 0;
        }
        if (voc >= 3 || cons >= 3)
            return 1;
    }
    return 0;
}
`;
const TXT18 = 'astrul straluceste\nmare ploaie alee\ncopac banca\n';
const f18 = P({
  id: 'trei-consoane-sau-vocale', titlu: 'Trei consoane sau trei vocale consecutive', sursa: src(18),
  enunt: 'În directorul curent se află fișierul `cuvinte.txt`, care conține mai multe linii de text formate din cuvinte separate de câte un spațiu. Să se afișeze cuvintele care au cel puțin 3 consoane sau 3 vocale consecutive.',
  cerinte: ['funcția care verifică un cuvânt;', 'programul complet, care citește din fișier.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția trei_consecutive',
      enunt: 'Scrie funcția `trei_consecutive`, care returnează `1` dacă cuvântul are cel puțin 3 consoane consecutive sau cel puțin 3 vocale consecutive (litere mici sau mari), și `0` altfel.',
      semnatura: 'int trei_consecutive(char *w)', parametri: [{ nume: 'w', tip: 'char *w', rol: 'cuvântul' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: 'Două contoare: lungimea șirului curent de vocale și a celui de consoane. La o vocală crești primul și îl faci 0 pe al doilea, și invers.',
      solutie: solTrei,
      main: c`char w[101];
while (scanf("%s", w) == 1)
    printf("%s: %d\n", w, trei_consecutive(w));`,
      teste: [{ input: 'astrul mare ploaie copac\n' }, { input: 'STRADA aEIb xyz\n' }],
    }),
    prog({
      enunt: 'Deschide fișierul `cuvinte.txt`, citește cuvintele lui și afișează pe ecran, câte unul pe linie, cuvintele care au cel puțin 3 consoane sau 3 vocale consecutive. Dacă nu există niciunul, afișează `niciun cuvant`.',
      intrare: 'Fișierul `cuvinte.txt`: mai multe linii cu cuvinte separate prin câte un spațiu.', iesire: 'Pe ecran, cuvintele găsite sau mesajul.',
      indiciu: '`fscanf(f, "%s", w)` citește cuvânt cu cuvânt, peste toate liniile; returnează 1 cât timp a reușit să citească un cuvânt.',
      main: c`char w[101];
int k = 0;
${openOrExit('cuvinte.txt')}
while (fscanf(f, "%s", w) == 1)
    if (trei_consecutive(w)) {
        printf("%s\n", w);
        k++;
    }
if (k == 0)
    printf("niciun cuvant\n");
fclose(f);`,
      teste: [T({ 'cuvinte.txt': TXT18 }), T({ 'cuvinte.txt': 'ana are mere\n' }), T({ 'cuvinte.txt': 'Strasnic\nzmeura\nOaie\n' }, '', true)],
    }),
  ],
});

// ================================================================ 23 (și 41)
const solNrCuv = c`int numara_cuvinte(FILE *f)
{
    char w[101];
    int k = 0;
    while (fscanf(f, "%s", w) == 1)
        k++;
    return k;
}
`;
const f23 = P({
  id: 'cuvintele-unui-fisier', titlu: 'Numărul de cuvinte dintr-un fișier', sursa: src('23 (și 41)'),
  enunt: 'Dintr-un fișier se citește un text. Textul conține cuvinte separate printr-un spațiu. Să se determine câte cuvinte conține textul.',
  cerinte: ['funcția care numără cuvintele unui fișier deschis;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția numara_cuvinte',
      enunt: 'Scrie funcția `numara_cuvinte`, care citește fișierul `f` cuvânt cu cuvânt, până la sfârșit, și returnează numărul de cuvinte.',
      semnatura: 'int numara_cuvinte(FILE *f)', parametri: [FIS],
      returneaza: { tip: 'int', rol: 'numărul de cuvinte' },
      indiciu: '`while (fscanf(f, "%s", w) == 1) k++;` (`%s` sare peste spații și linii noi).',
      solutie: solNrCuv,
      main: c`FILE *f = fopen("text.txt", "r");
printf("%d\n", numara_cuvinte(f));
fclose(f);`,
      teste: [T({ 'text.txt': 'Ana are mere\nsi pere\n' }), T({ 'text.txt': '' }), T({ 'text.txt': 'unu' }, '', true)],
    }),
    prog({
      enunt: 'Deschide fișierul `text.txt` și afișează `cuvinte: k`. Dacă fișierul nu poate fi deschis, afișează `fisierul text.txt nu poate fi deschis`.',
      intrare: 'Fișierul `text.txt`.', iesire: 'Pe ecran, linia `cuvinte: k` sau mesajul de eroare.',
      indiciu: 'Deschidere cu verificarea lui `NULL`, apelul funcției, `fclose`.',
      main: c`${openOrExit('text.txt')}
printf("cuvinte: %d\n", numara_cuvinte(f));
fclose(f);`,
      teste: [T({ 'text.txt': 'Ana are mere\nsi pere\n' }), T({}), T({ 'text.txt': 'a b c d e f\n' }, '', true)],
    }),
  ],
});

// ================================================================ 24
const solCitCuv = c`int citeste_cuvinte(FILE *f, char cuv[][31])
{
    int k = 0;
    while (k < 100 && fscanf(f, "%30s", cuv[k]) == 1)
        k++;
    return k;
}
`;
const solScrieCuv = c`void scrie_cuvinte(FILE *g, char cuv[][31], int n)
{
    for (int i = 0; i < n; i++)
        fprintf(g, "%s%s", i == 0 ? "" : " ", cuv[i]);
    fprintf(g, "\n");
}
`;
const citCuvFn = fn({
  id: 't1', titlu: 'Citirea cuvintelor',
  enunt: 'Scrie funcția `citeste_cuvinte`, care citește toate cuvintele din fișierul `f` în tabloul `cuv` (cel mult 100 de cuvinte, fiecare de cel mult 30 de caractere) și returnează câte a citit.',
  semnatura: 'int citeste_cuvinte(FILE *f, char cuv[][31])', parametri: [FIS, { nume: 'cuv', tip: 'char cuv[][31]', rol: 'tabloul de cuvinte, pe care îl completezi' }],
  returneaza: { tip: 'int', rol: 'numărul de cuvinte citite' },
  indiciu: '`fscanf(f, "%30s", cuv[k])` citește un cuvânt de cel mult 30 de caractere direct în linia `k` a tabloului.',
  solutie: solCitCuv,
  main: c`FILE *f = fopen("text.txt", "r");
char cuv[100][31];
int n = citeste_cuvinte(f, cuv);
fclose(f);
for (int i = 0; i < n; i++)
    printf("[%s]\n", cuv[i]);`,
  teste: [T({ 'text.txt': 'mere ana\npere\n' }), T({ 'text.txt': '' })],
});
const f24 = P({
  id: 'cuvinte-sortate-in-fisier', titlu: 'Cuvintele ordonate alfabetic, într-un fișier nou', sursa: src(24),
  enunt: 'Dintr-un fișier se citește un text. Textul conține cuvinte separate printr-un spațiu. Se va genera un nou text, care va conține cuvintele ordonate alfabetic.',
  cerinte: ['citirea cuvintelor dintr-un fișier;', 'scrierea cuvintelor într-un fișier;', 'programul complet.'],
  taskuri: [
    citCuvFn,
    fn({
      id: 't2', titlu: 'Scrierea cuvintelor',
      enunt: 'Scrie funcția `scrie_cuvinte`, care scrie în fișierul `g` cele `n` cuvinte, pe o singură linie, separate prin câte un spațiu, urmate de `\\n`.',
      semnatura: 'void scrie_cuvinte(FILE *g, char cuv[][31], int n)',
      parametri: [{ nume: 'g', tip: 'FILE *', rol: 'fișierul, deja deschis pentru scriere' }, { nume: 'cuv', tip: 'char cuv[][31]', rol: 'cuvintele' }, { nume: 'n', tip: 'int', rol: 'numărul de cuvinte' }],
      returneaza: voidR('Funcția scrie în fișier.'),
      indiciu: '`fprintf(g, ...)` funcționează exact ca `printf`, dar scrie în fișierul `g`.',
      solutie: solScrieCuv,
      fisiere_iesire: ['iesire.txt'],
      main: c`char cuv[100][31];
int n = 0;
while (scanf("%30s", cuv[n]) == 1)
    n++;
FILE *g = fopen("iesire.txt", "w");
scrie_cuvinte(g, cuv, n);
fclose(g);`,
      teste: [{ input: 'ana are mere\n', fisiere: {} }, { input: 'unu\n', fisiere: {} }],
    }),
    prog({
      enunt: 'Citește cuvintele din fișierul `text.txt`, ordonează-le alfabetic (cu `strcmp`) și scrie-le în fișierul `sortat.txt`, pe o linie, separate prin câte un spațiu. Pe ecran nu se afișează nimic.',
      intrare: 'Fișierul `text.txt`: cuvinte separate prin spații (pe una sau mai multe linii).', iesire: 'Fișierul `sortat.txt`.',
      indiciu: 'Citește cu funcția de la a), sortează tabloul de cuvinte (interschimbare cu `strcpy`), deschide `sortat.txt` cu `"w"` și scrie cu funcția de la b). Închide ambele fișiere.',
      fisiere_iesire: ['sortat.txt'],
      main: c`char cuv[100][31], aux[31];
${openOrExit('text.txt')}
int n = citeste_cuvinte(f, cuv);
fclose(f);
for (int i = 0; i < n - 1; i++)
    for (int j = i + 1; j < n; j++)
        if (strcmp(cuv[i], cuv[j]) > 0) {
            strcpy(aux, cuv[i]);
            strcpy(cuv[i], cuv[j]);
            strcpy(cuv[j], aux);
        }
FILE *g = fopen("sortat.txt", "w");
scrie_cuvinte(g, cuv, n);
fclose(g);`,
      teste: [T({ 'text.txt': 'mere ana pere\ncaise banane\n' }), T({ 'text.txt': 'zeta alfa\n' }), T({ 'text.txt': 'Zebra ana Bob\n' }, '', true)],
    }),
  ],
});

// ================================================================ 25
const f25 = P({
  id: 'frecvente-in-fisier', titlu: 'Frecvența cuvintelor, scrisă într-un fișier', sursa: src(25),
  enunt: 'Dintr-un fișier se citește un text. Textul conține cuvinte separate printr-un spațiu. Să se scrie într-un alt fișier, pe linii separate, fiecare cuvânt care apare în text, urmat de numărul lui de apariții. Să se determine cuvântul care apare de cele mai multe ori.',
  cerinte: ['citirea cuvintelor dintr-un fișier;', 'programul complet.'],
  taskuri: [
    citCuvFn,
    prog({
      enunt: 'Citește cuvintele din `text.txt`. Scrie în fișierul `frecvente.txt` fiecare cuvânt distinct o singură dată, în ordinea primei apariții, urmat de un spațiu și de numărul de apariții, câte unul pe linie. Pe ecran afișează `cel mai frecvent: X` (primul, la egalitate).',
      intrare: 'Fișierul `text.txt`.', iesire: 'Fișierul `frecvente.txt` și linia de pe ecran.',
      indiciu: 'Pentru fiecare cuvânt `i`, verifici dacă apare înaintea lui (atunci l-ai scris deja); dacă nu, numeri aparițiile lui și scrii linia în fișier cu `fprintf`.',
      fisiere_iesire: ['frecvente.txt'],
      main: c`char cuv[100][31];
${openOrExit('text.txt')}
int n = citeste_cuvinte(f, cuv);
fclose(f);
FILE *g = fopen("frecvente.txt", "w");
int best = 0, maxim = 0;
for (int i = 0; i < n; i++) {
    int prima = 1, nr = 0;
    for (int j = 0; j < n; j++)
        if (strcmp(cuv[j], cuv[i]) == 0) {
            nr++;
            if (j < i)
                prima = 0;
        }
    if (!prima)
        continue;
    fprintf(g, "%s %d\n", cuv[i], nr);
    if (nr > maxim) {
        maxim = nr;
        best = i;
    }
}
fclose(g);
printf("cel mai frecvent: %s\n", cuv[best]);`,
      teste: [T({ 'text.txt': 'ana are mere\nana are pere ana\n' }), T({ 'text.txt': 'unu doi\n' }), T({ 'text.txt': 'b a b a c\n' }, '', true)],
    }),
  ],
});

// ================================================================ 26
const solCitLinii = (lung = 101) => c`int citeste_linii(FILE *f, char linii[][${lung}])
{
    int k = 0;
    while (k < 50 && fgets(linii[k], ${lung}, f) != NULL) {
        linii[k][strcspn(linii[k], "\n")] = '\0';
        k++;
    }
    return k;
}
`;
const citLiniiFn = (lung, file) => fn({
  id: 't1', titlu: 'Citirea liniilor',
  enunt: `Scrie funcția \`citeste_linii\`, care citește, linie cu linie, toate liniile fișierului \`f\` (cel mult 50, fiecare de cel mult ${lung - 1} caractere) în tabloul \`linii\`, fără caracterul \`'\\n'\` de la sfârșit, și returnează câte linii a citit.`,
  semnatura: `int citeste_linii(FILE *f, char linii[][${lung}])`, parametri: [FIS, { nume: 'linii', tip: `char linii[][${lung}]`, rol: 'tabloul de linii, pe care îl completezi' }],
  returneaza: { tip: 'int', rol: 'numărul de linii citite' },
  indiciu: `\`while (fgets(linii[k], ${lung}, f) != NULL)\`; după fiecare citire ștergi \`'\\n'\` cu \`linii[k][strcspn(linii[k], "\\n")] = '\\0';\`.`,
  solutie: solCitLinii(lung),
  main: c`FILE *f = fopen("${file}", "r");
char linii[50][${lung}];
int n = citeste_linii(f, linii);
fclose(f);
for (int i = 0; i < n; i++)
    printf("%d: [%s]\n", i + 1, linii[i]);`,
  teste: [T({ [file]: 'prima linie\na doua\n\nultima' }), T({ [file]: '' })],
});
const f26 = P({
  id: 'liniile-cuvintelor-in-fisier', titlu: 'Liniile pe care apare fiecare cuvânt', sursa: src(26),
  greu: true,
  enunt: 'Dintr-un fișier se citește un text. Textul conține cuvinte separate printr-un spațiu. Într-un alt fișier se va scrie, pe linii separate, fiecare cuvânt și liniile pe care apare.',
  cerinte: ['citirea liniilor dintr-un fișier;', 'programul complet.'],
  taskuri: [
    citLiniiFn(101, 'text.txt'),
    prog({
      enunt: 'Citește liniile fișierului `text.txt`. Scrie în fișierul `linii.txt`, pentru fiecare cuvânt distinct, în ordinea primei apariții, `cuvant:` urmat de numerele liniilor pe care apare (numerotate de la 1), fiecare o singură dată, câte un cuvânt pe linie.',
      intrare: 'Fișierul `text.txt` (cel mult 50 de linii, cuvinte separate prin câte un spațiu).', iesire: 'Fișierul `linii.txt`.',
      indiciu: 'Cu `strtok` pe o **copie** a fiecărei linii obții cuvintele (strtok modifică șirul). Pentru a verifica dacă un cuvânt e pe linia `i`, împarți tot o copie a liniei și compari fiecare cuvânt cu `strcmp`.',
      fisiere_iesire: ['linii.txt'],
      main: c`char linii[50][101], cuv[200][31], copie[101];
${openOrExit('text.txt')}
int n = citeste_linii(f, linii), k = 0;
fclose(f);
for (int i = 0; i < n; i++) {
    strcpy(copie, linii[i]);
    for (char *w = strtok(copie, " "); w != NULL; w = strtok(NULL, " ")) {
        int nou = 1;
        for (int j = 0; j < k; j++)
            if (strcmp(cuv[j], w) == 0)
                nou = 0;
        if (nou)
            strcpy(cuv[k++], w);
    }
}
FILE *g = fopen("linii.txt", "w");
for (int j = 0; j < k; j++) {
    fprintf(g, "%s:", cuv[j]);
    for (int i = 0; i < n; i++) {
        int gasit = 0;
        strcpy(copie, linii[i]);
        for (char *w = strtok(copie, " "); w != NULL; w = strtok(NULL, " "))
            if (strcmp(w, cuv[j]) == 0)
                gasit = 1;
        if (gasit)
            fprintf(g, " %d", i + 1);
    }
    fprintf(g, "\n");
}
fclose(g);`,
      teste: [T({ 'text.txt': 'ana are mere\nmere si pere\nana are pere\n' }), T({ 'text.txt': 'unu doi unu\n' }), T({ 'text.txt': 'mare are\nare mare mar\n' }, '', true)],
    }),
  ],
});

// ================================================================ 27
const solSpatii = c`void elimina_spatii(char *s)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] != ' ')
            s[k++] = s[i];
        else if (k > 0 && s[k - 1] != ' ')
            s[k++] = ' ';
    }
    if (k > 0 && s[k - 1] == ' ')
        k--;
    s[k] = '\0';
}
`;
const f27 = P({
  id: 'spatii-de-prisos-in-fisier', titlu: 'Eliminarea spațiilor de prisos dintr-un fișier', sursa: src(27),
  enunt: 'Dintr-un fișier se citește un text. Textul conține cuvinte separate printr-un spațiu sau mai multe. Se va genera un nou fișier, care va conține textul inițial cu spațiile de prisos eliminate (între cuvinte rămâne un singur spațiu).',
  cerinte: ['funcția care elimină spațiile de prisos dintr-o linie;', 'programul complet, care lucrează cu fișierele.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția elimina_spatii',
      enunt: 'Scrie funcția `elimina_spatii`, care modifică linia `s` astfel încât între cuvinte să rămână un singur spațiu, fără spații la început sau la sfârșit.',
      semnatura: 'void elimina_spatii(char *s)', parametri: [{ nume: 's', tip: 'char *s', rol: 'linia, pe care o modifici' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Eliminare pe loc cu un al doilea indice `k`: copiezi un spațiu doar dacă ultimul caracter copiat nu e spațiu.',
      solutie: solSpatii,
      main: c`char s[101];
fgets(s, 101, stdin);
s[strcspn(s, "\n")] = '\0';
elimina_spatii(s);
printf("[%s]\n", s);`,
      teste: [{ input: '  ana   are    mere  \n' }, { input: 'fara\n' }],
    }),
    prog({
      enunt: 'Citește linie cu linie fișierul `text.txt`. Scrie în fișierul `curat.txt` fiecare linie, fără spațiile de prisos (inclusiv liniile goale, care rămân goale).',
      intrare: 'Fișierul `text.txt` (linii de cel mult 100 de caractere).', iesire: 'Fișierul `curat.txt`, cu același număr de linii.',
      indiciu: 'Deschizi ambele fișiere; într-o buclă `while (fgets(s, 101, f) != NULL)` ștergi `\'\\n\'`, cureți linia și o scrii cu `fprintf(g, "%s\\n", s);`.',
      fisiere_iesire: ['curat.txt'],
      main: c`char s[101];
${openOrExit('text.txt')}
FILE *g = fopen("curat.txt", "w");
while (fgets(s, 101, f) != NULL) {
    s[strcspn(s, "\n")] = '\0';
    elimina_spatii(s);
    fprintf(g, "%s\n", s);
}
fclose(f);
fclose(g);`,
      teste: [T({ 'text.txt': '  ana   are  mere\n\nsi    pere   \n' }), T({ 'text.txt': 'curat\n' }), T({ 'text.txt': '   \n a  b \n' }, '', true)],
    }),
  ],
});

// ================================================================ 31
const solFormat = c`void formateaza_nume(char *s)
{
    for (int i = 0; s[i] != '\0'; i++) {
        if (i == 0 || s[i - 1] == ' ' || s[i - 1] == '-')
            s[i] = toupper(s[i]);
        else
            s[i] = tolower(s[i]);
    }
}
`;
const NUME = 'ion POPESCU\nmaria-ana ionescu\nDAN\n';
const f31 = P({
  id: 'nume-cu-majuscula', titlu: 'Numele scrise cu majusculă la început', sursa: src(31),
  enunt: 'Dintr-un fișier se citesc numele a `n` persoane. Să se modifice conținutul fișierului astfel încât toate numele să fie scrise cu prima literă mare și restul litere mici.',
  cerinte: ['funcția care formatează un nume;', 'programul complet, care rescrie fișierul.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția formateaza_nume',
      enunt: 'Scrie funcția `formateaza_nume`, care transformă linia `s` astfel încât fiecare nume din ea (cuvânt separat prin spațiu sau cratimă) să înceapă cu literă mare și să continue cu litere mici. De exemplu, `ion POPESCU` devine `Ion Popescu`, iar `maria-ana` devine `Maria-Ana`.',
      semnatura: 'void formateaza_nume(char *s)', parametri: [{ nume: 's', tip: 'char *s', rol: 'linia, pe care o modifici' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Un caracter e începutul unui nume dacă e pe poziția 0 sau după un spațiu sau o cratimă: îl faci `toupper`; pe toate celelalte, `tolower`.',
      solutie: solFormat,
      main: c`char s[101];
while (fgets(s, 101, stdin) != NULL) {
    s[strcspn(s, "\n")] = '\0';
    formateaza_nume(s);
    printf("%s\n", s);
}`,
      teste: [{ input: NUME }, { input: 'aNA\n' }],
    }),
    prog({
      enunt: 'Fișierul `nume.txt` conține câte un nume pe linie. Modifică fișierul astfel încât fiecare nume să fie scris cu prima literă mare și restul litere mici. Pe ecran nu se afișează nimic.',
      intrare: 'Fișierul `nume.txt` (cel mult 50 de linii).', iesire: 'Același fișier, `nume.txt`, cu numele formatate.',
      indiciu: 'Nu poți citi și scrie în siguranță în același timp. Deschizi `nume.txt` cu `"r"`, citești toate liniile într-un tablou și îl închizi; apoi îl redeschizi cu `"w"` și scrii liniile formatate.',
      fisiere_iesire: ['nume.txt'],
      main: c`char linii[50][101];
int n = 0;
${openOrExit('nume.txt')}
while (n < 50 && fgets(linii[n], 101, f) != NULL) {
    linii[n][strcspn(linii[n], "\n")] = '\0';
    n++;
}
fclose(f);
f = fopen("nume.txt", "w");
for (int i = 0; i < n; i++) {
    formateaza_nume(linii[i]);
    fprintf(f, "%s\n", linii[i]);
}
fclose(f);`,
      teste: [T({ 'nume.txt': NUME }), T({ 'nume.txt': 'ana\nBOGDAN\n' }), T({ 'nume.txt': 'pOpA iOn\n' }, '', true)],
    }),
  ],
});

// ================================================================ 33
const solMaj = c`int are_majuscule(char *w)
{
    for (int i = 0; w[i] != '\0'; i++)
        if (isupper(w[i]))
            return 1;
    return 0;
}
`;
const f33 = P({
  id: 'cuvinte-cu-majuscule', titlu: 'Cuvintele care conțin majuscule', sursa: src(33),
  enunt: 'Într-un fișier sunt scrise cuvinte, pe linii separate. Să se afișeze cuvintele care conțin majuscule.',
  cerinte: ['funcția care verifică un cuvânt;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția are_majuscule',
      enunt: 'Scrie funcția `are_majuscule`, care returnează `1` dacă cuvântul conține cel puțin o literă mare, și `0` altfel.',
      semnatura: 'int are_majuscule(char *w)', parametri: [{ nume: 'w', tip: 'char *w', rol: 'cuvântul' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: '`isupper(c)` din `ctype.h`.',
      solutie: solMaj,
      main: c`char w[101];
while (scanf("%s", w) == 1)
    printf("%s: %d\n", w, are_majuscule(w));`,
      teste: [{ input: 'Ana mere iPhone XYZ\n' }, { input: 'abc\n' }],
    }),
    prog({
      enunt: 'Citește cuvintele din fișierul `cuvinte.txt` (câte unul pe linie) și afișează pe ecran, câte unul pe linie, pe cele care conțin majuscule. Dacă nu există niciunul, afișează `niciun cuvant`.',
      intrare: 'Fișierul `cuvinte.txt`.', iesire: 'Pe ecran, cuvintele găsite sau mesajul.',
      indiciu: '`fscanf(f, "%s", w)` într-o buclă, ca la problema 18.',
      main: c`char w[101];
int k = 0;
${openOrExit('cuvinte.txt')}
while (fscanf(f, "%s", w) == 1)
    if (are_majuscule(w)) {
        printf("%s\n", w);
        k++;
    }
if (k == 0)
    printf("niciun cuvant\n");
fclose(f);`,
      teste: [T({ 'cuvinte.txt': 'Ana\nmere\niPhone\npere\nUPB\n' }), T({ 'cuvinte.txt': 'ana\nare\n' }), T({ 'cuvinte.txt': 'x\nY\n' }, '', true)],
    }),
  ],
});

// ================================================================ 34
const f34 = P({
  id: 'copii-ordonati-in-fisier', titlu: 'Numele copiilor, ordonate în fișier', sursa: src(34),
  enunt: 'Într-un fișier sunt scrise, pe rânduri diferite, numele a `n` copii. Să se modifice conținutul fișierului astfel încât să conțină numele ordonate crescător.',
  cerinte: ['citirea liniilor dintr-un fișier;', 'programul complet, care rescrie fișierul.'],
  taskuri: [
    citLiniiFn(51, 'copii.txt'),
    prog({
      enunt: 'Fișierul `copii.txt` conține câte un nume pe linie. Rescrie fișierul cu numele ordonate crescător (cu `strcmp`), câte unul pe linie. Pe ecran nu se afișează nimic.',
      intrare: 'Fișierul `copii.txt` (cel mult 50 de nume, fiecare de cel mult 50 de caractere).', iesire: 'Același fișier, `copii.txt`, cu numele ordonate.',
      indiciu: 'Citești toate liniile cu funcția de la a) și închizi fișierul; sortezi tabloul; redeschizi `copii.txt` cu `"w"` și scrii fiecare nume urmat de `\\n`.',
      fisiere_iesire: ['copii.txt'],
      main: c`char linii[50][51], aux[51];
${openOrExit('copii.txt')}
int n = citeste_linii(f, linii);
fclose(f);
for (int i = 0; i < n - 1; i++)
    for (int j = i + 1; j < n; j++)
        if (strcmp(linii[i], linii[j]) > 0) {
            strcpy(aux, linii[i]);
            strcpy(linii[i], linii[j]);
            strcpy(linii[j], aux);
        }
f = fopen("copii.txt", "w");
for (int i = 0; i < n; i++)
    fprintf(f, "%s\n", linii[i]);
fclose(f);`,
      teste: [T({ 'copii.txt': 'Popescu Ana\nIonescu Dan\nAvram Ioana\nIonescu Ana\n' }), T({ 'copii.txt': 'Zara\n' }), T({ 'copii.txt': 'b\na\nc\na\n' }, '', true)],
    }),
  ],
});

export default {
  id: 'fisiere',
  titlu: 'Fișiere',
  sursa: 'Capitolul 10',
  // recapitularea din curs + rezumatul exemplelor rezolvate din curs
  recapitulare: recapitulare.trimEnd() + '\n' + exempleRezolvate,
  // întâi „Setul 12. Fișiere”, apoi problemele cu fișiere din lista propusă la șiruri
  probleme: [...setul12, f6, f18, f23, f24, f25, f26, f27, f31, f33, f34],
};
