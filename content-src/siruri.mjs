// Capitolul „Șiruri de caractere” — Setul 7 de laborator (toate problemele).
// Recomandate în fișă: 1, 2, 3, 10, 11, 15 și 17.
// gets() nu mai există în C modern (a fost eliminată din standard): folosim fgets().
import { c, fn, prog, prob, readLine, inp, indent, INCLUDES_CTYPE } from './helpers.mjs';

const recapitulare = `
### Ce este un șir de caractere

Un vector de \`char\` care se termină cu caracterul nul \`'\\0'\`. Toate funcțiile pentru șiruri se opresc la \`'\\0'\`.

~~~c
char s[101];               // cel mult 100 de caractere + '\\0'
char t[] = "ana";          // 4 octeți: 'a' 'n' 'a' '\\0'
for (int i = 0; s[i] != '\\0'; i++)
    ...                    // parcurgerea unui șir
~~~

### Citirea

~~~c
scanf("%s", s);            // un CUVÂNT: se oprește la primul spațiu sau Enter (fără &!)
fgets(s, 101, stdin);      // o LINIE întreagă, cu spații; păstrează și '\\n' de la final
s[strcspn(s, "\\n")] = '\\0';   // ...pe care o ștergi așa
~~~

- \`gets()\` nu mai există în C modern: nu verifica dimensiunea și putea scrie peste alte date. Folosește \`fgets()\`.
- După \`scanf("%d", &n);\` rămâne în input caracterul Enter; un \`fgets\` imediat după ar citi o linie goală. Soluție: \`scanf("%d ", &n);\` sau \`getchar();\` înainte de \`fgets\`.

### Funcții din \`string.h\`

- \`strlen(s)\`: numărul de caractere, fără \`'\\0'\`
- \`strcpy(d, s)\`: copiază \`s\` în \`d\` (nu se poate scrie \`d = s\`!)
- \`strcat(d, s)\`: adaugă \`s\` la sfârșitul lui \`d\`
- \`strcmp(a, b)\`: \`0\` dacă sunt egale, \`< 0\` dacă \`a\` e înaintea lui \`b\` în ordine alfabetică, \`> 0\` altfel
- \`strchr(s, c)\`: adresa primei apariții a caracterului \`c\`, sau \`NULL\`
- \`strstr(s, t)\`: adresa primei apariții a șirului \`t\` în \`s\`, sau \`NULL\`

- Poziția unei apariții se află scăzând adresele: \`int poz = strstr(s, t) - s;\`

### Funcții din \`ctype.h\`

\`isalpha(c)\`, \`isdigit(c)\`, \`isspace(c)\`, \`islower(c)\`, \`isupper(c)\`, \`toupper(c)\`, \`tolower(c)\`.

- În tabelul ASCII literele sunt consecutive: \`'a' + 1 == 'b'\`, iar \`'A' - 'a'\` e același pentru toate literele, deci \`c - 'a' + 'A'\` transformă o literă mică în literă mare.
`;

// ---------------------------------------------------------------- descrieri reutilizate
const S = { nume: 's', tip: 'char *s', rol: 'șirul (se termină cu `\'\\0\'`)' };
const readS = c`char s[101];
${readLine('s')}`;
const readS2 = (size = 101) => c`char s[${size}];
${readLine('s', size)}`;
const P = (o) => prob({ includes: INCLUDES_CTYPE, ...o });
const line = s => s + '\n';

