// Capitolul „Pointeri și structuri. Liste înlănțuite” — Setul 9 de laborator (toate problemele).
// Recomandate în fișă: 2, 3, 4 și 5. Recapitularea vine din curs, capitolul 8.6 („Relația pointeri – structuri”).
// Adresele de memorie nu pot fi testate (diferă de la o soluție corectă la alta), așa că la problema 3
// legătura spre elementul următor se afișează prin cuvântul următor, nu prin adresă.
import { c, fn, prog, prob, inp } from './helpers.mjs';

const recapitulare = `
### Structuri care conțin pointeri

Un câmp al unei structuri poate fi un pointer, inclusiv un pointer către o structură de același tip:

~~~c
typedef struct element {
    int val;
    struct element *urm;     // adresa elementului următor
} ELEM;
~~~

În interiorul definiției tipul se numește încă \`struct element\` (numele \`ELEM\` apare abia la final), de aceea câmpul \`urm\` se declară cu \`struct element *\`.

Dacă \`n1.urm = &n2;\`, câmpul \`val\` al lui \`n2\` se poate accesa în trei moduri: \`n2.val\`, \`n1.urm->val\` sau \`(*n1.urm).val\`.

### Lista simplu înlănțuită

- o colecție de elemente de tip structură, **legate prin pointeri**: fiecare element ține adresa următorului;
- memoria pentru fiecare element se **alocă dinamic** când e adăugat și se **eliberează** când e șters;
- lista e accesată printr-un pointer la primul element (\`cap\`, „capul listei”);
- ultimul element are \`urm == NULL\`; o listă goală are \`cap == NULL\`;
- spre deosebire de un tablou, inserarea și ștergerea nu mută celelalte elemente: se schimbă doar câteva legături.

### Crearea unui element

~~~c
ELEM *p = malloc(sizeof(ELEM));
if (p == NULL) {                  // alocarea poate eșua
    printf("Alocare esuata!\\n");
    exit(1);
}
p->val = 5;
p->urm = NULL;
~~~

### Parcurgerea

~~~c
for (ELEM *p = cap; p != NULL; p = p->urm)
    printf("%d ", p->val);
~~~

### Adăugarea la sfârșit

~~~c
if (cap == NULL)
    cap = nou;                        // lista era goală
else {
    ELEM *p = cap;
    while (p->urm != NULL)            // caut ultimul element
        p = p->urm;
    p->urm = nou;
}
~~~

La construirea unei liste e mai rapid să ții minte și ultimul element (\`ult\`), ca să nu parcurgi lista la fiecare adăugare.

### Inserarea după elementul \`n\`

~~~c
nou->urm = n->urm;        // 1: noul element arată spre succesorul lui n
n->urm = nou;             // 2: n arată spre noul element (ordinea contează!)
~~~

- **Inserarea înaintea lui \`n\`:** într-o listă simplu înlănțuită nu se poate ajunge înapoi, la elementul anterior. Fie parcurgi lista ținând minte elementul anterior, fie inserezi după \`n\` și interschimbi valorile.
- **Inserarea la început** schimbă capul listei: \`nou->urm = cap; cap = nou;\`.

### Ștergerea

~~~c
// ștergerea succesorului lui n
ELEM *t = n->urm;
n->urm = t->urm;
free(t);

// ștergerea primului element: se schimbă capul listei
ELEM *t = cap;
cap = cap->urm;
free(t);
~~~

O funcție care poate schimba primul element **returnează noul cap**, iar apelul este \`cap = functie(cap, ...);\`.

### Căutarea

Parcurgere secvențială, până găsești elementul sau ajungi la \`NULL\`:

~~~c
for (ELEM *p = cap; p != NULL; p = p->urm)
    if (p->val == x)
        return p;
return NULL;
~~~

### Eliberarea întregii liste

~~~c
while (cap != NULL) {
    ELEM *t = cap->urm;       // salvez adresa următorului ÎNAINTE de free
    free(cap);
    cap = t;
}
~~~

### Atenție la cazurile speciale

Lista goală, lista cu un singur element, elementul căutat e primul sau ultimul, elementul nu există.
`;

// ---------------------------------------------------------------- liste de întregi: declarații și cod comun
const antetElem = c`typedef struct element {
    int val;
    struct element *urm;
} ELEM;
`;
const buildInt = c`ELEM *cap = NULL, *ult = NULL;
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    ELEM *p = malloc(sizeof(ELEM));
    scanf("%d", &p->val);
    p->urm = NULL;
    if (cap == NULL)
        cap = p;
    else
        ult->urm = p;
    ult = p;
}`;
const printInt = (label, head = 'cap') => c`printf("${label}:");
for (ELEM *p = ${head}; p != NULL; p = p->urm)
    printf(" %d", p->val);
printf("\n");`;
const freeInt = c`while (cap != NULL) {
    ELEM *t = cap->urm;
    free(cap);
    cap = t;
}`;
const CAP = { nume: 'cap', tip: 'ELEM *', rol: 'adresa primului element (`NULL` pentru o listă goală)' };
const listIn = (...vals) => inp(vals.length, vals);
const P = o => prob({ antet: antetElem, ...o });

// ================================================================ 1
const solCreeaza = c`ELEM *creeaza_lista(int n)
{
    ELEM *cap = NULL, *ult = NULL;
    for (int i = 0; i < n; i++) {
        ELEM *p = malloc(sizeof(ELEM));
        if (p == NULL)
            exit(1);
        scanf("%d", &p->val);
        p->urm = NULL;
        if (cap == NULL)
            cap = p;
        else
            ult->urm = p;
        ult = p;
    }
    return cap;
}
`;
const solAfis = c`void afiseaza_lista(ELEM *cap)
{
    for (ELEM *p = cap; p != NULL; p = p->urm)
        printf(" %d", p->val);
    printf("\n");
}
`;
const solElimPare = c`ELEM *elimina_pare(ELEM *cap)
{
    while (cap != NULL && cap->val % 2 == 0) {
        ELEM *t = cap;
        cap = cap->urm;
        free(t);
    }
    if (cap == NULL)
        return NULL;
    ELEM *p = cap;
    while (p->urm != NULL) {
        if (p->urm->val % 2 == 0) {
            ELEM *t = p->urm;
            p->urm = t->urm;
            free(t);
        } else {
            p = p->urm;
        }
    }
    return cap;
}
`;
const l1 = P({
  id: 'eliminarea-valorilor-pare', titlu: 'Eliminarea valorilor pare dintr-o listă', sursa: 'Setul 9, problema 1',
  recomandat: false,
  enunt: 'Să se construiască o listă simplu înlănțuită care să conțină numere întregi. Să se elimine apoi din listă toate elementele cu valori pare.',
  cerinte: ['construirea listei, cu valori citite de la tastatură;', 'afișarea listei;', 'eliminarea elementelor cu valori pare;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Construirea listei',
      enunt: 'Scrie funcția `creeaza_lista`, care citește de la tastatură `n` numere întregi și construiește cu ele o listă simplu înlănțuită, **în ordinea citirii**. Funcția returnează adresa primului element (sau `NULL` pentru `n = 0`).',
      semnatura: 'ELEM *creeaza_lista(int n)', parametri: [{ nume: 'n', tip: 'int', rol: 'câte numere citești, `n ≥ 0`' }],
      returneaza: { tip: 'ELEM *', rol: 'capul listei construite' },
      indiciu: 'Pentru fiecare număr: `malloc(sizeof(ELEM))`, citești `p->val`, pui `p->urm = NULL`. Ții minte și ultimul element (`ult`): primul element devine capul, iar următoarele se leagă cu `ult->urm = p`.',
      solutie: solCreeaza,
      main: c`int n;
scanf("%d", &n);
ELEM *cap = creeaza_lista(n);
${printInt('lista')}
${freeInt}`,
      teste: [{ input: listIn(5, 8, -3, 2, 7) }, { input: listIn() }, { input: listIn(42), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Afișarea listei',
      enunt: 'Scrie funcția `afiseaza_lista`, care afișează valorile din listă, în ordine, fiecare precedată de un spațiu, apoi `\\n`. O listă goală produce doar `\\n`.',
      semnatura: 'void afiseaza_lista(ELEM *cap)', parametri: [CAP],
      returneaza: { tip: 'void', rol: 'Funcția afișează lista.' },
      indiciu: 'Parcurgerea: `for (ELEM *p = cap; p != NULL; p = p->urm)`.',
      solutie: solAfis,
      main: c`${buildInt}
printf("lista:");
afiseaza_lista(cap);
${freeInt}`,
      teste: [{ input: listIn(3, 1, 4, 1, 5) }, { input: listIn() }],
    }),
    fn({
      id: 't3', titlu: 'Eliminarea valorilor pare',
      enunt: 'Scrie funcția `elimina_pare`, care elimină din listă toate elementele cu valori pare (eliberând memoria lor) și returnează capul listei rămase. Capul se poate schimba: primul element poate fi par, iar lista poate rămâne goală.',
      semnatura: 'ELEM *elimina_pare(ELEM *cap)', parametri: [CAP],
      returneaza: { tip: 'ELEM *', rol: 'capul listei după eliminare (`NULL` dacă nu rămâne nimic)' },
      indiciu: 'Două etape: (1) cât timp **primul** element e par, îl ștergi și muți capul; (2) apoi parcurgi lista cu `p` și verifici **succesorul** lui `p`: dacă e par, îl scoți din listă (`p->urm = t->urm; free(t);`) fără să avansezi `p`; altfel avansezi.',
      solutie: solElimPare,
      main: c`${buildInt}
cap = elimina_pare(cap);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: listIn(4, 7, 2, 8, 3, 6) }, { input: listIn(2, 4, 6) }, { input: listIn(1, 3, 5), ascuns: true }, { input: listIn(), ascuns: true }, { input: listIn(9, 0, -2, 11, 12), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` numere, construiește lista, afișează `inainte:` urmat de listă, elimină valorile pare și afișează `dupa:` urmat de lista rămasă. La final eliberează memoria listei.',
      intrare: 'Pe prima linie `n` (`n ≥ 0`), pe a doua cele `n` numere întregi.', iesire: 'Liniile `inainte: …` și `dupa: …`.',
      indiciu: '`cap = elimina_pare(cap);`: funcția poate schimba capul listei, deci păstrezi valoarea returnată.',
      main: c`int n;
scanf("%d", &n);
ELEM *cap = creeaza_lista(n);
printf("inainte:");
afiseaza_lista(cap);
cap = elimina_pare(cap);
printf("dupa:");
afiseaza_lista(cap);
${freeInt}`,
      teste: [{ input: listIn(4, 7, 2, 8, 3, 6) }, { input: listIn(10, 20) }, { input: listIn(-1, -2, -3, -4), ascuns: true }],
    }),
  ],
});

