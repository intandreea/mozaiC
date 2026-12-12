// „Setul 12. Fișiere” (fișierul „Probleme propuse - fisiere”): 19 probleme (numerotate 1–20, fără 16),
// incluse în capitolul „Fișiere” ca probleme propuse. Plus exemplele rezolvate din curs (folderul
// „Exemple rezolvate Capitol 10”), rezumate în recapitulare.
import { c, fn, prog, prob, inp, INCLUDES_CTYPE } from './helpers.mjs';

export const exempleRezolvate = `
### Exemple rezolvate din curs

**Text sau binar** (\`binar_text.c\`): \`fputc('5', f)\` scrie în fișierul text **caracterul** 5 (un octet, codul 53), iar \`fwrite(&x, sizeof(int), 1, f)\` cu \`x = 5\` scrie în fișierul binar **numărul** 5, adică cei 4 octeți ai unui \`int\`. Ce scrii cu \`fwrite\` citești cu \`fread\`, în același mod.

**Înregistrări într-un fișier binar** (\`SCR_FIS.C\`, \`CIT_FIS.C\`): o structură se scrie dintr-o dată, \`fwrite(&p, sizeof(PERSOANA), 1, f);\`. La citire, numărul de înregistrări se află din dimensiunea fișierului:

~~~c
fseek(f, 0L, SEEK_END);                  // la sfârșit
n = ftell(f) / sizeof(PERSOANA);         // octeți / octeți pe înregistrare
fseek(f, 0L, SEEK_SET);                  // înapoi la început
for (i = 0; i < n; i++)
    fread(&p, sizeof(PERSOANA), 1, f);
~~~

**Acces direct** (\`Sort_fis.c\`): înregistrarea cu numărul \`k\` se citește fără să le parcurgi pe celelalte, cu \`fseek(f, k * sizeof(PERSOANA), SEEK_SET);\` urmat de \`fread\`. Exemplul sortează un **tablou de indecși** (numărul înregistrării și cheia ei) cu funcția de bibliotecă \`qsort\`, apoi afișează înregistrările în ordinea dată de el, fără să mute datele în fișier.

**Concatenarea a două fișiere text** (\`P 3_text.c\`): primul fișier se deschide cu \`"a"\` (adăugare), ca să se scrie la sfârșitul lui conținutul celorlalte.

**Redirectarea ieșirii standard** (\`test_reopen.c\`): \`freopen("iesire.txt", "w", stdout);\` face ca tot ce afișează \`printf\` să ajungă în fișier.

**Gestiunea unui stoc într-un fișier binar** (\`Fis_binar_Stocuri_Schita.c\`): funcții pentru afișarea, adăugarea (\`"ab"\`), căutarea și ștergerea înregistrărilor. Ștergerea dintr-un fișier binar se face copiind într-un fișier nou toate înregistrările, mai puțin cea ștearsă.

**Atenție:** exemplele din curs folosesc \`gets\`, \`fflush(stdin)\` și \`getch()\` (\`conio.h\`). \`gets\` nu mai există în C modern, \`fflush(stdin)\` nu e garantat de standard, iar \`conio.h\` există doar pe Windows. În aplicație se folosesc \`fgets\` și \`scanf(" %c", …)\`.
`;

const P = o => prob({ includes: INCLUDES_CTYPE, recomandat: false, propusa: true, ...o });
const src = n => `Setul 12 (fișiere), problema ${n}`;
const T = (files, input = '', ascuns = false) => ({ input, fisiere: files, ...(ascuns ? { ascuns } : {}) });
const FIS = { nume: 'f', tip: 'FILE *', rol: 'fișierul, deja deschis pentru citire' };
const openOrExit = (name, v = 'f', mode = 'r') => c`FILE *${v} = fopen("${name}", "${mode}");
if (${v} == NULL) {
    printf("fisierul ${name} nu poate fi deschis\n");
    return 0;
}`;

// ================================================================ 1
const solNumara = c`void numara(FILE *f, int *cuvinte, int *propozitii)
{
    int ch, in_cuvant = 0, cuv_propozitie = 0;
    *cuvinte = *propozitii = 0;
    while ((ch = fgetc(f)) != EOF) {
        if (isalnum(ch) || (in_cuvant && ch == '-')) {
            if (!in_cuvant) {
                (*cuvinte)++;
                cuv_propozitie = 1;
            }
            in_cuvant = 1;
        } else {
            in_cuvant = 0;
            if ((ch == '.' || ch == '!' || ch == '?') && cuv_propozitie) {
                (*propozitii)++;
                cuv_propozitie = 0;
            }
        }
    }
}
`;
const TXT1 = 'Azi e luni, dar mai e mult pana la vacanta. Vine iarna! Mergem la munte, la Sinaia?\nDa, in 2026, cu trenul din 7-8 ianuarie.\n';
const q1 = P({
  id: 'cuvinte-si-propozitii', titlu: 'Cuvintele și propozițiile unui text', sursa: src(1),
  enunt: 'Se cere un program care numără cuvintele și propozițiile unui text, încheiat de sfârșitul fișierului. Cuvintele sunt separate prin virgulă și spațiu, iar propozițiile se termină cu unul dintre caracterele punct, semnul exclamării sau semnul întrebării. Un cuvânt începe cu o literă sau o cifră; în interiorul cuvintelor se acceptă doar literele, cifrele și cratima (`-`).',
  cerinte: ['funcția care numără cuvintele și propozițiile;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția numara',
      enunt: 'Scrie funcția `numara`, care citește fișierul caracter cu caracter, până la `EOF`, și pune în `*cuvinte` numărul de cuvinte și în `*propozitii` numărul de propoziții. Un cuvânt este o secvență care începe cu o literă sau o cifră și continuă cu litere, cifre sau cratime. O propoziție se încheie la un `.`, `!` sau `?` aflat după cel puțin un cuvânt nou (așa, `?!` sau `...` nu numără propoziții în plus).',
      semnatura: 'void numara(FILE *f, int *cuvinte, int *propozitii)',
      parametri: [FIS, { nume: 'cuvinte', tip: 'int *', rol: 'adresa contorului de cuvinte' }, { nume: 'propozitii', tip: 'int *', rol: 'adresa contorului de propoziții' }],
      returneaza: { tip: 'void', rol: 'Rezultatele ajung prin pointeri.' },
      indiciu: 'O variabilă `in_cuvant` arată dacă ești în interiorul unui cuvânt; un cuvânt nou începe când apare o literă sau o cifră și `in_cuvant` e 0. O altă variabilă reține dacă propoziția curentă are deja vreun cuvânt.',
      solutie: solNumara,
      main: c`FILE *f = fopen("text.txt", "r");
int cuv, prop;
numara(f, &cuv, &prop);
fclose(f);
printf("%d %d\n", cuv, prop);`,
      teste: [T({ 'text.txt': TXT1 }), T({ 'text.txt': 'Gata?! Da...\n' }), T({ 'text.txt': '' }, '', true)],
    }),
    prog({
      enunt: 'Deschide fișierul `text.txt` și afișează `cuvinte: x` și `propozitii: y`.',
      intrare: 'Fișierul `text.txt`.', iesire: 'Cele două linii (sau mesajul de eroare, dacă fișierul nu se poate deschide).',
      indiciu: 'Un singur apel al funcției de la a), după deschiderea fișierului.',
      main: `${openOrExit('text.txt')}\nint cuv, prop;\nnumara(f, &cuv, &prop);\nfclose(f);\nprintf("cuvinte: %d\\npropozitii: %d\\n", cuv, prop);`,
      teste: [T({ 'text.txt': TXT1 }), T({}), T({ 'text.txt': 'Unu, doi, trei. Patru-cinci!\n' }, '', true)],
    }),
  ],
});