// ================================================================ 1
const solStergeNL = c`void sterge_newline(char *s)
{
    int n = strlen(s);
    if (n > 0 && s[n - 1] == '\n')
        s[n - 1] = '\0';
}
`;
const p1 = P({
  id: 'citire-text',
  titlu: 'Citirea unui text cu spații',
  sursa: 'Setul 7, problema 1',
  recomandat: true,
  enunt: 'De la tastatură se introduce un șir de caractere care conține și spații. În fișă se cer două variante de citire, cu `scanf()` și cu `gets()`. Funcția `gets()` a fost eliminată din C, deoarece nu verifică dimensiunea șirului; în locul ei se folosește `fgets()`. Se cere:',
  cerinte: ['funcția care șterge caracterul Enter păstrat de `fgets`;', 'programul care arată diferența dintre `fgets` și `scanf("%s")`.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Ștergerea lui \\n',
      enunt: '`fgets` păstrează la sfârșitul șirului caracterul `\'\\n\'` (tasta Enter). Scrie funcția `sterge_newline`, care îl șterge, dacă există, înlocuindu-l cu `\'\\0\'`.',
      semnatura: 'void sterge_newline(char *s)',
      parametri: [{ ...S, rol: 'șirul citit cu `fgets`' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'Ultimul caracter este `s[strlen(s) - 1]`. Verifică întâi că șirul nu e gol.',
      solutie: solStergeNL,
      main: c`char s[101];
fgets(s, 101, stdin);
sterge_newline(s);
printf("[%s]\n", s);`,
      teste: [{ input: 'ana are mere\n' }, { input: 'x\n' }, { input: 'fara Enter la final', ascuns: true }, { input: '  spatii la capete  \n', ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text cu `fgets` și șterge-i caracterul Enter. Afișează pe prima linie `text:` urmat de un spațiu și de linia citită. Apoi extrage din ea primul cuvânt, exact ce ar fi citit `scanf("%s", ...)`, și afișează `primul cuvant:` urmat de un spațiu și de el.\n\nAstfel vezi diferența: `scanf("%s")` se oprește la primul spațiu, iar `fgets` citește toată linia.',
      intrare: 'O linie de text (cel mult 100 de caractere), care începe cu un cuvânt.',
      iesire: 'Liniile `text: …` și `primul cuvant: …`.',
      indiciu: '`sscanf(s, "%s", w);` funcționează ca `scanf`, dar citește din șirul `s` în loc de tastatură.',
      main: c`char s[101], w[101];
fgets(s, 101, stdin);
sterge_newline(s);
printf("text: %s\n", s);
sscanf(s, "%s", w);
printf("primul cuvant: %s\n", w);`,
      teste: [{ input: 'Ana are mere\n' }, { input: 'cuvant\n' }, { input: 'Programarea calculatoarelor   si limbaje\n', ascuns: true }],
    }),
  ],
});

// ================================================================ 2
const solLungime = c`int lungime(char *s)
{
    int n = 0;
    while (s[n] != '\0')
        n++;
    return n;
}
`;
const p2 = P({
  id: 'lungime-fara-strlen',
  titlu: 'Lungimea unui șir, fără strlen',
  sursa: 'Setul 7, problema 2',
  recomandat: true,
  enunt: 'Se citește un șir de caractere. Fără a folosi funcția de bibliotecă `strlen()`, se cere numărul de caractere din șir, apoi afișarea șirului caracter cu caracter, cu o instrucțiune `for`.',
  cerinte: ['funcția care numără caracterele (fără `strlen`);', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția lungime',
      enunt: 'Scrie funcția `lungime`, care returnează numărul de caractere din șir (fără `\'\\0\'`), **fără** să folosească `strlen`.',
      semnatura: 'int lungime(char *s)',
      parametri: [S],
      returneaza: { tip: 'int', rol: 'numărul de caractere ale șirului' },
      indiciu: 'Numeri pozițiile până ajungi la caracterul `\'\\0\'`.',
      solutie: solLungime,
      main: c`${readS}
printf("%d\n", lungime(s));`,
      teste: [{ input: line('ana are mere') }, { input: line('x') }, { input: line(''), ascuns: true }, { input: line('  1 2 3  '), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text. Afișează `lungime:` urmat de numărul de caractere (calculat cu funcția ta), apoi fiecare caracter pe câte o linie, în forma `s[i] = \'c\'`.',
      intrare: 'O linie de text (cel mult 100 de caractere).',
      iesire: 'Linia `lungime: n`, apoi `n` linii `s[0] = \'…\'`, `s[1] = \'…\'` etc.',
      indiciu: 'Citește cu `fgets` și șterge `\'\\n\'` (vezi recapitularea). Caracterul se afișează cu `%c`: `printf("s[%d] = \'%c\'\\n", i, s[i]);`.',
      main: c`${readS}
int n = lungime(s);
printf("lungime: %d\n", n);
for (int i = 0; i < n; i++)
    printf("s[%d] = '%c'\n", i, s[i]);`,
      teste: [{ input: line('C e ok') }, { input: line('a') }, { input: line('x+y=10;'), ascuns: true }],
    }),
  ],
});

// ================================================================ 3
const p3 = P({
  id: 'cel-mai-tanar',
  titlu: 'Cea mai tânără persoană',
  sursa: 'Setul 7, problema 3',
  recomandat: true,
  enunt: 'Se citesc numele și vârstele a două persoane. Se verifică dacă numele sunt diferite. Dacă da, se afișează numele celei mai tinere persoane sau, dacă au aceeași vârstă, numele amândurora, pe linii diferite.',
  cerinte: ['programul complet.'],
  taskuri: [
    prog({
      enunt: 'Citește cele două persoane (nume dintr-un singur cuvânt și vârstă).\n\n- Dacă numele sunt identice, afișează `nume identice`.\n- Altfel, afișează numele persoanei mai tinere.\n- Dacă au aceeași vârstă, afișează ambele nume, pe linii separate, în ordinea citirii.',
      intrare: 'Două linii, fiecare cu un nume (un cuvânt, cel mult 20 de litere) și o vârstă.',
      iesire: 'Mesajul `nume identice` sau numele cerute.',
      indiciu: 'Două șiruri nu se compară cu `==` (asta compară adresele lor), ci cu `strcmp(a, b) == 0`.',
      main: c`char a[21], b[21];
int va, vb;
scanf("%s%d", a, &va);
scanf("%s%d", b, &vb);
if (strcmp(a, b) == 0)
    printf("nume identice\n");
else if (va < vb)
    printf("%s\n", a);
else if (vb < va)
    printf("%s\n", b);
else
    printf("%s\n%s\n", a, b);`,
      teste: [
        { input: inp(['Ana', 20], ['Ion', 19]) },
        { input: inp(['Maria', 21], ['Maria', 30]) },
        { input: inp(['Dan', 18], ['Dana', 18]), ascuns: true },
        { input: inp(['Ioana', 7], ['Ion', 70]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 4
const solConcat = c`void concateneaza(char *dest, char *src)
{
    int n = 0;
    while (dest[n] != '\0')
        n++;
    int i = 0;
    while (src[i] != '\0') {
        dest[n + i] = src[i];
        i++;
    }
    dest[n + i] = '\0';
}
`;
const p4 = P({
  id: 'concatenare',
  titlu: 'Concatenarea a trei șiruri',
  sursa: 'Setul 7, problema 4',
  recomandat: false,
  enunt: 'Se citesc trei șiruri de caractere. Se cere concatenarea lor și afișarea rezultatului: o variantă fără funcția de bibliotecă `strcat`, alta cu ea.',
  cerinte: ['funcția proprie de concatenare (fără `strcat`);', 'programul complet, cu ambele variante.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Concatenarea fără strcat',
      enunt: 'Scrie funcția `concateneaza`, care adaugă șirul `src` la sfârșitul șirului `dest`, **fără** `strcat`. În `dest` există loc suficient.',
      semnatura: 'void concateneaza(char *dest, char *src)',
      parametri: [{ nume: 'dest', tip: 'char *dest', rol: 'șirul la care adaugi' }, { nume: 'src', tip: 'char *src', rol: 'șirul adăugat' }],
      returneaza: { tip: 'void', rol: 'Rezultatul rămâne în `dest`.' },
      indiciu: 'Găsești sfârșitul lui `dest` (poziția lui `\'\\0\'`), copiezi acolo caracterele lui `src` și pui la final `\'\\0\'`.',
      solutie: solConcat,
      main: c`char a[301], b[101];
${readLine('a')}
${readLine('b')}
concateneaza(a, b);
printf("%s\n", a);`,
      teste: [{ input: inp('ana', ' are mere') }, { input: inp('', 'x') }, { input: inp('abc', ''), ascuns: true }],
    }),
    prog({
      enunt: 'Citește trei linii de text. Afișează `fara strcat:` urmat de concatenarea lor, obținută cu funcția ta, apoi `cu strcat:` urmat de aceeași concatenare, obținută cu `strcpy` și `strcat`. Între etichetă și text e un spațiu.',
      intrare: 'Trei linii de text (cel mult 100 de caractere fiecare).',
      iesire: 'Liniile `fara strcat: …` și `cu strcat: …`.',
      indiciu: 'Rezultatul trebuie să încapă 300 de caractere (`char r[301]`). Pornește de la un șir gol: `r[0] = \'\\0\';`, apoi adaugă cele trei șiruri pe rând.',
      main: c`char a[101], b[101], d[101], r[301], q[301];
${readLine('a')}
${readLine('b')}
${readLine('d')}
r[0] = '\0';
concateneaza(r, a);
concateneaza(r, b);
concateneaza(r, d);
printf("fara strcat: %s\n", r);
strcpy(q, a);
strcat(q, b);
strcat(q, d);
printf("cu strcat: %s\n", q);`,
      teste: [{ input: inp('Ana ', 'are ', 'mere') }, { input: inp('a', 'b', 'c') }, { input: inp('', 'mijloc', ''), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const solFaraLitera = c`void fara_litera(char *s, int k, char *rez)
{
    int j = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (i != k)
            rez[j++] = s[i];
    rez[j] = '\0';
}
`;
const solVariante = c`void afiseaza_variante(char *s)
{
    char rez[101];
    int n = strlen(s);
    for (int k = 0; k < n; k++) {
        fara_litera(s, k, rez);
        printf("%s\n", rez);
    }
}
`;
const p5 = P({
  id: 'eliminarea-unei-litere',
  titlu: 'Eliminarea unei singure litere',
  sursa: 'Setul 7, problema 5',
  recomandat: false,
  enunt: 'Se citește un cuvânt `s` cu cel mult 100 de litere. Se cere o funcție care afișează pe linii separate toate „cuvintele” care se pot forma prin eliminarea unei singure litere din `s`. De exemplu, pentru `alin` se afișează `lin`, `ain`, `aln`, `ali`.',
  cerinte: ['funcția care construiește cuvântul fără litera de pe o poziție dată;', 'funcția care afișează toate variantele;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Fără litera de pe poziția k',
      enunt: 'Scrie funcția `fara_litera`, care pune în `rez` șirul `s` fără caracterul de pe poziția `k`.',
      semnatura: 'void fara_litera(char *s, int k, char *rez)',
      parametri: [S, { nume: 'k', tip: 'int', rol: 'poziția eliminată, `0 ≤ k < strlen(s)`' }, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat, pe care îl construiești' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e în `rez`.' },
      indiciu: 'Copiezi în `rez` toate caracterele cu `i != k`, cu un al doilea indice `j`. Nu uita `rez[j] = \'\\0\';` la final.',
      solutie: solFaraLitera,
      main: c`char s[101], rez[101];
int k;
scanf("%s%d", s, &k);
fara_litera(s, k, rez);
printf("%s\n", rez);`,
      teste: [{ input: inp(['alin', 2]) }, { input: inp(['x', 0]) }, { input: inp(['programare', 9]), ascuns: true }, { input: inp(['abc', 0]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Toate variantele',
      enunt: 'Scrie funcția `afiseaza_variante`, care afișează, pe câte o linie, cuvintele obținute eliminând pe rând litera de pe poziția `0`, `1`, …, `n - 1`.\n\nFuncția `fara_litera` de la punctul a) e deja în editor.',
      semnatura: 'void afiseaza_variante(char *s)',
      parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatele.' },
      indiciu: 'Un `char rez[101]` local și o buclă după `k` în care apelezi `fara_litera(s, k, rez)` și afișezi `rez`.',
      cod_initial: '{{cod:t1}}\n\nvoid afiseaza_variante(char *s)\n{\n    \n}\n',
      solutie: solFaraLitera + '\n' + solVariante,
      main: c`char s[101];
scanf("%s", s);
afiseaza_variante(s);`,
      teste: [{ input: line('alin') }, { input: line('ab') }, { input: line('anna'), ascuns: true }],
    }),
    prog({
      foloseste: ['t2'],
      enunt: 'Citește un cuvânt și afișează, pe linii separate, toate cuvintele obținute prin eliminarea unei singure litere.',
      intrare: 'Un cuvânt (cel mult 100 de litere).',
      iesire: 'Câte o linie pentru fiecare poziție eliminată.',
      indiciu: 'Codul de la b) conține deja ambele funcții; în `main` citești cuvântul cu `scanf("%s", s)` și apelezi `afiseaza_variante`.',
      main: c`char s[101];
scanf("%s", s);
afiseaza_variante(s);`,
      teste: [{ input: line('alin') }, { input: line('C') }, { input: line('mozaic'), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const solVocala = c`int este_vocala(char c)
{
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}
`;
const p6 = P({
  id: 'cuvinte-vocale',
  titlu: 'Cuvinte care încep și se termină cu vocală',
  sursa: 'Setul 7, problema 6',
  recomandat: false,
  enunt: 'Se citește un text scris cu litere mici și spații. Se cere numărul de cuvinte care încep și se termină cu o vocală (`a`, `e`, `i`, `o`, `u`).',
  cerinte: ['funcția care verifică dacă un caracter e vocală;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Este vocală?',
      enunt: 'Scrie funcția `este_vocala`, care returnează `1` dacă `c` este una dintre literele `a`, `e`, `i`, `o`, `u`, și `0` altfel.',
      semnatura: 'int este_vocala(char c)',
      parametri: [{ nume: 'c', tip: 'char', rol: 'caracterul verificat' }],
      returneaza: { tip: 'int', rol: '`1` dacă e vocală (literă mică), altfel `0`' },
      indiciu: 'O singură condiție cu `||`, sau `strchr("aeiou", c) != NULL` (atenție: `strchr` găsește și `\'\\0\'`, deci verifică și `c != \'\\0\'`).',
      solutie: solVocala,
      main: c`char s[101];
scanf("%s", s);
for (int i = 0; s[i] != '\0'; i++)
    printf("%c: %d\n", s[i], este_vocala(s[i]));`,
      teste: [{ input: line('aerul') }, { input: line('xyz') }, { input: line('iou'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text (litere mici și spații; cuvintele pot fi separate de mai multe spații). Afișează `cuvinte:` urmat de numărul de cuvinte care încep și se termină cu vocală. Un cuvânt dintr-o singură vocală (de exemplu `a`) se numără.',
      intrare: 'O linie de text (cel mult 100 de caractere).',
      iesire: 'Linia `cuvinte: k`.',
      indiciu: 'Un cuvânt începe la poziția `i` dacă `s[i]` e literă și (`i == 0` sau `s[i - 1] == \' \'`); se termină la `i` dacă `s[i]` e literă și `s[i + 1]` e spațiu sau `\'\\0\'`. Reține prima literă a cuvântului curent.',
      main: c`${readS}
int k = 0;
char prima = 0;
for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] == ' ')
        continue;
    if (i == 0 || s[i - 1] == ' ')
        prima = s[i];
    if (s[i + 1] == ' ' || s[i + 1] == '\0')
        if (este_vocala(prima) && este_vocala(s[i]))
            k++;
}
printf("cuvinte: %d\n", k);`,
      teste: [
        { input: line('ana are o casa mare') },
        { input: line('pe la noi') },
        { input: line('  ochi   alee  uite  e '), ascuns: true },
        { input: line('a'), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 7
const solCodifica = c`void codifica(char *s)
{
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == 'z')
            s[i] = 'a';
        else if (s[i] >= 'a' && s[i] < 'z')
            s[i]++;
    }
}
`;
const p7 = P({
  id: 'codificare',
  titlu: 'Codificarea unui text',
  sursa: 'Setul 7, problema 7',
  recomandat: false,
  enunt: 'Se citește un text scris cu litere mici și spații. Se cere o funcție care codifică textul înlocuind fiecare literă cu următoarea din alfabet, iar `z` cu `a`. De exemplu, `ana are mere` devine `bob bsf nfsf`.',
  cerinte: ['funcția de codificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția codifica',
      enunt: 'Scrie funcția `codifica`, care înlocuiește în `s` fiecare literă mică cu următoarea din alfabet (`z` devine `a`). Spațiile rămân neschimbate.',
      semnatura: 'void codifica(char *s)',
      parametri: [{ ...S, rol: 'textul, pe care îl modifici' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'În tabelul ASCII literele sunt consecutive, deci `s[i]++` trece la litera următoare. Tratează separat `\'z\'`.',
      solutie: solCodifica,
      main: c`${readS}
codifica(s);
printf("%s\n", s);`,
      teste: [{ input: line('ana are mere') }, { input: line('xyz') }, { input: line('zz  az'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text și afișează textul codificat.',
      intrare: 'O linie cu litere mici și spații (cel mult 100 de caractere).',
      iesire: 'Textul codificat.',
      indiciu: 'Citește cu `fgets`, șterge `\'\\n\'`, apelează `codifica(s)` și afișează.',
      main: c`${readS}
codifica(s);
printf("%s\n", s);`,
      teste: [{ input: line('ana are mere') }, { input: line('zebra') }, { input: line('programarea calculatoarelor'), ascuns: true }],
    }),
  ],
});

// ================================================================ 8
const solSufix = c`int este_sufix(char *a, char *b)
{
    int la = strlen(a), lb = strlen(b);
    if (la > lb)
        return 0;
    return strcmp(b + lb - la, a) == 0;
}
`;
const p8 = P({
  id: 'sufix',
  titlu: 'Sufix',
  sursa: 'Setul 7, problema 8',
  recomandat: false,
  enunt: 'Se citesc două cuvinte `a` și `b`. Se cere o funcție care determină dacă unul dintre ele este sufix al celuilalt. De exemplu, pentru `ana` și `diana` răspunsul este afirmativ, iar pentru `ana` și `informatica`, negativ.',
  cerinte: ['funcția care verifică dacă un cuvânt e sufixul altuia;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția este_sufix',
      enunt: 'Scrie funcția `este_sufix`, care returnează `1` dacă `a` este sufix al lui `b` (adică `b` se termină cu `a`), și `0` altfel. Orice cuvânt e sufix al lui însuși.',
      semnatura: 'int este_sufix(char *a, char *b)',
      parametri: [{ nume: 'a', tip: 'char *a', rol: 'sufixul căutat' }, { nume: 'b', tip: 'char *b', rol: 'cuvântul în care cauți' }],
      returneaza: { tip: 'int', rol: '`1` dacă `b` se termină cu `a`, altfel `0`' },
      indiciu: 'Dacă `a` e mai lung decât `b`, răspunsul e 0. Altfel, ultimele `strlen(a)` caractere ale lui `b` încep la adresa `b + strlen(b) - strlen(a)`; compară acel șir cu `a` folosind `strcmp`.',
      solutie: solSufix,
      main: c`char a[51], b[51];
scanf("%s%s", a, b);
printf("%d\n", este_sufix(a, b));`,
      teste: [{ input: inp(['ana', 'diana']) }, { input: inp(['ana', 'informatica']) }, { input: inp(['diana', 'ana']), ascuns: true }, { input: inp(['x', 'x']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește cuvintele `a` și `b` și afișează `da` dacă unul dintre ele este sufix al celuilalt, altfel `nu`.',
      intrare: 'Două cuvinte (cel mult 50 de litere fiecare).',
      iesire: '`da` sau `nu`.',
      indiciu: 'Verifici ambele variante: `este_sufix(a, b) || este_sufix(b, a)`.',
      main: c`char a[51], b[51];
scanf("%s%s", a, b);
printf("%s\n", este_sufix(a, b) || este_sufix(b, a) ? "da" : "nu");`,
      teste: [{ input: inp(['ana', 'diana']) }, { input: inp(['ana', 'informatica']) }, { input: inp(['programare', 'are']), ascuns: true }, { input: inp(['abc', 'abd']), ascuns: true }],
    }),
  ],
});

// ================================================================ 9
const solFaraVocale = c`void elimina_vocale(char *s)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (strchr("aeiouAEIOU", s[i]) == NULL)
            s[k++] = s[i];
    s[k] = '\0';
}
`;
const solSubsir = c`void subsir(char *s, int p, int q, char *rez)
{
    int k = 0;
    for (int i = p; i <= q; i++)
        rez[k++] = s[i];
    rez[k] = '\0';
}
`;
const p9 = P({
  id: 'vocale-si-subsir',
  titlu: 'Eliminarea vocalelor; subșir',
  sursa: 'Setul 7, problema 9',
  recomandat: false,
  enunt: 'Se citește un șir de caractere. Se cere:',
  cerinte: [
    'eliminarea tuturor vocalelor, fără un șir ajutător;',
    'extragerea subșirului cuprins între pozițiile `p` și `q`;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Eliminarea vocalelor',
      enunt: 'Scrie funcția `elimina_vocale`, care șterge din `s` toate vocalele, mici și mari (`aeiouAEIOU`), **fără un șir ajutător**.',
      semnatura: 'void elimina_vocale(char *s)',
      parametri: [{ ...S, rol: 'șirul, pe care îl modifici' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'Exact ca eliminarea pe loc dintr-un vector: păstrezi caracterele care nu sunt vocale cu un al doilea indice `k`, iar la final `s[k] = \'\\0\';`.',
      solutie: solFaraVocale,
      main: c`${readS}
elimina_vocale(s);
printf("[%s]\n", s);`,
      teste: [{ input: line('Ana are mere') }, { input: line('aeiou') }, { input: line('Programarea Calculatoarelor'), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Subșirul dintre p și q',
      enunt: 'Scrie funcția `subsir`, care pune în `rez` caracterele lui `s` de pe pozițiile `p`, `p + 1`, …, `q` (inclusiv).',
      semnatura: 'void subsir(char *s, int p, int q, char *rez)',
      parametri: [S, { nume: 'p', tip: 'int', rol: 'poziția de început, `0 ≤ p`' }, { nume: 'q', tip: 'int', rol: 'poziția de sfârșit, `p < q < strlen(s)`' },
        { nume: 'rez', tip: 'char *rez', rol: 'subșirul, pe care îl construiești' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e în `rez`.' },
      indiciu: 'Copiezi `s[i]` pentru `i` de la `p` la `q` și închei `rez` cu `\'\\0\'`.',
      solutie: solSubsir,
      main: c`char s[101], rez[101];
int p, q;
scanf("%s%d%d", s, &p, &q);
subsir(s, p, q, rez);
printf("%s\n", rez);`,
      teste: [{ input: inp(['programare', 3, 6]) }, { input: inp(['abc', 0, 2]) }, { input: inp(['informatica', 2, 3]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text, apoi pozițiile `p` și `q`. Afișează `subsir:` urmat de subșirul dintre pozițiile `p` și `q` ale textului **inițial**, apoi `fara vocale:` urmat de textul fără vocale. Între etichetă și text e un spațiu.',
      intrare: 'Pe prima linie textul (cel mult 100 de caractere), pe a doua `p q` (`0 ≤ p < q < lungimea textului`).',
      iesire: 'Liniile `subsir: …` și `fara vocale: …`.',
      indiciu: 'Calculează subșirul înainte să elimini vocalele, pentru că eliminarea modifică textul.',
      main: c`char s[101], rez[101];
int p, q;
${readLine('s')}
scanf("%d%d", &p, &q);
subsir(s, p, q, rez);
printf("subsir: %s\n", rez);
elimina_vocale(s);
printf("fara vocale: %s\n", s);`,
      teste: [{ input: inp('Ana are mere', [4, 6]) }, { input: inp('xyz', [0, 1]) }, { input: inp('Limbaje de programare', [11, 20]), ascuns: true }],
    }),
  ],
});

// ================================================================ 10
const solVocaleMari = c`void vocale_mari(char *s)
{
    for (int i = 0; s[i] != '\0'; i++)
        if (strchr("aeiou", s[i]) != NULL)
            s[i] = toupper(s[i]);
}
`;
const p10 = P({
  id: 'vocale-mari',
  titlu: 'Vocalele cu litere mari',
  sursa: 'Setul 7, problema 10',
  recomandat: true,
  enunt: 'Se citește un cuvânt format din litere mici. Se cere o funcție care înlocuiește fiecare vocală cu litera mare corespunzătoare. De exemplu, `algoritm` devine `AlgOrItm`.',
  cerinte: ['funcția care transformă vocalele;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția vocale_mari',
      enunt: 'Scrie funcția `vocale_mari`, care transformă în `s` fiecare vocală mică (`a`, `e`, `i`, `o`, `u`) în litera mare corespunzătoare.',
      semnatura: 'void vocale_mari(char *s)',
      parametri: [{ ...S, rol: 'cuvântul, pe care îl modifici' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: '`toupper(c)` (din `ctype.h`) returnează litera mare; sau `c - \'a\' + \'A\'`.',
      solutie: solVocaleMari,
      main: c`char s[101];
scanf("%s", s);
vocale_mari(s);
printf("%s\n", s);`,
      teste: [{ input: line('algoritm') }, { input: line('xyz') }, { input: line('aeiou'), ascuns: true }, { input: line('programare'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează-l după transformarea vocalelor în litere mari.',
      intrare: 'Un cuvânt cu litere mici (cel mult 100).',
      iesire: 'Cuvântul transformat.',
      indiciu: 'Citirea unui cuvânt: `scanf("%s", s);` (fără `&`: numele vectorului e deja o adresă).',
      main: c`char s[101];
scanf("%s", s);
vocale_mari(s);
printf("%s\n", s);`,
      teste: [{ input: line('algoritm') }, { input: line('o') }, { input: line('calculatoare'), ascuns: true }],
    }),
  ],
});

// ================================================================ 11
const solCapete = c`void capete_mari(char *s)
{
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == ' ')
            continue;
        if (i == 0 || s[i - 1] == ' ')
            s[i] = toupper(s[i]);
        if (s[i + 1] == ' ' || s[i + 1] == '\0')
            s[i] = toupper(s[i]);
    }
}
`;
const p11 = P({
  id: 'capete-mari',
  titlu: 'Prima și ultima literă, mari',
  sursa: 'Setul 7, problema 11',
  recomandat: true,
  enunt: 'Se citește un text scris cu litere mici și spații. Se cere o funcție care înlocuiește în fiecare cuvânt prima și ultima literă cu literele mari corespunzătoare. De exemplu, `ana are mere` devine `AnA ArE MerE`.',
  cerinte: ['funcția care transformă textul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția capete_mari',
      enunt: 'Scrie funcția `capete_mari`, care transformă în literă mare prima și ultima literă a fiecărui cuvânt din `s`. Cuvintele pot fi separate de unul sau mai multe spații.',
      semnatura: 'void capete_mari(char *s)',
      parametri: [{ ...S, rol: 'textul, pe care îl modifici' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'O literă e prima dintr-un cuvânt dacă e la poziția 0 sau după un spațiu; e ultima dacă după ea urmează spațiu sau `\'\\0\'`. Un cuvânt dintr-o literă îndeplinește ambele condiții.',
      solutie: solCapete,
      main: c`${readS}
capete_mari(s);
printf("%s\n", s);`,
      teste: [{ input: line('ana are mere') }, { input: line('o') }, { input: line('  doua   spatii '), ascuns: true }, { input: line('programarea calculatoarelor e frumoasa'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text și afișează-o după transformare.',
      intrare: 'O linie cu litere mici și spații (cel mult 100 de caractere).',
      iesire: 'Textul transformat.',
      indiciu: 'Citești cu `fgets`, ștergi `\'\\n\'`, apelezi funcția și afișezi.',
      main: c`${readS}
capete_mari(s);
printf("%s\n", s);`,
      teste: [{ input: line('ana are mere') }, { input: line('x y z') }, { input: line('limbaje de programare'), ascuns: true }],
    }),
  ],
});

// ================================================================ 12
const solAnagrame = c`int anagrame(char *a, char *b)
{
    int f[26] = {0};
    if (strlen(a) != strlen(b))
        return 0;
    for (int i = 0; a[i] != '\0'; i++) {
        f[a[i] - 'a']++;
        f[b[i] - 'a']--;
    }
    for (int k = 0; k < 26; k++)
        if (f[k] != 0)
            return 0;
    return 1;
}
`;
const p12 = P({
  id: 'anagrame',
  titlu: 'Anagrame',
  sursa: 'Setul 7, problema 12',
  recomandat: false,
  enunt: 'Se citește un număr natural `n`, apoi `n` cuvinte. Se cere câte dintre cuvintele care urmează după primul sunt anagrame ale primului cuvânt citit (au exact aceleași litere, de același număr de ori, în altă ordine sau chiar în aceeași).',
  cerinte: ['funcția care verifică dacă două cuvinte sunt anagrame;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția anagrame',
      enunt: 'Scrie funcția `anagrame`, care returnează `1` dacă cuvintele `a` și `b` (cu litere mici) sunt anagrame, și `0` altfel. Un cuvânt e anagramă a lui însuși.',
      semnatura: 'int anagrame(char *a, char *b)',
      parametri: [{ nume: 'a', tip: 'char *a', rol: 'primul cuvânt (litere mici)' }, { nume: 'b', tip: 'char *b', rol: 'al doilea cuvânt (litere mici)' }],
      returneaza: { tip: 'int', rol: '`1` dacă sunt anagrame, altfel `0`' },
      indiciu: 'Un vector de frecvențe `int f[26]`: pentru fiecare literă din `a` crești `f[litera - \'a\']`, pentru fiecare din `b` o scazi. Sunt anagrame dacă au aceeași lungime și la final toate frecvențele sunt 0.',
      solutie: solAnagrame,
      main: c`char a[51], b[51];
scanf("%s%s", a, b);
printf("%d\n", anagrame(a, b));`,
      teste: [{ input: inp(['roma', 'amor']) }, { input: inp(['ana', 'nan']) }, { input: inp(['abc', 'abcd']), ascuns: true }, { input: inp(['aab', 'aba']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` cuvinte. Afișează `anagrame:` urmat de numărul de cuvinte, dintre cele de după primul, care sunt anagrame ale primului.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte cu litere mici (cel mult 50 de litere fiecare), separate prin spații sau linii noi.',
      iesire: 'Linia `anagrame: k`.',
      indiciu: 'Nu trebuie să păstrezi toate cuvintele: reții primul, apoi citești pe rând câte unul și îl compari cu primul.',
      main: c`int n, k = 0;
char prim[51], w[51];
scanf("%d%s", &n, prim);
for (int i = 1; i < n; i++) {
    scanf("%s", w);
    if (anagrame(prim, w))
        k++;
}
printf("anagrame: %d\n", k);`,
      teste: [
        { input: inp(5, ['roma', 'amor', 'mora', 'ramo', 'romb']) },
        { input: inp(1, ['singur']) },
        { input: inp(4, ['ana', 'ana', 'naa', 'aan']), ascuns: true },
        { input: inp(3, ['abc', 'cbaa', 'ab']), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 13
const solSterge = c`void sterge(char *s, int p, int n)
{
    int i = p;
    while (s[i + n] != '\0') {
        s[i] = s[i + n];
        i++;
    }
    s[i] = '\0';
}
`;
const solInsereaza = c`void insereaza(char *s, int q, char *t)
{
    int ls = strlen(s), lt = strlen(t);
    for (int i = ls; i >= q; i--)
        s[i + lt] = s[i];
    for (int i = 0; i < lt; i++)
        s[q + i] = t[i];
}
`;
const p13 = P({
  id: 'inlocuire-subsir',
  titlu: 'Înlocuirea tuturor aparițiilor unui cuvânt',
  sursa: 'Setul 7, problema 13',
  recomandat: false,
  enunt: 'Se cer două funcții: una care șterge `n` caractere de la o poziție dată a unui șir, și una care inserează un șir într-o poziție dată a altui șir. Folosindu-le, se înlocuiesc în cuvântul `s` toate aparițiile lui `a` cu `b`. De exemplu, înlocuind în `abracadabra` pe `bra` cu `12345` rezultă `a12345cada12345`.',
  cerinte: ['funcția care șterge caractere;', 'funcția care inserează un șir;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Ștergerea a n caractere',
      enunt: 'Scrie funcția `sterge`, care șterge din `s` cele `n` caractere care încep la poziția `p` (caracterele de după ele se mută spre stânga).',
      semnatura: 'void sterge(char *s, int p, int n)',
      parametri: [{ ...S, rol: 'șirul, pe care îl modifici' }, { nume: 'p', tip: 'int', rol: 'poziția de la care ștergi' },
        { nume: 'n', tip: 'int', rol: 'câte caractere ștergi (`p + n ≤ strlen(s)`)' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'Copiezi `s[i + n]` peste `s[i]`, începând cu `i = p`, până ajungi la `\'\\0\'`, pe care îl copiezi și pe el. Nu folosi `strcpy(s + p, s + p + n)`: la zone care se suprapun, comportamentul nu e garantat.',
      solutie: solSterge,
      main: c`char s[101];
int p, n;
scanf("%s%d%d", s, &p, &n);
sterge(s, p, n);
printf("%s\n", s);`,
      teste: [{ input: inp(['abracadabra', 1, 3]) }, { input: inp(['abc', 0, 3]) }, { input: inp(['programare', 7, 3]), ascuns: true }, { input: inp(['xyz', 1, 0]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Inserarea unui șir',
      enunt: 'Scrie funcția `insereaza`, care inserează șirul `t` în `s`, începând cu poziția `q` (caracterele de la `q` încolo se mută spre dreapta). În `s` există loc suficient.',
      semnatura: 'void insereaza(char *s, int q, char *t)',
      parametri: [{ ...S, rol: 'șirul, pe care îl modifici' }, { nume: 'q', tip: 'int', rol: 'poziția de inserare, `0 ≤ q ≤ strlen(s)`' }, { nume: 't', tip: 'char *t', rol: 'șirul inserat' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'Întâi faci loc: muți caracterele de la sfârșit (inclusiv `\'\\0\'`) spre poziția `q`, fiecare cu `strlen(t)` poziții la dreapta, **de la dreapta spre stânga**. Apoi copiezi `t` începând cu poziția `q`.',
      solutie: solInsereaza,
      main: c`char s[201], t[101];
int q;
scanf("%s%d%s", s, &q, t);
insereaza(s, q, t);
printf("%s\n", s);`,
      teste: [{ input: inp(['acada', 1, 'bra']) }, { input: inp(['abc', 3, 'def']) }, { input: inp(['lume', 0, 'buna_']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește cuvintele `s`, `a` și `b` și înlocuiește în `s` toate aparițiile lui `a` cu `b`, folosind funcțiile de la a) și b). Căutarea continuă **după** textul inserat. Afișează rezultatul.',
      intrare: 'Trei cuvinte: `s` (cel mult 50 de litere), `a` și `b` (cel mult 10 litere fiecare).',
      iesire: 'Cuvântul `s` după înlocuiri.',
      indiciu: '`strstr(s + poz, a)` găsește următoarea apariție începând de la poziția `poz`. Poziția ei este `p - s`. După ce ștergi `a` și inserezi `b`, continui căutarea de la poziția apariției plus `strlen(b)`.',
      main: c`char s[1001], a[11], b[11];
scanf("%s%s%s", s, a, b);
int la = strlen(a), lb = strlen(b);
char *p = strstr(s, a);
while (p != NULL) {
    int poz = p - s;
    sterge(s, poz, la);
    insereaza(s, poz, b);
    p = strstr(s + poz + lb, a);
}
printf("%s\n", s);`,
      teste: [
        { input: inp(['abracadabra', 'bra', '12345']) },
        { input: inp(['programare', 'xyz', 'abc']) },
        { input: inp(['aaaa', 'a', 'aa']), ascuns: true },
        { input: inp(['anana', 'ana', 'X']), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 14
const solCauta = c`int cauta(char cuv[][21], int k, char *w)
{
    for (int i = 0; i < k; i++)
        if (strcmp(cuv[i], w) == 0)
            return i;
    return -1;
}
`;
const p14 = P({
  id: 'frecventa-cuvintelor',
  titlu: 'Numărul de apariții al fiecărui cuvânt',
  sursa: 'Setul 7, problema 14*',
  recomandat: false,
  greu: true,
  enunt: 'Se citește un text format din `n` cuvinte. Se cere numărul de apariții al fiecărui cuvânt din text.',
  cerinte: ['funcția care caută un cuvânt într-un tablou de cuvinte;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Căutarea unui cuvânt',
      enunt: 'Scrie funcția `cauta`, care returnează poziția cuvântului `w` în tabloul de cuvinte `cuv` (care are `k` cuvinte), sau `-1` dacă nu se află acolo.',
      semnatura: 'int cauta(char cuv[][21], int k, char *w)',
      parametri: [
        { nume: 'cuv', tip: 'char cuv[][21]', rol: 'tabloul de cuvinte: `cuv[i]` este al `i`-lea cuvânt (cel mult 20 de litere)' },
        { nume: 'k', tip: 'int', rol: 'câte cuvinte are tabloul (poate fi 0)' },
        { nume: 'w', tip: 'char *w', rol: 'cuvântul căutat' }],
      returneaza: { tip: 'int', rol: 'poziția lui `w` în `cuv`, sau `-1`' },
      indiciu: 'Un tablou de cuvinte este o matrice de caractere: fiecare linie `cuv[i]` e un șir. Compari cu `strcmp(cuv[i], w) == 0`.',
      solutie: solCauta,
      main: c`char cuv[50][21], w[21];
int k;
scanf("%d", &k);
for (int i = 0; i < k; i++)
    scanf("%s", cuv[i]);
scanf("%s", w);
printf("%d\n", cauta(cuv, k, w));`,
      teste: [{ input: inp(3, ['ana', 'are', 'mere'], 'mere') }, { input: inp(2, ['unu', 'doi'], 'trei') }, { input: inp(0, 'x'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` cuvinte. Afișează fiecare cuvânt distinct o singură dată, în ordinea primei apariții, urmat de un spațiu și de numărul lui de apariții, câte unul pe linie.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte (cel mult 20 de caractere fiecare), separate prin spații sau linii noi.',
      iesire: 'Câte o linie `cuvant numar` pentru fiecare cuvânt distinct.',
      indiciu: 'Ții un tablou cu cuvintele distincte găsite până acum și un vector `nr[]` cu aparițiile lor. Pentru fiecare cuvânt citit: dacă `cauta` îl găsește la poziția `p`, crești `nr[p]`; altfel îl adaugi cu `strcpy` și `nr = 1`.',
      main: c`char cuv[50][21], w[21];
int nr[50], k = 0, n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%s", w);
    int p = cauta(cuv, k, w);
    if (p >= 0) {
        nr[p]++;
    } else {
        strcpy(cuv[k], w);
        nr[k] = 1;
        k++;
    }
}
for (int i = 0; i < k; i++)
    printf("%s %d\n", cuv[i], nr[i]);`,
      teste: [
        { input: inp(7, ['ana', 'are', 'mere', 'ana', 'are', 'pere', 'ana']) },
        { input: inp(1, ['unu']) },
        { input: inp(6, ['a', 'b', 'a', 'B', 'b', 'a']), ascuns: true },
        { input: inp(4, ['x', 'x', 'x', 'x']), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 15
const solNrCuv = c`int numar_cuvinte(char *s)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' '))
            k++;
    return k;
}
`;
const p15 = P({
  id: 'numarul-de-cuvinte',
  titlu: 'Numărul de cuvinte',
  sursa: 'Setul 7, problema 15',
  recomandat: true,
  enunt: 'Se citește un șir de caractere. Se cere numărul de cuvinte din șir, apoi afișarea șirului cuvânt cu cuvânt, folosind o instrucțiune `for`.',
  cerinte: ['funcția care numără cuvintele;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția numar_cuvinte',
      enunt: 'Scrie funcția `numar_cuvinte`, care returnează numărul de cuvinte din `s`. Cuvintele sunt separate de unul sau mai multe spații; pot exista spații și la început sau la sfârșit.',
      semnatura: 'int numar_cuvinte(char *s)',
      parametri: [{ ...S, rol: 'textul' }],
      returneaza: { tip: 'int', rol: 'numărul de cuvinte' },
      indiciu: 'Numeri începuturile de cuvânt: un caracter diferit de spațiu care e la poziția 0 sau vine după un spațiu.',
      solutie: solNrCuv,
      main: c`${readS}
printf("%d\n", numar_cuvinte(s));`,
      teste: [{ input: line('Ana are mere') }, { input: line('   ') }, { input: line('  multe   spatii  intre   cuvinte '), ascuns: true }, { input: line('unu'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text. Afișează `cuvinte:` urmat de numărul de cuvinte, apoi fiecare cuvânt pe câte o linie.',
      intrare: 'O linie de text (cel mult 100 de caractere).',
      iesire: 'Linia `cuvinte: k`, apoi cele `k` cuvinte, câte unul pe linie.',
      indiciu: 'Parcurgi textul cu un `for`: afișezi caracterele diferite de spațiu, iar la sfârșitul fiecărui cuvânt (caracterul următor e spațiu sau `\'\\0\'`) afișezi `\\n`.',
      main: c`${readS}
printf("cuvinte: %d\n", numar_cuvinte(s));
for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] == ' ')
        continue;
    putchar(s[i]);
    if (s[i + 1] == ' ' || s[i + 1] == '\0')
        putchar('\n');
}`,
      teste: [{ input: line('Ana are mere') }, { input: line('unu') }, { input: line('  C   este  un limbaje   '), ascuns: true }],
    }),
  ],
});

// ================================================================ 16
const solPerechi = c`void schimba_perechi(char *s)
{
    for (int i = 0; s[i] != '\0' && s[i + 1] != '\0'; i += 2) {
        char aux = s[i];
        s[i] = s[i + 1];
        s[i + 1] = aux;
    }
}
`;
const p16 = P({
  id: 'perechi-de-litere',
  titlu: 'Interschimbarea perechilor de litere',
  sursa: 'Setul 7, problema 16',
  recomandat: false,
  enunt: 'Se citește un cuvânt format dintr-un număr par de litere. Se cere o funcție, testată pentru mai multe astfel de cuvinte, care interschimbă prima literă cu a doua, a treia cu a patra etc. De exemplu, `cosmin` devine `ocmsni`.',
  cerinte: ['funcția care interschimbă perechile;', 'programul complet, pentru mai multe cuvinte.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția schimba_perechi',
      enunt: 'Scrie funcția `schimba_perechi`, care interschimbă în `s` caracterele de pe pozițiile `0` și `1`, `2` și `3` etc.',
      semnatura: 'void schimba_perechi(char *s)',
      parametri: [{ ...S, rol: 'cuvântul (cu număr par de litere), pe care îl modifici' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică șirul primit.' },
      indiciu: 'Bucla merge din 2 în 2: `for (i = 0; s[i] != \'\\0\'; i += 2)` și interschimbă `s[i]` cu `s[i + 1]`.',
      solutie: solPerechi,
      main: c`char s[101];
scanf("%s", s);
schimba_perechi(s);
printf("%s\n", s);`,
      teste: [{ input: line('cosmin') }, { input: line('ab') }, { input: line('programa'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n`, apoi `n` cuvinte cu număr par de litere, și afișează fiecare cuvânt transformat, pe câte o linie.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` cuvinte.',
      iesire: '`n` linii cu cuvintele transformate.',
      indiciu: 'Un singur șir ajunge: îl citești, îl transformi și îl afișezi, în buclă.',
      main: c`int n;
char s[101];
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%s", s);
    schimba_perechi(s);
    printf("%s\n", s);
}`,
      teste: [{ input: inp(3, 'cosmin', 'abcd', 'xy') }, { input: inp(1, 'mama') }, { input: inp(2, 'informatica', 'aa'), ascuns: true }],
    }),
  ],
});

// ================================================================ 17
const solAparitii = c`int aparitii(char *a, char *b)
{
    int k = 0;
    char *p = strstr(a, b);
    while (p != NULL) {
        k++;
        p = strstr(p + 1, b);
    }
    return k;
}
`;
const p17 = P({
  id: 'o-singura-aparitie',
  titlu: 'Apare o singură dată?',
  sursa: 'Setul 7, problema 17',
  recomandat: true,
  enunt: 'Se citesc două cuvinte `a` și `b`, cu cel mult 20 de litere fiecare. Se verifică dacă `b` apare o singură dată în `a`. De exemplu, pentru `anamaria` și `ana` răspunsul este afirmativ; pentru `anamariana` și `ana` sau pentru `amalia` și `ana`, este negativ.',
  cerinte: ['funcția care numără aparițiile unui cuvânt în altul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția aparitii',
      enunt: 'Scrie funcția `aparitii`, care returnează de câte ori apare `b` în `a`. Aparițiile se pot suprapune: în `anana`, `ana` apare de 2 ori.',
      semnatura: 'int aparitii(char *a, char *b)',
      parametri: [{ nume: 'a', tip: 'char *a', rol: 'cuvântul în care cauți' }, { nume: 'b', tip: 'char *b', rol: 'cuvântul căutat (nevid)' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții ale lui `b` în `a`' },
      indiciu: '`strstr(a, b)` dă adresa primei apariții. Următoarea o cauți de la caracterul de după începutul ei: `strstr(p + 1, b)`, până primești `NULL`.',
      solutie: solAparitii,
      main: c`char a[21], b[21];
scanf("%s%s", a, b);
printf("%d\n", aparitii(a, b));`,
      teste: [{ input: inp(['anamariana', 'ana']) }, { input: inp(['amalia', 'ana']) }, { input: inp(['anana', 'ana']), ascuns: true }, { input: inp(['aaaa', 'a']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește cuvintele `a` și `b` și afișează `da` dacă `b` apare exact o dată în `a`, altfel `nu`.',
      intrare: 'Două cuvinte (cel mult 20 de litere fiecare).',
      iesire: '`da` sau `nu`.',
      indiciu: 'Compari rezultatul funcției `aparitii` cu 1.',
      main: c`char a[21], b[21];
scanf("%s%s", a, b);
printf("%s\n", aparitii(a, b) == 1 ? "da" : "nu");`,
      teste: [
        { input: inp(['anamaria', 'ana']) },
        { input: inp(['anamariana', 'ana']) },
        { input: inp(['amalia', 'ana']), ascuns: true },
        { input: inp(['programare', 'ram']), ascuns: true },
      ],
    }),
  ],
});

export default {
  id: 'siruri',
  titlu: 'Șiruri de caractere',
  sursa: 'Setul 7 de laborator',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17],
};
