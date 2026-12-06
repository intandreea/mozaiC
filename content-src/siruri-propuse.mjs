// Capitolul „Șiruri de caractere – probleme propuse” (lista de 50 de probleme propuse).
// Nu sunt incluse: problemele cu fișiere (6, 18, 23–27, 31, 33, 34, 41; capitolul 10 nu e predat),
// 49 (parolă mascată scrisă în fișier) și duplicatele exacte (15 = 8, 37 = 13, 40 = 22, 43 = 12).
import { c, fn, prog, prob, readLine, inp, INCLUDES_CTYPE } from './helpers.mjs';

const recapitulare = `
Problemele din acest capitol folosesc aceleași noțiuni ca setul 7 (vezi și recapitularea capitolului „Șiruri de caractere”). Câteva tehnici în plus:

### Împărțirea unui text în cuvinte

~~~c
char cuv[50][21];              // tablou de cuvinte: cuv[i] e un șir
int k = 0, l = 0;
for (int i = 0; ; i++) {
    if (s[i] == ' ' || s[i] == '\\0') {
        if (l > 0) {           // s-a terminat un cuvânt
            cuv[k][l] = '\\0';
            k++;
            l = 0;
        }
        if (s[i] == '\\0')
            break;
    } else {
        cuv[k][l++] = s[i];
    }
}
~~~

- Alternativ, \`strtok(s, " ")\` din \`string.h\` dă pe rând cuvintele, dar **modifică** șirul \`s\` (pune \`'\\0'\` în locul separatorilor).

### Compararea fără a ține cont de literele mari/mici

Compari \`tolower(a[i])\` cu \`tolower(b[i])\`, caracter cu caracter.

### Sortarea unui tablou de cuvinte

Cuvintele se compară cu \`strcmp\` și se interschimbă prin copiere:

~~~c
char aux[21];
strcpy(aux, cuv[i]);
strcpy(cuv[i], cuv[j]);
strcpy(cuv[j], aux);
~~~

### Cifre și litere

- \`isdigit(c)\`, \`isalpha(c)\`, \`isupper(c)\`, \`islower(c)\` (din \`ctype.h\`).
- Valoarea unei cifre-caracter: \`c - '0'\`. Codul ASCII al unui caracter e chiar valoarea lui ca număr: \`(int)c\`.
`;

const P = o => prob({ includes: INCLUDES_CTYPE, recomandat: false, ...o });
const S = { nume: 's', tip: 'char *s', rol: 'șirul' };
const SM = { nume: 's', tip: 'char *s', rol: 'șirul, pe care îl modifici' };
const line = s => s + '\n';
const readS = c`char s[101];
${readLine('s')}`;
const readW = 'char s[101];\nscanf("%s", s);';
const src = n => `Probleme propuse (șiruri), problema ${n}`;
const voidR = rol => ({ tip: 'void', rol });

// ================================================================ 1
const solPal = c`int palindrom(char *s)
{
    int n = strlen(s);
    for (int i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i])
            return 0;
    return 1;
}
`;
const q1 = P({
  id: 'cuvant-palindrom', titlu: 'Cuvânt palindrom', sursa: src(1),
  enunt: 'Să se verifice dacă un cuvânt este palindrom (se citește la fel de la stânga la dreapta și de la dreapta la stânga, ca `cojoc`).',
  cerinte: ['funcția de verificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția palindrom',
      enunt: 'Scrie funcția `palindrom`, care returnează `1` dacă `s` este palindrom și `0` altfel.',
      semnatura: 'int palindrom(char *s)', parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: { tip: 'int', rol: '`1` dacă e palindrom, altfel `0`' },
      indiciu: 'Compari `s[i]` cu `s[n - 1 - i]`, pentru `i` de la 0 la `n / 2 - 1`.',
      solutie: solPal,
      main: `${readW}\nprintf("%d\\n", palindrom(s));`,
      teste: [{ input: line('cojoc') }, { input: line('cojoace') }, { input: line('abba'), ascuns: true }, { input: line('x'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează `palindrom` sau `nu este palindrom`.',
      intrare: 'Un cuvânt (cel mult 100 de caractere).', iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Un apel de funcție și un `if`.',
      main: `${readW}\nprintf("%s\\n", palindrom(s) ? "palindrom" : "nu este palindrom");`,
      teste: [{ input: line('rotitor') }, { input: line('rotor2') }, { input: line('aa'), ascuns: true }],
    }),
  ],
});

// ================================================================ 2, 3
const solMari = c`void litere_mari(char *s)
{
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] >= 'a' && s[i] <= 'z')
            s[i] = s[i] - 'a' + 'A';
}
`;
const solMici = c`void litere_mici(char *s)
{
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] >= 'A' && s[i] <= 'Z')
            s[i] = s[i] - 'A' + 'a';
}
`;
const caseProb = (n, id, titlu, name, sol, from, to, tests) => P({
  id, titlu, sursa: src(n),
  enunt: `Să se transforme un șir din litere ${from} în litere ${to}.`,
  cerinte: ['funcția de transformare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: `Funcția ${name}`,
      enunt: `Scrie funcția \`${name}\`, care transformă în \`s\` fiecare literă ${from.replace('mari', 'mare').replace('mici', 'mică')} în litera ${to.replace('mari', 'mare').replace('mici', 'mică')} corespunzătoare, **fără** funcțiile din \`ctype.h\`. Celelalte caractere rămân neschimbate.`,
      semnatura: `void ${name}(char *s)`, parametri: [SM],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Literele sunt consecutive în tabelul ASCII, deci diferența dintre o literă mică și perechea ei mare e mereu aceeași: `\'a\' - \'A\'`.',
      solutie: sol,
      main: `${readS}\n${name}(s);\nprintf("%s\\n", s);`,
      teste: tests.map((t, i) => ({ input: line(t), ascuns: i >= 2 })),
    }),
    prog({
      enunt: 'Citește o linie de text și afișeaz-o transformată.',
      intrare: 'O linie de text (cel mult 100 de caractere).', iesire: 'Textul transformat.',
      indiciu: 'Citire cu `fgets`, ștergerea lui `\'\\n\'`, apelul funcției, afișare.',
      main: `${readS}\n${name}(s);\nprintf("%s\\n", s);`,
      teste: tests.map((t, i) => ({ input: line(t), ascuns: i >= 2 })),
    }),
  ],
});
const q2 = caseProb(2, 'litere-mari', 'Din litere mici în litere mari', 'litere_mari', solMari, 'mici', 'mari', ['ana are mere', 'Programare C, 2026!', 'xyz', 'ABC']);
const q3 = caseProb(3, 'litere-mici', 'Din litere mari în litere mici', 'litere_mici', solMici, 'mari', 'mici', ['ANA ARE MERE', 'Programare C, 2026!', 'XYZ', 'abc']);