// ================================================================ 2
const solInloc = c`int inlocuieste_cuvinte(FILE *f, char *a, char *b)
{
    char w[101];
    int ch, l = 0, k = 0;
    do {
        ch = fgetc(f);
        if (ch != EOF && isalnum(ch)) {
            if (l < 100)
                w[l++] = ch;
            continue;
        }
        if (l > 0) {
            w[l] = '\0';
            if (strcmp(w, a) == 0) {
                printf("%s", b);
                k++;
            } else {
                printf("%s", w);
            }
            l = 0;
        }
        if (ch != EOF)
            putchar(ch);
    } while (ch != EOF);
    return k;
}
`;
const TXT2 = 'Ana are mere. Ana are si pere, dar Banana nu e a Anei.\nAna, vino!\n';
const q2 = P({
  id: 'inlocuirea-unui-cuvant', titlu: 'Înlocuirea unui cuvânt într-un text', sursa: src(2),
  enunt: 'Se dau un text și un cuvânt care trebuie căutat în el. Programul numără aparițiile cuvântului și îl înlocuiește cu un alt cuvânt, de asemenea precizat. La final se afișează textul modificat.',
  cerinte: ['funcția care afișează textul cu înlocuirile și numără aparițiile;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția inlocuieste_cuvinte',
      enunt: 'Scrie funcția `inlocuieste_cuvinte`, care citește fișierul caracter cu caracter și afișează pe ecran textul, în care fiecare apariție a cuvântului `a` (ca **cuvânt întreg**: o secvență maximă de litere și cifre) e înlocuită cu `b`. Restul caracterelor se afișează neschimbate. Funcția returnează numărul de înlocuiri.',
      semnatura: 'int inlocuieste_cuvinte(FILE *f, char *a, char *b)',
      parametri: [FIS, { nume: 'a', tip: 'char *a', rol: 'cuvântul căutat' }, { nume: 'b', tip: 'char *b', rol: 'cuvântul cu care se înlocuiește' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții înlocuite' },
      indiciu: 'Strângi literele și cifrele într-un șir `w`. Când apare alt caracter (sau `EOF`), cuvântul s-a terminat: afișezi `b` dacă `strcmp(w, a) == 0`, altfel `w`; apoi afișezi caracterul separator.',
      solutie: solInloc,
      main: c`char a[101], b[101];
scanf("%s%s", a, b);
FILE *f = fopen("text.txt", "r");
int k = inlocuieste_cuvinte(f, a, b);
fclose(f);
printf("[%d]\n", k);`,
      teste: [T({ 'text.txt': TXT2 }, 'Ana Maria\n'), T({ 'text.txt': TXT2 }, 'pere prune\n'), T({ 'text.txt': 'x x x' }, 'x yy\n', true)],
    }),
    prog({
      enunt: 'Citește de la tastatură cuvântul căutat și cuvântul nou, deschide `text.txt`, afișează textul modificat, apoi linia `aparitii: k`.',
      intrare: 'De la tastatură: cele două cuvinte. Fișierul `text.txt`.', iesire: 'Textul modificat, apoi linia `aparitii: k`.',
      indiciu: 'Dacă textul nu se termină cu `\\n`, adaugă unul înainte de linia `aparitii`. Aici fișierele din teste se termină cu `\\n`.',
      main: `char a[101], b[101];\nscanf("%s%s", a, b);\n${openOrExit('text.txt')}\nint k = inlocuieste_cuvinte(f, a, b);\nfclose(f);\nprintf("aparitii: %d\\n", k);`,
      teste: [T({ 'text.txt': TXT2 }, 'Ana Maria\n'), T({ 'text.txt': 'nimic de schimbat\n' }, 'x y\n'), T({ 'text.txt': 'a b a b\n' }, 'b c\n', true)],
    }),
  ],
});

// ================================================================ 3
const solStat = c`void statistica(FILE *f, int *car, int *cuv, int *lin)
{
    int ch, prev = '\n', in = 0;
    *car = *cuv = *lin = 0;
    while ((ch = fgetc(f)) != EOF) {
        if (ch == '\n')
            (*lin)++;
        else
            (*car)++;
        if (isspace(ch)) {
            in = 0;
        } else if (!in) {
            in = 1;
            (*cuv)++;
        }
        prev = ch;
    }
    if (prev != '\n')
        (*lin)++;
}
`;
const TXT3 = 'Primul rand are cinci cuvinte\nal doilea\n\n  si ultimul  \n';
const q3 = P({
  id: 'statistica-unui-text', titlu: 'Caractere, cuvinte și linii', sursa: src(3),
  enunt: 'Dintr-un text se numără caracterele, cuvintele și liniile. Pentru fiecare cuvânt din text (identificat printr-un număr de ordine) se afișează lungimea lui.',
  cerinte: ['funcția care calculează cele trei numere;', 'programul complet, cu lungimea fiecărui cuvânt.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția statistica',
      enunt: 'Scrie funcția `statistica`, care citește fișierul până la sfârșit și calculează: `*car` = numărul de caractere, **fără** caracterele `\'\\n\'`; `*cuv` = numărul de cuvinte (secvențe de caractere care nu sunt spații albe); `*lin` = numărul de linii (o ultimă linie fără `\'\\n\'` se numără și ea).',
      semnatura: 'void statistica(FILE *f, int *car, int *cuv, int *lin)',
      parametri: [FIS, { nume: 'car', tip: 'int *', rol: 'adresa numărului de caractere' }, { nume: 'cuv', tip: 'int *', rol: 'adresa numărului de cuvinte' }, { nume: 'lin', tip: 'int *', rol: 'adresa numărului de linii' }],
      returneaza: { tip: 'void', rol: 'Rezultatele ajung prin pointeri.' },
      indiciu: 'Fiecare `\'\\n\'` încheie o linie. Dacă ultimul caracter citit nu e `\'\\n\'` (și fișierul nu e gol), mai e o linie. Spațiile albe se testează cu `isspace`.',
      solutie: solStat,
      main: c`FILE *f = fopen("text.txt", "r");
int a, b, d;
statistica(f, &a, &b, &d);
fclose(f);
printf("%d %d %d\n", a, b, d);`,
      teste: [T({ 'text.txt': TXT3 }), T({ 'text.txt': 'fara enter la final' }), T({ 'text.txt': '' }, '', true)],
    }),
    prog({
      enunt: 'Deschide `text.txt` și afișează `caractere: …`, `cuvinte: …`, `linii: …`. Apoi, pentru fiecare cuvânt, în ordine, afișează `cuvantul k: L`, unde `k` e numărul lui de ordine (de la 1), iar `L` lungimea lui.',
      intrare: 'Fișierul `text.txt`.', iesire: 'Cele trei linii, apoi câte o linie pentru fiecare cuvânt.',
      indiciu: 'Pentru a doua parte ai nevoie de o nouă parcurgere: `rewind(f);` te readuce la începutul fișierului, iar `fscanf(f, "%s", w)` citește pe rând cuvintele.',
      main: `${openOrExit('text.txt')}\nint a, b, d, k = 0;\nchar w[101];\nstatistica(f, &a, &b, &d);\nprintf("caractere: %d\\ncuvinte: %d\\nlinii: %d\\n", a, b, d);\nrewind(f);\nwhile (fscanf(f, "%100s", w) == 1)\n    printf("cuvantul %d: %d\\n", ++k, (int)strlen(w));\nfclose(f);`,
      teste: [T({ 'text.txt': TXT3 }), T({ 'text.txt': 'unu\n' }), T({ 'text.txt': 'a bb ccc\ndddd' }, '', true)],
    }),
  ],
});

// ================================================================ 4
const antetPers = c`typedef struct {
    char nume[21];
    char prenume[21];
    char adresa[31];      // un singur cuvânt (localitatea)
    char sex;             // 'M' sau 'F'
    float greutate;       // kg
    int inaltime;         // cm
    int varsta;
    char par[16];
    char ochi[16];
} PERSOANA;
`;
const solAfisPers = c`void afiseaza_persoana(PERSOANA p)
{
    printf("%s %s, %s, %c, %.1f kg, %d cm, %d ani, par %s, ochi %s\n", p.nume, p.prenume, p.adresa,
           p.sex, p.greutate, p.inaltime, p.varsta, p.par, p.ochi);
}
`;
const readPers = 'scanf("%20s%20s%30s %c%f%d%d%15s%15s", p.nume, p.prenume, p.adresa, &p.sex, &p.greutate, &p.inaltime, &p.varsta, p.par, p.ochi);';
const PERS = [3,
  ['Popescu', 'Ion', 'Bucuresti', 'M', 78.5, 181, 30, 'saten', 'caprui'],
  ['Ionescu', 'Ana', 'Cluj', 'F', 55, 165, 24, 'blond', 'verzi'],
  ['Popescu', 'Maria', 'Iasi', 'F', 60.2, 170, 52, 'negru', 'albastri']];
