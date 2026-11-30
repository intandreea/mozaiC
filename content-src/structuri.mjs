// Capitolul „Tipul structură” — Setul 8 de laborator (toate problemele).
// Recomandate în fișă: 2, 5, 7 și 8. Structurile fiecărei probleme sunt în `antet` (declarații comune).
import { c, fn, prog, prob, inp, indent } from './helpers.mjs';

const recapitulare = `
### Definirea unui tip structură

~~~c
struct timp {
    int ora;
    int minut;
    int secunda;
};                              // atenție la ; de la final

struct timp t1, t2;             // două variabile de tipul struct timp
struct timp start = {9, 30, 0}; // inițializare, în ordinea câmpurilor
~~~

### Accesul la câmpuri

~~~c
t1.ora = 10;                    // variabilă structură: operatorul .
scanf("%d", &t1.minut);         // & se aplică întregii expresii t1.minut

struct timp *p = &t1;
p->secunda = 5;                 // pointer la structură: ->  (la fel ca (*p).secunda)
~~~

### Structuri și funcții

- O structură **se poate** atribui (\`t2 = t1;\` copiază toate câmpurile), transmite ca parametru și returna dintr-o funcție. Nu se poate compara cu \`==\`: compari câmp cu câmp.
- Transmisă prin valoare, funcția primește o **copie**. Ca s-o modifice, primește un pointer: \`void citeste(struct timp *t)\`, apelată cu \`citeste(&t1)\`, iar în funcție \`scanf("%d", &t->ora);\`.

~~~c
struct timp aduna(struct timp a, struct timp b)
{
    struct timp r;
    ...
    return r;
}
~~~

### Tablouri de structuri și structuri ierarhizate

~~~c
struct student v[30];           // v[i].nume, v[i].nota1 ...
struct data {
    int zi, luna, an;
    struct timp moment;         // o structură în altă structură: d.moment.ora
};
~~~

- Când sortezi un tablou de structuri, interschimbi **structuri întregi**: \`struct student aux = v[i]; v[i] = v[j]; v[j] = aux;\`
- Câmpurile șir de caractere se compară cu \`strcmp\` și se copiază cu \`strcpy\`.
`;