// ================================================================ 2
const antetPers = c`typedef struct persoana {
    char nume[21];
    int varsta;
    struct persoana *urm;
} PERSOANA;
`;
const solAdaugaP = c`PERSOANA *adauga_persoana(PERSOANA *cap, char *nume, int varsta)
{
    PERSOANA *nou = malloc(sizeof(PERSOANA));
    if (nou == NULL)
        exit(1);
    strcpy(nou->nume, nume);
    nou->varsta = varsta;
    nou->urm = NULL;
    if (cap == NULL)
        return nou;
    PERSOANA *p = cap;
    while (p->urm != NULL)
        p = p->urm;
    p->urm = nou;
    return cap;
}
`;
const solCautaP = c`PERSOANA *cauta_persoana(PERSOANA *cap, char *nume, int varsta)
{
    for (PERSOANA *p = cap; p != NULL; p = p->urm)
        if (strcmp(p->nume, nume) == 0 && p->varsta == varsta)
            return p;
    return NULL;
}
`;
const buildPers = c`PERSOANA *cap = NULL;
int n, v;
char nume[21];
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%s%d", nume, &v);
    cap = adauga_persoana(cap, nume, v);
}`;
const freePers = c`while (cap != NULL) {
    PERSOANA *t = cap->urm;
    free(cap);
    cap = t;
}`;
const PERS = [5, ['Ana', 20], ['George', 19], ['Ion', 18], ['George', 22], ['Maria', 21]];
const l2 = prob({
  id: 'lista-de-persoane', titlu: 'Persoana următoare e mai tânără?', sursa: 'Setul 9, problema 2',
  recomandat: true, antet: antetPers,
  enunt: 'Să se creeze o listă simplu înlănțuită care să conțină elemente ce descriu persoane prin nume și vârstă. Să se caute în listă persoana numită George, cu vârsta de 19 ani, și, dacă este găsită, să se verifice dacă următoarea persoană din listă este mai tânără. Atenție la situația în care persoana căutată este chiar ultimul element din listă!',
  cerinte: ['adăugarea unei persoane la sfârșitul listei;', 'căutarea unei persoane după nume și vârstă;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Adăugarea la sfârșit',
      enunt: 'Scrie funcția `adauga_persoana`, care alocă un element nou cu numele și vârsta date, îl adaugă **la sfârșitul** listei și returnează capul listei (care se schimbă doar dacă lista era goală).',
      semnatura: 'PERSOANA *adauga_persoana(PERSOANA *cap, char *nume, int varsta)',
      parametri: [{ ...CAP, tip: 'PERSOANA *' }, { nume: 'nume', tip: 'char *nume', rol: 'numele (cel mult 20 de caractere)' }, { nume: 'varsta', tip: 'int', rol: 'vârsta' }],
      returneaza: { tip: 'PERSOANA *', rol: 'capul listei' },
      indiciu: 'Numele se copiază cu `strcpy(nou->nume, nume)`. Dacă `cap == NULL`, noul element devine capul; altfel cauți ultimul element (cel cu `urm == NULL`) și legi noul element după el.',
      solutie: solAdaugaP,
      main: c`${buildPers}
for (PERSOANA *p = cap; p != NULL; p = p->urm)
    printf("%s %d\n", p->nume, p->varsta);
${freePers}`,
      teste: [{ input: inp(...PERS) }, { input: inp(1, ['Unic', 30]) }],
    }),
    fn({
      id: 't2', titlu: 'Căutarea unei persoane',
      enunt: 'Scrie funcția `cauta_persoana`, care returnează adresa primului element cu numele și vârsta date, sau `NULL` dacă nu există.',
      semnatura: 'PERSOANA *cauta_persoana(PERSOANA *cap, char *nume, int varsta)',
      parametri: [{ ...CAP, tip: 'PERSOANA *' }, { nume: 'nume', tip: 'char *nume', rol: 'numele căutat' }, { nume: 'varsta', tip: 'int', rol: 'vârsta căutată' }],
      returneaza: { tip: 'PERSOANA *', rol: 'adresa elementului găsit, sau `NULL`' },
      indiciu: 'Trebuie să coincidă și numele (`strcmp(...) == 0`), și vârsta.',
      cod_initial: '{{cod:t1}}\n\nPERSOANA *cauta_persoana(PERSOANA *cap, char *nume, int varsta)\n{\n    \n}\n',
      solutie: solAdaugaP + '\n' + solCautaP,
      main: c`${buildPers}
scanf("%s%d", nume, &v);
PERSOANA *g = cauta_persoana(cap, nume, v);
if (g == NULL)
    printf("NULL\n");
else
    printf("gasit: %s %d, urmatorul: %s\n", g->nume, g->varsta, g->urm != NULL ? g->urm->nume : "NULL");
${freePers}`,
      teste: [{ input: inp(...PERS, ['George', 19]) }, { input: inp(...PERS, ['George', 25]) }, { input: inp(...PERS, ['Maria', 21]), ascuns: true }],
    }),
    prog({
      foloseste: ['t2'],
      enunt: 'Citește persoanele și construiește lista, apoi citește numele și vârsta persoanei căutate (în fișă: George, 19 ani). Afișează:\n\n- `X (V ani) nu exista in lista`, dacă persoana nu e găsită;\n- `X (V ani) este ultima persoana din lista`, dacă e găsită, dar e ultimul element;\n- `urmatoarea persoana, Y (W ani), este mai tanara` sau `urmatoarea persoana, Y (W ani), nu este mai tanara`, altfel.',
      intrare: 'Pe prima linie `n`, apoi `n` linii `nume varsta`, apoi o linie cu numele și vârsta căutate.', iesire: 'Unul dintre mesaje.',
      indiciu: 'Codul de la b) conține și funcția de adăugare. După căutare verifici întâi dacă `g == NULL`, apoi dacă `g->urm == NULL`: abia apoi ai voie să folosești `g->urm->varsta`.',
      main: c`${buildPers}
scanf("%s%d", nume, &v);
PERSOANA *g = cauta_persoana(cap, nume, v);
if (g == NULL)
    printf("%s (%d ani) nu exista in lista\n", nume, v);
else if (g->urm == NULL)
    printf("%s (%d ani) este ultima persoana din lista\n", nume, v);
else
    printf("urmatoarea persoana, %s (%d ani), %s\n", g->urm->nume, g->urm->varsta,
           g->urm->varsta < g->varsta ? "este mai tanara" : "nu este mai tanara");
${freePers}`,
      teste: [
        { input: inp(...PERS, ['George', 19]) },
        { input: inp(3, ['Ana', 20], ['Dan', 22], ['George', 19], ['George', 19]) },
        { input: inp(2, ['George', 19], ['Ion', 25], ['George', 19]), ascuns: true },
        { input: inp(2, ['Ana', 19], ['Ion', 25], ['George', 19]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 3
const antetNod = c`typedef struct nod {
    char cuv[15];
    struct nod *urm;
} NOD;
`;
const solCitCuv = c`NOD *citeste_cuvinte(int n)
{
    NOD *cap = NULL, *ult = NULL;
    for (int i = 0; i < n; i++) {
        NOD *p = malloc(sizeof(NOD));
        if (p == NULL)
            exit(1);
        scanf("%14s", p->cuv);
        p->urm = NULL;
        if (cap == NULL)
            cap = p;
        else
            ult->urm = p;
        ult = p;
    }
    return cap;
}
`;
const solLegaturi = c`void afiseaza_legaturi(NOD *cap)
{
    for (NOD *p = cap; p != NULL; p = p->urm)
        printf("%s -> %s\n", p->cuv, p->urm != NULL ? p->urm->cuv : "NULL");
}
`;
const solFraza = c`void fraza(NOD *cap, char *rez)
{
    rez[0] = '\0';
    for (NOD *p = cap; p != NULL; p = p->urm) {
        strcat(rez, p->cuv);
        if (p->urm != NULL)
            strcat(rez, " ");
    }
}
`;
const buildNod = c`int n;
scanf("%d", &n);
NOD *cap = NULL, *ult = NULL;
for (int i = 0; i < n; i++) {
    NOD *p = malloc(sizeof(NOD));
    scanf("%14s", p->cuv);
    p->urm = NULL;
    if (cap == NULL)
        cap = p;
    else
        ult->urm = p;
    ult = p;
}`;
const freeNod = c`while (cap != NULL) {
    NOD *t = cap->urm;
    free(cap);
    cap = t;
}`;
const NODCAP = { ...CAP, tip: 'NOD *' };
const W3 = [5, ['Ana', 'are', 'mere', 'si', 'pere']];
const l3 = prob({
  id: 'lista-de-cuvinte', titlu: 'Lista de cuvinte și fraza', sursa: 'Setul 9, problema 3',
  recomandat: true, antet: antetNod,
  enunt: 'Să se construiască o listă simplu înlănțuită de cuvinte, cu câmpul `char cuv[15]` pentru cuvântul fiecărui element; cuvintele se citesc de la tastatură. Se afișează conținutul listei: cuvântul și legătura spre elementul următor. (În fișă se cere adresa elementului următor; adresele diferă de la o rulare la alta, așa că aici se afișează cuvântul următor.) Apoi se parcurge din nou lista și se generează o frază prin concatenarea cuvintelor, cu câte un spațiu între ele.',
  cerinte: ['construirea listei de cuvinte;', 'afișarea fiecărui cuvânt împreună cu legătura spre următorul;', 'construirea frazei;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Construirea listei de cuvinte',
      enunt: 'Scrie funcția `citeste_cuvinte`, care citește `n` cuvinte (fiecare de cel mult 14 caractere) și construiește lista în ordinea citirii, returnând capul ei.',
      semnatura: 'NOD *citeste_cuvinte(int n)', parametri: [{ nume: 'n', tip: 'int', rol: 'numărul de cuvinte, `n ≥ 1`' }],
      returneaza: { tip: 'NOD *', rol: 'capul listei' },
      indiciu: 'Ca la problema 1, dar câmpul de informație e un șir: `scanf("%14s", p->cuv);` (limita 14 lasă loc pentru `\'\\0\'`).',
      solutie: solCitCuv,
      main: c`int n;
scanf("%d", &n);
NOD *cap = citeste_cuvinte(n);
for (NOD *p = cap; p != NULL; p = p->urm)
    printf("[%s]\n", p->cuv);
${freeNod}`,
      teste: [{ input: inp(...W3) }, { input: inp(1, 'unu') }],
    }),
    fn({
      id: 't2', titlu: 'Cuvintele și legăturile lor',
      enunt: 'Scrie funcția `afiseaza_legaturi`, care afișează, pentru fiecare element, o linie `cuvant -> urmator`, unde `urmator` este cuvântul din elementul următor sau `NULL` pentru ultimul element.',
      semnatura: 'void afiseaza_legaturi(NOD *cap)', parametri: [NODCAP],
      returneaza: { tip: 'void', rol: 'Funcția afișează lista.' },
      indiciu: 'Elementul următor e `p->urm`; dacă nu e `NULL`, cuvântul lui e `p->urm->cuv`.',
      solutie: solLegaturi,
      main: c`${buildNod}
afiseaza_legaturi(cap);
${freeNod}`,
      teste: [{ input: inp(...W3) }, { input: inp(1, 'singur') }],
    }),
    fn({
      id: 't3', titlu: 'Fraza',
      enunt: 'Scrie funcția `fraza`, care construiește în `rez` fraza formată din toate cuvintele listei, în ordine, separate prin câte un spațiu (fără spațiu la final).',
      semnatura: 'void fraza(NOD *cap, char *rez)', parametri: [NODCAP, { nume: 'rez', tip: 'char *rez', rol: 'șirul în care construiești fraza (are loc suficient)' }],
      returneaza: { tip: 'void', rol: 'Rezultatul e în `rez`.' },
      indiciu: 'Pornești de la un șir gol (`rez[0] = \'\\0\'`) și adaugi cu `strcat` fiecare cuvânt și, dacă mai urmează un element, un spațiu.',
      solutie: solFraza,
      main: c`${buildNod}
char rez[1000];
fraza(cap, rez);
printf("[%s]\n", rez);
${freeNod}`,
      teste: [{ input: inp(...W3) }, { input: inp(1, 'unu') }, { input: inp(3, 'a', 'b', 'c'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` cuvinte. Afișează legăturile (punctul b), apoi `fraza:` urmat de un spațiu și de fraza construită. La final eliberează memoria listei.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` cuvinte (cel mult 14 caractere fiecare).', iesire: '`n` linii cu legăturile, apoi linia `fraza: …`.',
      indiciu: 'Fraza poate avea până la `50 · 15` caractere: `char rez[1000];`.',
      main: c`int n;
char rez[1000];
scanf("%d", &n);
NOD *cap = citeste_cuvinte(n);
afiseaza_legaturi(cap);
fraza(cap, rez);
printf("fraza: %s\n", rez);
${freeNod}`,
      teste: [{ input: inp(...W3) }, { input: inp(2, 'Buna', 'ziua') }, { input: inp(1, 'Gata'), ascuns: true }],
    }),
  ],
});

// ================================================================ 4
const solCauta = c`ELEM *cauta(ELEM *cap, int x)
{
    for (ELEM *p = cap; p != NULL; p = p->urm)
        if (p->val == x)
            return p;
    return NULL;
}
`;
const solSterge = c`ELEM *sterge_elem(ELEM *cap, ELEM *acela)
{
    if (acela == cap) {
        cap = cap->urm;
    } else {
        ELEM *p = cap;
        while (p != NULL && p->urm != acela)
            p = p->urm;
        if (p == NULL)
            return cap;
        p->urm = acela->urm;
    }
    free(acela);
    return cap;
}
`;
const nouElem = 'ELEM *nou = malloc(sizeof(ELEM));\n    if (nou == NULL)\n        exit(1);\n    nou->val = x;';
const solPoz3 = c`ELEM *insereaza_pozitia3(ELEM *cap, int x)
{
    ${nouElem}
    nou->urm = NULL;
    if (cap == NULL)
        return nou;
    ELEM *p = cap;
    if (p->urm != NULL)
        p = p->urm;
    nou->urm = p->urm;
    p->urm = nou;
    return cap;
}
`;
const solInceput = c`ELEM *insereaza_inceput(ELEM *cap, int x)
{
    ${nouElem}
    nou->urm = cap;
    return nou;
}
`;
const solDupa4 = c`int insereaza_dupa_al4lea(ELEM *cap, int x)
{
    ELEM *p = cap;
    for (int i = 1; i < 4 && p != NULL; i++)
        p = p->urm;
    if (p == NULL || p->urm == NULL)
        return 0;
    ${nouElem}
    nou->urm = p->urm;
    p->urm = nou;
    return 1;
}
`;
const solDupaVal = c`int insereaza_dupa_valoare(ELEM *cap, int v, int x)
{
    ELEM *p = cap;
    while (p != NULL && p->val != v)
        p = p->urm;
    if (p == NULL)
        return 0;
    ${nouElem}
    nou->urm = p->urm;
    p->urm = nou;
    return 1;
}
`;
const solInainteVal = c`ELEM *insereaza_inainte_valoare(ELEM *cap, int v, int x, int *ok)
{
    *ok = 0;
    if (cap == NULL)
        return cap;
    if (cap->val == v) {
        *ok = 1;
        ${nouElem.split('\n').join('\n    ')}
        nou->urm = cap;
        return nou;
    }
    ELEM *p = cap;
    while (p->urm != NULL && p->urm->val != v)
        p = p->urm;
    if (p->urm == NULL)
        return cap;
    *ok = 1;
    ${nouElem}
    nou->urm = p->urm;
    p->urm = nou;
    return cap;
}
`;
const X = { nume: 'x', tip: 'int', rol: 'valoarea noului element' };
const readX = 'int x;\nscanf("%d", &x);';
const L4 = [7, [3, 9, 6, 14, 2, 8, 5]];
const l4 = P({
  id: 'cautare-stergere-inserare', titlu: 'Căutare, ștergere și inserare', sursa: 'Setul 9, problema 4',
  recomandat: true,
  enunt: 'Se construiește o listă simplu înlănțuită cu numere întregi. Se caută elementul cu valoarea 6; dacă e găsit și **nu** este chiar primul element al listei, este eliminat. Apoi se inserează un element nou pe poziția a treia (după al doilea element existent). Fișa cere și variante de inserare, toate rezolvate cu funcții (varianta e):',
  cerinte: [
    'căutarea unei valori în listă;',
    'eliminarea unui element dat prin adresă;',
    'inserarea unui element nou pe poziția a treia;',
    'variantă a): inserarea înaintea primului element;',
    'variantă b): inserarea după al patrulea element, dacă acesta nu e ultimul;',
    'variantă c): inserarea după elementul cu o valoare dată (14);',
    'variantă d): inserarea înaintea elementului cu o valoare dată (14);',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Căutarea',
      enunt: 'Scrie funcția `cauta`, care returnează adresa primului element cu valoarea `x`, sau `NULL`.',
      semnatura: 'ELEM *cauta(ELEM *cap, int x)', parametri: [CAP, { nume: 'x', tip: 'int', rol: 'valoarea căutată' }],
      returneaza: { tip: 'ELEM *', rol: 'adresa elementului găsit sau `NULL`' },
      indiciu: 'Parcurgere secvențială; returnezi imediat ce găsești valoarea.',
      solutie: solCauta,
      main: c`${buildInt}
${readX}
ELEM *g = cauta(cap, x);
if (g == NULL)
    printf("NULL\n");
else
    printf("gasit %d, urmatorul: %s\n", g->val, g->urm != NULL ? "exista" : "NULL");
${freeInt}`,
      teste: [{ input: inp(...L4, 6) }, { input: inp(...L4, 100) }, { input: inp(...L4, 5), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Ștergerea unui element dat',
      enunt: 'Scrie funcția `sterge_elem`, care scoate din listă elementul de la adresa `acela`, îi eliberează memoria și returnează capul listei (care se schimbă dacă `acela` este primul element).',
      semnatura: 'ELEM *sterge_elem(ELEM *cap, ELEM *acela)', parametri: [CAP, { nume: 'acela', tip: 'ELEM *', rol: 'adresa unui element din listă' }],
      returneaza: { tip: 'ELEM *', rol: 'capul listei după ștergere' },
      indiciu: 'Dacă `acela == cap`, noul cap e `cap->urm`. Altfel cauți elementul `p` cu `p->urm == acela` și faci `p->urm = acela->urm`. În ambele cazuri, la final `free(acela)`.',
      solutie: solSterge,
      main: c`${buildInt}
int k;
scanf("%d", &k);
ELEM *acela = cap;
for (int i = 0; i < k; i++)
    acela = acela->urm;
cap = sterge_elem(cap, acela);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, 2) }, { input: inp(...L4, 0) }, { input: inp(...L4, 6), ascuns: true }, { input: inp(1, [5], 0), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Inserarea pe poziția a treia',
      enunt: 'Scrie funcția `insereaza_pozitia3`, care inserează un element nou, cu valoarea `x`, după al doilea element al listei (devine al treilea). Dacă lista are mai puțin de două elemente, noul element se adaugă la sfârșit. Funcția returnează capul listei.',
      semnatura: 'ELEM *insereaza_pozitia3(ELEM *cap, int x)', parametri: [CAP, X],
      returneaza: { tip: 'ELEM *', rol: 'capul listei (se schimbă doar dacă lista era goală)' },
      indiciu: 'Avansezi cu cel mult un pas de la cap, ca să ajungi la al doilea element (sau rămâi pe primul, dacă lista are unul singur), apoi inserezi după el: `nou->urm = p->urm; p->urm = nou;`.',
      solutie: solPoz3,
      main: c`${buildInt}
${readX}
cap = insereaza_pozitia3(cap, x);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, 99) }, { input: inp(2, [1, 2], 99) }, { input: inp(1, [1], 99), ascuns: true }, { input: inp(0, '', 99), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Variantă a): la început',
      enunt: 'Scrie funcția `insereaza_inceput`, care inserează un element nou, cu valoarea `x`, înaintea primului element și returnează noul cap al listei.',
      semnatura: 'ELEM *insereaza_inceput(ELEM *cap, int x)', parametri: [CAP, X],
      returneaza: { tip: 'ELEM *', rol: 'noul cap al listei (chiar elementul nou)' },
      indiciu: '`nou->urm = cap;` și returnezi `nou`. Funcționează și pentru o listă goală.',
      solutie: solInceput,
      main: c`${buildInt}
${readX}
cap = insereaza_inceput(cap, x);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, 99) }, { input: inp(0, '', 99) }],
    }),
    fn({
      id: 't5', titlu: 'Variantă b): după al patrulea',
      enunt: 'Scrie funcția `insereaza_dupa_al4lea`, care inserează un element nou după al patrulea element al listei, **doar dacă acesta există și nu este ultimul**. Verificarea se face parcurgând lista, fără a cunoaște dinainte numărul de elemente. Funcția returnează `1` dacă a inserat și `0` altfel.',
      semnatura: 'int insereaza_dupa_al4lea(ELEM *cap, int x)', parametri: [CAP, X],
      returneaza: { tip: 'int', rol: '`1` dacă inserarea s-a făcut, altfel `0`' },
      indiciu: 'Avansezi cel mult 3 pași de la cap, oprindu-te dacă dai de `NULL`. Inserezi doar dacă ai ajuns la al patrulea element și `p->urm != NULL`.',
      solutie: solDupa4,
      main: c`${buildInt}
${readX}
int ok = insereaza_dupa_al4lea(cap, x);
printf("ok = %d\n", ok);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, 99) }, { input: inp(4, [1, 2, 3, 4], 99) }, { input: inp(5, [1, 2, 3, 4, 5], 99), ascuns: true }, { input: inp(2, [1, 2], 99), ascuns: true }],
    }),
    fn({
      id: 't6', titlu: 'Variantă c): după o valoare',
      enunt: 'Scrie funcția `insereaza_dupa_valoare`, care inserează un element nou cu valoarea `x` după primul element cu valoarea `v`, dacă acesta există. Returnează `1` dacă a inserat și `0` altfel.',
      semnatura: 'int insereaza_dupa_valoare(ELEM *cap, int v, int x)', parametri: [CAP, { nume: 'v', tip: 'int', rol: 'valoarea după care se inserează (în fișă, 14)' }, X],
      returneaza: { tip: 'int', rol: '`1` dacă inserarea s-a făcut, altfel `0`' },
      indiciu: 'Cauți elementul cu valoarea `v`; dacă îl găsești, inserezi după el, ca la punctul c).',
      solutie: solDupaVal,
      main: c`${buildInt}
int v, x;
scanf("%d%d", &v, &x);
int ok = insereaza_dupa_valoare(cap, v, x);
printf("ok = %d\n", ok);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, [14, 99]) }, { input: inp(...L4, [15, 99]) }, { input: inp(3, [1, 2, 14], [14, 99]), ascuns: true }],
    }),
    fn({
      id: 't7', titlu: 'Variantă d): înaintea unei valori', greu: true,
      enunt: 'Scrie funcția `insereaza_inainte_valoare`, care inserează un element nou cu valoarea `x` **înaintea** primului element cu valoarea `v`, dacă acesta există. Pune în `*ok` valoarea `1` dacă a inserat și `0` altfel, și returnează capul listei. Atenție la cazul în care elementul cu valoarea `v` este chiar primul: atunci se schimbă capul listei.',
      semnatura: 'ELEM *insereaza_inainte_valoare(ELEM *cap, int v, int x, int *ok)',
      parametri: [CAP, { nume: 'v', tip: 'int', rol: 'valoarea înaintea căreia se inserează (în fișă, 14)' }, X, { nume: 'ok', tip: 'int *', rol: 'adresa indicatorului de reușită' }],
      returneaza: { tip: 'ELEM *', rol: 'capul listei (se schimbă dacă inserarea se face înaintea primului element)' },
      indiciu: 'Tratezi separat cazul în care primul element are valoarea `v` (ca la varianta a). Altfel cauți elementul `p` al cărui **succesor** are valoarea `v` și inserezi după `p`.',
      solutie: solInainteVal,
      main: c`${buildInt}
int v, x, ok = -1;
scanf("%d%d", &v, &x);
cap = insereaza_inainte_valoare(cap, v, x, &ok);
printf("ok = %d\n", ok);
${printInt('rezultat')}
${freeInt}`,
      teste: [{ input: inp(...L4, [14, 99]) }, { input: inp(3, [14, 1, 2], [14, 99]) }, { input: inp(...L4, [15, 99]), ascuns: true }, { input: inp(0, '', [14, 99]), ascuns: true }],
    }),
    prog({
      foloseste: ['t1', 't2', 't3'],
      enunt: 'Citește `n`, cele `n` valori ale listei și valoarea `x` a elementului nou. Caută elementul cu valoarea 6; dacă există și nu e primul, elimină-l. Afișează `dupa stergere:` urmat de listă. Apoi inserează `x` pe poziția a treia și afișează `dupa inserare:` urmat de listă. La final eliberează memoria.',
      intrare: 'Pe prima linie `n` (`n ≥ 1`), pe a doua cele `n` valori, pe a treia `x`.', iesire: 'Liniile `dupa stergere: …` și `dupa inserare: …`.',
      indiciu: 'Condiția de ștergere: `g != NULL && g != cap`. Ambele funcții care pot schimba capul se apelează cu `cap = …`.',
      main: c`${buildInt}
${readX}
ELEM *g = cauta(cap, 6);
if (g != NULL && g != cap)
    cap = sterge_elem(cap, g);
${printInt('dupa stergere')}
cap = insereaza_pozitia3(cap, x);
${printInt('dupa inserare')}
${freeInt}`,
      teste: [{ input: inp(...L4, 99) }, { input: inp(4, [6, 1, 6, 2], 99) }, { input: inp(2, [5, 7], 99), ascuns: true }, { input: inp(1, [6], 99), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const antetStud = c`typedef struct student {
    char nume[21];
    int nr_matricol;
    int cod_materie[3];
    float medie_materie[3];
    struct student *urm;
} STUDENT;
`;
const readOne = 'scanf("%s%d", s->nume, &s->nr_matricol);\nfor (int j = 0; j < 3; j++)\n    scanf("%d%f", &s->cod_materie[j], &s->medie_materie[j]);';
const solCitSt = c`STUDENT *citeste_student(void)
{
    STUDENT *s = malloc(sizeof(STUDENT));
    if (s == NULL)
        exit(1);
    ${readOne.split('\n').join('\n    ')}
    s->urm = NULL;
    return s;
}
`;
const solMediaSt = c`double media_student(STUDENT *s)
{
    return (s->medie_materie[0] + s->medie_materie[1] + s->medie_materie[2]) / 3.0;
}
`;
const solMediaGr = c`double media_grupei(STUDENT *cap)
{
    double suma = 0;
    int n = 0;
    for (STUDENT *p = cap; p != NULL; p = p->urm) {
        suma += media_student(p);
        n++;
    }
    return n > 0 ? suma / n : 0;
}
`;
const solPremiant = c`STUDENT *premiant(STUDENT *cap)
{
    STUDENT *best = cap;
    for (STUDENT *p = cap; p != NULL; p = p->urm)
        if (media_student(p) > media_student(best))
            best = p;
    return best;
}
`;
const solMuta = c`STUDENT *adauga_ordonat(STUDENT *cap, STUDENT *nou)
{
    nou->urm = NULL;
    if (cap == NULL)
        return nou;
    STUDENT *p = cap;
    while (p->urm != NULL)
        p = p->urm;
    p->urm = nou;
    if (cap == nou)
        return cap;
    STUDENT *ant = cap;
    while (ant->urm != nou)
        ant = ant->urm;
    ant->urm = NULL;
    if (strcmp(nou->nume, cap->nume) < 0) {
        nou->urm = cap;
        return nou;
    }
    p = cap;
    while (p->urm != NULL && strcmp(p->urm->nume, nou->nume) < 0)
        p = p->urm;
    nou->urm = p->urm;
    p->urm = nou;
    return cap;
}
`;
const solAlTreilea = c`STUDENT *elimina_al_treilea(STUDENT *cap)
{
    if (cap == NULL || cap->urm == NULL || cap->urm->urm == NULL)
        return cap;
    STUDENT *t = cap->urm->urm;
    cap->urm->urm = t->urm;
    free(t);
    return cap;
}
`;
const buildSt = c`STUDENT *cap = NULL, *ult = NULL;
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    STUDENT *s = malloc(sizeof(STUDENT));
    ${readOne.split('\n').join('\n    ')}
    s->urm = NULL;
    if (cap == NULL)
        cap = s;
    else
        ult->urm = s;
    ult = s;
}`;
const freeSt = c`while (cap != NULL) {
    STUDENT *t = cap->urm;
    free(cap);
    cap = t;
}`;
const printNames = label => c`printf("${label}:");
for (STUDENT *p = cap; p != NULL; p = p->urm)
    printf(" %s", p->nume);
printf("\n");`;
const ST = [5,
  ['Barbu', 101, 1, 8.5, 2, 9, 3, 7.5],
  ['Gheorghe', 102, 1, 9.5, 2, 10, 3, 9],
  ['Leonte', 103, 1, 6, 2, 7.5, 3, 8],
  ['Popa', 104, 1, 10, 2, 9.5, 3, 9.5],
  ['Stan', 105, 1, 5, 2, 6, 3, 7]];
const NOU = ['Ionescu', 201, 1, 9, 2, 8, 3, 10];
const SCAP = { ...CAP, tip: 'STUDENT *' };
const l5 = prob({
  id: 'catalog-lista', titlu: 'Catalogul grupei, ca listă înlănțuită', sursa: 'Setul 9, problema 5',
  recomandat: true, antet: antetStud,
  enunt: 'Se creează o listă simplu înlănțuită cu informații despre studenți, ca într-un catalog: `char nume[21]`, `int nr_matricol`, `int cod_materie[3]`, `float medie_materie[3]`. Informațiile se introduc de la tastatură, în ordinea dată de numele studenților. Se cere:',
  cerinte: [
    'citirea unui student într-un element alocat dinamic;',
    'media generală a unui student (media celor 3 medii);',
    'media generală a grupei (punctul a din fișă);',
    'premiantul grupei (punctul b);',
    'adăugarea unui student transferat la sfârșit și mutarea lui la locul potrivit după nume (punctul c);',
    'eliminarea celui de-al treilea student (punctul d);',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea unui student',
      enunt: 'Scrie funcția `citeste_student`, care alocă dinamic un element, citește în el `nume nr_matricol` și apoi cele 3 perechi `cod_materie medie_materie`, pune `urm = NULL` și returnează adresa elementului.',
      semnatura: 'STUDENT *citeste_student(void)', parametri: [],
      returneaza: { tip: 'STUDENT *', rol: 'adresa studentului citit' },
      indiciu: 'Prin pointer câmpurile se accesează cu `->`: `scanf("%d%f", &s->cod_materie[j], &s->medie_materie[j]);`.',
      solutie: solCitSt,
      main: c`STUDENT *s = citeste_student();
printf("%s %d", s->nume, s->nr_matricol);
for (int j = 0; j < 3; j++)
    printf(" [%d: %.2f]", s->cod_materie[j], s->medie_materie[j]);
printf(" %s\n", s->urm == NULL ? "NULL" : "?");
free(s);`,
      teste: [{ input: inp(NOU) }, { input: inp(ST[1]) }],
    }),
    fn({
      id: 't2', titlu: 'Media unui student',
      enunt: 'Scrie funcția `media_student`, care returnează media celor trei medii ale studentului de la adresa `s`.',
      semnatura: 'double media_student(STUDENT *s)', parametri: [{ nume: 's', tip: 'STUDENT *', rol: 'adresa studentului' }],
      returneaza: { tip: 'double', rol: 'media generală a studentului' },
      indiciu: '`(s->medie_materie[0] + s->medie_materie[1] + s->medie_materie[2]) / 3.0`.',
      solutie: solMediaSt,
      main: c`${buildSt}
for (STUDENT *p = cap; p != NULL; p = p->urm)
    printf("%s %.2f\n", p->nume, media_student(p));
${freeSt}`,
      teste: [{ input: inp(...ST) }, { input: inp(1, NOU) }],
    }),
    fn({
      id: 't3', titlu: 'Media grupei',
      enunt: 'Scrie funcția `media_grupei`, care parcurge lista și returnează media mediilor generale ale tuturor studenților (0 pentru o listă goală).\n\nFuncția `media_student` de la punctul b) e deja în editor.',
      semnatura: 'double media_grupei(STUDENT *cap)', parametri: [SCAP],
      returneaza: { tip: 'double', rol: 'media generală a grupei' },
      indiciu: 'O parcurgere în care aduni `media_student(p)` și numeri studenții.',
      cod_initial: '{{cod:t2}}\n\ndouble media_grupei(STUDENT *cap)\n{\n    \n}\n',
      solutie: solMediaSt + '\n' + solMediaGr,
      main: c`${buildSt}
printf("%.2f\n", media_grupei(cap));
${freeSt}`,
      teste: [{ input: inp(...ST) }, { input: inp(1, NOU) }, { input: inp(0), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Premiantul',
      enunt: 'Scrie funcția `premiant`, care returnează adresa studentului cu cea mai mare medie generală (primul, la egalitate).\n\nCodul de la punctele b) și c) e deja în editor.',
      semnatura: 'STUDENT *premiant(STUDENT *cap)', parametri: [{ ...SCAP, rol: 'capul listei (nevidă)' }],
      returneaza: { tip: 'STUDENT *', rol: 'adresa premiantului' },
      indiciu: 'Ții minte adresa celui mai bun student găsit până acum și o schimbi doar la o medie strict mai mare.',
      cod_initial: '{{cod:t3}}\n\nSTUDENT *premiant(STUDENT *cap)\n{\n    \n}\n',
      solutie: solMediaSt + '\n' + solMediaGr + '\n' + solPremiant,
      main: c`${buildSt}
STUDENT *p = premiant(cap);
printf("%s %d\n", p->nume, p->nr_matricol);
${freeSt}`,
      teste: [{ input: inp(...ST) }, { input: inp(1, NOU) }],
    }),
    fn({
      id: 't5', titlu: 'Studentul transferat', greu: true,
      enunt: 'Lista e ordonată alfabetic după nume. Scrie funcția `adauga_ordonat`, care adaugă studentul `nou` **la sfârșitul** listei (catalogul provizoriu), apoi îl **mută** pe poziția potrivită în raport cu numele (catalogul final; de exemplu, Ionescu ajunge între Gheorghe și Leonte). Funcția returnează capul listei.',
      semnatura: 'STUDENT *adauga_ordonat(STUDENT *cap, STUDENT *nou)',
      parametri: [SCAP, { nume: 'nou', tip: 'STUDENT *', rol: 'adresa studentului transferat (alocat dinamic)' }],
      returneaza: { tip: 'STUDENT *', rol: 'capul listei (se schimbă dacă noul student ajunge primul)' },
      indiciu: 'După adăugarea la sfârșit, îl scoți de acolo (elementul dinaintea lui primește `urm = NULL`) și îl reinserezi: înaintea capului, dacă numele lui e mai mic decât al primului; altfel după ultimul element `p` cu `strcmp(p->urm->nume, nou->nume) < 0`.',
      solutie: solMuta,
      main: c`${buildSt}
STUDENT *s = malloc(sizeof(STUDENT));
${readOne}
cap = adauga_ordonat(cap, s);
${printNames('catalog')}
${freeSt}`,
      teste: [{ input: inp(...ST, NOU) }, { input: inp(...ST, ['Albu', 300, 1, 5, 2, 5, 3, 5]) }, { input: inp(...ST, ['Zamfir', 301, 1, 5, 2, 5, 3, 5]), ascuns: true }, { input: inp(0, NOU), ascuns: true }],
    }),
    fn({
      id: 't6', titlu: 'Al treilea student pleacă',
      enunt: 'Scrie funcția `elimina_al_treilea`, care elimină din listă al treilea student (dacă există), eliberându-i memoria, și returnează capul listei.',
      semnatura: 'STUDENT *elimina_al_treilea(STUDENT *cap)', parametri: [SCAP],
      returneaza: { tip: 'STUDENT *', rol: 'capul listei (neschimbat)' },
      indiciu: 'Al treilea element este `cap->urm->urm`; verifică întâi că primele trei elemente există. Al doilea trebuie să ajungă să arate spre al patrulea.',
      solutie: solAlTreilea,
      main: c`${buildSt}
cap = elimina_al_treilea(cap);
${printNames('ramas')}
${freeSt}`,
      teste: [{ input: inp(...ST) }, { input: inp(2, ST[1], ST[2]) }, { input: inp(3, ST[1], ST[2], ST[3]), ascuns: true }],
    }),
    prog({
      foloseste: ['t1', 't4', 't5', 't6'],
      enunt: 'Citește `n` și cei `n` studenți (în ordinea numelor), apoi studentul transferat. Afișează:\n\n- `media grupei: M` (2 zecimale);\n- `premiant: Nume (nr_matricol)`;\n- după adăugarea și mutarea studentului transferat, linia `catalog:` urmată de numele tuturor studenților;\n- după plecarea celui de-al treilea student, linia `primii 4:` urmată de numele primilor (cel mult) 4 studenți.',
      intrare: 'Pe prima linie `n` (`n ≥ 1`), apoi `n` linii `nume nr_matricol cod1 medie1 cod2 medie2 cod3 medie3`, apoi o linie de același fel pentru studentul transferat.',
      iesire: 'Cele patru linii.',
      indiciu: 'Codul de la d) include deja `media_student` și `media_grupei`. Citirea fiecărui student se face cu funcția de la a); construiești lista ținând minte și ultimul element.',
      main: c`STUDENT *cap = NULL, *ult = NULL;
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    STUDENT *s = citeste_student();
    if (cap == NULL)
        cap = s;
    else
        ult->urm = s;
    ult = s;
}
printf("media grupei: %.2f\n", media_grupei(cap));
STUDENT *p = premiant(cap);
printf("premiant: %s (%d)\n", p->nume, p->nr_matricol);
cap = adauga_ordonat(cap, citeste_student());
${printNames('catalog')}
cap = elimina_al_treilea(cap);
printf("primii 4:");
int k = 0;
for (STUDENT *q = cap; q != NULL && k < 4; q = q->urm, k++)
    printf(" %s", q->nume);
printf("\n");
${freeSt}`,
      teste: [{ input: inp(...ST, NOU) }, { input: inp(2, ST[2], ST[4], ['Albu', 300, 1, 10, 2, 10, 3, 10]) }, { input: inp(3, ST[0], ST[1], ST[3], ['Zamfir', 301, 1, 5, 2, 5, 3, 5]), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const antetMag = c`typedef struct produs {
    int id;
    int cant;          // stocul din magazin
    float pret;
    struct produs *urm;
} PRODUS;

typedef struct articol {
    int id;            // produsul din coș
    int cant;          // câte bucăți sunt în coș
    struct articol *urm;
} ARTICOL;
`;
const solCautaProd = c`PRODUS *cauta_produs(PRODUS *mag, int id)
{
    for (PRODUS *p = mag; p != NULL; p = p->urm)
        if (p->id == id)
            return p;
    return NULL;
}
`;
const solCautaArt = c`ARTICOL *cauta_articol(ARTICOL *cos, int id)
{
    for (ARTICOL *a = cos; a != NULL; a = a->urm)
        if (a->id == id)
            return a;
    return NULL;
}
`;
const solAdaugaCos = c`ARTICOL *adauga_in_cos(ARTICOL *cos, PRODUS *mag, int id, int cant)
{
    PRODUS *p = cauta_produs(mag, id);
    if (p == NULL || p->cant == 0 || cant <= 0)
        return cos;
    if (cant > p->cant)
        cant = p->cant;
    p->cant -= cant;
    ARTICOL *a = cauta_articol(cos, id);
    if (a != NULL) {
        a->cant += cant;
        return cos;
    }
    a = malloc(sizeof(ARTICOL));
    if (a == NULL)
        exit(1);
    a->id = id;
    a->cant = cant;
    a->urm = NULL;
    if (cos == NULL)
        return a;
    ARTICOL *u = cos;
    while (u->urm != NULL)
        u = u->urm;
    u->urm = a;
    return cos;
}
`;
const solEliminaCos = c`ARTICOL *elimina_din_cos(ARTICOL *cos, PRODUS *mag, int id)
{
    ARTICOL *a = cauta_articol(cos, id);
    if (a == NULL)
        return cos;
    cauta_produs(mag, id)->cant += a->cant;
    if (a == cos) {
        cos = cos->urm;
    } else {
        ARTICOL *p = cos;
        while (p->urm != a)
            p = p->urm;
        p->urm = a->urm;
    }
    free(a);
    return cos;
}
`;
const solModifica = c`void modifica_cantitate(ARTICOL *cos, PRODUS *mag, int id, int cant)
{
    ARTICOL *a = cauta_articol(cos, id);
    if (a == NULL || cant <= 0)
        return;
    PRODUS *p = cauta_produs(mag, id);
    p->cant += a->cant;
    if (cant > p->cant)
        cant = p->cant;
    p->cant -= cant;
    a->cant = cant;
}
`;
const solTotal = c`double total_cos(ARTICOL *cos, PRODUS *mag)
{
    double t = 0;
    for (ARTICOL *a = cos; a != NULL; a = a->urm)
        t += a->cant * cauta_produs(mag, a->id)->pret;
    return t;
}
`;
const H = solCautaProd + '\n' + solCautaArt;
const buildMag = c`PRODUS *mag = NULL, *ult = NULL;
int m;
scanf("%d", &m);
for (int i = 0; i < m; i++) {
    PRODUS *p = malloc(sizeof(PRODUS));
    scanf("%d%d%f", &p->id, &p->cant, &p->pret);
    p->urm = NULL;
    if (mag == NULL)
        mag = p;
    else
        ult->urm = p;
    ult = p;
}`;
const printStoc = c`printf("stoc:");
for (PRODUS *p = mag; p != NULL; p = p->urm)
    printf(" %d:%d", p->id, p->cant);
printf("\n");`;
const printCos = c`printf("cos:");
for (ARTICOL *a = cos; a != NULL; a = a->urm)
    printf(" %d:%d", a->id, a->cant);
printf("\n");`;
const MAG = [3, [1, 10, 2.5], [2, 3, 12], [3, 0, 7.25]];
const MAGP = { nume: 'mag', tip: 'PRODUS *', rol: 'lista de produse din magazin' };
const COSP = { nume: 'cos', tip: 'ARTICOL *', rol: 'lista coșului (`NULL` dacă e gol)' };
const ID = { nume: 'id', tip: 'int', rol: 'codul produsului' };
const runCmds = c`ARTICOL *cos = NULL;
int k, id, cant;
char cmd[11];
scanf("%d", &k);
for (int i = 0; i < k; i++) {
    scanf("%s%d", cmd, &id);
    if (strcmp(cmd, "adauga") == 0) {
        scanf("%d", &cant);
        cos = adauga_in_cos(cos, mag, id, cant);
    } else if (strcmp(cmd, "elimina") == 0) {
        cos = elimina_din_cos(cos, mag, id);
    } else if (strcmp(cmd, "modifica") == 0) {
        scanf("%d", &cant);
        modifica_cantitate(cos, mag, id, cant);
    }
}`;
const l6 = prob({
  id: 'magazin-si-cos', titlu: 'Magazinul și coșul de cumpărături', sursa: 'Setul 9, problema 6',
  recomandat: false, greu: true, antet: antetMag,
  enunt: 'Se creează o listă simplu înlănțuită pentru evidența unor produse (`id`, cantitate în stoc, preț). Pe baza ei se implementează un coș de cumpărături, tot ca listă simplu înlănțuită. Utilizatorul poate adăuga și elimina produse în/din coș și poate modifica cantitățile. Se determină costul total al coșului. Cele două liste sunt corelate: prețul unui produs din coș se ia din lista de produse, iar dacă utilizatorul vrea 5 bucăți dintr-un produs și pe stoc sunt doar 3, se cumpără doar 3 (stocul nu poate deveni negativ).',
  cerinte: [
    'căutarea unui produs în magazin și a unui articol în coș;',
    'adăugarea în coș, în limita stocului;',
    'eliminarea unui produs din coș, cu returnarea lui în stoc;',
    'modificarea cantității unui produs din coș;',
    'costul total al coșului;',
    'programul complet, condus prin comenzi.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Căutările',
      enunt: 'Scrie funcția `cauta_produs`, care returnează adresa produsului cu codul `id` din lista magazinului, sau `NULL`. În editor scrie, la fel, și `cauta_articol` (aceeași căutare, în lista coșului): o vei folosi la punctele următoare.',
      semnatura: 'PRODUS *cauta_produs(PRODUS *mag, int id)', parametri: [MAGP, ID],
      returneaza: { tip: 'PRODUS *', rol: 'adresa produsului sau `NULL`' },
      indiciu: 'Parcurgere secvențială. `cauta_articol(ARTICOL *cos, int id)` are exact aceeași formă, cu tipul `ARTICOL`.',
      cod_initial: 'PRODUS *cauta_produs(PRODUS *mag, int id)\n{\n    \n}\n\nARTICOL *cauta_articol(ARTICOL *cos, int id)\n{\n    \n}\n',
      solutie: H,
      main: c`${buildMag}
int id;
scanf("%d", &id);
PRODUS *p = cauta_produs(mag, id);
if (p == NULL)
    printf("NULL\n");
else
    printf("%d %d %.2f\n", p->id, p->cant, p->pret);
ARTICOL a = {id, 1, NULL};
printf("articol: %s\n", cauta_articol(&a, id) == &a ? "gasit" : "?");`,
      teste: [{ input: inp(...MAG, 2) }, { input: inp(...MAG, 9) }],
    }),
    fn({
      id: 't2', titlu: 'Adăugarea în coș',
      enunt: 'Scrie funcția `adauga_in_cos`, care pune în coș `cant` bucăți din produsul `id`, **în limita stocului**: se iau cel mult câte bucăți sunt pe stoc, iar stocul scade cu numărul de bucăți luate. Dacă produsul e deja în coș, i se mărește cantitatea; altfel se adaugă un articol nou **la sfârșitul** coșului. Dacă produsul nu există sau are stocul 0, nu se întâmplă nimic. Funcția returnează capul coșului.\n\nFuncțiile de căutare de la punctul a) sunt deja în editor.',
      semnatura: 'ARTICOL *adauga_in_cos(ARTICOL *cos, PRODUS *mag, int id, int cant)', parametri: [COSP, MAGP, ID, { nume: 'cant', tip: 'int', rol: 'câte bucăți se cer' }],
      returneaza: { tip: 'ARTICOL *', rol: 'capul coșului' },
      indiciu: 'Întâi limitezi `cant` la `p->cant` și scazi din stoc; abia apoi cauți articolul în coș sau creezi unul nou.',
      cod_initial: '{{cod:t1}}\n\nARTICOL *adauga_in_cos(ARTICOL *cos, PRODUS *mag, int id, int cant)\n{\n    \n}\n',
      solutie: H + '\n' + solAdaugaCos,
      main: c`${buildMag}
ARTICOL *cos = NULL;
int k, id, cant;
scanf("%d", &k);
for (int i = 0; i < k; i++) {
    scanf("%d%d", &id, &cant);
    cos = adauga_in_cos(cos, mag, id, cant);
}
${printCos}
${printStoc}`,
      teste: [{ input: inp(...MAG, 3, [1, 4], [2, 5], [1, 2]) }, { input: inp(...MAG, 2, [3, 1], [9, 1]) }, { input: inp(...MAG, 2, [2, 1], [2, 10]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Eliminarea din coș',
      enunt: 'Scrie funcția `elimina_din_cos`, care scoate din coș articolul cu codul `id` (dacă există), pune bucățile lui înapoi în stocul magazinului, îi eliberează memoria și returnează capul coșului.\n\nCodul de la punctele a) și b) e deja în editor.',
      semnatura: 'ARTICOL *elimina_din_cos(ARTICOL *cos, PRODUS *mag, int id)', parametri: [COSP, MAGP, ID],
      returneaza: { tip: 'ARTICOL *', rol: 'capul coșului (se schimbă dacă se elimină primul articol)' },
      indiciu: 'Ca ștergerea unui element dat prin adresă: dacă e primul, se mută capul; altfel cauți elementul dinaintea lui.',
      cod_initial: '{{cod:t2}}\n\nARTICOL *elimina_din_cos(ARTICOL *cos, PRODUS *mag, int id)\n{\n    \n}\n',
      solutie: H + '\n' + solAdaugaCos + '\n' + solEliminaCos,
      main: c`${buildMag}
ARTICOL *cos = NULL;
cos = adauga_in_cos(cos, mag, 1, 4);
cos = adauga_in_cos(cos, mag, 2, 2);
int id;
scanf("%d", &id);
cos = elimina_din_cos(cos, mag, id);
${printCos}
${printStoc}`,
      teste: [{ input: inp(...MAG, 1) }, { input: inp(...MAG, 2) }, { input: inp(...MAG, 3), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Modificarea cantității',
      enunt: 'Scrie funcția `modifica_cantitate`, care schimbă în `cant` numărul de bucăți ale articolului `id` din coș (dacă există și `cant ≥ 1`). Bucățile vechi se întorc întâi în stoc, apoi se iau din stoc cele noi, în limita stocului.\n\nCodul de la punctele a)–c) e deja în editor.',
      semnatura: 'void modifica_cantitate(ARTICOL *cos, PRODUS *mag, int id, int cant)', parametri: [COSP, MAGP, ID, { nume: 'cant', tip: 'int', rol: 'noua cantitate dorită' }],
      returneaza: { tip: 'void', rol: 'Funcția modifică coșul și stocul.' },
      indiciu: '`p->cant += a->cant;` (returnezi tot în stoc), apoi limitezi `cant` la `p->cant`, `p->cant -= cant; a->cant = cant;`.',
      cod_initial: '{{cod:t3}}\n\nvoid modifica_cantitate(ARTICOL *cos, PRODUS *mag, int id, int cant)\n{\n    \n}\n',
      solutie: H + '\n' + solAdaugaCos + '\n' + solEliminaCos + '\n' + solModifica,
      main: c`${buildMag}
PRODUS *p1 = cauta_produs(mag, 1);
p1->cant -= 4;
ARTICOL a = {1, 4, NULL};
int id, cant;
scanf("%d%d", &id, &cant);
modifica_cantitate(&a, mag, id, cant);
printf("cos: %d:%d\n", a.id, a.cant);
${printStoc}`,
      teste: [{ input: inp(...MAG, [1, 2]) }, { input: inp(...MAG, [1, 50]) }, { input: inp(...MAG, [2, 1]), ascuns: true }],
    }),
    fn({
      id: 't5', titlu: 'Costul total',
      enunt: 'Scrie funcția `total_cos`, care returnează costul total al coșului: suma, pentru fiecare articol, dintre numărul de bucăți și prețul produsului, luat din lista magazinului.\n\nCodul de la punctele a)–d) e deja în editor.',
      semnatura: 'double total_cos(ARTICOL *cos, PRODUS *mag)', parametri: [COSP, MAGP],
      returneaza: { tip: 'double', rol: 'costul total' },
      indiciu: 'Prețul articolului `a` este `cauta_produs(mag, a->id)->pret`.',
      cod_initial: '{{cod:t4}}\n\ndouble total_cos(ARTICOL *cos, PRODUS *mag)\n{\n    \n}\n',
      solutie: H + '\n' + solAdaugaCos + '\n' + solEliminaCos + '\n' + solModifica + '\n' + solTotal,
      main: c`${buildMag}
ARTICOL a2 = {2, 2, NULL}, a1 = {1, 3, &a2};
printf("%.2f\n", total_cos(&a1, mag));
printf("%.2f\n", total_cos(NULL, mag));`,
      teste: [{ input: inp(...MAG) }, { input: inp(2, [1, 5, 1.5], [2, 5, 10]) }],
    }),
    prog({
      foloseste: ['t5'],
      enunt: 'Citește produsele magazinului, apoi `k` comenzi, câte una pe linie:\n\n- `adauga id cant`: pune în coș, în limita stocului;\n- `elimina id`: scoate produsul din coș;\n- `modifica id cant`: schimbă cantitatea din coș.\n\nLa final afișează `cos:` urmat de articolele coșului, în forma ` id:cant`, apoi `stoc:` urmat de produsele magazinului, în aceeași formă, apoi `total: T` (cu 2 zecimale).',
      intrare: 'Pe prima linie `m`, apoi `m` linii `id cant pret`; apoi `k` și cele `k` comenzi.', iesire: 'Liniile `cos: …`, `stoc: …`, `total: …`.',
      indiciu: 'Codul de la e) conține deja toate funcțiile. Comanda o citești ca șir și o compari cu `strcmp`.',
      main: c`${buildMag}
${runCmds}
${printCos}
${printStoc}
printf("total: %.2f\n", total_cos(cos, mag));`,
      teste: [
        { input: inp(...MAG, 5, ['adauga', 1, 4], ['adauga', 2, 5], ['modifica', 1, 6], ['adauga', 3, 1], ['elimina', 2]) },
        { input: inp(...MAG, 2, ['adauga', 2, 2], ['adauga', 2, 2]) },
        { input: inp(...MAG, 4, ['adauga', 1, 20], ['modifica', 1, 3], ['elimina', 1], ['adauga', 2, 1]), ascuns: true },
      ],
    }),
  ],
});

export default {
  id: 'liste',
  titlu: 'Pointeri și structuri. Liste înlănțuite',
  sursa: 'Setul 9 de laborator',
  recapitulare,
  probleme: [l1, l2, l3, l4, l5, l6],
};