const q4 = P({
  id: 'evidenta-persoanelor-fisier', titlu: 'Evidența persoanelor într-un fișier binar', sursa: src(4), antet: antetPers,
  enunt: 'Se descriu în C informațiile despre un grup de persoane (cel mult 1000): nume, prenume, adresă, sex, greutate, înălțime, vârstă, culoarea părului și a ochilor. Un program stochează informațiile într-un fișier de pe disc, din care pot fi citite pentru a fi afișate. Apoi se introduce un nume și se afișează toate persoanele cu numele respectiv; dacă se introduce `oricare`, se afișează toate persoanele.',
  cerinte: ['afișarea unei persoane;', 'programul complet, cu fișierul binar.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Afișarea unei persoane',
      enunt: 'Scrie funcția `afiseaza_persoana`, care afișează o persoană pe o linie, în forma `Nume Prenume, adresa, sex, G kg, I cm, V ani, par P, ochi O` (greutatea cu o zecimală).',
      semnatura: 'void afiseaza_persoana(PERSOANA p)', parametri: [{ nume: 'p', tip: 'PERSOANA', rol: 'persoana afișată' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează persoana.' },
      indiciu: 'Un singur `printf`, cu `%.1f` pentru greutate și `%c` pentru sex.',
      solutie: solAfisPers,
      main: `PERSOANA p;\n${readPers}\nafiseaza_persoana(p);`,
      teste: [{ input: inp(PERS[1]) }, { input: inp(PERS[2]) }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` persoane de la tastatură și scrie-le în fișierul binar `persoane.dat` (cu `fwrite`). Închide fișierul, apoi redeschide-l pentru citire (`"rb"`). Citește un nume și afișează, din fișier, persoanele cu acel nume, sau pe toate dacă numele este `oricare`. Dacă nu se găsește nimeni, afișează `nicio persoana`.',
      intrare: 'Pe prima linie `n`, apoi `n` linii `nume prenume adresa sex greutate inaltime varsta par ochi`, apoi numele căutat.', iesire: 'Persoanele găsite (ca la punctul a) sau mesajul.',
      indiciu: 'Scrierea: `fwrite(&p, sizeof(PERSOANA), 1, f);` pentru fiecare persoană. Citirea: `while (fread(&p, sizeof(PERSOANA), 1, f) == 1)`. (Testele verifică doar ce apare pe ecran, dar exercițiul e despre fișierul binar.)',
      main: c`int n, k = 0;
char cautat[21];
PERSOANA p;
FILE *f = fopen("persoane.dat", "wb");
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    ${readPers}
    fwrite(&p, sizeof(PERSOANA), 1, f);
}
fclose(f);
scanf("%20s", cautat);
f = fopen("persoane.dat", "rb");
while (fread(&p, sizeof(PERSOANA), 1, f) == 1)
    if (strcmp(cautat, "oricare") == 0 || strcmp(p.nume, cautat) == 0) {
        afiseaza_persoana(p);
        k++;
    }
fclose(f);
if (k == 0)
    printf("nicio persoana\n");`,
      teste: [{ input: inp(...PERS, 'Popescu') }, { input: inp(...PERS, 'oricare') }, { input: inp(...PERS, 'Vasile'), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const solDif = c`void diferenta(char *x, char *y, char *rez)
{
    int k = 0;
    rez[0] = '\0';
    for (int i = 0; x[i] != '\0'; i++)
        if (strchr(y, x[i]) == NULL && strchr(rez, x[i]) == NULL) {
            rez[k++] = x[i];
            rez[k] = '\0';
        }
}
`;
const solReun = c`void reuniune(char *x, char *y, char *rez)
{
    int k = 0;
    rez[0] = '\0';
    for (int t = 0; t < 2; t++) {
        char *s = t == 0 ? x : y;
        for (int i = 0; s[i] != '\0'; i++)
            if (strchr(rez, s[i]) == NULL) {
                rez[k++] = s[i];
                rez[k] = '\0';
            }
    }
}
`;
const q5 = P({
  id: 'multimi-de-caractere', titlu: 'Mulțimi de caractere', sursa: src(5),
  enunt: 'Se citesc patru grupuri de caractere `a`, `b`, `c`, `d`, fiecare pe o linie. Programul calculează și afișează expresiile `(a − b) ∪ (c − d)` și `(a − b) − (c − d)`, unde `−` e diferența, iar `∪` reuniunea a două mulțimi de caractere.',
  cerinte: ['diferența a două mulțimi de caractere;', 'reuniunea a două mulțimi de caractere;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Diferența',
      enunt: 'Scrie funcția `diferenta`, care pune în `rez` caracterele lui `x` care nu apar în `y`, fiecare o singură dată, în ordinea primei apariții în `x`.',
      semnatura: 'void diferenta(char *x, char *y, char *rez)', parametri: [{ nume: 'x', tip: 'char *x', rol: 'prima mulțime' }, { nume: 'y', tip: 'char *y', rol: 'a doua mulțime' }, { nume: 'rez', tip: 'char *rez', rol: 'rezultatul' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e în `rez`.' },
      indiciu: '`strchr(y, c) == NULL` înseamnă că `c` nu e în `y`. Ca să nu repeți un caracter, verifici la fel și în `rez`, pe care îl ții mereu terminat cu `\'\\0\'`.',
      solutie: solDif,
      main: 'char x[101], y[101], r[101];\nscanf("%100s%100s", x, y);\ndiferenta(x, y, r);\nprintf("[%s]\\n", r);',
      teste: [{ input: inp('abcdef', 'bdx') }, { input: inp('aabba', 'c') }, { input: inp('abc', 'cba'), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Reuniunea',
      enunt: 'Scrie funcția `reuniune`, care pune în `rez` caracterele care apar în `x` sau în `y`, fiecare o singură dată: întâi cele din `x`, apoi cele noi din `y`, în ordinea primei apariții.',
      semnatura: 'void reuniune(char *x, char *y, char *rez)', parametri: [{ nume: 'x', tip: 'char *x', rol: 'prima mulțime' }, { nume: 'y', tip: 'char *y', rol: 'a doua mulțime' }, { nume: 'rez', tip: 'char *rez', rol: 'rezultatul' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e în `rez`.' },
      indiciu: 'Parcurgi `x`, apoi `y`, și adaugi fiecare caracter care nu e încă în `rez`.',
      solutie: solReun,
      main: 'char x[101], y[101], r[201];\nscanf("%100s%100s", x, y);\nreuniune(x, y, r);\nprintf("[%s]\\n", r);',
      teste: [{ input: inp('abc', 'bcd') }, { input: inp('xx', 'yx') }],
    }),
    prog({
      enunt: 'Citește cele patru linii `a`, `b`, `c`, `d` (fiecare un șir de cel mult 100 de caractere, fără spații) și afișează `reuniune: …` pentru `(a − b) ∪ (c − d)` și `diferenta: …` pentru `(a − b) − (c − d)`.',
      intrare: 'Patru linii.', iesire: 'Cele două linii.',
      indiciu: 'Calculezi întâi `x = a − b` și `y = c − d`, apoi `reuniune(x, y, …)` și `diferenta(x, y, …)`.',
      main: 'char a[101], b[101], cc[101], d[101], x[101], y[101], r[201];\nscanf("%100s%100s%100s%100s", a, b, cc, d);\ndiferenta(a, b, x);\ndiferenta(cc, d, y);\nreuniune(x, y, r);\nprintf("reuniune: %s\\n", r);\ndiferenta(x, y, r);\nprintf("diferenta: %s\\n", r);',
      teste: [{ input: inp('abcdef', 'ace', 'xyzb', 'z') }, { input: inp('abc', 'abc', 'xy', 'y') }, { input: inp('12345', '5', '2468', '8'), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const solCopiaza = c`int copiaza_numere(FILE *sursa, FILE *dest)
{
    double x;
    int k = 0;
    while (fscanf(sursa, "%lf", &x) == 1) {
        fprintf(dest, "%.2f\n", x);
        k++;
    }
    return k;
}
`;
const NUM = { 'a.txt': '1.5 2.25\n-3\n', 'b.txt': '10 20.125 30\n', 'c.txt': '' };
const q6 = P({
  id: 'concatenarea-fisierelor', titlu: 'Concatenarea unor fișiere cu numere reale', sursa: src(6),
  enunt: 'Primind numele a cel mult patru fișiere, precedate de numărul lor, programul formează fișierul obținut prin concatenarea informațiilor pe care acestea le conțin. Fișierele conțin numere reale.',
  cerinte: ['funcția care copiază numerele dintr-un fișier în altul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția copiaza_numere',
      enunt: 'Scrie funcția `copiaza_numere`, care citește toate numerele reale din fișierul `sursa` și le scrie în fișierul `dest`, câte unul pe linie, cu 2 zecimale. Funcția returnează câte numere a copiat.',
      semnatura: 'int copiaza_numere(FILE *sursa, FILE *dest)',
      parametri: [{ nume: 'sursa', tip: 'FILE *', rol: 'fișierul citit, deschis pentru citire' }, { nume: 'dest', tip: 'FILE *', rol: 'fișierul scris, deschis pentru scriere' }],
      returneaza: { tip: 'int', rol: 'câte numere s-au copiat' },
      indiciu: '`while (fscanf(sursa, "%lf", &x) == 1) fprintf(dest, "%.2f\\n", x);` (testează rezultatul lui `fscanf`, nu `feof`).',
      solutie: solCopiaza,
      fisiere_iesire: ['iesire.txt'],
      main: c`FILE *f = fopen("a.txt", "r"), *g = fopen("iesire.txt", "w");
int k = copiaza_numere(f, g);
fclose(f);
fclose(g);
printf("%d\n", k);`,
      teste: [T(NUM), T({ 'a.txt': '7\n' })],
    }),
    prog({
      enunt: 'Citește `k` (cel mult 4) și apoi numele a `k` fișiere. Copiază, în ordine, numerele din fiecare fișier în `rezultat.txt`. Un fișier care nu se poate deschide se sare, cu mesajul `fisierul NUME nu poate fi deschis`. La final afișează `numere copiate: N`.',
      intrare: 'De la tastatură: `k`, apoi `k` nume de fișiere.', iesire: 'Fișierul `rezultat.txt` și, pe ecran, mesajele și linia finală.',
      indiciu: 'Deschizi `rezultat.txt` o singură dată, cu `"w"`. Pentru fiecare nume citit: `fopen(nume, "r")`, verifici `NULL`, apelezi funcția și închizi fișierul.',
      fisiere_iesire: ['rezultat.txt'],
      main: c`int k, total = 0;
char nume[101];
FILE *g = fopen("rezultat.txt", "w");
scanf("%d", &k);
for (int i = 0; i < k; i++) {
    scanf("%100s", nume);
    FILE *f = fopen(nume, "r");
    if (f == NULL) {
        printf("fisierul %s nu poate fi deschis\n", nume);
        continue;
    }
    total += copiaza_numere(f, g);
    fclose(f);
}
fclose(g);
printf("numere copiate: %d\n", total);`,
      teste: [T(NUM, inp(3, 'a.txt', 'b.txt', 'c.txt')), T(NUM, inp(2, 'b.txt', 'lipsa.txt')), T(NUM, inp(4, 'c.txt', 'a.txt', 'a.txt', 'b.txt'), true)],
    }),
  ],
});

// ================================================================ 7
const q7 = P({
  id: 'compararea-a-doua-fisiere', titlu: 'Compararea a două fișiere, linie cu linie', sursa: src(7),
  enunt: 'Se compară, linie cu linie, conținutul a două fișiere text și se afișează numărul de ordine al liniilor în care apar deosebiri.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Compară fișierele `unu.txt` și `doi.txt` linie cu linie. Afișează `linii diferite:` urmat de numerele liniilor (de la 1) care diferă. Dacă unul dintre fișiere are mai multe linii, liniile în plus se consideră diferite. Dacă fișierele sunt identice, afișează `fisierele sunt identice`.',
    intrare: 'Fișierele `unu.txt` și `doi.txt` (linii de cel mult 200 de caractere).', iesire: 'O linie.',
    indiciu: 'Citești câte o linie din fiecare cu `fgets`; `fgets` returnează `NULL` la sfârșitul fișierului. Continui cât timp măcar unul dintre fișiere mai are linii.',
    main: c`char a[202], b[202];
${openOrExit('unu.txt')}
${openOrExit('doi.txt', 'g')}
int nr = 0, dif = 0;
while (1) {
    char *pa = fgets(a, 202, f), *pb = fgets(b, 202, g);
    if (pa == NULL && pb == NULL)
        break;
    nr++;
    if (pa != NULL)
        a[strcspn(a, "\n")] = '\0';
    if (pb != NULL)
        b[strcspn(b, "\n")] = '\0';
    if (pa == NULL || pb == NULL || strcmp(a, b) != 0) {
        if (dif == 0)
            printf("linii diferite:");
        printf(" %d", nr);
        dif++;
    }
}
if (dif == 0)
    printf("fisierele sunt identice");
printf("\n");
fclose(f);
fclose(g);`,
    teste: [
      T({ 'unu.txt': 'ana\nare\nmere\n', 'doi.txt': 'ana\nAre\nmere\npere\n' }),
      T({ 'unu.txt': 'x\ny\n', 'doi.txt': 'x\ny\n' }),
      T({ 'unu.txt': 'a\nb\nc\nd\n', 'doi.txt': 'a\n' }, '', true),
      T({ 'unu.txt': 'linie fara enter', 'doi.txt': 'linie fara enter\n' }, '', true),
    ],
  })],
});

// ================================================================ 8
const antetArt = c`typedef struct {
    char cheie[9];    // exact 8 caractere
    char nume[31];
    int valoare;
} INREGISTRARE;
`;
const solCitInr = c`int citeste_inregistrari(FILE *f, INREGISTRARE v[])
{
    int n = 0;
    while (n < 100 && fscanf(f, "%8s%30s%d", v[n].cheie, v[n].nume, &v[n].valoare) == 3)
        n++;
    return n;
}
`;
const DATE8 = { 'date.txt': 'PROD0042 surub 120\nAAAA0001 piulita 15\nPROD0007 saiba 300\nZZZZ9999 cui 2\nBETA0010 diblu 77\n' };
const q8 = P({
  id: 'sortare-dupa-cheie', titlu: 'Sortarea unui fișier după o cheie', sursa: src(8), antet: antetArt,
  enunt: 'Se ordonează un fișier care conține elemente de tip structură după o „cheie” formată din 8 caractere, iar înregistrările ordonate se transferă în alt fișier.',
  cerinte: ['citirea înregistrărilor;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea înregistrărilor',
      enunt: 'Fiecare linie a fișierului are forma `CHEIE nume valoare` (cheia are exact 8 caractere). Scrie funcția `citeste_inregistrari`, care citește toate înregistrările (cel mult 100) în tabloul `v` și returnează câte sunt.',
      semnatura: 'int citeste_inregistrari(FILE *f, INREGISTRARE v[])', parametri: [FIS, { nume: 'v', tip: 'INREGISTRARE v[]', rol: 'tabloul de înregistrări' }],
      returneaza: { tip: 'int', rol: 'numărul de înregistrări citite' },
      indiciu: '`fscanf` returnează câte valori a citit: continui cât timp returnează 3.',
      solutie: solCitInr,
      main: c`INREGISTRARE v[100];
FILE *f = fopen("date.txt", "r");
int n = citeste_inregistrari(f, v);
fclose(f);
for (int i = 0; i < n; i++)
    printf("%s|%s|%d\n", v[i].cheie, v[i].nume, v[i].valoare);`,
      teste: [T(DATE8), T({ 'date.txt': '' })],
    }),
    prog({
      enunt: 'Citește înregistrările din `date.txt`, ordonează-le crescător după cheie (cu `strcmp`) și scrie-le în `sortat.txt`, în același format, câte una pe linie.',
      intrare: 'Fișierul `date.txt` (cheile sunt distincte).', iesire: 'Fișierul `sortat.txt`.',
      indiciu: 'Sortezi tabloul de structuri, interschimbând structuri întregi, apoi scrii cu `fprintf(g, "%s %s %d\\n", …)`.',
      fisiere_iesire: ['sortat.txt'],
      main: c`INREGISTRARE v[100];
${openOrExit('date.txt')}
int n = citeste_inregistrari(f, v);
fclose(f);
for (int i = 0; i < n - 1; i++)
    for (int j = i + 1; j < n; j++)
        if (strcmp(v[i].cheie, v[j].cheie) > 0) {
            INREGISTRARE aux = v[i];
            v[i] = v[j];
            v[j] = aux;
        }
FILE *g = fopen("sortat.txt", "w");
for (int i = 0; i < n; i++)
    fprintf(g, "%s %s %d\n", v[i].cheie, v[i].nume, v[i].valoare);
fclose(g);`,
      teste: [T(DATE8), T({ 'date.txt': 'B0000002 b 2\nA0000001 a 1\n' }), T({ 'date.txt': 'X1234567 unic 9\n' }, '', true)],
    }),
  ],
});

// ================================================================ 9
const solIeftin = c`float cel_mai_ieftin(FILE *f, char *cod)
{
    char c[21];
    float p, minim = -1;
    while (fscanf(f, "%20s%f", c, &p) == 2)
        if (minim < 0 || p < minim) {
            minim = p;
            strcpy(cod, c);
        }
    return minim;
}
`;
const CAT9 = { 'catalog.txt': 'A12 45.50\nB7X 12.99\nC01 13.00\nD99 12.99\n' };
const q9 = P({
  id: 'marfa-cea-mai-ieftina', titlu: 'Marfa cea mai ieftină din catalog', sursa: src(9),
  enunt: 'Un fișier conține informații despre mărfurile dintr-un catalog promoțional: pentru fiecare marfă, codul alfanumeric și prețul în lei. Se cere o funcție care furnizează marfa cu cel mai mic preț din întregul catalog (codul ei).',
  cerinte: ['funcția cerută;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția cel_mai_ieftin',
      enunt: 'Scrie funcția `cel_mai_ieftin`, care citește catalogul (linii `cod pret`), pune în `cod` codul mărfii cu prețul cel mai mic (prima, la egalitate) și returnează acest preț. Pentru un catalog gol returnează `-1`.',
      semnatura: 'float cel_mai_ieftin(FILE *f, char *cod)', parametri: [FIS, { nume: 'cod', tip: 'char *cod', rol: 'șirul în care pui codul găsit' }],
      returneaza: { tip: 'float', rol: 'prețul minim, sau `-1`' },
      indiciu: 'Citești `cod pret` cu `fscanf`; reții minimul (comparație strictă) și copiezi codul cu `strcpy`.',
      solutie: solIeftin,
      main: c`char cod[21] = "-";
FILE *f = fopen("catalog.txt", "r");
float p = cel_mai_ieftin(f, cod);
fclose(f);
printf("%s %.2f\n", cod, p);`,
      teste: [T(CAT9), T({ 'catalog.txt': '' }), T({ 'catalog.txt': 'X 1\n' }, '', true)],
    }),
    prog({
      enunt: 'Deschide `catalog.txt` și afișează `cel mai ieftin: COD (P lei)`, cu prețul cu 2 zecimale, sau `catalog gol`.',
      intrare: 'Fișierul `catalog.txt`.', iesire: 'O linie.',
      indiciu: 'Rezultatul -1 al funcției înseamnă catalog gol.',
      main: `char cod[21];\n${openOrExit('catalog.txt')}\nfloat p = cel_mai_ieftin(f, cod);\nfclose(f);\nif (p < 0)\n    printf("catalog gol\\n");\nelse\n    printf("cel mai ieftin: %s (%.2f lei)\\n", cod, p);`,
      teste: [T(CAT9), T({ 'catalog.txt': '' }), T({}, '', true)],
    }),
  ],
});

// ================================================================ 10
const solFibo = c`void scrie_fibonacci(FILE *f, int n)
{
    int a = 0, b = 1;
    while (a <= n) {
        fprintf(f, "%d\n", a);
        int c = a + b;
        a = b;
        b = c;
    }
}
`;
const q10 = P({
  id: 'fibonacci-in-fisier', titlu: 'Numerele Fibonacci, scrise într-un fișier', sursa: src(10),
  enunt: 'Într-un fișier se pot păstra numere întregi. Se cere o funcție care depune în acest fișier numerele Fibonacci care nu depășesc o valoare `n`, dată ca parametru.',
  cerinte: ['funcția cerută;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția scrie_fibonacci',
      enunt: 'Scrie funcția `scrie_fibonacci`, care scrie în fișierul `f` numerele Fibonacci (`0, 1, 1, 2, 3, 5, …`) mai mici sau egale cu `n`, câte unul pe linie.',
      semnatura: 'void scrie_fibonacci(FILE *f, int n)', parametri: [{ nume: 'f', tip: 'FILE *', rol: 'fișierul, deschis pentru scriere' }, { nume: 'n', tip: 'int', rol: 'limita, `n ≥ 0`' }],
      returneaza: { tip: 'void', rol: 'Funcția scrie în fișier.' },
      indiciu: 'Ca în setul 2: ții ultimii doi termeni și îi scrii cu `fprintf(f, "%d\\n", a);` cât timp `a <= n`.',
      solutie: solFibo,
      fisiere_iesire: ['fibo.txt'],
      main: 'int n;\nscanf("%d", &n);\nFILE *f = fopen("fibo.txt", "w");\nscrie_fibonacci(f, n);\nfclose(f);',
      teste: [T({}, '20\n'), T({}, '0\n'), T({}, '1000000\n', true)],
    }),
    prog({
      enunt: 'Citește `n`, scrie numerele în fișierul `fibo.txt` folosind funcția de la a), apoi recitește fișierul și afișează pe ecran `numere scrise: k`.',
      intrare: 'De la tastatură: `n`.', iesire: 'Fișierul `fibo.txt` și linia de pe ecran.',
      indiciu: 'După `fclose`, redeschizi `fibo.txt` cu `"r"` și numeri valorile cu `fscanf`.',
      fisiere_iesire: ['fibo.txt'],
      main: 'int n, x, k = 0;\nscanf("%d", &n);\nFILE *f = fopen("fibo.txt", "w");\nscrie_fibonacci(f, n);\nfclose(f);\nf = fopen("fibo.txt", "r");\nwhile (fscanf(f, "%d", &x) == 1)\n    k++;\nfclose(f);\nprintf("numere scrise: %d\\n", k);',
      teste: [T({}, '20\n'), T({}, '1\n'), T({}, '999\n', true)],
    }),
  ],
});