// ================================================================ 1
const antetComplex = c`struct nr_complex {
    int real;
    int imaginar;
};
`;
const solSumaC = c`struct nr_complex suma(struct nr_complex a, struct nr_complex b)
{
    struct nr_complex r;
    r.real = a.real + b.real;
    r.imaginar = a.imaginar + b.imaginar;
    return r;
}
`;
const solDifC = c`struct nr_complex diferenta(struct nr_complex a, struct nr_complex b)
{
    struct nr_complex r;
    r.real = a.real - b.real;
    r.imaginar = a.imaginar - b.imaginar;
    return r;
}
`;
const solAfisC = c`void afiseaza(struct nr_complex z)
{
    if (z.imaginar >= 0)
        printf("%d+%di\n", z.real, z.imaginar);
    else
        printf("%d-%di\n", z.real, -z.imaginar);
}
`;
const readC = c`struct nr_complex x, y;
scanf("%d%d%d%d", &x.real, &x.imaginar, &y.real, &y.imaginar);`;
const Cx = [{ nume: 'a', tip: 'struct nr_complex', rol: 'primul număr' }, { nume: 'b', tip: 'struct nr_complex', rol: 'al doilea număr' }];
const p1 = prob({
  id: 'numere-complexe',
  titlu: 'Numere complexe',
  sursa: 'Setul 8, problema 1',
  recomandat: false,
  antet: antetComplex,
  enunt: 'Se definește tipul structură `nr_complex`, cu două câmpuri de tip `int`, `real` și `imaginar`. Pentru două numere complexe se cer funcții care calculează și returnează, tot ca `struct nr_complex`:',
  cerinte: ['suma celor două numere;', 'diferența celor două numere;', 'afișarea unui număr complex în forma `a+bi`;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Suma',
      enunt: 'Scrie funcția `suma`, care returnează suma numerelor complexe `a` și `b`: partea reală e suma părților reale, iar cea imaginară, suma părților imaginare.',
      semnatura: 'struct nr_complex suma(struct nr_complex a, struct nr_complex b)',
      parametri: Cx,
      returneaza: { tip: 'struct nr_complex', rol: 'numărul complex `a + b`' },
      indiciu: 'Declari o variabilă locală `struct nr_complex r;`, îi completezi câmpurile și o returnezi cu `return r;`.',
      solutie: solSumaC,
      main: c`${readC}
struct nr_complex r = suma(x, y);
printf("real = %d, imaginar = %d\n", r.real, r.imaginar);`,
      teste: [{ input: inp([1, 2, 3, 4]) }, { input: inp([5, -1, -5, 1]) }, { input: inp([0, 0, -7, 9]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Diferența',
      enunt: 'Scrie funcția `diferenta`, care returnează `a - b`.',
      semnatura: 'struct nr_complex diferenta(struct nr_complex a, struct nr_complex b)',
      parametri: Cx,
      returneaza: { tip: 'struct nr_complex', rol: 'numărul complex `a - b`' },
      indiciu: 'Ca la punctul a), cu scăderi.',
      solutie: solDifC,
      main: c`${readC}
struct nr_complex r = diferenta(x, y);
printf("real = %d, imaginar = %d\n", r.real, r.imaginar);`,
      teste: [{ input: inp([1, 2, 3, 4]) }, { input: inp([5, -1, -5, 1]) }, { input: inp([0, 0, -7, 9]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Afișarea',
      enunt: 'Scrie funcția `afiseaza`, care afișează numărul `z` în forma `a+bi` sau `a-bi` (de exemplu `3+4i`, `3-2i`, `0+0i`), urmată de `\\n`.',
      semnatura: 'void afiseaza(struct nr_complex z)',
      parametri: [{ nume: 'z', tip: 'struct nr_complex', rol: 'numărul afișat' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează numărul.' },
      indiciu: 'Dacă partea imaginară e negativă, afișezi semnul `-` și valoarea ei absolută; altfel semnul `+`.',
      solutie: solAfisC,
      main: c`struct nr_complex z;
scanf("%d%d", &z.real, &z.imaginar);
afiseaza(z);`,
      teste: [{ input: inp([3, 4]) }, { input: inp([3, -2]) }, { input: inp([0, 0]), ascuns: true }, { input: inp([-5, -5]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește două numere complexe și afișează `suma:` urmat de suma lor, apoi `diferenta:` urmat de diferența lor (primul minus al doilea), în forma de la punctul c).',
      intrare: 'Pe prima linie partea reală și cea imaginară a primului număr; pe a doua, ale celui de-al doilea.',
      iesire: 'Liniile `suma: …` și `diferenta: …`.',
      indiciu: 'Structura e definită în codul inițial. Afișezi eticheta cu `printf("suma: ");` și apoi apelezi `afiseaza(suma(x, y));`.',
      main: c`${readC}
printf("suma: ");
afiseaza(suma(x, y));
printf("diferenta: ");
afiseaza(diferenta(x, y));`,
      teste: [{ input: inp([1, 2], [3, 4]) }, { input: inp([5, -1], [-5, 1]) }, { input: inp([0, 3], [0, 3]), ascuns: true }],
    }),
  ],
});

// ================================================================ 2
const antetTimp = c`struct timp {
    int ora;
    int minut;
    int secunda;
};
`;
const solAduna = c`struct timp aduna(struct timp a, struct timp b)
{
    struct timp r;
    int total = (a.ora + b.ora) * 3600 + (a.minut + b.minut) * 60 + a.secunda + b.secunda;
    r.secunda = total % 60;
    r.minut = total / 60 % 60;
    r.ora = total / 3600 % 24;
    return r;
}
`;
const solAfisT = c`void afiseaza_timp(struct timp t)
{
    printf("%02d:%02d:%02d\n", t.ora, t.minut, t.secunda);
}
`;
const readT = c`struct timp x, y;
scanf("%d%d%d", &x.ora, &x.minut, &x.secunda);
scanf("%d%d%d", &y.ora, &y.minut, &y.secunda);`;
const p2 = prob({
  id: 'suma-momente-timp',
  titlu: 'Suma a două momente de timp',
  sursa: 'Setul 8, problema 2',
  recomandat: true,
  antet: antetTimp,
  enunt: 'Se definește tipul structură `timp`, cu câmpurile `ora`, `minut`, `secunda`. Pentru două momente ale zilei, citite de la tastatură, se cere suma lor, corectă din punct de vedere practic: secundele și minutele sub 60, iar ora trecută de miezul nopții începe de la 0.',
  cerinte: ['funcția care adună două momente de timp;', 'funcția care afișează un moment în forma `HH:MM:SS`;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția aduna',
      enunt: 'Scrie funcția `aduna`, care returnează suma momentelor `a` și `b`, cu `0 ≤ secunda < 60`, `0 ≤ minut < 60` și `0 ≤ ora < 24` (dacă se trece de miezul nopții, se continuă de la ora 0).',
      semnatura: 'struct timp aduna(struct timp a, struct timp b)',
      parametri: [{ nume: 'a', tip: 'struct timp', rol: 'primul moment (valori corecte)' }, { nume: 'b', tip: 'struct timp', rol: 'al doilea moment (valori corecte)' }],
      returneaza: { tip: 'struct timp', rol: 'suma, cu câmpurile aduse în intervalele corecte' },
      indiciu: 'Cel mai simplu: transformi totul în secunde, `total = ore * 3600 + minute * 60 + secunde`, apoi extragi: `secunda = total % 60`, `minut = total / 60 % 60`, `ora = total / 3600 % 24`.',
      solutie: solAduna,
      main: c`${readT}
struct timp r = aduna(x, y);
printf("%d %d %d\n", r.ora, r.minut, r.secunda);`,
      teste: [
        { input: inp([1, 20, 30], [2, 50, 45]) },
        { input: inp([23, 59, 59], [0, 0, 1]) },
        { input: inp([0, 0, 0], [0, 0, 0]), ascuns: true },
        { input: inp([15, 45, 50], [12, 30, 20]), ascuns: true },
      ],
    }),
    fn({
      id: 't2', titlu: 'Afișarea HH:MM:SS',
      enunt: 'Scrie funcția `afiseaza_timp`, care afișează momentul `t` în forma `HH:MM:SS`, fiecare valoare pe exact două cifre (de exemplu `09:05:00`), urmată de `\\n`.',
      semnatura: 'void afiseaza_timp(struct timp t)',
      parametri: [{ nume: 't', tip: 'struct timp', rol: 'momentul afișat' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează momentul.' },
      indiciu: 'Formatul `%02d` afișează un număr pe 2 poziții, completând cu 0 în față.',
      solutie: solAfisT,
      main: c`struct timp t;
scanf("%d%d%d", &t.ora, &t.minut, &t.secunda);
afiseaza_timp(t);`,
      teste: [{ input: inp([9, 5, 0]) }, { input: inp([23, 59, 59]) }, { input: inp([0, 0, 7]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește cele două momente de timp și afișează `suma:` urmat de un spațiu și de suma lor, în forma `HH:MM:SS`.',
      intrare: 'Două linii, fiecare cu `ora minut secunda`.',
      iesire: 'Linia `suma: HH:MM:SS`.',
      indiciu: 'Citirea unui câmp: `scanf("%d", &x.ora);`. Apoi `afiseaza_timp(aduna(x, y));`.',
      main: c`${readT}
printf("suma: ");
afiseaza_timp(aduna(x, y));`,
      teste: [
        { input: inp([1, 20, 30], [2, 50, 45]) },
        { input: inp([23, 0, 0], [2, 0, 0]) },
        { input: inp([10, 59, 59], [0, 0, 1]), ascuns: true },
        { input: inp([12, 0, 0], [12, 0, 0]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 3
const antetInfo = c`struct informatie {
    char firma[21];
    char produs[21];
    int cantitate;
};
`;
const solCitInfo = c`void citeste(struct informatie v[], int n)
{
    for (int i = 0; i < n; i++)
        scanf("%s%s%d", v[i].firma, v[i].produs, &v[i].cantitate);
}
`;
const solFirmaMax = c`int firma_max(struct informatie v[], int n, char *produs)
{
    int k = -1;
    for (int i = 0; i < n; i++)
        if (strcmp(v[i].produs, produs) == 0 && (k == -1 || v[i].cantitate > v[k].cantitate))
            k = i;
    return k;
}
`;
const solTotal = c`int total(struct informatie v[], int n, char *produs)
{
    int s = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(v[i].produs, produs) == 0)
            s += v[i].cantitate;
    return s;
}
`;
const readInfo = c`struct informatie v[10];
int n;
char produs[21];
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s%s%d", v[i].firma, v[i].produs, &v[i].cantitate);
scanf("%s", produs);`;
const INFO = [6, ['Alfa', 'paine', 200], ['Beta', 'lapte', 50], ['Alfa', 'lapte', 70], ['Gama', 'paine', 350], ['Beta', 'paine', 120], ['Gama', 'unt', 15]];
const VI = [{ nume: 'v', tip: 'struct informatie v[]', rol: 'tabloul de înregistrări' }, { nume: 'n', tip: 'int', rol: 'numărul de înregistrări' }];
const p3 = prob({
  id: 'evidenta-productie',
  titlu: 'Evidența producției',
  sursa: 'Setul 8, problema 3',
  recomandat: false,
  antet: antetInfo,
  enunt: 'Tipul structură `informatie` are câmpurile `firma`, `produs` și `cantitate` (cantitatea dintr-un produs realizată de o firmă). Un tablou cu astfel de elemente se completează de la tastatură. O firmă poate apărea de mai multe ori, cu produse diferite, iar același produs poate fi realizat de mai multe firme. Se cere:',
  cerinte: [
    'funcția care citește tabloul;',
    'firma care realizează cea mai mare cantitate dintr-un produs dat;',
    'cantitatea totală dintr-un produs dat, de la toate firmele;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea tabloului',
      enunt: 'Scrie funcția `citeste`, care citește `n` înregistrări, fiecare în forma `firma produs cantitate`.',
      semnatura: 'void citeste(struct informatie v[], int n)',
      parametri: VI,
      returneaza: { tip: 'void', rol: 'Înregistrările ajung în tablou.' },
      indiciu: 'Câmpurile șir sunt vectori de `char`, deci nu primesc `&`: `scanf("%s%s%d", v[i].firma, v[i].produs, &v[i].cantitate);`.',
      solutie: solCitInfo,
      main: c`struct informatie v[10];
int n;
scanf("%d", &n);
citeste(v, n);
for (int i = 0; i < n; i++)
    printf("%s | %s | %d\n", v[i].firma, v[i].produs, v[i].cantitate);`,
      teste: [{ input: inp(...INFO) }, { input: inp(1, ['Unica', 'apa', 1]) }],
    }),
    fn({
      id: 't2', titlu: 'Firma cu cantitatea maximă',
      enunt: 'Scrie funcția `firma_max`, care returnează poziția înregistrării cu cea mai mare cantitate din produsul `produs` (prima, la egalitate), sau `-1` dacă produsul nu apare.',
      semnatura: 'int firma_max(struct informatie v[], int n, char *produs)',
      parametri: [...VI, { nume: 'produs', tip: 'char *produs', rol: 'produsul căutat' }],
      returneaza: { tip: 'int', rol: 'poziția înregistrării cu cantitate maximă din produs, sau `-1`' },
      indiciu: 'Ignori înregistrările cu alt produs (`strcmp(v[i].produs, produs) != 0`). Ține minte poziția celei mai bune, pornind de la `-1`.',
      solutie: solFirmaMax,
      main: c`${readInfo}
int k = firma_max(v, n, produs);
if (k == -1)
    printf("-1\n");
else
    printf("%d (%s)\n", k, v[k].firma);`,
      teste: [{ input: inp(...INFO, 'paine') }, { input: inp(...INFO, 'cafea') }, { input: inp(...INFO, 'lapte'), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Cantitatea totală',
      enunt: 'Scrie funcția `total`, care returnează suma cantităților produsului `produs`, de la toate firmele (0 dacă produsul nu apare).',
      semnatura: 'int total(struct informatie v[], int n, char *produs)',
      parametri: [...VI, { nume: 'produs', tip: 'char *produs', rol: 'produsul căutat' }],
      returneaza: { tip: 'int', rol: 'cantitatea totală din produs' },
      indiciu: 'Aduni `v[i].cantitate` pentru înregistrările cu produsul căutat.',
      solutie: solTotal,
      main: c`${readInfo}
printf("%d\n", total(v, n, produs));`,
      teste: [{ input: inp(...INFO, 'paine') }, { input: inp(...INFO, 'cafea') }, { input: inp(...INFO, 'unt'), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n`, cele `n` înregistrări și numele unui produs. Afișează `firma: …` cu firma care produce cea mai mare cantitate din acel produs (sau `produs inexistent`), apoi `total: …` cu cantitatea totală din produs.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 10`), apoi `n` linii `firma produs cantitate` (cuvinte de cel mult 20 de litere), apoi numele produsului.',
      iesire: 'Linia `firma: …` sau `produs inexistent`, apoi linia `total: …`.',
      indiciu: 'Tabloul se declară în `main`: `struct informatie v[10];`. Apoi folosești funcțiile de la a), b), c).',
      main: c`struct informatie v[10];
int n;
char produs[21];
scanf("%d", &n);
citeste(v, n);
scanf("%s", produs);
int k = firma_max(v, n, produs);
if (k == -1)
    printf("produs inexistent\n");
else
    printf("firma: %s\n", v[k].firma);
printf("total: %d\n", total(v, n, produs));`,
      teste: [{ input: inp(...INFO, 'paine') }, { input: inp(...INFO, 'cafea') }, { input: inp(...INFO, 'lapte'), ascuns: true }, { input: inp(2, ['X', 'a', 5], ['Y', 'a', 5], 'a'), ascuns: true }],
    }),
  ],
});

// ================================================================ 4
const antetData = antetTimp + '\n' + c`struct data {
    int zi;
    int luna;
    int an;
    struct timp moment;
};
`;
const solCitData = c`void citeste_data(struct data *d)
{
    scanf("%d%d%d", &d->zi, &d->luna, &d->an);
    scanf("%d%d%d", &d->moment.ora, &d->moment.minut, &d->moment.secunda);
}
`;
const solAfisData = c`void afiseaza_data(struct data d)
{
    printf("%02d.%02d.%04d %02d:%02d:%02d\n", d.zi, d.luna, d.an,
           d.moment.ora, d.moment.minut, d.moment.secunda);
}
`;
const p4 = prob({
  id: 'data-si-ora',
  titlu: 'Data și ora (structuri ierarhizate)',
  sursa: 'Setul 8, problema 4',
  recomandat: false,
  antet: antetData,
  enunt: 'Tipul structură `timp` are câmpurile `ora`, `minut`, `secunda`. Tipul `data` are câmpurile `zi`, `luna`, `an` și un al patrulea câmp, `moment`, de tip `struct timp`. Se cere citirea și afișarea corectă a unor variabile de tip `struct data`.',
  cerinte: ['funcția care citește o dată (prin pointer);', 'funcția care afișează o dată;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea unei date',
      enunt: 'Scrie funcția `citeste_data`, care citește în structura de la adresa `d` ziua, luna, anul, ora, minutul și secunda, în această ordine.',
      semnatura: 'void citeste_data(struct data *d)',
      parametri: [{ nume: 'd', tip: 'struct data *', rol: 'adresa structurii în care citești' }],
      returneaza: { tip: 'void', rol: 'Valorile ajung în structura de la adresa `d`.' },
      indiciu: 'Prin pointer, câmpurile se accesează cu `->`: `&d->zi`. Câmpul `moment` e o structură, deci ora este `d->moment.ora`.',
      solutie: solCitData,
      main: c`struct data d;
citeste_data(&d);
printf("zi=%d luna=%d an=%d ora=%d minut=%d secunda=%d\n", d.zi, d.luna, d.an, d.moment.ora, d.moment.minut, d.moment.secunda);`,
      teste: [{ input: inp([30, 11, 2026], [18, 5, 9]) }, { input: inp([1, 1, 2000], [0, 0, 0]) }],
    }),
    fn({
      id: 't2', titlu: 'Afișarea unei date',
      enunt: 'Scrie funcția `afiseaza_data`, care afișează data în forma `ZZ.LL.AAAA HH:MM:SS` (ziua, luna, ora, minutul, secunda pe 2 cifre, anul pe 4), urmată de `\\n`.',
      semnatura: 'void afiseaza_data(struct data d)',
      parametri: [{ nume: 'd', tip: 'struct data', rol: 'data afișată' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează data.' },
      indiciu: '`%02d` pentru două cifre, `%04d` pentru an. Câmpurile momentului: `d.moment.ora` etc.',
      solutie: solAfisData,
      main: c`struct data d;
scanf("%d%d%d%d%d%d", &d.zi, &d.luna, &d.an, &d.moment.ora, &d.moment.minut, &d.moment.secunda);
afiseaza_data(d);`,
      teste: [{ input: inp([30, 11, 2026], [18, 5, 9]) }, { input: inp([1, 1, 999], [0, 0, 0]) }, { input: inp([5, 6, 2007], [23, 59, 1]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n`, apoi `n` date calendaristice cu oră, și afișează-le, câte una pe linie, în forma de la punctul b).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 10`), apoi pentru fiecare dată: `zi luna an` pe o linie și `ora minut secunda` pe următoarea.',
      iesire: '`n` linii `ZZ.LL.AAAA HH:MM:SS`.',
      indiciu: 'Un tablou `struct data v[10];`: `citeste_data(&v[i]);`, apoi `afiseaza_data(v[i]);`.',
      main: c`struct data v[10];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    citeste_data(&v[i]);
for (int i = 0; i < n; i++)
    afiseaza_data(v[i]);`,
      teste: [{ input: inp(2, [30, 11, 2026], [18, 5, 9], [1, 12, 1918], [11, 0, 0]) }, { input: inp(1, [7, 7, 7], [7, 7, 7]) }, { input: inp(3, [1, 1, 2000], [0, 0, 0], [31, 12, 1999], [23, 59, 59], [29, 2, 2024], [12, 30, 45]), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const antetFig = c`#define PI 3.14159265358979

struct fig_geom {
    char nume;      // 'c' = cerc, 'p' = pătrat, 'd' = dreptunghi
    int raza;
    int lungime;
    int latime;
};
`;
const solCitFig = c`void citeste_figura(struct fig_geom *f)
{
    scanf(" %c", &f->nume);
    if (f->nume == 'c') {
        scanf("%d", &f->raza);
    } else if (f->nume == 'p') {
        scanf("%d", &f->lungime);
        f->latime = f->lungime;
    } else if (f->nume == 'd') {
        scanf("%d%d", &f->lungime, &f->latime);
    }
}
`;
const solPerim = c`double perimetru(struct fig_geom f)
{
    if (f.nume == 'c')
        return 2 * PI * f.raza;
    return 2.0 * (f.lungime + f.latime);
}
`;
const solArie = c`double arie(struct fig_geom f)
{
    if (f.nume == 'c')
        return PI * f.raza * f.raza;
    return (double)f.lungime * f.latime;
}
`;
const F = { nume: 'f', tip: 'struct fig_geom', rol: 'figura (cerc, pătrat sau dreptunghi)' };
const readFig = c`struct fig_geom f = {'?', 0, 0, 0};
scanf(" %c", &f.nume);
if (f.nume == 'c')
    scanf("%d", &f.raza);
else
    scanf("%d%d", &f.lungime, &f.latime);`;
const p5 = prob({
  id: 'figuri-geometrice',
  titlu: 'Figuri geometrice',
  sursa: 'Setul 8, problema 5',
  recomandat: true,
  antet: antetFig,
  enunt: 'Tipul structură `fig_geom` are câmpurile `nume` (o literă: `c` = cerc, `p` = pătrat, `d` = dreptunghi), `raza`, `lungime`, `latime`. După tipul figurii se citesc doar dimensiunile ei: raza pentru cerc, latura pentru pătrat (lățimea se completează automat), lungimea și lățimea pentru dreptunghi. Se cere perimetrul și aria figurii.',
  cerinte: ['funcția care citește o figură;', 'funcția care calculează perimetrul;', 'funcția care calculează aria;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea unei figuri',
      enunt: 'Scrie funcția `citeste_figura`, care citește litera figurii și apoi dimensiunile ei:\n\n- `c`: raza;\n- `p`: lungimea laturii, iar `latime` primește aceeași valoare;\n- `d`: lungimea și lățimea.\n\nPentru altă literă nu se mai citește nimic.',
      semnatura: 'void citeste_figura(struct fig_geom *f)',
      parametri: [{ nume: 'f', tip: 'struct fig_geom *', rol: 'adresa structurii în care citești' }],
      returneaza: { tip: 'void', rol: 'Valorile ajung în structura de la adresa `f`.' },
      indiciu: 'Pentru litera folosește `scanf(" %c", &f->nume);`: spațiul din fața lui `%c` sare peste spațiile și Enter-urile rămase de la citirea anterioară.',
      solutie: solCitFig,
      main: c`struct fig_geom f = {'?', 0, 0, 0};
citeste_figura(&f);
printf("nume=%c raza=%d lungime=%d latime=%d\n", f.nume, f.raza, f.lungime, f.latime);`,
      teste: [{ input: inp(['p', 4]) }, { input: inp(['c', 5]) }, { input: inp(['d', 3, 7]), ascuns: true }, { input: inp('x'), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Perimetrul',
      enunt: 'Scrie funcția `perimetru`: pentru cerc `2 · PI · raza`, pentru pătrat și dreptunghi `2 · (lungime + latime)`. Constanta `PI` e definită în declarațiile existente.',
      semnatura: 'double perimetru(struct fig_geom f)',
      parametri: [F],
      returneaza: { tip: 'double', rol: 'perimetrul figurii' },
      indiciu: 'Pătratul are deja `latime == lungime`, deci se tratează exact ca dreptunghiul.',
      solutie: solPerim,
      main: c`${readFig}
printf("%.2f\n", perimetru(f));`,
      teste: [{ input: inp(['c', 5]) }, { input: inp(['d', 3, 7]) }, { input: inp(['p', 4, 4]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Aria',
      enunt: 'Scrie funcția `arie`: pentru cerc `PI · raza²`, pentru pătrat și dreptunghi `lungime · latime`.',
      semnatura: 'double arie(struct fig_geom f)',
      parametri: [F],
      returneaza: { tip: 'double', rol: 'aria figurii' },
      indiciu: 'Ca la perimetru, un singur caz special: cercul.',
      solutie: solArie,
      main: c`${readFig}
printf("%.2f\n", arie(f));`,
      teste: [{ input: inp(['c', 5]) }, { input: inp(['d', 3, 7]) }, { input: inp(['p', 4, 4]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` figuri. Pentru fiecare, afișează pe câte o linie numele figurii (`cerc`, `patrat` sau `dreptunghi`), urmat de `: perimetru P, aria A`, cu valorile pe 2 zecimale. Pentru o literă necunoscută afișează `figura necunoscuta`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 10`), apoi `n` figuri: litera, urmată de dimensiunile potrivite.',
      iesire: 'Câte o linie pentru fiecare figură, de exemplu `cerc: perimetru 31.42, aria 78.54`.',
      indiciu: 'Pentru numele figurii poți folosi un `switch (f.nume)`. Perimetrul și aria le calculezi cu funcțiile de la b) și c).',
      main: c`int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    struct fig_geom f;
    citeste_figura(&f);
    if (f.nume == 'c')
        printf("cerc");
    else if (f.nume == 'p')
        printf("patrat");
    else if (f.nume == 'd')
        printf("dreptunghi");
    else {
        printf("figura necunoscuta\n");
        continue;
    }
    printf(": perimetru %.2f, aria %.2f\n", perimetru(f), arie(f));
}`,
      teste: [
        { input: inp(3, ['c', 5], ['p', 4], ['d', 3, 7]) },
        { input: inp(1, ['c', 1]) },
        { input: inp(3, ['d', 10, 2], ['x'], ['p', 1]), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 6
const antetStud = c`struct student {
    char nume[21];
    int nota1;
    int nota2;
    int nota3;
};
`;
const solCautaSt = c`int cauta_student(struct student v[], int n, char *nume)
{
    for (int i = 0; i < n; i++)
        if (strcmp(v[i].nume, nume) == 0)
            return i;
    return -1;
}
`;
const solNota = c`int nota(struct student s, int materia)
{
    if (materia == 1)
        return s.nota1;
    if (materia == 2)
        return s.nota2;
    return s.nota3;
}
`;
const solBuni = c`void cei_mai_buni(struct student v[], int n, int materia)
{
    int idx[30], k = 0, max = 0;
    for (int i = 0; i < n; i++)
        if (nota(v[i], materia) > max)
            max = nota(v[i], materia);
    for (int i = 0; i < n; i++)
        if (nota(v[i], materia) == max)
            idx[k++] = i;
    for (int i = 0; i < k - 1; i++)
        for (int j = i + 1; j < k; j++)
            if (strcmp(v[idx[i]].nume, v[idx[j]].nume) > 0) {
                int aux = idx[i];
                idx[i] = idx[j];
                idx[j] = aux;
            }
    for (int i = 0; i < k; i++)
        printf("%s\n", v[idx[i]].nume);
}
`;
const solMedia = c`double media(struct student s)
{
    return (s.nota1 + s.nota2 + s.nota3) / 3.0;
}
`;
const solPremianti = c`void premianti(struct student v[], int n)
{
    double max = 0;
    for (int i = 0; i < n; i++)
        if (media(v[i]) > max)
            max = media(v[i]);
    for (int i = 0; i < n; i++)
        if (media(v[i]) == max)
            printf("%s\n", v[i].nume);
}
`;
const solNepromovati = c`void nepromovati(struct student v[], int n)
{
    int k = 0;
    for (int i = 0; i < n; i++)
        if (v[i].nota1 < 5 || v[i].nota2 < 5 || v[i].nota3 < 5) {
            printf("%s\n", v[i].nume);
            k++;
        }
    if (k == 0)
        printf("toti au promovat\n");
}
`;
const solSortNota2 = c`void sorteaza_nota2(struct student v[], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++)
            if (v[i].nota2 < v[i + 1].nota2) {
                struct student aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                schimbat = 1;
            }
    } while (schimbat);
}
`;
const readStud = c`struct student v[30];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s%d%d%d", v[i].nume, &v[i].nota1, &v[i].nota2, &v[i].nota3);`;
const STUD = [6, ['Popescu', 9, 7, 10], ['Ionescu', 4, 10, 8], ['Avram', 9, 10, 9], ['Dinu', 10, 6, 4], ['Barbu', 9, 10, 9], ['Matei', 7, 8, 5]];
const STUD2 = [3, ['Zamfir', 5, 5, 5], ['Albu', 5, 5, 5], ['Marin', 4, 9, 9]];
const VS = [{ nume: 'v', tip: 'struct student v[]', rol: 'tabloul de studenți' }, { nume: 'n', tip: 'int', rol: 'numărul de studenți, `1 ≤ n ≤ 30`' }];
const p6 = prob({
  id: 'studenti',
  titlu: 'Catalogul studenților',
  sursa: 'Setul 8, problema 6',
  recomandat: false,
  antet: antetStud,
  enunt: 'Tipul structură `student` are câmpurile `nume`, `nota1`, `nota2`, `nota3` (notele la aceleași 3 materii, în aceeași ordine pentru toți). Datele studenților se citesc într-un tablou. Se cere:',
  cerinte: [
    'căutarea unui student după nume;',
    'nota unui student la o materie dată (1, 2 sau 3);',
    'cei mai buni studenți la o materie, în ordine alfabetică;',
    'media generală a unui student;',
    'premianții (studenții cu media generală maximă);',
    'studenții nepromovați la cel puțin o materie;',
    'sortarea tabloului descrescător după `nota2`;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Căutarea după nume',
      enunt: 'Scrie funcția `cauta_student`, care returnează poziția studentului cu numele dat, sau `-1` dacă nu există.',
      semnatura: 'int cauta_student(struct student v[], int n, char *nume)',
      parametri: [...VS, { nume: 'nume', tip: 'char *nume', rol: 'numele căutat' }],
      returneaza: { tip: 'int', rol: 'poziția studentului, sau `-1`' },
      indiciu: 'Compari `v[i].nume` cu `nume` folosind `strcmp`.',
      solutie: solCautaSt,
      main: c`${readStud}
char nume[21];
scanf("%s", nume);
printf("%d\n", cauta_student(v, n, nume));`,
      teste: [{ input: inp(...STUD, 'Dinu') }, { input: inp(...STUD, 'Vasile') }, { input: inp(...STUD, 'Popescu'), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Nota la o materie',
      enunt: 'Scrie funcția `nota`, care returnează nota studentului `s` la materia `materia`: `nota1` pentru 1, `nota2` pentru 2, `nota3` pentru 3.',
      semnatura: 'int nota(struct student s, int materia)',
      parametri: [{ nume: 's', tip: 'struct student', rol: 'studentul' }, { nume: 'materia', tip: 'int', rol: '1, 2 sau 3' }],
      returneaza: { tip: 'int', rol: 'nota la materia cerută' },
      indiciu: 'Un `if` sau un `switch` după `materia`. Funcția aceasta face mai simple punctele următoare.',
      solutie: solNota,
      main: c`struct student s;
int m;
scanf("%s%d%d%d%d", s.nume, &s.nota1, &s.nota2, &s.nota3, &m);
printf("%d\n", nota(s, m));`,
      teste: [{ input: inp(['Ana', 5, 8, 10], 2) }, { input: inp(['Ana', 5, 8, 10], 3) }, { input: inp(['Ana', 5, 8, 10], 1), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Cei mai buni la o materie',
      enunt: 'Scrie funcția `cei_mai_buni`, care afișează, câte unul pe linie, numele tuturor studenților care au nota maximă la materia dată, **în ordine alfabetică**. Tabloul `v` nu trebuie modificat.\n\nFuncția `nota` de la punctul b) e deja în editor.',
      semnatura: 'void cei_mai_buni(struct student v[], int n, int materia)',
      parametri: [...VS, { nume: 'materia', tip: 'int', rol: '1, 2 sau 3' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează numele.' },
      indiciu: 'Afli nota maximă, pui într-un vector local `idx` pozițiile studenților cu nota maximă, sortezi `idx` după nume (cu `strcmp`), apoi afișezi.',
      cod_initial: '{{cod:t2}}\n\nvoid cei_mai_buni(struct student v[], int n, int materia)\n{\n    \n}\n',
      solutie: solNota + '\n' + solBuni,
      main: c`${readStud}
int m;
scanf("%d", &m);
cei_mai_buni(v, n, m);`,
      teste: [{ input: inp(...STUD, 2) }, { input: inp(...STUD, 1) }, { input: inp(...STUD2, 3), ascuns: true }, { input: inp(...STUD, 3), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Media generală',
      enunt: 'Scrie funcția `media`, care returnează media celor trei note ale studentului (număr real).',
      semnatura: 'double media(struct student s)',
      parametri: [{ nume: 's', tip: 'struct student', rol: 'studentul' }],
      returneaza: { tip: 'double', rol: 'media celor trei note' },
      indiciu: 'Atenție: `(a + b + c) / 3` este o împărțire între întregi și pierde zecimalele. Împarte la `3.0`.',
      solutie: solMedia,
      main: c`struct student s;
scanf("%s%d%d%d", s.nume, &s.nota1, &s.nota2, &s.nota3);
printf("%.2f\n", media(s));`,
      teste: [{ input: inp(['Ana', 5, 8, 10]) }, { input: inp(['Ion', 10, 10, 10]) }, { input: inp(['Dan', 4, 4, 5]), ascuns: true }],
    }),
    fn({
      id: 't5', titlu: 'Premianții',
      enunt: 'Scrie funcția `premianti`, care afișează, câte unul pe linie și în ordinea din tablou, numele studenților cu media generală maximă.\n\nFuncția `media` de la punctul d) e deja în editor.',
      semnatura: 'void premianti(struct student v[], int n)',
      parametri: VS,
      returneaza: { tip: 'void', rol: 'Funcția afișează numele.' },
      indiciu: 'Două parcurgeri: prima găsește media maximă, a doua afișează studenții care o au.',
      cod_initial: '{{cod:t4}}\n\nvoid premianti(struct student v[], int n)\n{\n    \n}\n',
      solutie: solMedia + '\n' + solPremianti,
      main: c`${readStud}
premianti(v, n);`,
      teste: [{ input: inp(...STUD) }, { input: inp(...STUD2) }, { input: inp(1, ['Singur', 1, 1, 1]), ascuns: true }],
    }),
    fn({
      id: 't6', titlu: 'Nepromovații',
      enunt: 'Scrie funcția `nepromovati`, care afișează, câte unul pe linie, numele studenților care au cel puțin o notă sub 5. Dacă nu există niciunul, afișează `toti au promovat`.',
      semnatura: 'void nepromovati(struct student v[], int n)',
      parametri: VS,
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Numără câți ai afișat, ca să știi la final dacă trebuie mesajul.',
      solutie: solNepromovati,
      main: c`${readStud}
nepromovati(v, n);`,
      teste: [{ input: inp(...STUD) }, { input: inp(2, ['A', 5, 5, 5], ['B', 10, 9, 8]) }, { input: inp(...STUD2), ascuns: true }],
    }),
    fn({
      id: 't7', titlu: 'Sortarea după nota2',
      enunt: 'Scrie funcția `sorteaza_nota2`, care sortează tabloul descrescător după `nota2`. La note egale, studenții își păstrează ordinea din tablou.',
      semnatura: 'void sorteaza_nota2(struct student v[], int n)',
      parametri: [{ ...VS[0], rol: 'tabloul de studenți, pe care îl sortezi' }, VS[1]],
      returneaza: { tip: 'void', rol: 'Funcția modifică tabloul.' },
      indiciu: 'Metoda bulelor păstrează ordinea elementelor egale. Interschimbi structuri întregi: `struct student aux = v[i]; v[i] = v[i + 1]; v[i + 1] = aux;`.',
      solutie: solSortNota2,
      main: c`${readStud}
sorteaza_nota2(v, n);
for (int i = 0; i < n; i++)
    printf("%s %d %d %d\n", v[i].nume, v[i].nota1, v[i].nota2, v[i].nota3);`,
      teste: [{ input: inp(...STUD) }, { input: inp(...STUD2) }, { input: inp(4, ['A', 1, 1, 1], ['B', 1, 2, 1], ['C', 1, 3, 1], ['D', 1, 2, 1]), ascuns: true }],
    }),
    prog({
      foloseste: ['t1', 't3', 't5', 't6', 't7'],
      enunt: 'Citește studenții, apoi un nume și o materie `k`. Afișează, în ordine:\n\n- `cautare:` urmat de datele studentului căutat (`nume nota1 nota2 nota3`) sau de `negasit`;\n- linia `cei mai buni la materia k:` și numele lor (punctul c);\n- linia `premianti:` și numele lor (punctul e);\n- linia `nepromovati:` și numele lor sau mesajul (punctul f);\n- linia `dupa nota2:` și tabloul sortat, câte un student pe linie, în forma `nume nota1 nota2 nota3`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 30`), apoi `n` linii `nume nota1 nota2 nota3`; apoi numele căutat și materia `k` (1, 2 sau 3).',
      iesire: 'Secțiunile de mai sus, în această ordine.',
      indiciu: 'Codul de la c) include funcția `nota`, iar cel de la e) funcția `media`. Sortarea modifică tabloul, așa că o faci ultima.',
      main: c`${readStud}
char nume[21];
int k;
scanf("%s%d", nume, &k);
int p = cauta_student(v, n, nume);
if (p == -1)
    printf("cautare: negasit\n");
else
    printf("cautare: %s %d %d %d\n", v[p].nume, v[p].nota1, v[p].nota2, v[p].nota3);
printf("cei mai buni la materia %d:\n", k);
cei_mai_buni(v, n, k);
printf("premianti:\n");
premianti(v, n);
printf("nepromovati:\n");
nepromovati(v, n);
sorteaza_nota2(v, n);
printf("dupa nota2:\n");
for (int i = 0; i < n; i++)
    printf("%s %d %d %d\n", v[i].nume, v[i].nota1, v[i].nota2, v[i].nota3);`,
      teste: [{ input: inp(...STUD, ['Avram', 2]) }, { input: inp(...STUD2, ['Popa', 1]) }, { input: inp(...STUD, ['Matei', 3]), ascuns: true }],
    }),
  ],
});

// ================================================================ 7
const antetCarte = c`struct autor {
    char nume[21];
    char prenume[21];
    char gen;         // 'D' = dramatic, 'C' = comedie, 'T' = teatru
};

struct carte {
    char titlu[41];   // un singur cuvânt: spațiile din titlu se scriu cu _
    int an;
    struct autor autor;
};
`;
const solCitCarti = c`void citeste_carti(struct carte v[], int n)
{
    for (int i = 0; i < n; i++)
        scanf("%s%d%s%s %c", v[i].titlu, &v[i].an, v[i].autor.nume, v[i].autor.prenume, &v[i].autor.gen);
}
`;
const solAfisCarte = c`void afiseaza_carte(struct carte c)
{
    printf("%s (%d), %s %s, gen %c\n", c.titlu, c.an, c.autor.prenume, c.autor.nume, c.autor.gen);
}
`;
const solCartiAutor = c`void carti_autor(struct carte v[], int n, char *nume, char *prenume)
{
    int k = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(v[i].autor.nume, nume) == 0 && strcmp(v[i].autor.prenume, prenume) == 0) {
            afiseaza_carte(v[i]);
            k++;
        }
    if (k == 0)
        printf("autor inexistent\n");
}
`;
const solProlific = c`void autor_prolific(struct carte v[], int n)
{
    int best = 0, maxim = 0;
    for (int i = 0; i < n; i++) {
        int k = 0;
        for (int j = 0; j < n; j++)
            if (strcmp(v[i].autor.nume, v[j].autor.nume) == 0 &&
                strcmp(v[i].autor.prenume, v[j].autor.prenume) == 0)
                k++;
        if (k > maxim) {
            maxim = k;
            best = i;
        }
    }
    printf("%s %s (%d carti)\n", v[best].autor.prenume, v[best].autor.nume, maxim);
}
`;
const solAnGen = c`void carti_an_gen(struct carte v[], int n, int an, char gen)
{
    int k = 0;
    for (int i = 0; i < n; i++)
        if (v[i].an == an && v[i].autor.gen == gen) {
            printf("%s\n", v[i].titlu);
            k++;
        }
    if (k == 0)
        printf("nicio carte\n");
}
`;
const solSortTitlu = c`void sorteaza_titlu(struct carte v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (strcmp(v[i].titlu, v[j].titlu) > 0) {
                struct carte aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
}
`;
const readCarti = c`struct carte v[20];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s%d%s%s %c", v[i].titlu, &v[i].an, v[i].autor.nume, v[i].autor.prenume, &v[i].autor.gen);`;
const CARTI = [6,
  ['O_scrisoare_pierduta', 1884, 'Caragiale', 'Ion', 'C'],
  ['Napasta', 1890, 'Caragiale', 'Ion', 'D'],
  ['Mesterul_Manole', 1927, 'Blaga', 'Lucian', 'D'],
  ['D_ale_carnavalului', 1885, 'Caragiale', 'Ion', 'C'],
  ['Iona', 1968, 'Sorescu', 'Marin', 'T'],
  ['Zamolxe', 1921, 'Blaga', 'Lucian', 'D']];
const VC = [{ nume: 'v', tip: 'struct carte v[]', rol: 'tabloul de cărți' }, { nume: 'n', tip: 'int', rol: 'numărul de cărți, `1 ≤ n ≤ 20`' }];
const p7 = prob({
  id: 'evidenta-carti',
  titlu: 'Evidența cărților unei edituri',
  sursa: 'Setul 8, problema 7',
  recomandat: true,
  antet: antetCarte,
  enunt: 'Pentru evidența unei edituri, tipul structură `carte` are câmpurile titlu, anul apariției și autor, de tipul structură `autor` (nume, prenume, gen abordat: `D` dramatic, `C` comedie, `T` teatru). Se cere câte o funcție pentru fiecare operație:',
  cerinte: [
    'construirea tabloului de cărți (citire);',
    'afișarea unei cărți;',
    'cărțile unui autor dat;',
    'autorul cu cele mai multe cărți;',
    'cărțile publicate într-un an dat, cu un gen dat;',
    'ordonarea crescătoare după titlu (lexicografic);',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea cărților',
      enunt: 'Scrie funcția `citeste_carti`, care citește `n` cărți, fiecare în forma `titlu an nume prenume gen` (titlul e un singur cuvânt; genul e o literă).',
      semnatura: 'void citeste_carti(struct carte v[], int n)',
      parametri: VC,
      returneaza: { tip: 'void', rol: 'Cărțile ajung în tablou.' },
      indiciu: 'Câmpurile autorului sunt într-o structură internă: `v[i].autor.nume`. Pentru gen folosește `" %c"`, ca să sari peste spațiul dinaintea literei.',
      solutie: solCitCarti,
      main: c`struct carte v[20];
int n;
scanf("%d", &n);
citeste_carti(v, n);
for (int i = 0; i < n; i++)
    printf("%s | %d | %s | %s | %c\n", v[i].titlu, v[i].an, v[i].autor.nume, v[i].autor.prenume, v[i].autor.gen);`,
      teste: [{ input: inp(...CARTI) }, { input: inp(1, ['Iona', 1968, 'Sorescu', 'Marin', 'T']) }],
    }),
    fn({
      id: 't2', titlu: 'Afișarea unei cărți',
      enunt: 'Scrie funcția `afiseaza_carte`, care afișează cartea în forma `titlu (an), prenume nume, gen G`, urmată de `\\n`.',
      semnatura: 'void afiseaza_carte(struct carte c)',
      parametri: [{ nume: 'c', tip: 'struct carte', rol: 'cartea afișată' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează cartea.' },
      indiciu: 'Un singur `printf` cu `c.titlu`, `c.an`, `c.autor.prenume`, `c.autor.nume`, `c.autor.gen`.',
      solutie: solAfisCarte,
      main: c`struct carte c;
scanf("%s%d%s%s %c", c.titlu, &c.an, c.autor.nume, c.autor.prenume, &c.autor.gen);
afiseaza_carte(c);`,
      teste: [{ input: inp(['Iona', 1968, 'Sorescu', 'Marin', 'T']) }, { input: inp(['Napasta', 1890, 'Caragiale', 'Ion', 'D']) }],
    }),
    fn({
      id: 't3', titlu: 'Cărțile unui autor',
      enunt: 'Scrie funcția `carti_autor`, care afișează, cu `afiseaza_carte`, toate cărțile autorului cu numele și prenumele date, în ordinea din tablou. Dacă nu există niciuna, afișează `autor inexistent`.\n\nFuncția `afiseaza_carte` de la punctul b) e deja în editor.',
      semnatura: 'void carti_autor(struct carte v[], int n, char *nume, char *prenume)',
      parametri: [...VC, { nume: 'nume', tip: 'char *nume', rol: 'numele autorului' }, { nume: 'prenume', tip: 'char *prenume', rol: 'prenumele autorului' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Trebuie să coincidă **ambele**: `strcmp(...nume...) == 0 && strcmp(...prenume...) == 0`.',
      cod_initial: '{{cod:t2}}\n\nvoid carti_autor(struct carte v[], int n, char *nume, char *prenume)\n{\n    \n}\n',
      solutie: solAfisCarte + '\n' + solCartiAutor,
      main: c`${readCarti}
char nume[21], prenume[21];
scanf("%s%s", nume, prenume);
carti_autor(v, n, nume, prenume);`,
      teste: [{ input: inp(...CARTI, ['Caragiale', 'Ion']) }, { input: inp(...CARTI, ['Eminescu', 'Mihai']) }, { input: inp(...CARTI, ['Blaga', 'Ion']), ascuns: true }],
    }),
    fn({
      id: 't4', titlu: 'Autorul cu cele mai multe cărți',
      enunt: 'Scrie funcția `autor_prolific`, care afișează `prenume nume (k carti)` pentru autorul cu cele mai multe cărți. La egalitate, se alege autorul care apare primul în tablou.',
      semnatura: 'void autor_prolific(struct carte v[], int n)',
      parametri: VC,
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Pentru fiecare carte `i`, numeri câte cărți au același autor (nume și prenume). Păstrezi poziția cu numărul maxim, schimbând-o doar la un număr strict mai mare.',
      solutie: solProlific,
      main: c`${readCarti}
autor_prolific(v, n);`,
      teste: [{ input: inp(...CARTI) }, { input: inp(2, ['A', 2000, 'X', 'Y', 'D'], ['B', 2001, 'Z', 'W', 'C']) }, { input: inp(4, ['T1', 1, 'B', 'b', 'T'], ['T2', 2, 'A', 'a', 'T'], ['T3', 3, 'A', 'a', 'D'], ['T4', 4, 'B', 'b', 'C']), ascuns: true }],
    }),
    fn({
      id: 't5', titlu: 'Cărțile dintr-un an, cu un gen',
      enunt: 'Scrie funcția `carti_an_gen`, care afișează, câte unul pe linie, titlurile cărților publicate în anul `an` și care abordează genul `gen`. Dacă nu există niciuna, afișează `nicio carte`.',
      semnatura: 'void carti_an_gen(struct carte v[], int n, int an, char gen)',
      parametri: [...VC, { nume: 'an', tip: 'int', rol: 'anul căutat' }, { nume: 'gen', tip: 'char', rol: '`D`, `C` sau `T`' }],
      returneaza: { tip: 'void', rol: 'Funcția afișează rezultatul.' },
      indiciu: 'Genul e un `char`, deci se compară direct: `v[i].autor.gen == gen`.',
      solutie: solAnGen,
      main: c`${readCarti}
int an;
char gen;
scanf("%d %c", &an, &gen);
carti_an_gen(v, n, an, gen);`,
      teste: [{ input: inp(...CARTI, [1890, 'D']) }, { input: inp(...CARTI, [1890, 'C']) }, { input: inp(...CARTI, [1927, 'D']), ascuns: true }],
    }),
    fn({
      id: 't6', titlu: 'Ordonarea după titlu',
      enunt: 'Scrie funcția `sorteaza_titlu`, care ordonează tabloul crescător după titlu, în ordine lexicografică (ca `strcmp`).',
      semnatura: 'void sorteaza_titlu(struct carte v[], int n)',
      parametri: [{ ...VC[0], rol: 'tabloul de cărți, pe care îl ordonezi' }, VC[1]],
      returneaza: { tip: 'void', rol: 'Funcția modifică tabloul.' },
      indiciu: 'Orice sortare prin interschimbare; compari `strcmp(v[i].titlu, v[j].titlu) > 0` și interschimbi structuri întregi.',
      solutie: solSortTitlu,
      main: c`${readCarti}
sorteaza_titlu(v, n);
for (int i = 0; i < n; i++)
    printf("%s\n", v[i].titlu);`,
      teste: [{ input: inp(...CARTI) }, { input: inp(2, ['b', 1, 'X', 'Y', 'D'], ['a', 2, 'X', 'Y', 'D']) }],
    }),
    prog({
      foloseste: ['t1', 't3', 't4', 't5', 't6'],
      enunt: 'Citește cărțile, apoi un autor (`nume prenume`) și o pereche `an gen`. Afișează, în ordine:\n\n- linia `carti de prenume nume:` și cărțile lui (punctul c);\n- `autor cu cele mai multe carti:` urmat de rezultatul punctului d);\n- linia `an A, gen G:` și titlurile găsite (punctul e);\n- linia `ordonate dupa titlu:` și toate cărțile, afișate ca la punctul b), după sortare.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` linii `titlu an nume prenume gen`; apoi o linie `nume prenume` și o linie `an gen`.',
      iesire: 'Secțiunile de mai sus, în această ordine.',
      indiciu: 'Codul de la c) include și funcția `afiseaza_carte`. Pentru `autor cu cele mai multe carti: ` afișezi eticheta cu `printf`, apoi apelezi `autor_prolific`.',
      main: c`struct carte v[20];
int n, an;
char nume[21], prenume[21], gen;
scanf("%d", &n);
citeste_carti(v, n);
scanf("%s%s", nume, prenume);
scanf("%d %c", &an, &gen);
printf("carti de %s %s:\n", prenume, nume);
carti_autor(v, n, nume, prenume);
printf("autor cu cele mai multe carti: ");
autor_prolific(v, n);
printf("an %d, gen %c:\n", an, gen);
carti_an_gen(v, n, an, gen);
sorteaza_titlu(v, n);
printf("ordonate dupa titlu:\n");
for (int i = 0; i < n; i++)
    afiseaza_carte(v[i]);`,
      teste: [
        { input: inp(...CARTI, ['Blaga', 'Lucian'], [1885, 'C']) },
        { input: inp(1, ['Iona', 1968, 'Sorescu', 'Marin', 'T'], ['Preda', 'Marin'], [1968, 'T']) },
        { input: inp(...CARTI, ['Caragiale', 'Ion'], [2000, 'D']), ascuns: true },
      ],
    }),
  ],
});

// ================================================================ 8
const antetPers = c`struct persoana {
    char nume[21];
    char prenume[21];
    char cnp[14];     // 13 cifre
};
`;
const solDataNast = c`int data_nasterii(char *cnp)
{
    int secol = (cnp[0] == '1' || cnp[0] == '2') ? 1900 : 2000;
    int an = secol + (cnp[1] - '0') * 10 + (cnp[2] - '0');
    int luna = (cnp[3] - '0') * 10 + (cnp[4] - '0');
    int zi = (cnp[5] - '0') * 10 + (cnp[6] - '0');
    return an * 10000 + luna * 100 + zi;
}
`;
const solSortVarsta = c`void sorteaza_varsta(struct persoana v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (data_nasterii(v[i].cnp) < data_nasterii(v[j].cnp)) {
                struct persoana aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
}
`;
const solCatalog = c`void sorteaza_catalog(struct persoana v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++) {
            int cmp = strcmp(v[i].nume, v[j].nume);
            if (cmp == 0)
                cmp = strcmp(v[i].prenume, v[j].prenume);
            if (cmp > 0) {
                struct persoana aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
        }
}
`;
const readPers = c`struct persoana v[20];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s%s%s", v[i].nume, v[i].prenume, v[i].cnp);`;
const printPers = c`for (int i = 0; i < n; i++)
    printf("%s %s %s\n", v[i].nume, v[i].prenume, v[i].cnp);`;
const PERS = [5,
  ['Popescu', 'Ana', '2950312123456'],
  ['Ionescu', 'Mihai', '5030721123456'],
  ['Popescu', 'Andrei', '1880101123456'],
  ['Avram', 'Elena', '6011130123456'],
  ['Ionescu', 'Dan', '1951224123456']];
const VP = [{ nume: 'v', tip: 'struct persoana v[]', rol: 'tabloul de persoane, pe care îl sortezi' }, { nume: 'n', tip: 'int', rol: 'numărul de persoane, `1 ≤ n ≤ 20`' }];
const p8 = prob({
  id: 'persoane-cnp',
  titlu: 'Persoane ordonate după data nașterii și ca în catalog',
  sursa: 'Setul 8, problema 8',
  recomandat: true,
  antet: antetPers,
  enunt: 'Tipul structură `persoana` are câmpurile `nume`, `prenume` și `CNP`, toate șiruri de caractere. Se construiește un tablou de persoane citit de la tastatură. Se cere ordonarea lui:',
  cerinte: [
    'extragerea datei nașterii din CNP;',
    'descrescător după data nașterii;',
    'după nume și prenume, ca într-un catalog;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Data nașterii din CNP',
      enunt: 'Scrie funcția `data_nasterii`, care returnează data nașterii ca un număr `AAAALLZZ` (de exemplu `19950312` pentru 12 martie 1995).\n\nCNP-ul are forma `S AA LL ZZ …`: prima cifră `S` arată secolul (`1` sau `2` pentru anii 1900–1999, `5` sau `6` pentru 2000–2099), urmată de ultimele două cifre ale anului, de lună și de zi.',
      semnatura: 'int data_nasterii(char *cnp)',
      parametri: [{ nume: 'cnp', tip: 'char *cnp', rol: 'CNP-ul, 13 cifre (prima cifră: 1, 2, 5 sau 6)' }],
      returneaza: { tip: 'int', rol: 'data nașterii, ca număr `AAAALLZZ`' },
      indiciu: 'O cifră-caracter devine număr scăzând `\'0\'`: `cnp[1] - \'0\'`. Anul = secolul + `(cnp[1] - \'0\') * 10 + (cnp[2] - \'0\')`. Un număr `AAAALLZZ` se compară corect cu `<` ca dată.',
      solutie: solDataNast,
      main: c`char cnp[14];
scanf("%s", cnp);
printf("%d\n", data_nasterii(cnp));`,
      teste: [{ input: line('2950312123456') }, { input: line('5030721123456') }, { input: line('1880101123456'), ascuns: true }, { input: line('6011130123456'), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Ordonare după data nașterii',
      enunt: 'Scrie funcția `sorteaza_varsta`, care ordonează tabloul descrescător după data nașterii: întâi persoana născută cel mai recent. Datele de naștere sunt diferite.\n\nFuncția `data_nasterii` de la punctul a) e deja în editor.',
      semnatura: 'void sorteaza_varsta(struct persoana v[], int n)',
      parametri: VP,
      returneaza: { tip: 'void', rol: 'Funcția modifică tabloul.' },
      indiciu: 'Compari `data_nasterii(v[i].cnp)` cu `data_nasterii(v[j].cnp)` și interschimbi structurile dacă prima e mai mică.',
      cod_initial: '{{cod:t1}}\n\nvoid sorteaza_varsta(struct persoana v[], int n)\n{\n    \n}\n',
      solutie: solDataNast + '\n' + solSortVarsta,
      main: c`${readPers}
sorteaza_varsta(v, n);
${printPers}`,
      teste: [{ input: inp(...PERS) }, { input: inp(2, ['A', 'B', '1990101123456'], ['C', 'D', '5000101123456']) }],
    }),
    fn({
      id: 't3', titlu: 'Ordonare ca în catalog',
      enunt: 'Scrie funcția `sorteaza_catalog`, care ordonează tabloul alfabetic după nume, iar la nume egale, după prenume.',
      semnatura: 'void sorteaza_catalog(struct persoana v[], int n)',
      parametri: VP,
      returneaza: { tip: 'void', rol: 'Funcția modifică tabloul.' },
      indiciu: 'Compari întâi numele cu `strcmp`; doar dacă rezultatul e 0, compari prenumele.',
      solutie: solCatalog,
      main: c`${readPers}
sorteaza_catalog(v, n);
${printPers}`,
      teste: [{ input: inp(...PERS) }, { input: inp(3, ['Zet', 'Ana', '2950312123456'], ['Alb', 'Zoe', '2950312123457'], ['Alb', 'Ada', '2950312123458']) }],
    }),
    prog({
      foloseste: ['t2', 't3'],
      enunt: 'Citește persoanele. Afișează linia `dupa data nasterii:` și persoanele ordonate descrescător după data nașterii, apoi linia `catalog:` și persoanele ordonate după nume și prenume. Fiecare persoană pe câte o linie, în forma `nume prenume CNP`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` linii `nume prenume CNP`.',
      iesire: 'Cele două liste, fiecare precedată de eticheta ei.',
      indiciu: 'Codul de la b) include și `data_nasterii`. Sortezi, afișezi, apoi sortezi din nou și afișezi.',
      main: c`${readPers}
sorteaza_varsta(v, n);
printf("dupa data nasterii:\n");
${printPers}
sorteaza_catalog(v, n);
printf("catalog:\n");
${printPers}`,
      teste: [{ input: inp(...PERS) }, { input: inp(1, ['Unic', 'Ion', '1700101123456']) }, { input: inp(3, ['B', 'X', '6100505123456'], ['A', 'Y', '2991231123456'], ['A', 'X', '5000101123456']), ascuns: true }],
    }),
  ],
});

function line(s) { return s + '\n'; }

export default {
  id: 'structuri',
  titlu: 'Tipul structură',
  sursa: 'Setul 8 de laborator',
  recapitulare,
  probleme: [p1, p2, p3, p4, p5, p6, p7, p8],
};