// ================================================================ 4
const solFrecv = c`int frecventa(char *s, char c)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] == c)
            k++;
    return k;
}
`;
const q4 = P({
  id: 'frecventa-caracter', titlu: 'Frecvența unui caracter', sursa: src(4),
  enunt: 'Să se determine frecvența de apariție a unui caracter într-un text.',
  cerinte: ['funcția care numără aparițiile;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția frecventa',
      enunt: 'Scrie funcția `frecventa`, care returnează de câte ori apare caracterul `c` în `s`.',
      semnatura: 'int frecventa(char *s, char c)', parametri: [{ ...S, rol: 'textul' }, { nume: 'c', tip: 'char', rol: 'caracterul căutat' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții' },
      indiciu: 'Un contor și o parcurgere până la `\'\\0\'`.',
      solutie: solFrecv,
      main: `${readS}\nchar c;\nscanf(" %c", &c);\nprintf("%d\\n", frecventa(s, c));`,
      teste: [{ input: inp('ana are mere', 'a') }, { input: inp('ana are mere', 'z') }, { input: inp('Aaaa', 'A'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text, apoi un caracter, și afișează `aparitii: k`.',
      intrare: 'Pe prima linie textul, pe a doua caracterul (diferit de spațiu).', iesire: 'Linia `aparitii: k`.',
      indiciu: 'După `fgets`, caracterul se citește cu `scanf(" %c", &c);`.',
      main: `${readS}\nchar c;\nscanf(" %c", &c);\nprintf("aparitii: %d\\n", frecventa(s, c));`,
      teste: [{ input: inp('programarea calculatoarelor', 'a') }, { input: inp('C', 'c') }, { input: inp('1+1=2, 11', '1'), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const solPref = c`void prefixe(char *s)
{
    int n = strlen(s);
    for (int k = 1; k <= n; k++) {
        for (int i = 0; i < k; i++)
            putchar(s[i]);
        putchar('\n');
    }
}
`;
const solSuf = c`void sufixe(char *s)
{
    int n = strlen(s);
    for (int i = n - 1; i >= 0; i--)
        printf("%s\n", s + i);
}
`;
const q5 = P({
  id: 'prefixe-sufixe', titlu: 'Prefixele și sufixele unui cuvânt', sursa: src(5),
  enunt: 'Să se genereze toate prefixele și toate sufixele unui cuvânt.',
  cerinte: ['funcția care afișează prefixele;', 'funcția care afișează sufixele;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Prefixele',
      enunt: 'Scrie funcția `prefixe`, care afișează, câte unul pe linie, toate prefixele cuvântului, de la cel de lungime 1 la cuvântul întreg.',
      semnatura: 'void prefixe(char *s)', parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: voidR('Funcția afișează prefixele.'),
      indiciu: 'Pentru fiecare lungime `k` de la 1 la `n`, afișezi primele `k` caractere și apoi `\\n`.',
      solutie: solPref,
      main: `${readW}\nprefixe(s);`,
      teste: [{ input: line('mere') }, { input: line('a') }],
    }),
    fn({
      id: 't2', titlu: 'Sufixele',
      enunt: 'Scrie funcția `sufixe`, care afișează, câte unul pe linie, toate sufixele cuvântului, de la cel de lungime 1 la cuvântul întreg.',
      semnatura: 'void sufixe(char *s)', parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: voidR('Funcția afișează sufixele.'),
      indiciu: 'Sufixul care începe la poziția `i` este chiar șirul de la adresa `s + i`: `printf("%s\\n", s + i);`.',
      solutie: solSuf,
      main: `${readW}\nsufixe(s);`,
      teste: [{ input: line('mere') }, { input: line('a') }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează linia `prefixe:` urmată de prefixe, apoi linia `sufixe:` urmată de sufixe.',
      intrare: 'Un cuvânt.', iesire: 'Cele două liste, cu etichetele lor.',
      indiciu: 'Afișezi eticheta, apoi apelezi funcția.',
      main: `${readW}\nprintf("prefixe:\\n");\nprefixe(s);\nprintf("sufixe:\\n");\nsufixe(s);`,
      teste: [{ input: line('carte') }, { input: line('xy') }],
    }),
  ],
});

// ================================================================ 7
const solNrCuv = c`int numar_cuvinte(char *s)
{
    int k = 0, l = 0;
    for (int i = 0; ; i++) {
        if (s[i] == ' ' || s[i] == '.' || s[i] == '\0') {
            if (l > 0)
                k++;
            l = 0;
            if (s[i] != ' ')
                break;
        } else {
            l++;
        }
    }
    return k;
}
`;
const solDistincte = c`int cuvinte_distincte(char *s)
{
    char cuv[50][31];
    int k = 0, l = 0;
    for (int i = 0; ; i++) {
        if (s[i] == ' ' || s[i] == '.' || s[i] == '\0') {
            if (l > 0) {
                cuv[k][l] = '\0';
                k++;
                l = 0;
            }
            if (s[i] != ' ')
                break;
        } else {
            cuv[k][l++] = tolower(s[i]);
        }
    }
    for (int i = 0; i < k; i++)
        for (int j = i + 1; j < k; j++)
            if (strcmp(cuv[i], cuv[j]) == 0)
                return 0;
    return 1;
}
`;
const solCifre = c`int contine_cifre(char *s)
{
    for (int i = 0; s[i] != '\0'; i++)
        if (isdigit(s[i]))
            return 1;
    return 0;
}
`;
const T7 = ['Ana are mere.', 'Ana are 3 mere si ana are pere.', 'Unu.', 'Ziua 1 si ziua 2.'];
const q7 = P({
  id: 'text-cu-punct', titlu: 'Un text terminat cu punct', sursa: src(7),
  enunt: 'Se citește un text, scris pe un singur rând, în care cuvintele sunt separate printr-un singur spațiu, iar imediat după ultimul cuvânt urmează un punct. Se cere:',
  cerinte: ['numărul de cuvinte (de exemplu, `Ana are mere.` conține 3 cuvinte);', 'dacă toate cuvintele sunt distincte (fără a ține cont de literele mari/mici);', 'dacă textul conține cifre;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Numărul de cuvinte',
      enunt: 'Scrie funcția `numar_cuvinte`, care returnează numărul de cuvinte din text.',
      semnatura: 'int numar_cuvinte(char *s)', parametri: [{ ...S, rol: 'textul (se termină cu punct)' }],
      returneaza: { tip: 'int', rol: 'numărul de cuvinte' },
      indiciu: 'Cuvintele sunt separate de câte un singur spațiu și textul se termină cu punct, deci ajunge să numeri spațiile și să adaugi 1. O soluție mai generală numără începuturile de cuvânt.',
      solutie: solNrCuv,
      main: `${readS}\nprintf("%d\\n", numar_cuvinte(s));`,
      teste: [{ input: line(T7[0]) }, { input: line(T7[2]) }, { input: line(T7[1]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Cuvinte distincte?',
      enunt: 'Scrie funcția `cuvinte_distincte`, care returnează `1` dacă toate cuvintele textului sunt diferite între ele, fără a ține cont de literele mari/mici (`Ana` și `ana` sunt același cuvânt), și `0` altfel.',
      semnatura: 'int cuvinte_distincte(char *s)', parametri: [{ ...S, rol: 'textul (se termină cu punct)' }],
      returneaza: { tip: 'int', rol: '`1` dacă toate cuvintele sunt distincte, altfel `0`' },
      indiciu: 'Copiază cuvintele, transformate în litere mici, într-un tablou local `char cuv[50][31]` (vezi recapitularea), apoi compară fiecare pereche cu `strcmp`.',
      solutie: solDistincte,
      main: `${readS}\nprintf("%d\\n", cuvinte_distincte(s));`,
      teste: [{ input: line(T7[0]) }, { input: line(T7[1]) }, { input: line(T7[3]), ascuns: true }, { input: line(T7[2]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Conține cifre?',
      enunt: 'Scrie funcția `contine_cifre`, care returnează `1` dacă textul conține cel puțin o cifră și `0` altfel.',
      semnatura: 'int contine_cifre(char *s)', parametri: [{ ...S, rol: 'textul' }],
      returneaza: { tip: 'int', rol: '`1` dacă există o cifră, altfel `0`' },
      indiciu: '`isdigit(c)` din `ctype.h`, sau `c >= \'0\' && c <= \'9\'`.',
      solutie: solCifre,
      main: `${readS}\nprintf("%d\\n", contine_cifre(s));`,
      teste: [{ input: line(T7[0]) }, { input: line(T7[1]) }, { input: line('9.'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește textul și afișează trei linii: `cuvinte: k`, `toate distincte: da` (sau `nu`) și `contine cifre: da` (sau `nu`).',
      intrare: 'O linie de text, cuvinte separate prin câte un spațiu, terminată cu punct.', iesire: 'Cele trei linii.',
      indiciu: 'Pentru `da`/`nu`: `printf("%s\\n", f(s) ? "da" : "nu");`.',
      main: `${readS}\nprintf("cuvinte: %d\\n", numar_cuvinte(s));\nprintf("toate distincte: %s\\n", cuvinte_distincte(s) ? "da" : "nu");\nprintf("contine cifre: %s\\n", contine_cifre(s) ? "da" : "nu");`,
      teste: T7.map((t, i) => ({ input: line(t), ascuns: i >= 2 })),
    }),
  ],
});

// ================================================================ 8
const solApCuv = c`int aparitii_cuvant(char *text, char *cuv)
{
    char w[101];
    int k = 0, l = 0;
    for (int i = 0; ; i++) {
        if (text[i] == ' ' || text[i] == '\0') {
            w[l] = '\0';
            if (l > 0 && strcmp(w, cuv) == 0)
                k++;
            l = 0;
            if (text[i] == '\0')
                break;
        } else {
            w[l++] = text[i];
        }
    }
    return k;
}
`;
const q8 = P({
  id: 'aparitiile-unui-cuvant', titlu: 'Aparițiile unui cuvânt într-un text', sursa: src('8 (și 15)'),
  enunt: 'Să se determine de câte ori se găsește un cuvânt într-un text. Se numără doar cuvintele întregi: în `ana are banane`, cuvântul `ana` apare o singură dată.',
  cerinte: ['funcția care numără aparițiile cuvântului;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția aparitii_cuvant',
      enunt: 'Scrie funcția `aparitii_cuvant`, care returnează de câte ori apare `cuv` ca **cuvânt întreg** în `text`. Cuvintele textului sunt separate prin unul sau mai multe spații.',
      semnatura: 'int aparitii_cuvant(char *text, char *cuv)',
      parametri: [{ nume: 'text', tip: 'char *text', rol: 'textul' }, { nume: 'cuv', tip: 'char *cuv', rol: 'cuvântul căutat' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții ca întreg cuvânt' },
      indiciu: '`strstr` ar găsi și `ana` din `banane`. Mai sigur: extragi pe rând fiecare cuvânt într-un șir `w` și îl compari cu `strcmp`.',
      solutie: solApCuv,
      main: c`char text[101], cuv[101];
${readLine('text')}
scanf("%s", cuv);
printf("%d\n", aparitii_cuvant(text, cuv));`,
      teste: [{ input: inp('ana are banane si ana', 'ana') }, { input: inp('ana are mere', 'pere') }, { input: inp('  x  x   xx x ', 'x'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un text, apoi un cuvânt, și afișează `aparitii: k`.',
      intrare: 'Pe prima linie textul, pe a doua cuvântul.', iesire: 'Linia `aparitii: k`.',
      indiciu: 'Textul se citește cu `fgets`, cuvântul cu `scanf("%s", …)`.',
      main: c`char text[101], cuv[101];
${readLine('text')}
scanf("%s", cuv);
printf("aparitii: %d\n", aparitii_cuvant(text, cuv));`,
      teste: [{ input: inp('ana are banane si ana', 'ana') }, { input: inp('a b a b a', 'b') }, { input: inp('cuvant', 'cuvinte'), ascuns: true }],
    }),
  ],
});

// ================================================================ 9
const solCod2 = c`void codifica(char *s)
{
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] >= 'a' && s[i] <= 'z')
            s[i] = 'a' + (s[i] - 'a' + 2) % 26;
        else if (s[i] >= 'A' && s[i] <= 'Z')
            s[i] = 'A' + (s[i] - 'A' + 2) % 26;
    }
}
`;
const q9 = P({
  id: 'codificare-cu-2', titlu: 'Codificarea a → c, b → e…', sursa: src(9),
  enunt: 'Să se codifice un text astfel încât fiecare literă să fie înlocuită cu litera aflată cu 2 poziții mai departe în alfabet: `a` devine `c`, `b` devine `d`, …, `y` devine `a`, `z` devine `b`. Literele mari se codifică la fel (`A` devine `C`), iar celelalte caractere rămân neschimbate.',
  cerinte: ['funcția de codificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția codifica',
      enunt: 'Scrie funcția `codifica`, care codifică textul `s` după regula din enunț.',
      semnatura: 'void codifica(char *s)', parametri: [SM],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Poziția literei în alfabet este `s[i] - \'a\'`; noua poziție este `(poziție + 2) % 26`, ca după `z` să se revină la `a`.',
      solutie: solCod2,
      main: `${readS}\ncodifica(s);\nprintf("%s\\n", s);`,
      teste: [{ input: line('abc xyz') }, { input: line('Ana are 2 mere!') }, { input: line('Zebra'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text și afișează textul codificat.',
      intrare: 'O linie de text.', iesire: 'Textul codificat.',
      indiciu: 'Citire, apel, afișare.',
      main: `${readS}\ncodifica(s);\nprintf("%s\\n", s);`,
      teste: [{ input: line('programare') }, { input: line('YZ yz') }, { input: line('Laborator 7'), ascuns: true }],
    }),
  ],
});

// ================================================================ 10
const solCompara = c`int compara(char *a, char *b)
{
    int i = 0;
    while (a[i] != '\0' && tolower(a[i]) == tolower(b[i]))
        i++;
    return tolower(a[i]) - tolower(b[i]);
}
`;
const solSortCuv = solCompara + '\n' + c`void sorteaza_cuvinte(char cuv[][21], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++)
            if (compara(cuv[i], cuv[i + 1]) > 0) {
                char aux[21];
                strcpy(aux, cuv[i]);
                strcpy(cuv[i], cuv[i + 1]);
                strcpy(cuv[i + 1], aux);
                schimbat = 1;
            }
    } while (schimbat);
}
`;
const readCuv = c`char cuv[50][21];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s", cuv[i]);`;
const printCuv = 'for (int i = 0; i < n; i++)\n    printf("%s\\n", cuv[i]);';
const CUV = ['Mere', 'ana', 'Banane', 'caise', 'Ana', 'pere'];
const q10 = P({
  id: 'sortare-alfabetica', titlu: 'Sortarea alfabetică a unor cuvinte', sursa: src(10),
  enunt: 'Să se sorteze alfabetic un șir de cuvinte, fără a distinge literele mici de cele mari.',
  cerinte: ['compararea a două cuvinte, fără a ține cont de literele mari/mici;', 'sortarea tabloului de cuvinte;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Comparare fără majuscule',
      enunt: 'Scrie funcția `compara`, care se comportă ca `strcmp`, dar nu ține cont de literele mari/mici: returnează `0` dacă cuvintele sunt egale în acest sens, un număr negativ dacă `a` e înaintea lui `b` în ordine alfabetică și un număr pozitiv altfel.',
      semnatura: 'int compara(char *a, char *b)', parametri: [{ nume: 'a', tip: 'char *a', rol: 'primul cuvânt' }, { nume: 'b', tip: 'char *b', rol: 'al doilea cuvânt' }],
      returneaza: { tip: 'int', rol: '`0`, negativ sau pozitiv, ca la `strcmp`' },
      indiciu: 'Avansezi cât timp caracterele, transformate cu `tolower`, sunt egale și `a` nu s-a terminat. Rezultatul e diferența dintre primele caractere diferite (tot cu `tolower`).',
      solutie: solCompara,
      main: c`char a[21], b[21];
scanf("%s%s", a, b);
int r = compara(a, b);
printf("%s\n", r < 0 ? "mai mic" : r > 0 ? "mai mare" : "egal");`,
      teste: [{ input: inp(['Ana', 'banane']) }, { input: inp(['MERE', 'mere']) }, { input: inp(['pere', 'Per']), ascuns: true }, { input: inp(['ab', 'abc']), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Sortarea cuvintelor',
      enunt: 'Scrie funcția `sorteaza_cuvinte`, care ordonează alfabetic tabloul de cuvinte folosind `compara`. Cuvintele egale în sensul lui `compara` își păstrează ordinea.\n\nFuncția `compara` de la punctul a) e deja în editor.',
      semnatura: 'void sorteaza_cuvinte(char cuv[][21], int n)',
      parametri: [{ nume: 'cuv', tip: 'char cuv[][21]', rol: 'tabloul de cuvinte (fiecare de cel mult 20 de caractere)' }, { nume: 'n', tip: 'int', rol: 'numărul de cuvinte' }],
      returneaza: voidR('Funcția modifică tabloul.'),
      indiciu: 'Metoda bulelor păstrează ordinea elementelor egale. Interschimbarea a două cuvinte se face cu `strcpy` și un șir auxiliar.',
      cod_initial: '{{cod:t1}}\n\nvoid sorteaza_cuvinte(char cuv[][21], int n)\n{\n    \n}\n',
      solutie: solSortCuv,
      main: `${readCuv}\nsorteaza_cuvinte(cuv, n);\n${printCuv}`,
      teste: [{ input: inp(CUV.length, CUV) }, { input: inp(1, 'unu') }, { input: inp(4, ['b', 'B', 'a', 'A']), ascuns: true }],
    }),
    prog({
      foloseste: ['t2'],
      enunt: 'Citește `n` și `n` cuvinte și afișează-le ordonate alfabetic, fără a distinge literele mari de cele mici, câte unul pe linie.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte (cel mult 20 de caractere fiecare).', iesire: 'Cuvintele ordonate, câte unul pe linie.',
      indiciu: 'Tabloul de cuvinte: `char cuv[50][21];`, citit cu `scanf("%s", cuv[i]);`.',
      main: `${readCuv}\nsorteaza_cuvinte(cuv, n);\n${printCuv}`,
      teste: [{ input: inp(CUV.length, CUV) }, { input: inp(3, ['zebra', 'Zar', 'arc']) }, { input: inp(5, ['C', 'b', 'A', 'c', 'B']), ascuns: true }],
    }),
  ],
});

// ================================================================ 11
const solPasar = c`void pasareasca(char *s, char *rez)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        rez[k++] = s[i];
        if (strchr("aeiou", s[i]) != NULL) {
            rez[k++] = 'p';
            rez[k++] = s[i];
        }
    }
    rez[k] = '\0';
}
`;
const q11 = P({
  id: 'limba-pasareasca', titlu: 'Codificarea „păsărească”', sursa: src(11),
  enunt: 'Codificarea păsărească a unui cuvânt: după fiecare vocală se pune litera `p` urmată de aceeași vocală. De exemplu, `informatica` devine `ipinfopormapatipicapa`.',
  cerinte: ['funcția de codificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția pasareasca',
      enunt: 'Scrie funcția `pasareasca`, care pune în `rez` codificarea păsărească a cuvântului `s` (litere mici; vocalele sunt `a`, `e`, `i`, `o`, `u`).',
      semnatura: 'void pasareasca(char *s, char *rez)', parametri: [{ ...S, rol: 'cuvântul (litere mici)' }, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat (are loc suficient)' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Copiezi fiecare caracter în `rez`; dacă e vocală, mai adaugi `\'p\'` și vocala. Nu uita `\'\\0\'` la final.',
      solutie: solPasar,
      main: 'char s[101], rez[301];\nscanf("%s", s);\npasareasca(s, rez);\nprintf("%s\\n", rez);',
      teste: [{ input: line('informatica') }, { input: line('xyz') }, { input: line('aeiou'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează-l în păsărească.',
      intrare: 'Un cuvânt cu litere mici (cel mult 100).', iesire: 'Cuvântul codificat.',
      indiciu: 'Rezultatul poate fi de până la 3 ori mai lung decât cuvântul: `char rez[301];`.',
      main: 'char s[101], rez[301];\nscanf("%s", s);\npasareasca(s, rez);\nprintf("%s\\n", rez);',
      teste: [{ input: line('informatica') }, { input: line('pasareasca') }, { input: line('c'), ascuns: true }],
    }),
  ],
});

// ================================================================ 12 (și 43), 42
const solRima = c`int rimeaza(char *a, char *b)
{
    int la = strlen(a), lb = strlen(b);
    return la >= 2 && lb >= 2 && a[la - 1] == b[lb - 1] && a[la - 2] == b[lb - 2];
}
`;
const RIM = ['masina', 'vecina', 'carte', 'poarta', 'cina', 'arte', 'mere'];
const q12 = P({
  id: 'grupuri-care-rimeaza', titlu: 'Grupuri de cuvinte care rimează', sursa: src('12 (și 43)'),
  enunt: 'Se citesc `n` cuvinte. Să se afișeze grupurile de cuvinte care rimează. Două cuvinte rimează dacă au ultimele două caractere identice.',
  cerinte: ['funcția care verifică dacă două cuvinte rimează;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția rimeaza',
      enunt: 'Scrie funcția `rimeaza`, care returnează `1` dacă ultimele două caractere ale cuvintelor `a` și `b` sunt identice (ambele cuvinte au cel puțin 2 litere), și `0` altfel.',
      semnatura: 'int rimeaza(char *a, char *b)', parametri: [{ nume: 'a', tip: 'char *a', rol: 'primul cuvânt' }, { nume: 'b', tip: 'char *b', rol: 'al doilea cuvânt' }],
      returneaza: { tip: 'int', rol: '`1` dacă rimează, altfel `0`' },
      indiciu: 'Ultimul caracter este `a[strlen(a) - 1]`, penultimul `a[strlen(a) - 2]`.',
      solutie: solRima,
      main: 'char a[21], b[21];\nscanf("%s%s", a, b);\nprintf("%d\\n", rimeaza(a, b));',
      teste: [{ input: inp(['masina', 'vecina']) }, { input: inp(['carte', 'poarta']) }, { input: inp(['a', 'a']), ascuns: true }, { input: inp(['arte', 'carte']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` cuvinte și afișează grupurile de cel puțin două cuvinte care rimează, câte un grup pe linie (cuvintele separate prin spațiu). Grupurile apar în ordinea primului lor cuvânt, iar cuvintele dintr-un grup în ordinea citirii. Dacă nu există niciun grup, afișează `nicio rima`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte (cel puțin 2 litere fiecare).', iesire: 'Grupurile sau mesajul `nicio rima`.',
      indiciu: 'Un vector `folosit[]` marchează cuvintele deja puse într-un grup. Pentru fiecare cuvânt nefolosit `i`, cauți toate cuvintele `j > i` nefolosite care rimează cu el.',
      main: c`${readCuv}
int folosit[50] = {0}, grupuri = 0;
for (int i = 0; i < n; i++) {
    if (folosit[i])
        continue;
    int k = 0;
    for (int j = i + 1; j < n; j++)
        if (!folosit[j] && rimeaza(cuv[i], cuv[j])) {
            if (k == 0)
                printf("%s", cuv[i]);
            printf(" %s", cuv[j]);
            folosit[j] = 1;
            k++;
        }
    if (k > 0) {
        printf("\n");
        grupuri++;
    }
}
if (grupuri == 0)
    printf("nicio rima\n");`,
      teste: [{ input: inp(RIM.length, RIM) }, { input: inp(3, ['unu', 'doi', 'trei']) }, { input: inp(5, ['aa', 'baa', 'ab', 'cab', 'xaa']), ascuns: true }],
    }),
  ],
});
const q42 = P({
  id: 'perechi-care-rimeaza', titlu: 'Perechi de cuvinte care rimează', sursa: src(42),
  enunt: 'Se citesc `n` cuvinte. Să se afișeze perechile de câte 2 cuvinte care rimează (au ultimele două caractere identice).',
  cerinte: ['funcția care verifică dacă două cuvinte rimează;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția rimeaza',
      enunt: 'Scrie funcția `rimeaza`, care returnează `1` dacă ultimele două caractere ale cuvintelor `a` și `b` sunt identice, și `0` altfel.',
      semnatura: 'int rimeaza(char *a, char *b)', parametri: [{ nume: 'a', tip: 'char *a', rol: 'primul cuvânt' }, { nume: 'b', tip: 'char *b', rol: 'al doilea cuvânt' }],
      returneaza: { tip: 'int', rol: '`1` dacă rimează, altfel `0`' },
      indiciu: 'Compari `a[la - 1]` cu `b[lb - 1]` și `a[la - 2]` cu `b[lb - 2]`.',
      solutie: solRima,
      main: 'char a[21], b[21];\nscanf("%s%s", a, b);\nprintf("%d\\n", rimeaza(a, b));',
      teste: [{ input: inp(['masina', 'vecina']) }, { input: inp(['carte', 'poarta']) }],
    }),
    prog({
      enunt: 'Citește `n` cuvinte și afișează fiecare pereche de cuvinte care rimează, în forma `cuvant1 - cuvant2`, câte una pe linie, în ordinea `i < j` a pozițiilor. Dacă nu există nicio pereche, afișează `nicio pereche`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte (cel puțin 2 litere fiecare).', iesire: 'Perechile sau mesajul.',
      indiciu: 'Două bucle: `i` de la 0, `j` de la `i + 1`.',
      main: c`${readCuv}
int k = 0;
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        if (rimeaza(cuv[i], cuv[j])) {
            printf("%s - %s\n", cuv[i], cuv[j]);
            k++;
        }
if (k == 0)
    printf("nicio pereche\n");`,
      teste: [{ input: inp(RIM.length, RIM) }, { input: inp(2, ['ab', 'ba']) }, { input: inp(3, ['xa', 'ya', 'za']), ascuns: true }],
    }),
  ],
});

// ================================================================ 13 (și 37)
const solLung = c`void cel_mai_lung(char *s, char *rez)
{
    int best = 0, l = 0;
    rez[0] = '\0';
    for (int i = 0; ; i++) {
        if (s[i] == ' ' || s[i] == '\0') {
            if (l > best) {
                best = l;
                strncpy(rez, s + i - l, l);
                rez[l] = '\0';
            }
            l = 0;
            if (s[i] == '\0')
                break;
        } else {
            l++;
        }
    }
}
`;
const q13 = P({
  id: 'cuvantul-cel-mai-lung', titlu: 'Cuvintele unui text și cel mai lung', sursa: src('13 (și 37)'),
  enunt: 'Să se despartă un text în cuvinte și să se afișeze cuvintele separate. Să se afișeze cuvântul de lungime maximă.',
  cerinte: ['funcția care găsește cel mai lung cuvânt;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Cel mai lung cuvânt',
      enunt: 'Scrie funcția `cel_mai_lung`, care pune în `rez` cel mai lung cuvânt din text (primul, la egalitate). Cuvintele sunt separate prin unul sau mai multe spații.',
      semnatura: 'void cel_mai_lung(char *s, char *rez)', parametri: [{ ...S, rol: 'textul' }, { nume: 'rez', tip: 'char *rez', rol: 'șirul în care pui cuvântul găsit' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Numeri lungimea `l` a cuvântului curent. Când se termină un cuvânt (spațiu sau `\'\\0\'`), el începe la `s + i - l`; dacă e mai lung decât cel mai bun, îl copiezi cu `strncpy(rez, s + i - l, l);` și pui `rez[l] = \'\\0\';`.',
      solutie: solLung,
      main: `${readS}\nchar rez[101];\ncel_mai_lung(s, rez);\nprintf("%s\\n", rez);`,
      teste: [{ input: line('Ana are multe mere') }, { input: line('unu') }, { input: line('  doi   trei   patru  cinci '), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un text. Afișează fiecare cuvânt pe câte o linie, apoi `cel mai lung: X`.',
      intrare: 'O linie de text (cel mult 100 de caractere, cel puțin un cuvânt).', iesire: 'Cuvintele, câte unul pe linie, apoi linia `cel mai lung: …`.',
      indiciu: 'Pentru afișarea cuvintelor parcurgi textul: afișezi caracterele diferite de spațiu și un `\\n` la sfârșitul fiecărui cuvânt.',
      main: c`${readS}
char rez[101];
for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] == ' ')
        continue;
    putchar(s[i]);
    if (s[i + 1] == ' ' || s[i + 1] == '\0')
        putchar('\n');
}
cel_mai_lung(s, rez);
printf("cel mai lung: %s\n", rez);`,
      teste: [{ input: line('Ana are multe mere') }, { input: line('  C  e  ok ') }, { input: line('programarea calculatoarelor si limbaje'), ascuns: true }],
    }),
  ],
});

// ================================================================ 14
const solAnag = c`int anagrame(char *a, char *b)
{
    int f[26] = {0};
    if (strlen(a) != strlen(b))
        return 0;
    for (int i = 0; a[i] != '\0'; i++) {
        f[tolower(a[i]) - 'a']++;
        f[tolower(b[i]) - 'a']--;
    }
    for (int k = 0; k < 26; k++)
        if (f[k] != 0)
            return 0;
    return 1;
}
`;
const q14 = P({
  id: 'doua-anagrame', titlu: 'Două cuvinte anagrame', sursa: src(14),
  enunt: 'Să se verifice dacă două cuvinte sunt sau nu anagrame (au aceleași litere, de același număr de ori, fără a ține cont de literele mari/mici; de exemplu `Roma` și `amor`).',
  cerinte: ['funcția de verificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția anagrame',
      enunt: 'Scrie funcția `anagrame`, care returnează `1` dacă cuvintele (formate doar din litere) sunt anagrame, fără a ține cont de literele mari/mici, și `0` altfel.',
      semnatura: 'int anagrame(char *a, char *b)', parametri: [{ nume: 'a', tip: 'char *a', rol: 'primul cuvânt' }, { nume: 'b', tip: 'char *b', rol: 'al doilea cuvânt' }],
      returneaza: { tip: 'int', rol: '`1` dacă sunt anagrame, altfel `0`' },
      indiciu: 'Un vector de frecvențe pentru cele 26 de litere: crești pentru literele lui `a`, scazi pentru ale lui `b` (cu `tolower`). La final toate trebuie să fie 0.',
      solutie: solAnag,
      main: 'char a[51], b[51];\nscanf("%s%s", a, b);\nprintf("%d\\n", anagrame(a, b));',
      teste: [{ input: inp(['Roma', 'amor']) }, { input: inp(['ana', 'nan']) }, { input: inp(['Listen', 'Silent']), ascuns: true }, { input: inp(['abc', 'abcc']), ascuns: true }],
    }),
    prog({
      enunt: 'Citește două cuvinte și afișează `anagrame` sau `nu sunt anagrame`.',
      intrare: 'Două cuvinte.', iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Un apel de funcție.',
      main: 'char a[51], b[51];\nscanf("%s%s", a, b);\nprintf("%s\\n", anagrame(a, b) ? "anagrame" : "nu sunt anagrame");',
      teste: [{ input: inp(['Roma', 'amor']) }, { input: inp(['casa', 'case']) }, { input: inp(['Ion', 'NOI']), ascuns: true }],
    }),
  ],
});

// ================================================================ 16
const solTrunc = c`void trunchiaza(char *s)
{
    int prev = -1, dir = 0, i;
    for (i = 0; s[i] != '\0'; i++) {
        if (s[i] == '.')
            continue;
        int d = s[i] - '0';
        if (prev != -1) {
            int dd = (d > prev) - (d < prev);
            if (dir == 0)
                dir = dd;
            else if (dd != 0 && dd != dir)
                break;
        }
        prev = d;
    }
    s[i] = '\0';
    int n = strlen(s);
    if (n > 0 && s[n - 1] == '.')
        s[n - 1] = '\0';
}
`;
const q16 = P({
  id: 'trunchiere-monotona', titlu: 'Trunchierea la o secvență monotonă', sursa: src(16),
  greu: true,
  enunt: 'Se citește un număr real pozitiv. Să se trunchieze astfel încât cifrele rămase să formeze o secvență monotonă. Exemple: `34.59483` → `34.59`; `24.1276` → `24`.',
  cerinte: ['funcția de trunchiere, care lucrează pe numărul scris ca șir de caractere;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția trunchiaza', greu: true,
      enunt: 'Numărul e dat ca șir de caractere (cifre și cel mult un punct). Scrie funcția `trunchiaza`, care păstrează cel mai lung început al numărului în care cifrele, citite de la stânga la dreapta și ignorând punctul, sunt **monoton** crescătoare sau descrescătoare (cifrele egale vecine sunt permise). Sensul îl dau primele două cifre diferite. Dacă rezultatul se termină cu punct, punctul se șterge.',
      semnatura: 'void trunchiaza(char *s)', parametri: [{ ...SM, rol: 'numărul scris ca șir, pe care îl modifici' }],
      returneaza: voidR('Funcția modifică șirul.'),
      exemplu: 'Pentru `34.59483`: cifrele `3 4 5 9` cresc, iar `4` strică ordinea, deci rămâne `34.59`. Pentru `24.1276`: `2 4` cresc, iar `1` strică ordinea; rămâne `24.`, iar punctul final se șterge: `24`.',
      indiciu: 'Parcurgi șirul sărind peste punct. Pentru fiecare cifră compari cu cifra anterioară: `+1` dacă crește, `-1` dacă scade, `0` dacă e egală. Primul `±1` stabilește sensul; un `±1` opus oprește parcurgerea și pui `\'\\0\'` acolo.',
      solutie: solTrunc,
      main: `${readW}\ntrunchiaza(s);\nprintf("%s\\n", s);`,
      teste: [{ input: line('34.59483') }, { input: line('24.1276') }, { input: line('98.7712'), ascuns: true }, { input: line('5'), ascuns: true }, { input: line('112.335'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește numărul (ca șir de caractere) și afișează-l trunchiat.',
      intrare: 'Un număr real pozitiv, scris cu punct zecimal.', iesire: 'Numărul trunchiat.',
      indiciu: 'Citirea ca șir: `scanf("%s", s);`.',
      main: `${readW}\ntrunchiaza(s);\nprintf("%s\\n", s);`,
      teste: [{ input: line('34.59483') }, { input: line('24.1276') }, { input: line('7.531'), ascuns: true }],
    }),
  ],
});

// ================================================================ 17
const solExtrage = c`int extrage_numere(char *s, int v[])
{
    int k = 0, in = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (isdigit(s[i])) {
            if (!in) {
                v[k] = 0;
                in = 1;
            }
            v[k] = v[k] * 10 + (s[i] - '0');
        } else if (in) {
            k++;
            in = 0;
        }
    }
    if (in)
        k++;
    return k;
}
`;
const q17 = P({
  id: 'numere-din-sir', titlu: 'Numerele dintr-un șir alfanumeric', sursa: src(17),
  enunt: 'Se citește un șir de caractere alfanumerice, în care literele sunt separatorii numerelor. Să se afișeze, în ordine, numerele din șir, câte unul pe linie. De exemplu, pentru `a23sc345ss5e` se afișează `23`, `345`, `5`.',
  cerinte: ['funcția care extrage numerele într-un vector;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția extrage_numere',
      enunt: 'Scrie funcția `extrage_numere`, care pune în `v` numerele din șir, în ordine, și returnează câte sunt.',
      semnatura: 'int extrage_numere(char *s, int v[])', parametri: [{ ...S, rol: 'șirul (litere și cifre)' }, { nume: 'v', tip: 'int v[]', rol: 'vectorul în care pui numerele' }],
      returneaza: { tip: 'int', rol: 'câte numere s-au găsit' },
      indiciu: 'Construiești numărul curent cifră cu cifră: `v[k] = v[k] * 10 + (s[i] - \'0\')`. O variabilă `in` îți spune dacă ești în interiorul unui număr; la prima literă de după un număr, treci la următorul.',
      solutie: solExtrage,
      main: `${readW}\nint v[50];\nint k = extrage_numere(s, v);\nprintf("%d numere:", k);\nfor (int i = 0; i < k; i++)\n    printf(" %d", v[i]);\nprintf("\\n");`,
      teste: [{ input: line('a23sc345ss5e') }, { input: line('abc') }, { input: line('12ab007c9'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește șirul și afișează numerele din el, câte unul pe linie. Dacă nu conține niciun număr, afișează `niciun numar`.',
      intrare: 'Un șir de litere și cifre (cel mult 100 de caractere).', iesire: 'Numerele, câte unul pe linie, sau mesajul.',
      indiciu: 'Folosește valoarea returnată de funcție ca număr de elemente.',
      main: `${readW}\nint v[50];\nint k = extrage_numere(s, v);\nif (k == 0)\n    printf("niciun numar\\n");\nfor (int i = 0; i < k; i++)\n    printf("%d\\n", v[i]);`,
      teste: [{ input: line('a23sc345ss5e') }, { input: line('xyz') }, { input: line('100x2y30'), ascuns: true }],
    }),
  ],
});

// ================================================================ 19
const solOglinda = c`void oglindit_fara_vocale(char *s, char *rez)
{
    int k = 0;
    for (int i = strlen(s) - 1; i >= 0; i--)
        if (strchr("aeiouAEIOU", s[i]) == NULL)
            rez[k++] = s[i];
    rez[k] = '\0';
}
`;
const q19 = P({
  id: 'oglindit-fara-vocale', titlu: 'Șirul oglindit, fără vocale', sursa: src(19),
  enunt: 'Se citește un șir de caractere. Să se afișeze șirul oglindit (de la sfârșit spre început), din care lipsesc vocalele.',
  cerinte: ['funcția care construiește șirul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția oglindit_fara_vocale',
      enunt: 'Scrie funcția `oglindit_fara_vocale`, care pune în `rez` caracterele lui `s` în ordine inversă, fără vocale (`aeiou`, mici și mari).',
      semnatura: 'void oglindit_fara_vocale(char *s, char *rez)', parametri: [S, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Parcurgi `s` de la ultimul caracter (`strlen(s) - 1`) spre primul și copiezi în `rez` doar caracterele care nu sunt vocale.',
      solutie: solOglinda,
      main: `${readS}\nchar rez[101];\noglindit_fara_vocale(s, rez);\nprintf("[%s]\\n", rez);`,
      teste: [{ input: line('Ana are mere') }, { input: line('aeiou') }, { input: line('Programare C'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește o linie de text și afișează șirul oglindit, fără vocale.',
      intrare: 'O linie de text.', iesire: 'Șirul obținut.',
      indiciu: 'Citire cu `fgets`, apel, afișare.',
      main: `${readS}\nchar rez[101];\noglindit_fara_vocale(s, rez);\nprintf("%s\\n", rez);`,
      teste: [{ input: line('informatica') }, { input: line('Ana are mere') }, { input: line('xyz 123'), ascuns: true }],
    }),
  ],
});

// ================================================================ 20
const solDoua = c`void cuvinte_doua(char *s)
{
    int k = 0, l = 0;
    for (int i = 0; ; i++) {
        if (s[i] == ' ' || s[i] == '\0') {
            if (l == 2) {
                printf("%c%c\n", s[i - 2], s[i - 1]);
                k++;
            }
            l = 0;
            if (s[i] == '\0')
                break;
        } else {
            l++;
        }
    }
    if (k == 0)
        printf("niciun cuvant\n");
}
`;
const q20 = P({
  id: 'cuvinte-de-doua-litere', titlu: 'Cuvintele de două caractere', sursa: src(20),
  enunt: 'Se dă un text de cel mult 30 de caractere. Să se listeze toate cuvintele de două caractere din acest text.',
  cerinte: ['funcția care afișează cuvintele de două caractere;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția cuvinte_doua',
      enunt: 'Scrie funcția `cuvinte_doua`, care afișează, câte unul pe linie, cuvintele de exact două caractere din text. Dacă nu există niciunul, afișează `niciun cuvant`.',
      semnatura: 'void cuvinte_doua(char *s)', parametri: [{ ...S, rol: 'textul (cuvinte separate prin spații)' }],
      returneaza: voidR('Funcția afișează rezultatul.'),
      indiciu: 'Numeri lungimea cuvântului curent. Când se termină un cuvânt de lungime 2, cele două caractere ale lui sunt `s[i - 2]` și `s[i - 1]`.',
      solutie: solDoua,
      main: `char s[31];\n${readLine('s', 31)}\ncuvinte_doua(s);`,
      teste: [{ input: line('el si ea au plecat la mare') }, { input: line('nimic aici') }, { input: line(' 12  ab c de'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește textul și afișează cuvintele lui de două caractere, câte unul pe linie (sau `niciun cuvant`).',
      intrare: 'O linie de cel mult 30 de caractere.', iesire: 'Cuvintele sau mesajul.',
      indiciu: 'Șirul are nevoie de 31 de caractere: `char s[31];` și `fgets(s, 31, stdin);`.',
      main: `char s[31];\n${readLine('s', 31)}\ncuvinte_doua(s);`,
      teste: [{ input: line('ne vedem la ora 5') }, { input: line('abc') }, { input: line('ok ok'), ascuns: true }],
    }),
  ],
});

// ================================================================ 21
const q21 = P({
  id: 'mai-mari-decat-primul', titlu: 'Cuvintele mai mari decât primul', sursa: src(21),
  enunt: 'Se introduc de la tastatură cuvinte, până la citirea cuvântului `stop`. Să se afișeze cuvintele mai mari, în sens lexicografic, decât primul cuvânt citit.',
  cerinte: ['programul complet.'],
  taskuri: [
    prog({
      enunt: 'Citește primul cuvânt, apoi cuvinte până la `stop` (care nu se ia în considerare). Afișează, câte unul pe linie și în ordinea citirii, cuvintele mai mari lexicografic decât primul (`strcmp` pozitiv). Dacă nu există niciunul, afișează `niciun cuvant`.',
      intrare: 'Cuvinte separate prin spații sau linii noi; primul nu e `stop`, iar ultimul e `stop`.', iesire: 'Cuvintele găsite sau mesajul.',
      indiciu: 'O buclă `while`: citești un cuvânt și ieși dacă `strcmp(w, "stop") == 0`.',
      main: c`char prim[51], w[51];
int k = 0;
scanf("%s", prim);
while (scanf("%s", w) == 1 && strcmp(w, "stop") != 0)
    if (strcmp(w, prim) > 0) {
        printf("%s\n", w);
        k++;
    }
if (k == 0)
    printf("niciun cuvant\n");`,
      teste: [{ input: line('mere ana pere zebra mar casa stop') }, { input: line('zz aa bb stop') }, { input: line('Ana ana Ana B stop'), ascuns: true }],
    }),
  ],
});

// ================================================================ 22 (și 40)
const solNrVoc = c`int numara_vocala(char *s, char v)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (tolower(s[i]) == v)
            k++;
    return k;
}
`;
const q22 = P({
  id: 'vocala-comuna-rara', titlu: 'Vocala comună cea mai rară', sursa: src('22 (și 40)'),
  enunt: 'Se dau două texte. Să se stabilească o vocală comună celor două texte care apare de cele mai puține ori.',
  cerinte: ['funcția care numără aparițiile unei vocale;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția numara_vocala',
      enunt: 'Scrie funcția `numara_vocala`, care returnează de câte ori apare vocala `v` (literă mică) în text, fie ca literă mică, fie ca literă mare.',
      semnatura: 'int numara_vocala(char *s, char v)', parametri: [{ ...S, rol: 'textul' }, { nume: 'v', tip: 'char', rol: 'vocala, ca literă mică' }],
      returneaza: { tip: 'int', rol: 'numărul de apariții' },
      indiciu: 'Compari `tolower(s[i])` cu `v`.',
      solutie: solNrVoc,
      main: `${readS}\nchar v;\nscanf(" %c", &v);\nprintf("%d\\n", numara_vocala(s, v));`,
      teste: [{ input: inp('Ana are mere', 'a') }, { input: inp('Ana are mere', 'o') }, { input: inp('EeEe', 'e'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește două linii de text. Dintre vocalele `a`, `e`, `i`, `o`, `u` care apar în **ambele** texte, alege-o pe cea cu cel mai mic număr total de apariții (în cele două texte la un loc); la egalitate, prima în ordinea `a e i o u`. Afișează `vocala: v (k aparitii)`, sau `nicio vocala comuna`.',
      intrare: 'Două linii de text.', iesire: 'Linia cu vocala sau mesajul.',
      indiciu: 'Pentru fiecare vocală din `"aeiou"`, numeri aparițiile în fiecare text. Contează doar vocalele cu ambele numere pozitive.',
      main: c`char s[101], t[101];
${readLine('s')}
${readLine('t')}
char best = 0;
int minim = 0;
for (int i = 0; i < 5; i++) {
    char v = "aeiou"[i];
    int a = numara_vocala(s, v), b = numara_vocala(t, v);
    if (a > 0 && b > 0 && (best == 0 || a + b < minim)) {
        best = v;
        minim = a + b;
    }
}
if (best == 0)
    printf("nicio vocala comuna\n");
else
    printf("vocala: %c (%d aparitii)\n", best, minim);`,
      teste: [{ input: inp('Ana are mere', 'Ion are o pisica') }, { input: inp('aaa', 'eee') }, { input: inp('Ou ou', 'UO uo ii'), ascuns: true }],
    }),
  ],
});

// ================================================================ 28
const solDP = c`void diagonala_principala(char a[][11], int n, char *rez)
{
    for (int i = 0; i < n; i++)
        rez[i] = a[i][i];
    rez[n] = '\0';
}
`;
const solDS = c`void diagonala_secundara(char a[][11], int n, char *rez)
{
    for (int i = 0; i < n; i++)
        rez[i] = a[i][n - 1 - i];
    rez[n] = '\0';
}
`;
const solNumara = c`void numara(char a[][11], int n, int *mari, int *mici, int *cifre)
{
    *mari = *mici = *cifre = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            if (isupper(a[i][j]))
                (*mari)++;
            else if (islower(a[i][j]))
                (*mici)++;
            else if (isdigit(a[i][j]))
                (*cifre)++;
        }
}
`;
const solProcente = c`void procente_diagonale(char a[][11], int n, double *pm, double *pmi, double *pc)
{
    int total = 0, m = 0, mi = 0, cf = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (i == j || i + j == n - 1) {
                total++;
                if (isupper(a[i][j]))
                    m++;
                else if (islower(a[i][j]))
                    mi++;
                else if (isdigit(a[i][j]))
                    cf++;
            }
    *pm = 100.0 * m / total;
    *pmi = 100.0 * mi / total;
    *pc = 100.0 * cf / total;
}
`;
const solComune = c`void comune(char a[][11], int p, int q, char *rez)
{
    int k = 0;
    rez[0] = '\0';
    for (int j = 0; a[p][j] != '\0'; j++)
        if (strchr(a[q], a[p][j]) != NULL && strchr(rez, a[p][j]) == NULL) {
            rez[k++] = a[p][j];
            rez[k] = '\0';
        }
}
`;
const solMajImp = c`void majuscule_impare(char a[][11], int n, char *rez)
{
    int k = 0;
    for (int j = 1; j < n; j += 2)
        for (int i = 0; i < n; i++)
            if (isupper(a[i][j]))
                rez[k++] = a[i][j];
    rez[k] = '\0';
    for (int i = 0; i < k - 1; i++)
        for (int j = i + 1; j < k; j++)
            if (rez[i] > rez[j]) {
                char aux = rez[i];
                rez[i] = rez[j];
                rez[j] = aux;
            }
}
`;
const readCM = c`char a[10][11];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s", a[i]);`;
const CA = [{ nume: 'a', tip: 'char a[][11]', rol: 'matricea de caractere: `a[i]` e linia `i`, ca șir de `n` caractere' }, { nume: 'n', tip: 'int', rol: 'dimensiunea, `1 ≤ n ≤ 10`' }];
const CM4 = inp(4, 'Ab3d', 'dYz9', 'Q1bA', 'mN2p');
const CM3 = inp(3, 'aAa', 'B1b', 'b1C');
const CM5 = inp(5, 'AbCdE', '12345', 'zYxWv', 'QqRrS', 'mQnro');
const q28 = P({
  id: 'matrice-de-caractere', titlu: 'Matrice de caractere', sursa: src(28),
  greu: true,
  enunt: 'Se citesc elementele unei matrice pătratice de caractere `A`, de dimensiune `N × N` (`N ≤ 10`). Fiecare linie se citește ca un șir de `N` caractere (litere și cifre). Se cere:',
  cerinte: [
    'cuvântul format din caracterele de pe diagonala principală;',
    'cuvântul format din caracterele de pe diagonala secundară;',
    'numărul de litere mari, litere mici și cifre din matrice;',
    'procentul literelor mari, al literelor mici și al cifrelor de pe cele două diagonale;',
    'caracterele comune liniilor `p` și `q`;',
    'literele mari de pe coloanele impare, în ordine alfabetică;',
    'programul complet, care afișează și matricea.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Diagonala principală',
      enunt: 'Scrie funcția `diagonala_principala`, care pune în `rez` cuvântul format din caracterele de pe diagonala principală, de sus în jos.',
      semnatura: 'void diagonala_principala(char a[][11], int n, char *rez)', parametri: [...CA, { nume: 'rez', tip: 'char *rez', rol: 'cuvântul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: '`rez[i] = a[i][i];` și, la final, `rez[n] = \'\\0\';`.',
      solutie: solDP,
      main: `${readCM}\nchar r[11];\ndiagonala_principala(a, n, r);\nprintf("%s\\n", r);`,
      teste: [{ input: CM4 }, { input: CM3 }, { input: CM5, ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Diagonala secundară',
      enunt: 'Scrie funcția `diagonala_secundara`, care pune în `rez` cuvântul format din caracterele de pe diagonala secundară, de sus în jos.',
      semnatura: 'void diagonala_secundara(char a[][11], int n, char *rez)', parametri: [...CA, { nume: 'rez', tip: 'char *rez', rol: 'cuvântul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Pe linia `i`, elementul diagonalei secundare este `a[i][n - 1 - i]`.',
      solutie: solDS,
      main: `${readCM}\nchar r[11];\ndiagonala_secundara(a, n, r);\nprintf("%s\\n", r);`,
      teste: [{ input: CM4 }, { input: CM3 }, { input: CM5, ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Litere mari, mici și cifre',
      enunt: 'Scrie funcția `numara`, care pune în `*mari`, `*mici` și `*cifre` numărul de litere mari, litere mici și cifre din toată matricea.',
      semnatura: 'void numara(char a[][11], int n, int *mari, int *mici, int *cifre)',
      parametri: [...CA, { nume: 'mari', tip: 'int *', rol: 'adresa contorului de litere mari' }, { nume: 'mici', tip: 'int *', rol: 'adresa contorului de litere mici' }, { nume: 'cifre', tip: 'int *', rol: 'adresa contorului de cifre' }],
      returneaza: voidR('Rezultatele ajung prin pointeri.'),
      indiciu: '`isupper`, `islower`, `isdigit` din `ctype.h`. Pornește contoarele de la 0 și crește-le cu `(*mari)++`.',
      solutie: solNumara,
      main: `${readCM}\nint x, y, z;\nnumara(a, n, &x, &y, &z);\nprintf("%d %d %d\\n", x, y, z);`,
      teste: [{ input: CM4 }, { input: CM3 }, { input: CM5, ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Procentele de pe diagonale',
      enunt: 'Scrie funcția `procente_diagonale`. Pentru caracterele aflate pe cel puțin una dintre cele două diagonale (fiecare poziție numărată o singură dată), pune în `*pm`, `*pmi` și `*pc` procentul de litere mari, de litere mici și de cifre.',
      semnatura: 'void procente_diagonale(char a[][11], int n, double *pm, double *pmi, double *pc)',
      parametri: [...CA, { nume: 'pm', tip: 'double *', rol: 'procentul de litere mari' }, { nume: 'pmi', tip: 'double *', rol: 'procentul de litere mici' }, { nume: 'pc', tip: 'double *', rol: 'procentul de cifre' }],
      returneaza: voidR('Rezultatele ajung prin pointeri.'),
      indiciu: 'O poziție e pe o diagonală dacă `i == j || i + j == n - 1`; așa, centrul (pentru `n` impar) se numără o singură dată. Procentul: `100.0 * numar / total`.',
      solutie: solProcente,
      main: `${readCM}\ndouble x, y, z;\nprocente_diagonale(a, n, &x, &y, &z);\nprintf("%.2f %.2f %.2f\\n", x, y, z);`,
      teste: [{ input: CM4 }, { input: CM3 }, { input: CM5, ascuns: true }],
    }),
    fn({
      id: 't5', titlu: 'Caracterele comune a două linii',
      enunt: 'Scrie funcția `comune`, care pune în `rez` caracterele care apar atât pe linia `p`, cât și pe linia `q`, fiecare o singură dată, în ordinea în care apar pe linia `p`.',
      semnatura: 'void comune(char a[][11], int p, int q, char *rez)',
      parametri: [CA[0], { nume: 'p', tip: 'int', rol: 'prima linie' }, { nume: 'q', tip: 'int', rol: 'a doua linie' }, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: '`strchr(a[q], c)` spune dacă `c` apare pe linia `q`, iar `strchr(rez, c)` dacă l-ai adăugat deja (ține `rez` mereu terminat cu `\'\\0\'`).',
      solutie: solComune,
      main: `${readCM}\nint p, q;\nscanf("%d%d", &p, &q);\nchar r[11];\ncomune(a, p, q, r);\nprintf("[%s]\\n", r);`,
      teste: [{ input: inp(4, 'abca', 'cxay', 'zzzz', 'abcd', [0, 1]) }, { input: inp(4, 'abca', 'cxay', 'zzzz', 'abcd', [0, 2]) }, { input: inp(4, 'aabb', 'bbaa', 'cccc', 'dddd', [1, 0]), ascuns: true }],
    }),
    fn({
      id: 't6', titlu: 'Majusculele de pe coloanele impare',
      enunt: 'Scrie funcția `majuscule_impare`, care pune în `rez` literele mari de pe coloanele impare (`1, 3, 5, …`), ordonate alfabetic.',
      semnatura: 'void majuscule_impare(char a[][11], int n, char *rez)', parametri: [...CA, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Colectezi literele în `rez` (bucla pe coloane din 2 în 2, de la 1), apoi sortezi caracterele lui `rez`, care se compară ca numere.',
      solutie: solMajImp,
      main: `${readCM}\nchar r[101];\nmajuscule_impare(a, n, r);\nprintf("[%s]\\n", r);`,
      teste: [{ input: CM4 }, { input: CM3 }, { input: CM5, ascuns: true }],
    }),
    prog({
      enunt: 'Citește `N`, matricea și două linii `p`, `q`. Afișează:\n\n- linia `matricea:` și matricea, câte o linie de caractere pe rând;\n- `diagonala principala: …` și `diagonala secundara: …`;\n- `litere mari: x, litere mici: y, cifre: z`;\n- `pe diagonale: mari P1%, mici P2%, cifre P3%` (procente cu 2 zecimale);\n- `comune liniilor p si q: …`;\n- `majuscule pe coloane impare: …`.',
      intrare: 'Pe prima linie `N` (`1 ≤ N ≤ 10`), apoi `N` linii cu câte `N` caractere (litere și cifre), apoi `p q`.',
      iesire: 'Liniile de mai sus.',
      indiciu: 'Semnul `%` se afișează cu `%%` în `printf`.',
      main: c`${readCM}
int p, q, x, y, z;
double pm, pmi, pc;
char r[101];
scanf("%d%d", &p, &q);
printf("matricea:\n");
for (int i = 0; i < n; i++)
    printf("%s\n", a[i]);
diagonala_principala(a, n, r);
printf("diagonala principala: %s\n", r);
diagonala_secundara(a, n, r);
printf("diagonala secundara: %s\n", r);
numara(a, n, &x, &y, &z);
printf("litere mari: %d, litere mici: %d, cifre: %d\n", x, y, z);
procente_diagonale(a, n, &pm, &pmi, &pc);
printf("pe diagonale: mari %.2f%%, mici %.2f%%, cifre %.2f%%\n", pm, pmi, pc);
comune(a, p, q, r);
printf("comune liniilor %d si %d: %s\n", p, q, r);
majuscule_impare(a, n, r);
printf("majuscule pe coloane impare: %s\n", r);`,
      teste: [{ input: inp(4, 'Ab3d', 'dYz9', 'Q1bA', 'mN2p', [0, 2]) }, { input: inp(3, 'aAa', 'B1b', 'b1C', [1, 2]) }, { input: inp(5, 'AbCdE', '12345', 'zYxWv', 'QqRrS', 'mQnro', [3, 4]), ascuns: true }],
    }),
  ],
});

// ================================================================ 29
const solReplace = c`int inlocuieste(char *s, char x, char y, int ignora)
{
    int k = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] == x || (ignora && tolower(s[i]) == tolower(x))) {
            s[i] = y;
            k++;
        }
    return k;
}
`;
const q29 = P({
  id: 'comanda-replace', titlu: 'Simularea comenzii REPLACE', sursa: src(29),
  enunt: 'Să se simuleze comanda REPLACE: într-un text se înlocuiește un caracter `x`, citit de la tastatură, cu un alt caracter `y`. După opțiunea utilizatorului, se ignoră sau nu diferența dintre literele mari și mici.',
  cerinte: ['funcția de înlocuire;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția inlocuieste',
      enunt: 'Scrie funcția `inlocuieste`, care înlocuiește în `s` fiecare apariție a lui `x` cu `y` și returnează numărul de înlocuiri. Dacă `ignora` e `1`, se înlocuiește și varianta literă mare/mică a lui `x` (`a` și `A`); dacă e `0`, doar `x` exact.',
      semnatura: 'int inlocuieste(char *s, char x, char y, int ignora)',
      parametri: [SM, { nume: 'x', tip: 'char', rol: 'caracterul înlocuit' }, { nume: 'y', tip: 'char', rol: 'caracterul nou' }, { nume: 'ignora', tip: 'int', rol: '`1` = fără diferență între mari și mici, `0` = exact' }],
      returneaza: { tip: 'int', rol: 'numărul de înlocuiri' },
      indiciu: 'Condiția de înlocuire: `s[i] == x || (ignora && tolower(s[i]) == tolower(x))`.',
      solutie: solReplace,
      main: `${readS}\nchar x, y;\nint o;\nscanf(" %c %c%d", &x, &y, &o);\nint k = inlocuieste(s, x, y, o);\nprintf("%s (%d)\\n", s, k);`,
      teste: [{ input: inp('Ana are mere', ['a', '*', 0]) }, { input: inp('Ana are mere', ['a', '*', 1]) }, { input: inp('xXxX', ['X', 'y', 0]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește textul, apoi `x`, `y` și opțiunea (`1` = ignoră diferența mari/mici, `0` = nu). Afișează textul după înlocuire și apoi `inlocuiri: k`.',
      intrare: 'Pe prima linie textul, pe a doua `x y optiune`.', iesire: 'Textul modificat și linia `inlocuiri: k`.',
      indiciu: 'Citirea: `scanf(" %c %c%d", &x, &y, &o);`.',
      main: `${readS}\nchar x, y;\nint o;\nscanf(" %c %c%d", &x, &y, &o);\nint k = inlocuieste(s, x, y, o);\nprintf("%s\\ninlocuiri: %d\\n", s, k);`,
      teste: [{ input: inp('Programare in C', ['r', 'R', 0]) }, { input: inp('Programare in C', ['c', 'k', 1]) }, { input: inp('aaa', ['b', 'c', 1]), ascuns: true }],
    }),
  ],
});

// ================================================================ 30
const solAlat = c`int litere_alaturate(char *s)
{
    for (int i = 0; s[i] != '\0' && s[i + 1] != '\0'; i++)
        if (s[i] == s[i + 1])
            return 1;
    return 0;
}
`;
const q30 = P({
  id: 'litere-alaturate', titlu: 'Două litere alăturate identice', sursa: src(30),
  enunt: 'Se citește un cuvânt. Să se stabilească dacă el conține două litere alăturate identice, afișându-se un mesaj corespunzător.',
  cerinte: ['funcția de verificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția litere_alaturate',
      enunt: 'Scrie funcția `litere_alaturate`, care returnează `1` dacă există două caractere vecine identice în `s`, și `0` altfel.',
      semnatura: 'int litere_alaturate(char *s)', parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: 'Compari `s[i]` cu `s[i + 1]`; ai grijă ca `s[i + 1]` să nu fie dincolo de `\'\\0\'`.',
      solutie: solAlat,
      main: `${readW}\nprintf("%d\\n", litere_alaturate(s));`,
      teste: [{ input: line('carte') }, { input: line('mere') }, { input: line('alee'), ascuns: true }, { input: line('a'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează `contine litere alaturate identice` sau `nu contine litere alaturate identice`.',
      intrare: 'Un cuvânt.', iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Un apel de funcție.',
      main: `${readW}\nprintf("%s\\n", litere_alaturate(s) ? "contine litere alaturate identice" : "nu contine litere alaturate identice");`,
      teste: [{ input: line('copaci') }, { input: line('bunnyy') }, { input: line('aa'), ascuns: true }],
    }),
  ],
});

// ================================================================ 32
const solAscii = c`int suma_ascii(char *s)
{
    int suma = 0;
    for (int i = 0; s[i] != '\0'; i++)
        suma += s[i];
    return suma;
}
`;
const q32 = P({
  id: 'suma-codurilor-ascii', titlu: 'Suma codurilor ASCII', sursa: src(32),
  enunt: 'Se citesc `n` șiruri de caractere. Pentru fiecare șir se determină suma codurilor ASCII ale caracterelor lui.',
  cerinte: ['funcția care calculează suma;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția suma_ascii',
      enunt: 'Scrie funcția `suma_ascii`, care returnează suma codurilor ASCII ale caracterelor șirului.',
      semnatura: 'int suma_ascii(char *s)', parametri: [S],
      returneaza: { tip: 'int', rol: 'suma codurilor' },
      indiciu: 'Un `char` e un număr mic: `suma += s[i];` adună chiar codul ASCII.',
      solutie: solAscii,
      main: `${readW}\nprintf("%d\\n", suma_ascii(s));`,
      teste: [{ input: line('ABC') }, { input: line('a') }, { input: line('C2026'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și `n` cuvinte. Pentru fiecare afișează `cuvant: suma`.',
      intrare: 'Pe prima linie `n`, apoi `n` cuvinte.', iesire: '`n` linii.',
      indiciu: 'Citești și prelucrezi câte un cuvânt într-o buclă.',
      main: 'int n;\nchar s[101];\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    scanf("%s", s);\n    printf("%s: %d\\n", s, suma_ascii(s));\n}',
      teste: [{ input: inp(3, 'ABC', 'abc', '012') }, { input: inp(1, 'z') }, { input: inp(2, 'Hello', 'World!'), ascuns: true }],
    }),
  ],
});

// ================================================================ 35
const solVocCuv = c`void afiseaza_vocale(char *s)
{
    printf("vocale:");
    for (int i = 0; s[i] != '\0'; i++)
        if (strchr("aeiouAEIOU", s[i]) != NULL)
            printf(" %c", s[i]);
    printf("\n");
}
`;
const q35 = P({
  id: 'vocalele-unui-cuvant', titlu: 'Vocalele unui cuvânt', sursa: src(35),
  enunt: 'Să se afișeze vocalele unui cuvânt.',
  cerinte: ['funcția care afișează vocalele;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția afiseaza_vocale',
      enunt: 'Scrie funcția `afiseaza_vocale`, care afișează pe o linie `vocale:` urmat de vocalele cuvântului (mici sau mari), în ordine, fiecare precedată de un spațiu.',
      semnatura: 'void afiseaza_vocale(char *s)', parametri: [{ ...S, rol: 'cuvântul' }],
      returneaza: voidR('Funcția afișează vocalele.'),
      indiciu: '`strchr("aeiouAEIOU", c) != NULL` spune dacă `c` e vocală.',
      solutie: solVocCuv,
      main: `${readW}\nafiseaza_vocale(s);`,
      teste: [{ input: line('Informatica') }, { input: line('xyz') }, { input: line('AeIoU'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește un cuvânt și afișează linia `vocale: …`.',
      intrare: 'Un cuvânt.', iesire: 'Linia `vocale: …`.',
      indiciu: 'Un apel de funcție.',
      main: `${readW}\nafiseaza_vocale(s);`,
      teste: [{ input: line('calculator') }, { input: line('Ou') }],
    }),
  ],
});

// ================================================================ 36
const solConsoana = c`int consoana(char c)
{
    return isalpha(c) && strchr("aeiouAEIOU", c) == NULL;
}
`;
const q36 = P({
  id: 'cuvinte-cu-consoane', titlu: 'Cuvinte care încep și se termină cu consoană', sursa: src(36),
  enunt: 'Să se afișeze cuvintele unui text care încep și se termină cu o consoană.',
  cerinte: ['funcția care verifică dacă un caracter e consoană;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția consoana',
      enunt: 'Scrie funcția `consoana`, care returnează `1` dacă `c` este o literă (mică sau mare) care nu e vocală, și `0` altfel.',
      semnatura: 'int consoana(char c)', parametri: [{ nume: 'c', tip: 'char', rol: 'caracterul verificat' }],
      returneaza: { tip: 'int', rol: '`1` dacă e consoană, altfel `0`' },
      indiciu: 'O cifră sau un semn de punctuație nu e consoană: verifică întâi `isalpha(c)`.',
      solutie: solConsoana,
      main: `${readW}\nfor (int i = 0; s[i] != '\\0'; i++)\n    printf("%c: %d\\n", s[i], consoana(s[i]));`,
      teste: [{ input: line('Bac2') }, { input: line('eU') }],
    }),
    prog({
      enunt: 'Citește un text (cuvinte separate prin spații) și afișează, câte unul pe linie, cuvintele care încep și se termină cu consoană. Dacă nu există, afișează `niciun cuvant`.',
      intrare: 'O linie de text.', iesire: 'Cuvintele găsite sau mesajul.',
      indiciu: 'Pentru fiecare cuvânt ai nevoie de poziția primei și a ultimei litere: când se termină cuvântul la poziția `i`, el a început la `i - lungime`.',
      main: c`${readS}
int k = 0, l = 0;
for (int i = 0; ; i++) {
    if (s[i] == ' ' || s[i] == '\0') {
        if (l > 0 && consoana(s[i - l]) && consoana(s[i - 1])) {
            for (int j = i - l; j < i; j++)
                putchar(s[j]);
            putchar('\n');
            k++;
        }
        l = 0;
        if (s[i] == '\0')
            break;
    } else {
        l++;
    }
}
if (k == 0)
    printf("niciun cuvant\n");`,
      teste: [{ input: line('Pisica mea doarme pe covorul cald') }, { input: line('ana are o casa') }, { input: line('  B   bob a  Tort '), ascuns: true }],
    }),
  ],
});

// ================================================================ 38, 39
const solCodK = c`void codifica_cheie(char *s, int k)
{
    for (int i = 0; s[i] != '\0'; i++)
        s[i] = 'a' + (s[i] - 'a' + k) % 26;
}
`;
const solDecK = c`void decodifica_cheie(char *s, int k)
{
    for (int i = 0; s[i] != '\0'; i++)
        s[i] = 'a' + (s[i] - 'a' + 26 - k) % 26;
}
`;
const q38 = P({
  id: 'codificare-cu-cheie', titlu: 'Codificarea și decodificarea unui cuvânt', sursa: src(38),
  enunt: 'Într-un text există un cuvânt. Să se codifice și să se decodifice cuvântul după un algoritm ales. Aici: fiecare literă se înlocuiește cu litera aflată cu `k` poziții mai departe în alfabet (după `z` se continuă cu `a`), iar decodificarea face operația inversă.',
  cerinte: ['funcția de codificare cu cheia `k`;', 'funcția de decodificare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Codificarea cu cheie',
      enunt: 'Scrie funcția `codifica_cheie`, care deplasează fiecare literă a cuvântului (litere mici) cu `k` poziții înainte în alfabet, circular.',
      semnatura: 'void codifica_cheie(char *s, int k)', parametri: [{ ...SM, rol: 'cuvântul (litere mici)' }, { nume: 'k', tip: 'int', rol: 'cheia, `0 ≤ k ≤ 25`' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Noua literă: `\'a\' + (s[i] - \'a\' + k) % 26`.',
      solutie: solCodK,
      main: 'char s[101];\nint k;\nscanf("%s%d", s, &k);\ncodifica_cheie(s, k);\nprintf("%s\\n", s);',
      teste: [{ input: inp(['programare', 3]) }, { input: inp(['xyz', 2]) }, { input: inp(['abc', 0]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Decodificarea',
      enunt: 'Scrie funcția `decodifica_cheie`, care face operația inversă: deplasează fiecare literă cu `k` poziții **înapoi**, circular.',
      semnatura: 'void decodifica_cheie(char *s, int k)', parametri: [{ ...SM, rol: 'cuvântul codificat' }, { nume: 'k', tip: 'int', rol: 'cheia, `0 ≤ k ≤ 25`' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Ca să nu obții numere negative, adaugi 26 înainte de restul împărțirii: `(s[i] - \'a\' + 26 - k) % 26`.',
      solutie: solDecK,
      main: 'char s[101];\nint k;\nscanf("%s%d", s, &k);\ndecodifica_cheie(s, k);\nprintf("%s\\n", s);',
      teste: [{ input: inp(['surjudpduh', 3]) }, { input: inp(['zab', 2]) }],
    }),
    prog({
      enunt: 'Citește un cuvânt și cheia `k`. Afișează `codificat: …`, apoi `decodificat: …` (decodificarea cuvântului codificat, care trebuie să dea cuvântul inițial).',
      intrare: 'Un cuvânt cu litere mici și cheia `k` (`0 ≤ k ≤ 25`).', iesire: 'Cele două linii.',
      indiciu: 'Codifici, afișezi, apoi decodifici același șir și afișezi din nou.',
      main: 'char s[101];\nint k;\nscanf("%s%d", s, &k);\ncodifica_cheie(s, k);\nprintf("codificat: %s\\n", s);\ndecodifica_cheie(s, k);\nprintf("decodificat: %s\\n", s);',
      teste: [{ input: inp(['laborator', 5]) }, { input: inp(['zzz', 1]) }, { input: inp(['secret', 13]), ascuns: true }],
    }),
  ],
});
const solCodText = c`void codifica_text(char *s, int k)
{
    for (int i = 0; s[i] != '\0'; i++) {
        if (islower(s[i]))
            s[i] = 'a' + (s[i] - 'a' + k) % 26;
        else if (isupper(s[i]))
            s[i] = 'A' + (s[i] - 'A' + k) % 26;
    }
}
`;
const q39 = P({
  id: 'codificarea-unui-text', titlu: 'Codificarea și decodificarea unui text', sursa: src(39),
  enunt: 'Aceeași problemă ca 38, pentru un text întreg: literele mici și mari se deplasează cu `k` poziții (fiecare în alfabetul ei), iar celelalte caractere (spații, cifre, punctuație) rămân neschimbate.',
  cerinte: ['funcția de codificare a textului;', 'programul complet, care și decodifică.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția codifica_text',
      enunt: 'Scrie funcția `codifica_text`, care deplasează circular fiecare literă mică și fiecare literă mare cu `k` poziții înainte; celelalte caractere rămân neschimbate.',
      semnatura: 'void codifica_text(char *s, int k)', parametri: [{ ...SM, rol: 'textul' }, { nume: 'k', tip: 'int', rol: 'cheia, `0 ≤ k ≤ 25`' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Două cazuri: `islower` (față de `\'a\'`) și `isupper` (față de `\'A\'`).',
      solutie: solCodText,
      main: `${readS}\nint k;\nscanf("%d", &k);\ncodifica_text(s, k);\nprintf("%s\\n", s);`,
      teste: [{ input: inp('Ana are 3 mere!', 1) }, { input: inp('Zz Yy', 2) }],
    }),
    prog({
      enunt: 'Citește textul și cheia `k`. Afișează `codificat: …`, apoi `decodificat: …`. Decodificarea se poate face tot cu `codifica_text`, cu cheia `26 - k`.',
      intrare: 'Pe prima linie textul, pe a doua `k` (`0 ≤ k ≤ 25`).', iesire: 'Cele două linii.',
      indiciu: 'Deplasarea cu `k` urmată de deplasarea cu `26 - k` înseamnă o deplasare cu 26, adică un tur complet al alfabetului.',
      main: `${readS}\nint k;\nscanf("%d", &k);\ncodifica_text(s, k);\nprintf("codificat: %s\\n", s);\ncodifica_text(s, 26 - k);\nprintf("decodificat: %s\\n", s);`,
      teste: [{ input: inp('Ana are 3 mere!', 1) }, { input: inp('Programarea Calculatoarelor', 13) }, { input: inp('XYZ xyz', 25), ascuns: true }],
    }),
  ],
});

// ================================================================ 44
const q44 = P({
  id: 'egale-cu-primul', titlu: 'Cuvinte egale cu primul', sursa: src(44),
  enunt: 'Se citesc cuvinte până la citirea cuvântului `stop`. Să se afișeze câte dintre cuvintele citite sunt egale cu primul cuvânt citit.',
  cerinte: ['programul complet.'],
  taskuri: [
    prog({
      enunt: 'Citește primul cuvânt, apoi cuvinte până la `stop`. Afișează `egale cu primul: k`, unde `k` numără cuvintele de **după** primul care sunt egale cu el.',
      intrare: 'Cuvinte separate prin spații sau linii noi; primul nu e `stop`, iar ultimul e `stop`.', iesire: 'Linia `egale cu primul: k`.',
      indiciu: 'Două șiruri se compară cu `strcmp(a, b) == 0`, nu cu `==`.',
      main: c`char prim[51], w[51];
int k = 0;
scanf("%s", prim);
while (scanf("%s", w) == 1 && strcmp(w, "stop") != 0)
    if (strcmp(w, prim) == 0)
        k++;
printf("egale cu primul: %d\n", k);`,
      teste: [{ input: line('ana are ana si ana stop') }, { input: line('x y z stop') }, { input: line('Mere mere Mere stop'), ascuns: true }],
    }),
  ],
});

// ================================================================ 45, 46
const solImparte = c`int imparte(char *s, char cuv[][21])
{
    int k = 0, l = 0;
    for (int i = 0; ; i++) {
        if (s[i] == ' ' || s[i] == '\0') {
            if (l > 0) {
                cuv[k][l] = '\0';
                k++;
                l = 0;
            }
            if (s[i] == '\0')
                break;
        } else {
            cuv[k][l++] = s[i];
        }
    }
    return k;
}
`;
const imparteFn = (id = 't1') => fn({
  id, titlu: 'Împărțirea în cuvinte',
  enunt: 'Scrie funcția `imparte`, care copiază cuvintele textului `s` în tabloul `cuv` (câte un cuvânt pe linie) și returnează numărul lor. Cuvintele sunt separate prin spații.',
  semnatura: 'int imparte(char *s, char cuv[][21])', parametri: [{ ...S, rol: 'textul' }, { nume: 'cuv', tip: 'char cuv[][21]', rol: 'tabloul de cuvinte, pe care îl completezi' }],
  returneaza: { tip: 'int', rol: 'numărul de cuvinte' },
  indiciu: 'Vezi recapitularea capitolului: copiezi caracterele în `cuv[k]`, iar la sfârșitul fiecărui cuvânt pui `\'\\0\'` și treci la `k + 1`.',
  solutie: solImparte,
  main: `${readS}\nchar cuv[50][21];\nint k = imparte(s, cuv);\nfor (int i = 0; i < k; i++)\n    printf("[%s]\\n", cuv[i]);`,
  teste: [{ input: line('ana are mere') }, { input: line('  doua   spatii ') }, { input: line('x'), ascuns: true }],
});
const q45 = P({
  id: 'cuvinte-in-ordine-alfabetica', titlu: 'Textul cu cuvintele în ordine alfabetică', sursa: src('45 (și 24, fără fișiere)'),
  enunt: 'Se citește un text care conține cuvinte separate printr-un spațiu. Se generează un nou text, care conține cuvintele ordonate alfabetic.',
  cerinte: ['funcția care împarte textul în cuvinte;', 'programul complet.'],
  taskuri: [
    imparteFn(),
    prog({
      enunt: 'Citește textul și afișează, pe o linie, cuvintele lui ordonate alfabetic (cu `strcmp`, deci literele mari sunt înaintea celor mici), separate prin câte un spațiu.',
      intrare: 'O linie de text.', iesire: 'Noul text.',
      indiciu: 'După `imparte`, sortezi tabloul de cuvinte (compari cu `strcmp`, interschimbi cu `strcpy`), apoi afișezi cuvintele cu câte un spațiu între ele.',
      main: c`${readS}
char cuv[50][21];
int k = imparte(s, cuv);
for (int i = 0; i < k - 1; i++)
    for (int j = i + 1; j < k; j++)
        if (strcmp(cuv[i], cuv[j]) > 0) {
            char aux[21];
            strcpy(aux, cuv[i]);
            strcpy(cuv[i], cuv[j]);
            strcpy(cuv[j], aux);
        }
for (int i = 0; i < k; i++)
    printf("%s%s", i == 0 ? "" : " ", cuv[i]);
printf("\n");`,
      teste: [{ input: line('mere ana pere caise') }, { input: line('unu') }, { input: line('Zebra ana Bob ana'), ascuns: true }],
    }),
  ],
});
const q46 = P({
  id: 'frecventa-cuvintelor-din-text', titlu: 'Frecvența cuvintelor dintr-un text', sursa: src('46 (și 25, fără fișiere)'),
  enunt: 'Se citește un text care conține cuvinte separate printr-un spațiu. Să se scrie, pe linii separate, fiecare cuvânt care apare în text, urmat de numărul lui de apariții. Să se determine cuvântul care apare de cele mai multe ori.',
  cerinte: ['funcția care împarte textul în cuvinte;', 'programul complet.'],
  taskuri: [
    imparteFn(),
    prog({
      enunt: 'Citește textul. Afișează fiecare cuvânt distinct o singură dată, în ordinea primei apariții, urmat de un spațiu și de numărul lui de apariții. La final afișează `cel mai frecvent: X` (primul, la egalitate).',
      intrare: 'O linie de text.', iesire: 'Câte o linie pentru fiecare cuvânt distinct, apoi linia `cel mai frecvent: …`.',
      indiciu: 'Pentru fiecare cuvânt `i` care apare **prima dată** pe poziția `i` (nu există `j < i` egal cu el), numeri aparițiile lui în tot tabloul.',
      main: c`${readS}
char cuv[50][21];
int k = imparte(s, cuv), best = 0, maxim = 0;
for (int i = 0; i < k; i++) {
    int prima = 1, nr = 0;
    for (int j = 0; j < k; j++) {
        if (strcmp(cuv[j], cuv[i]) == 0) {
            nr++;
            if (j < i)
                prima = 0;
        }
    }
    if (!prima)
        continue;
    printf("%s %d\n", cuv[i], nr);
    if (nr > maxim) {
        maxim = nr;
        best = i;
    }
}
printf("cel mai frecvent: %s\n", cuv[best]);`,
      teste: [{ input: line('ana are mere ana are pere ana') }, { input: line('unu doi trei') }, { input: line('b a b a c'), ascuns: true }],
    }),
  ],
});

// ================================================================ 47
const solContine = c`int contine_cuvant(char *linie, char *w)
{
    int lw = strlen(w);
    char *p = strstr(linie, w);
    while (p != NULL) {
        int inceput = (p == linie || *(p - 1) == ' ');
        int sfarsit = (p[lw] == ' ' || p[lw] == '\0');
        if (inceput && sfarsit)
            return 1;
        p = strstr(p + 1, w);
    }
    return 0;
}
`;
const T47 = inp(3, 'ana are mere', 'mere si pere', 'ana are pere');
const q47 = P({
  id: 'cuvinte-si-linii', titlu: 'Liniile pe care apare fiecare cuvânt', sursa: src('47 (și 26, fără fișiere)'),
  greu: true,
  enunt: 'Se citește un text pe mai multe linii, cu cuvinte separate printr-un spațiu. Să se scrie, pe linii separate, fiecare cuvânt și liniile pe care apare.',
  cerinte: ['funcția care verifică dacă un cuvânt apare (ca întreg cuvânt) pe o linie;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția contine_cuvant',
      enunt: 'Scrie funcția `contine_cuvant`, care returnează `1` dacă `w` apare ca **cuvânt întreg** în `linie` (de exemplu, `are` nu apare în `mare`), și `0` altfel.',
      semnatura: 'int contine_cuvant(char *linie, char *w)', parametri: [{ nume: 'linie', tip: 'char *linie', rol: 'o linie de text' }, { nume: 'w', tip: 'char *w', rol: 'cuvântul căutat' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: 'Cu `strstr` găsești o apariție la adresa `p`. E cuvânt întreg dacă înaintea ei e începutul liniei sau un spațiu, iar după ea (`p[strlen(w)]`) e spațiu sau `\'\\0\'`. Altfel cauți mai departe, de la `p + 1`.',
      solutie: solContine,
      main: c`char linie[101], w[21];
${readLine('linie')}
scanf("%s", w);
printf("%d\n", contine_cuvant(linie, w));`,
      teste: [{ input: inp('ana are mere', 'are') }, { input: inp('o mare frumoasa', 'are') }, { input: inp('mare are', 'are'), ascuns: true }, { input: inp('ana', 'an'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n`, apoi `n` linii de text. Pentru fiecare cuvânt distinct, în ordinea primei apariții, afișează `cuvant:` urmat de numerele liniilor pe care apare (numerotate de la 1), fiecare o singură dată.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` linii de text (cuvinte separate prin câte un spațiu).', iesire: 'Câte o linie pentru fiecare cuvânt distinct.',
      indiciu: 'Păstrezi liniile într-un tablou `char t[20][101]` și cuvintele distincte în `char cuv[200][21]`. După `scanf("%d", &n);` mai rămâne un Enter în input: citește-l cu `getchar();` înainte de primul `fgets`.',
      main: c`char t[20][101], cuv[200][21];
int n, k = 0;
scanf("%d", &n);
getchar();
for (int i = 0; i < n; i++) {
    fgets(t[i], 101, stdin);
    t[i][strcspn(t[i], "\n")] = '\0';
    char copie[101];
    strcpy(copie, t[i]);
    for (char *w = strtok(copie, " "); w != NULL; w = strtok(NULL, " ")) {
        int nou = 1;
        for (int j = 0; j < k; j++)
            if (strcmp(cuv[j], w) == 0)
                nou = 0;
        if (nou)
            strcpy(cuv[k++], w);
    }
}
for (int j = 0; j < k; j++) {
    printf("%s:", cuv[j]);
    for (int i = 0; i < n; i++)
        if (contine_cuvant(t[i], cuv[j]))
            printf(" %d", i + 1);
    printf("\n");
}`,
      teste: [{ input: T47 }, { input: inp(1, 'unu doi unu') }, { input: inp(2, 'mare are', 'are mare mar'), ascuns: true }],
    }),
  ],
});

// ================================================================ 48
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
const q48 = P({
  id: 'spatii-de-prisos', titlu: 'Eliminarea spațiilor de prisos', sursa: src('48 (și 27, fără fișiere)'),
  enunt: 'Se citește un text care conține cuvinte separate prin unul sau mai multe spații. Se generează un nou text, cu spațiile de prisos eliminate: între cuvinte rămâne un singur spațiu, iar la început și la sfârșit niciunul.',
  cerinte: ['funcția care elimină spațiile de prisos;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția elimina_spatii',
      enunt: 'Scrie funcția `elimina_spatii`, care modifică textul astfel încât între cuvinte să rămână un singur spațiu, fără spații la început sau la sfârșit.',
      semnatura: 'void elimina_spatii(char *s)', parametri: [{ ...SM, rol: 'textul, pe care îl modifici' }],
      returneaza: voidR('Funcția modifică șirul.'),
      indiciu: 'Eliminare pe loc, cu un al doilea indice `k`: copiezi un spațiu doar dacă `k > 0` și ultimul caracter copiat nu e spațiu. La final ștergi un eventual spațiu rămas la sfârșit.',
      solutie: solSpatii,
      main: `${readS}\nelimina_spatii(s);\nprintf("[%s]\\n", s);`,
      teste: [{ input: line('  ana   are    mere  ') }, { input: line('fara') }, { input: line('     '), ascuns: true }, { input: line('a b  c'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește textul și afișează-l între paranteze drepte, după eliminarea spațiilor de prisos (de exemplu `[ana are mere]`).',
      intrare: 'O linie de text.', iesire: 'Textul între `[` și `]`.',
      indiciu: 'Parantezele ajută să vezi dacă au rămas spații la capete: `printf("[%s]\\n", s);`.',
      main: `${readS}\nelimina_spatii(s);\nprintf("[%s]\\n", s);`,
      teste: [{ input: line('  ana   are    mere  ') }, { input: line('x') }, { input: line('  C    e  ok'), ascuns: true }],
    }),
  ],
});

// ================================================================ 50
const solExpand = c`void expandeaza(char *s, char *rez)
{
    int k = 0;
    for (int i = 0; s[i] != '\0' && s[i + 1] != '\0'; i += 2)
        for (int j = 0; j < s[i] - '0'; j++)
            rez[k++] = s[i + 1];
    rez[k] = '\0';
}
`;
const q50 = P({
  id: 'expandare-cifra-litera', titlu: 'Șirul cifră–literă expandat', sursa: src(50),
  enunt: 'Fie un șir de forma cifră, literă, cifră, literă… (de exemplu `2a4b5c`). Să se genereze șirul în care fiecare literă apare de atâtea ori cât arată cifra dinaintea ei: `aabbbbccccc`.',
  cerinte: ['funcția care expandează șirul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția expandeaza',
      enunt: 'Scrie funcția `expandeaza`, care pune în `rez` șirul expandat.',
      semnatura: 'void expandeaza(char *s, char *rez)', parametri: [{ ...S, rol: 'șirul de perechi cifră–literă' }, { nume: 'rez', tip: 'char *rez', rol: 'șirul rezultat' }],
      returneaza: voidR('Rezultatul e în `rez`.'),
      indiciu: 'Parcurgi șirul din 2 în 2: `s[i] - \'0\'` e numărul de repetări, `s[i + 1]` e litera.',
      solutie: solExpand,
      main: 'char s[101], rez[1001];\nscanf("%s", s);\nexpandeaza(s, rez);\nprintf("[%s]\\n", rez);',
      teste: [{ input: line('2a4b5c') }, { input: line('1x') }, { input: line('3z0y2w'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește șirul și afișează șirul expandat.',
      intrare: 'Un șir de perechi cifră–literă (cel mult 50 de perechi).', iesire: 'Șirul expandat.',
      indiciu: 'Rezultatul poate avea până la `9 · 50` caractere.',
      main: 'char s[101], rez[1001];\nscanf("%s", s);\nexpandeaza(s, rez);\nprintf("%s\\n", rez);',
      teste: [{ input: line('2a4b5c') }, { input: line('9m') }, { input: line('1a1b1c1d'), ascuns: true }],
    }),
  ],
});

export default {
  id: 'siruri-propuse',
  titlu: 'Șiruri de caractere – probleme propuse',
  sursa: 'Lista de probleme propuse pentru șiruri de caractere',
  recapitulare,
  probleme: [q1, q2, q3, q4, q5, q7, q8, q9, q10, q11, q12, q13, q14, q16, q17, q19, q20, q21, q22, q28, q29, q30, q32, q35, q36, q38, q39, q42, q44, q45, q46, q47, q48, q50],
};