// ================================================================ 11
const antetStud = c`typedef struct {
    char nume[21];
    char prenume[21];
    float media;
} STUDENT;
`;
const solCitSt = c`int citeste_studenti(FILE *f, STUDENT v[])
{
    int n = 0;
    while (n < 100 && fscanf(f, "%20s%20s%f", v[n].nume, v[n].prenume, &v[n].media) == 3)
        n++;
    return n;
}
`;
const solSortSt = c`void sorteaza_medii(STUDENT v[], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++)
            if (v[i].media > v[i + 1].media) {
                STUDENT aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                schimbat = 1;
            }
    } while (schimbat);
}
`;
const ST11 = 'Popescu Ana 8.50\nIonescu Dan 9.75\nAvram Ioana 7.25\nBarbu Mihai 9.75\nStan Elena 6.80\n';
const q11 = P({
  id: 'studentii-din-fisier', titlu: 'Mediile studenților dintr-un fișier', sursa: src(11), antet: antetStud,
  enunt: 'Un fișier conține informații despre o grupă de studenți: nume, prenume și media din sesiunea curentă. Se cer funcții care: afișează media și numele studentului cu media cea mai mare; determină media studentului de la mijlocul fișierului, semnalând situația în care fișierul are un număr par de articole; ordonează crescător articolele fișierului după medii și afișează media și numele studentului aflat pe ultima poziție.',
  cerinte: ['citirea studenților din fișier;', 'sortarea crescătoare după medie;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea studenților',
      enunt: 'Scrie funcția `citeste_studenti`, care citește din fișier liniile `nume prenume media` (cel mult 100) în tabloul `v` și returnează câți studenți a citit.',
      semnatura: 'int citeste_studenti(FILE *f, STUDENT v[])', parametri: [FIS, { nume: 'v', tip: 'STUDENT v[]', rol: 'tabloul de studenți' }],
      returneaza: { tip: 'int', rol: 'numărul de studenți' },
      indiciu: '`while (fscanf(f, "%s%s%f", …) == 3)`.',
      solutie: solCitSt,
      main: c`STUDENT v[100];
FILE *f = fopen("studenti.txt", "r");
int n = citeste_studenti(f, v);
fclose(f);
for (int i = 0; i < n; i++)
    printf("%s %s %.2f\n", v[i].nume, v[i].prenume, v[i].media);`,
      teste: [T({ 'studenti.txt': ST11 }), T({ 'studenti.txt': '' })],
    }),
    fn({
      id: 't2', titlu: 'Sortarea după medie',
      enunt: 'Scrie funcția `sorteaza_medii`, care ordonează tabloul crescător după medie. La medii egale, studenții își păstrează ordinea.',
      semnatura: 'void sorteaza_medii(STUDENT v[], int n)', parametri: [{ nume: 'v', tip: 'STUDENT v[]', rol: 'tabloul, pe care îl sortezi' }, { nume: 'n', tip: 'int', rol: 'numărul de studenți' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică tabloul.' },
      indiciu: 'Metoda bulelor păstrează ordinea elementelor egale.',
      solutie: solSortSt,
      main: c`STUDENT v[100];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%20s%20s%f", v[i].nume, v[i].prenume, &v[i].media);
sorteaza_medii(v, n);
for (int i = 0; i < n; i++)
    printf("%s %.2f\n", v[i].nume, v[i].media);`,
      teste: [{ input: inp(3, ['A', 'a', 9], ['B', 'b', 5], ['C', 'c', 9]) }, { input: inp(1, ['X', 'y', 7]) }],
    }),
    prog({
      enunt: 'Citește studenții din `studenti.txt` și afișează:\n\n- `media maxima: M (Nume Prenume)`, pentru primul student cu media cea mai mare;\n- `media de la mijloc: M`, pentru studentul din mijlocul fișierului, sau `media de la mijloc: -1 (numar par de studenti)`;\n- după sortare, `ultimul: M (Nume Prenume)`.\n\nApoi rescrie `studenti.txt` cu studenții sortați crescător după medie, în același format (media cu 2 zecimale). Mediile se afișează cu 2 zecimale.',
      intrare: 'Fișierul `studenti.txt` (cel puțin un student).', iesire: 'Cele trei linii și fișierul `studenti.txt` rescris.',
      indiciu: 'Pentru un număr impar `n` de studenți, studentul de la mijloc e pe poziția `n / 2`. Rescrierea fișierului: îl redeschizi cu `"w"`.',
      fisiere_iesire: ['studenti.txt'],
      main: c`STUDENT v[100];
${openOrExit('studenti.txt')}
int n = citeste_studenti(f, v);
fclose(f);
int k = 0;
for (int i = 1; i < n; i++)
    if (v[i].media > v[k].media)
        k = i;
printf("media maxima: %.2f (%s %s)\n", v[k].media, v[k].nume, v[k].prenume);
if (n % 2 == 1)
    printf("media de la mijloc: %.2f\n", v[n / 2].media);
else
    printf("media de la mijloc: -1 (numar par de studenti)\n");
sorteaza_medii(v, n);
printf("ultimul: %.2f (%s %s)\n", v[n - 1].media, v[n - 1].nume, v[n - 1].prenume);
f = fopen("studenti.txt", "w");
for (int i = 0; i < n; i++)
    fprintf(f, "%s %s %.2f\n", v[i].nume, v[i].prenume, v[i].media);
fclose(f);`,
      teste: [T({ 'studenti.txt': ST11 }), T({ 'studenti.txt': 'Unic Ion 10\nDoi Ana 5\n' }), T({ 'studenti.txt': 'X Y 4.5\n' }, '', true)],
    }),
  ],
});

// ================================================================ 12
const antetProd = c`typedef struct {
    int cod_beneficiar;
    int cod_produs;
    int cantitate;
    float valoare;
} PRODUS;
`;
const solScrieProd = c`void scrie_produs(FILE *f, PRODUS p)
{
    fprintf(f, "%d %d %d %.2f\n", p.cod_beneficiar, p.cod_produs, p.cantitate, p.valoare);
}
`;
const PR12 = inp(4, [1, 101, 50, 1200], [2, 102, 5, 99.9], [1, 103, 20, 5000.5], [3, 101, 8, 640], [1000, 10]);
const q12 = P({
  id: 'produse-in-trei-fisiere', titlu: 'Produsele unei firme, în trei fișiere', sursa: src(12), antet: antetProd,
  enunt: 'Pentru fiecare produs realizat de o firmă se păstrează: cod beneficiar, cod produs, cantitate livrată, valoare. Programul creează: un fișier `f` cu informațiile despre toate produsele; un fișier `g` cu articolele din `f` a căror valoare depășește o valoare `x`; un fișier `h` cu articolele din `f` pentru care cantitatea livrată este mai mică decât o valoare `y`.',
  cerinte: ['scrierea unui produs într-un fișier;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Scrierea unui produs',
      enunt: 'Scrie funcția `scrie_produs`, care scrie produsul în fișierul `f`, pe o linie: `cod_beneficiar cod_produs cantitate valoare` (valoarea cu 2 zecimale).',
      semnatura: 'void scrie_produs(FILE *f, PRODUS p)', parametri: [{ nume: 'f', tip: 'FILE *', rol: 'fișierul, deschis pentru scriere' }, { nume: 'p', tip: 'PRODUS', rol: 'produsul' }],
      returneaza: { tip: 'void', rol: 'Funcția scrie în fișier.' },
      indiciu: 'Un singur `fprintf`.',
      solutie: solScrieProd,
      fisiere_iesire: ['iesire.txt'],
      main: 'PRODUS p;\nFILE *f = fopen("iesire.txt", "w");\nwhile (scanf("%d%d%d%f", &p.cod_beneficiar, &p.cod_produs, &p.cantitate, &p.valoare) == 4)\n    scrie_produs(f, p);\nfclose(f);',
      teste: [T({}, inp([1, 101, 50, 1200], [2, 102, 5, 99.9]))],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` produse, apoi `x` și `y`. Scrie toate produsele în `f.txt`. Apoi recitește `f.txt` și scrie în `g.txt` produsele cu valoarea mai mare decât `x`, iar în `h.txt` pe cele cu cantitatea mai mică decât `y`. Pe ecran afișează `g: a articole` și `h: b articole`.',
      intrare: 'Pe prima linie `n`, apoi `n` linii `cod_beneficiar cod_produs cantitate valoare`, apoi `x y`.', iesire: 'Fișierele `f.txt`, `g.txt`, `h.txt` și cele două linii de pe ecran.',
      indiciu: 'După ce scrii `f.txt`, îl închizi și îl redeschizi pentru citire; deschizi `g.txt` și `h.txt` cu `"w"` și scrii fiecare produs citit în fișierul (sau fișierele) potrivit.',
      fisiere_iesire: ['f.txt', 'g.txt', 'h.txt'],
      main: c`int n, y, a = 0, b = 0;
float x;
PRODUS p;
FILE *f = fopen("f.txt", "w");
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%d%d%d%f", &p.cod_beneficiar, &p.cod_produs, &p.cantitate, &p.valoare);
    scrie_produs(f, p);
}
fclose(f);
scanf("%f%d", &x, &y);
f = fopen("f.txt", "r");
FILE *g = fopen("g.txt", "w"), *h = fopen("h.txt", "w");
while (fscanf(f, "%d%d%d%f", &p.cod_beneficiar, &p.cod_produs, &p.cantitate, &p.valoare) == 4) {
    if (p.valoare > x) {
        scrie_produs(g, p);
        a++;
    }
    if (p.cantitate < y) {
        scrie_produs(h, p);
        b++;
    }
}
fclose(f);
fclose(g);
fclose(h);
printf("g: %d articole\nh: %d articole\n", a, b);`,
      teste: [T({}, PR12), T({}, inp(1, [5, 5, 5, 5], [100, 1])), T({}, inp(3, [1, 1, 1, 1], [2, 2, 2, 2], [3, 3, 3, 3], [1.5, 3]), true)],
    }),
  ],
});

// ================================================================ 13
const q13 = P({
  id: 'retributiile-lucratorilor', titlu: 'Retribuțiile lucrătorilor', sursa: src(13),
  enunt: 'Articolele unui fișier conțin informații despre lucrătorii unei secții: număr marcă, nume lucrător, cod operație efectuată, număr de execuții ale operației, valoarea manoperei pentru o execuție. Articolele sunt ordonate crescător după numărul mărcii. Se creează un fișier cu articole care conțin: număr marcă, nume lucrător, retribuția.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `lucratori.txt` (linii `marca nume cod_operatie executii valoare`). Un lucrător poate apărea pe mai multe linii consecutive (câte una pentru fiecare operație). Scrie în `retributii.txt`, pentru fiecare lucrător, o linie `marca nume retributie`, unde retribuția e suma `executii · valoare` pentru toate operațiile lui (cu 2 zecimale).',
    intrare: 'Fișierul `lucratori.txt`, ordonat crescător după marcă.', iesire: 'Fișierul `retributii.txt`.',
    indiciu: 'Fiindcă liniile unui lucrător sunt consecutive, ții minte marca curentă și suma ei; când citești o marcă nouă (sau la sfârșit), scrii linia lucrătorului anterior.',
    fisiere_iesire: ['retributii.txt'],
    main: c`int marca, cod, ex, marca_cur = -1;
float val, suma = 0;
char nume[31], nume_cur[31] = "";
${openOrExit('lucratori.txt')}
FILE *g = fopen("retributii.txt", "w");
while (fscanf(f, "%d%30s%d%d%f", &marca, nume, &cod, &ex, &val) == 5) {
    if (marca != marca_cur) {
        if (marca_cur != -1)
            fprintf(g, "%d %s %.2f\n", marca_cur, nume_cur, suma);
        marca_cur = marca;
        strcpy(nume_cur, nume);
        suma = 0;
    }
    suma += ex * val;
}
if (marca_cur != -1)
    fprintf(g, "%d %s %.2f\n", marca_cur, nume_cur, suma);
fclose(f);
fclose(g);`,
    teste: [
      T({ 'lucratori.txt': '101 Popescu 1 10 2.5\n101 Popescu 2 4 10\n205 Ionescu 1 20 2.5\n310 Avram 3 1 99.99\n310 Avram 1 2 2.5\n310 Avram 2 3 10\n' }),
      T({ 'lucratori.txt': '' }),
      T({ 'lucratori.txt': '7 Unic 1 3 3\n' }, '', true),
    ],
  })],
});

// ================================================================ 14
const q14 = P({
  id: 'persoane-pe-localitati', titlu: 'Numărul de persoane născute în fiecare localitate', sursa: src(14),
  enunt: 'Un fișier conține informații despre locul nașterii unor persoane. Se determină, pentru fiecare localitate, numărul de persoane născute în ea.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `persoane.txt` (linii `nume localitate`) și afișează, pentru fiecare localitate, în ordinea primei apariții, `localitate: k`.',
    intrare: 'Fișierul `persoane.txt` (cel mult 100 de localități distincte).', iesire: 'Câte o linie pentru fiecare localitate.',
    indiciu: 'Un tablou de localități distincte și un vector de contoare, ca la frecvența cuvintelor din capitolul de șiruri.',
    main: c`char loc[100][31], nume[31], x[31];
int nr[100], k = 0;
${openOrExit('persoane.txt')}
while (fscanf(f, "%30s%30s", nume, x) == 2) {
    int p = -1;
    for (int i = 0; i < k; i++)
        if (strcmp(loc[i], x) == 0)
            p = i;
    if (p >= 0) {
        nr[p]++;
    } else {
        strcpy(loc[k], x);
        nr[k++] = 1;
    }
}
fclose(f);
for (int i = 0; i < k; i++)
    printf("%s: %d\n", loc[i], nr[i]);`,
    teste: [T({ 'persoane.txt': 'Ana Iasi\nDan Cluj\nIon Iasi\nMara Bucuresti\nRadu Iasi\nEla Cluj\n' }), T({ 'persoane.txt': '' }), T({ 'persoane.txt': 'X Y\n' }, '', true)],
  })],
});

// ================================================================ 15
const antetMarfa = c`typedef struct {
    int cod;
    float pret;
    int cantitate;
    int cerut;        // câte bucăți s-au cerut în total (pentru raport)
} MARFA;
`;
const STOC15 = { 'stoc.txt': '1 2.50 100\n2 10.00 5\n3 7.25 0\n' };
const CMD15 = 'vanzare 3\n1 10\n2 8\n3 1\naprovizionare 2\n2 10 12.00\n4 20 1.50\nvanzare 2\n2 8\n4 5\nraport\n';
const q15 = P({
  id: 'evidenta-magazinului', titlu: 'Evidența unui magazin', sursa: src(15), antet: antetMarfa, greu: true,
  enunt: 'Se realizează evidența operațiilor unui magazin. Există un fișier cu mărfurile disponibile și prețurile lor. La fiecare **vânzare** se înregistrează lista mărfurilor cerute, cu cantitățile solicitate: programul indică costul total al mărfurilor care există în magazin și lista celor care nu sunt disponibile în cantitatea solicitată; mărfurile existente se cumpără și stocul se actualizează. La fiecare **aprovizionare** se introduce o listă de mărfuri cu cantitățile care intră în magazie (pentru mărfurile cu preț nou se dă și prețul). La final se editează un **raport** cu codul și cantitatea din stoc a fiecărui produs și lista produselor cel mai des solicitate.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește stocul din `stoc.txt` (linii `cod pret cantitate`, cel mult 100 de mărfuri). Apoi execută comenzile de la tastatură, până la sfârșitul input-ului:\n\n- `vanzare k`, urmată de `k` perechi `cod cantitate`: o marfă cerută se cumpără doar dacă există în cantitatea cerută. Afișează `cost: C` (2 zecimale) și `indisponibile:` urmat de codurile mărfurilor care nu s-au putut cumpăra. Fiecare cerere se adaugă la totalul cerut al mărfii (dacă marfa există).\n- `aprovizionare k`, urmată de `k` triplete `cod cantitate pret`: cantitatea se adaugă la stoc, iar prețul devine cel nou. O marfă nouă se adaugă la sfârșitul listei.\n- `raport`: afișează `stoc:` urmat de ` cod:cantitate` pentru fiecare marfă, apoi `cele mai solicitate:` urmat de codurile mărfurilor cu cel mai mare total cerut.\n\nLa final rescrie `stoc.txt` (`cod pret cantitate`, prețul cu 2 zecimale).',
    intrare: 'Fișierul `stoc.txt` și comenzile de la tastatură.', iesire: 'Liniile de pe ecran și fișierul `stoc.txt` actualizat.',
    indiciu: 'Încarcă stocul într-un tablou de `MARFA`. Comanda o citești ca șir: `while (scanf("%s", cmd) == 1)`, și o compari cu `strcmp`. O funcție de căutare după cod îți va fi utilă în toate cele trei comenzi.',
    fisiere_iesire: ['stoc.txt'],
    main: c`MARFA m[100];
int n = 0, k, cod, cant;
float pret;
char cmd[21];
${openOrExit('stoc.txt')}
while (n < 100 && fscanf(f, "%d%f%d", &m[n].cod, &m[n].pret, &m[n].cantitate) == 3) {
    m[n].cerut = 0;
    n++;
}
fclose(f);
while (scanf("%20s", cmd) == 1) {
    if (strcmp(cmd, "vanzare") == 0) {
        float cost = 0;
        char indisp[1000] = "";
        scanf("%d", &k);
        for (int i = 0; i < k; i++) {
            scanf("%d%d", &cod, &cant);
            int p = -1;
            for (int j = 0; j < n; j++)
                if (m[j].cod == cod)
                    p = j;
            if (p >= 0)
                m[p].cerut += cant;
            if (p >= 0 && m[p].cantitate >= cant) {
                m[p].cantitate -= cant;
                cost += cant * m[p].pret;
            } else {
                char t[20];
                sprintf(t, " %d", cod);
                strcat(indisp, t);
            }
        }
        printf("cost: %.2f\nindisponibile:%s\n", cost, indisp);
    } else if (strcmp(cmd, "aprovizionare") == 0) {
        scanf("%d", &k);
        for (int i = 0; i < k; i++) {
            scanf("%d%d%f", &cod, &cant, &pret);
            int p = -1;
            for (int j = 0; j < n; j++)
                if (m[j].cod == cod)
                    p = j;
            if (p < 0 && n < 100) {
                p = n++;
                m[p].cod = cod;
                m[p].cantitate = 0;
                m[p].cerut = 0;
            }
            if (p >= 0) {
                m[p].cantitate += cant;
                m[p].pret = pret;
            }
        }
    } else if (strcmp(cmd, "raport") == 0) {
        int maxim = 0;
        printf("stoc:");
        for (int j = 0; j < n; j++) {
            printf(" %d:%d", m[j].cod, m[j].cantitate);
            if (m[j].cerut > maxim)
                maxim = m[j].cerut;
        }
        printf("\ncele mai solicitate:");
        for (int j = 0; j < n; j++)
            if (m[j].cerut == maxim && maxim > 0)
                printf(" %d", m[j].cod);
        printf("\n");
    }
}
f = fopen("stoc.txt", "w");
for (int j = 0; j < n; j++)
    fprintf(f, "%d %.2f %d\n", m[j].cod, m[j].pret, m[j].cantitate);
fclose(f);`,
    teste: [T(STOC15, CMD15), T(STOC15, 'raport\n'), T(STOC15, 'vanzare 2\n9 1\n1 100\nvanzare 1\n1 1\nraport\n', true)],
  })],
});

// ================================================================ 17
const antetCat = c`typedef struct {
    int firma;
    int produs;
    char denumire[31];
    int cantitate;
} ARTICOL;
`;
const CAT17 = { 'catalog.txt': '30 10 masa 100\n10 20 scaun 400\n20 10 masa 50\n10 10 masa 75\n30 30 dulap 5\n10 30 dulap 9\n' };
const q17 = P({
  id: 'catalogul-firmelor', titlu: 'Catalogul produselor pe firme', sursa: src(17), antet: antetCat,
  enunt: 'Un fișier conține informații despre produsele dintr-un catalog: codul firmei, codul produsului, denumirea produsului și cantitatea produsă. Se cere: ordonarea crescătoare după codul firmei, cu numărul de produse realizate de fiecare firmă; ordonarea crescătoare după codul produsului, cu numărul de firme care realizează fiecare produs.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Citește `catalog.txt` (linii `firma produs denumire cantitate`). Afișează `pe firme:`, apoi, pentru fiecare firmă, în ordine crescătoare, `firma F: k produse`. Apoi afișează `pe produse:` și, pentru fiecare produs, în ordine crescătoare, `produsul P: k firme`.',
    intrare: 'Fișierul `catalog.txt` (cel mult 100 de linii).', iesire: 'Cele două liste.',
    indiciu: 'După o sortare după firmă, liniile aceleiași firme sunt consecutive: le numeri până se schimbă codul. La fel pentru produse.',
    main: c`ARTICOL v[100];
int n = 0;
${openOrExit('catalog.txt')}
while (n < 100 && fscanf(f, "%d%d%30s%d", &v[n].firma, &v[n].produs, v[n].denumire, &v[n].cantitate) == 4)
    n++;
fclose(f);
for (int t = 0; t < 2; t++) {
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++) {
            int a = t == 0 ? v[i].firma : v[i].produs, b = t == 0 ? v[j].firma : v[j].produs;
            if (a > b) {
                ARTICOL aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
        }
    printf("%s\n", t == 0 ? "pe firme:" : "pe produse:");
    for (int i = 0; i < n;) {
        int cheie = t == 0 ? v[i].firma : v[i].produs, k = 0;
        while (i < n && (t == 0 ? v[i].firma : v[i].produs) == cheie) {
            k++;
            i++;
        }
        if (t == 0)
            printf("firma %d: %d produse\n", cheie, k);
        else
            printf("produsul %d: %d firme\n", cheie, k);
    }
}`,
    teste: [T(CAT17), T({ 'catalog.txt': '5 7 x 1\n' }), T({ 'catalog.txt': '' }, '', true)],
  })],
});

// ================================================================ 18
const q18 = P({
  id: 'liniile-alternate', titlu: 'Combinarea alternativă a două fișiere', sursa: src(18),
  enunt: 'Se creează un fișier text prin combinarea informațiilor din alte două fișiere text: în noul fișier apar alternativ prima linie din primul fișier, prima linie din al doilea, a doua linie din primul, a doua din al doilea etc. Se ia în considerare și cazul în care cele două fișiere au un număr diferit de linii.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Combină liniile fișierelor `unu.txt` și `doi.txt` în `combinat.txt`, alternativ. Când un fișier se termină, liniile rămase din celălalt se copiază în continuare. Fiecare linie scrisă se încheie cu `\\n`.',
    intrare: 'Fișierele `unu.txt` și `doi.txt` (linii de cel mult 200 de caractere).', iesire: 'Fișierul `combinat.txt`.',
    indiciu: 'Într-o buclă citești câte o linie din fiecare fișier cu `fgets` și o scrii, dacă există; te oprești când ambele returnează `NULL`.',
    fisiere_iesire: ['combinat.txt'],
    main: c`char s[202];
${openOrExit('unu.txt')}
${openOrExit('doi.txt', 'g')}
FILE *h = fopen("combinat.txt", "w");
int gata1 = 0, gata2 = 0;
while (!gata1 || !gata2) {
    if (!gata1 && fgets(s, 202, f) != NULL) {
        s[strcspn(s, "\n")] = '\0';
        fprintf(h, "%s\n", s);
    } else {
        gata1 = 1;
    }
    if (!gata2 && fgets(s, 202, g) != NULL) {
        s[strcspn(s, "\n")] = '\0';
        fprintf(h, "%s\n", s);
    } else {
        gata2 = 1;
    }
}
fclose(f);
fclose(g);
fclose(h);`,
    teste: [T({ 'unu.txt': 'a1\na2\na3\na4\n', 'doi.txt': 'b1\nb2\n' }), T({ 'unu.txt': '', 'doi.txt': 'doar\nb\n' }), T({ 'unu.txt': 'x\n', 'doi.txt': 'y' }, '', true)],
  })],
});

// ================================================================ 19
const solColoane = c`void coloane(char *linie, int m, int n)
{
    int l = strlen(linie);
    for (int i = m - 1; i < n && i < l; i++)
        putchar(linie[i]);
    putchar('\n');
}
`;
const TXT19 = { 'text.txt': 'Programarea calculatoarelor\nC\nfisiere text\n\nultima linie din fisier\n' };
const q19 = P({
  id: 'coloanele-unui-fisier', titlu: 'Coloanele m … n ale fiecărei linii', sursa: src(19),
  enunt: 'Se afișează, din fiecare linie a unui fișier text, toate coloanele (caracterele aflate pe pozițiile) de la `m` până la `n`, unde `m` și `n` se citesc de la tastatură.',
  cerinte: ['funcția care afișează coloanele unei linii;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția coloane',
      enunt: 'Scrie funcția `coloane`, care afișează caracterele liniei de pe pozițiile `m`, `m + 1`, …, `n` (pozițiile se numără **de la 1**), urmate de `\\n`. Dacă linia e mai scurtă, se afișează doar ce există din acel interval (eventual nimic).',
      semnatura: 'void coloane(char *linie, int m, int n)', parametri: [{ nume: 'linie', tip: 'char *linie', rol: 'linia (fără `\'\\n\'`)' }, { nume: 'm', tip: 'int', rol: 'prima coloană, `m ≥ 1`' }, { nume: 'n', tip: 'int', rol: 'ultima coloană, `n ≥ m`' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Coloana `k` (de la 1) este caracterul `linie[k - 1]`. Te oprești și la sfârșitul liniei.',
      solutie: solColoane,
      main: 'char s[201];\nint m, n;\nscanf("%d%d ", &m, &n);\nfgets(s, 201, stdin);\ns[strcspn(s, "\\n")] = \'\\0\';\ncoloane(s, m, n);',
      teste: [{ input: inp([3, 7], 'Programare') }, { input: inp([5, 9], 'abc') }, { input: inp([1, 1], 'xyz'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `m` și `n` de la tastatură și afișează, pentru fiecare linie din `text.txt`, coloanele de la `m` la `n` (câte o linie de ieșire pentru fiecare linie a fișierului).',
      intrare: 'De la tastatură: `m n`. Fișierul `text.txt` (linii de cel mult 200 de caractere).', iesire: 'Câte o linie pentru fiecare linie a fișierului.',
      indiciu: '`while (fgets(s, 201, f) != NULL)`; ștergi `\'\\n\'` și apelezi funcția.',
      main: `int m, n;\nchar s[202];\nscanf("%d%d", &m, &n);\n${openOrExit('text.txt')}\nwhile (fgets(s, 202, f) != NULL) {\n    s[strcspn(s, "\\n")] = '\\0';\n    coloane(s, m, n);\n}\nfclose(f);`,
      teste: [T(TXT19, '1 5\n'), T(TXT19, '10 12\n'), T(TXT19, '2 100\n', true)],
    }),
  ],
});

// ================================================================ 20
const lines45 = Array.from({ length: 45 }, (_, i) => `linia ${i + 1}`).join('\n') + '\n';
const q20 = P({
  id: 'afisare-pagina-cu-pagina', titlu: 'Afișarea unui fișier pagină cu pagină', sursa: src(20),
  enunt: 'Se afișează conținutul unui fișier text astfel: se afișează primele 20 de linii; se așteaptă introducerea unui caracter de la tastatură; dacă s-a apăsat `s` (stop), programul se încheie; altfel se afișează următoarele 20 de linii, și tot așa.',
  cerinte: ['programul complet.'],
  taskuri: [prog({
    enunt: 'Afișează liniile din `text.txt` în grupuri de câte 20. După fiecare grup (dacă mai urmează linii), citește un caracter de la tastatură: la `s` programul se oprește, la orice altă literă continuă cu următorul grup. Dacă nu mai există caractere de citit, programul se oprește și el.',
    intrare: 'Fișierul `text.txt` (linii de cel mult 200 de caractere) și caracterele de la tastatură.', iesire: 'Liniile afișate.',
    indiciu: 'Numeri liniile afișate. Când numărul ajunge la un multiplu de 20, verifici întâi dacă mai există o linie (citind-o cu `fgets`), abia apoi citești caracterul cu `scanf(" %c", &c)`.',
    main: c`char s[202], ch;
int k = 0;
${openOrExit('text.txt')}
while (fgets(s, 202, f) != NULL) {
    if (k > 0 && k % 20 == 0)
        if (scanf(" %c", &ch) != 1 || ch == 's')
            break;
    fputs(s, stdout);
    k++;
}
fclose(f);`,
    teste: [T({ 'text.txt': lines45 }, 'x\ns\n'), T({ 'text.txt': lines45 }, 's\n'), T({ 'text.txt': lines45 }, 'a b\n', true), T({ 'text.txt': 'scurt\n' }, '', true)],
  })],
});

export const probleme = [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15, q17, q18, q19, q20];
