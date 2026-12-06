// Capitolul „Tipul structură – probleme propuse” (9 probleme). Convenția de la laborator:
// typedef struct { ... } NUME; cu numele tipului cu majuscule.
import { c, fn, prog, prob, inp, INCLUDES } from './helpers.mjs';

const recapitulare = `
Problemele folosesc noțiunile din setul 8 (vezi recapitularea capitolului „Tipul structură”). Pe scurt:

~~~c
typedef struct {
    int ora, minut, secunda;
} TIMP;                       // numele tipului, cu majuscule

TIMP t = {9, 30, 0};
TIMP *p = &t;
p->minut++;                   // câmp prin pointer
~~~

### Calcule cu momente de timp

Cel mai simplu e să transformi momentul în secunde, să calculezi, apoi să revii la ore, minute și secunde:

~~~c
int s = t.ora * 3600 + t.minut * 60 + t.secunda;
t.ora = s / 3600;
t.minut = s / 60 % 60;
t.secunda = s % 60;
~~~

### Date calendaristice

~~~c
int zile[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
int bisect = (an % 4 == 0 && an % 100 != 0) || an % 400 == 0;   // februarie are 29 de zile
~~~

### Sortarea după mai multe criterii

Compari după primul criteriu; doar dacă valorile sunt egale, treci la al doilea. De exemplu, descrescător după medie, iar la medii egale alfabetic:

~~~c
if (v[i].media < v[j].media ||
    (v[i].media == v[j].media && strcmp(v[i].nume, v[j].nume) > 0))
    ... interschimbi v[i] cu v[j]
~~~
`;

const P = o => prob({ recomandat: false, ...o });
const src = n => `Probleme propuse (structuri), problema ${n}`;
const voidR = rol => ({ tip: 'void', rol });

// ================================================================ 1
const antetLista = c`typedef struct {
    int nr;
    float nota;
} LISTA;
`;
const solNrMax = c`int nr_nota_maxima(LISTA v[], int n)
{
    int k = 0;
    for (int i = 1; i < n; i++)
        if (v[i].nota > v[k].nota)
            k = i;
    return v[k].nr;
}
`;
const readLista = c`LISTA v[100];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%d%f", &v[i].nr, &v[i].nota);`;
const L5 = [5, [11, 7.5], [12, 9.25], [13, 4], [14, 9.25], [15, 8]];
const r1 = P({
  id: 'nr-nota-maxima', titlu: 'Câmpul nr al notei maxime', sursa: src(1), antet: antetLista,
  enunt: 'Fie tipul `LISTA`, cu câmpurile `nr` (întreg) și `nota` (real). Se cere o funcție care primește ca parametru un tablou cu cel mult 100 de elemente de tip `LISTA` și returnează valoarea câmpului `nr` asociată celei mai mari valori a câmpului `nota`.',
  cerinte: ['funcția cerută;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția nr_nota_maxima',
      enunt: 'Scrie funcția `nr_nota_maxima`, care returnează câmpul `nr` al elementului cu cea mai mare `nota` (primul, la egalitate).',
      semnatura: 'int nr_nota_maxima(LISTA v[], int n)',
      parametri: [{ nume: 'v', tip: 'LISTA v[]', rol: 'tabloul' }, { nume: 'n', tip: 'int', rol: 'numărul de elemente, `1 ≤ n ≤ 100`' }],
      returneaza: { tip: 'int', rol: 'câmpul `nr` al elementului cu nota maximă' },
      indiciu: 'Ții minte poziția `k` a celei mai mari note (comparație strictă, ca să rămână prima) și returnezi `v[k].nr`.',
      solutie: solNrMax,
      main: `${readLista}\nprintf("%d\\n", nr_nota_maxima(v, n));`,
      teste: [{ input: inp(...L5) }, { input: inp(1, [7, 1]) }, { input: inp(3, [1, 5], [2, 4.99], [3, 5.01]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` și cele `n` elemente (`nr nota`) și afișează `nr: X`, rezultatul funcției.',
      intrare: 'Pe prima linie `n`, apoi `n` linii `nr nota`.', iesire: 'Linia `nr: X`.',
      indiciu: 'Un `float` se citește cu `%f`: `scanf("%d%f", &v[i].nr, &v[i].nota);`.',
      main: `${readLista}\nprintf("nr: %d\\n", nr_nota_maxima(v, n));`,
      teste: [{ input: inp(...L5) }, { input: inp(2, [100, 10], [200, 9.5]) }],
    }),
  ],
});

// ================================================================ 2
const antetProd = c`typedef struct {
    int cod_firma;
    int cod_produs;
    int cantitate;
} PRODUCTIE;
`;
const solFirmeMax = c`int firme_max(PRODUCTIE v[], int n, int x)
{
    int maxim = -1, k = 0;
    for (int i = 0; i < n; i++)
        if (v[i].cod_produs == x && v[i].cantitate > maxim)
            maxim = v[i].cantitate;
    for (int i = 0; i < n; i++)
        if (v[i].cod_produs == x && v[i].cantitate == maxim)
            k++;
    return k;
}
`;
const readProd = c`PRODUCTIE v[100];
int n, x;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%d%d%d", &v[i].cod_firma, &v[i].cod_produs, &v[i].cantitate);
scanf("%d", &x);`;
const PR = [6, [1, 10, 500], [2, 10, 700], [3, 20, 100], [4, 10, 700], [5, 20, 300], [6, 30, 50]];
const r2 = P({
  id: 'firme-cantitate-maxima', titlu: 'Firmele cu producția maximă', sursa: src(2), antet: antetProd,
  enunt: 'Un tablou memorează informații despre producția mai multor firme: codul numeric al firmei, codul numeric al produsului și cantitatea produsă. Se cere o funcție care, folosind ca parametri tabloul și o valoare `x`, furnizează numărul de firme care produc cea mai mare cantitate din produsul cu codul `x`.',
  cerinte: ['funcția cerută;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Funcția firme_max',
      enunt: 'Scrie funcția `firme_max`. Dintre înregistrările produsului `x` află cantitatea maximă și returnează câte înregistrări au exact această cantitate. Dacă produsul nu apare, returnează `0`.',
      semnatura: 'int firme_max(PRODUCTIE v[], int n, int x)',
      parametri: [{ nume: 'v', tip: 'PRODUCTIE v[]', rol: 'tabloul de înregistrări' }, { nume: 'n', tip: 'int', rol: 'numărul de înregistrări' }, { nume: 'x', tip: 'int', rol: 'codul produsului' }],
      returneaza: { tip: 'int', rol: 'numărul de firme cu producția maximă din produsul `x`' },
      indiciu: 'Două parcurgeri, ambele doar peste înregistrările cu `cod_produs == x`: prima găsește maximul, a doua numără câte îl ating.',
      solutie: solFirmeMax,
      main: `${readProd}\nprintf("%d\\n", firme_max(v, n, x));`,
      teste: [{ input: inp(...PR, 10) }, { input: inp(...PR, 40) }, { input: inp(...PR, 20), ascuns: true }],
    }),
    prog({
      enunt: 'Citește tabloul și codul `x`. Afișează `firme: k` sau, dacă produsul nu apare, `produsul x nu apare` (cu valoarea lui `x`).',
      intrare: 'Pe prima linie `n`, apoi `n` linii `cod_firma cod_produs cantitate`, apoi `x`.', iesire: 'Unul dintre cele două mesaje.',
      indiciu: 'Rezultatul 0 al funcției înseamnă că produsul nu apare.',
      main: `${readProd}\nint k = firme_max(v, n, x);\nif (k == 0)\n    printf("produsul %d nu apare\\n", x);\nelse\n    printf("firme: %d\\n", k);`,
      teste: [{ input: inp(...PR, 10) }, { input: inp(...PR, 99) }, { input: inp(...PR, 30), ascuns: true }],
    }),
  ],
});

// ================================================================ 3
const antetTimp = c`typedef struct {
    int ora;
    int minut;
    int secunda;
} TIMP;
`;
const solInSec = c`int in_secunde(TIMP t)
{
    return t.ora * 3600 + t.minut * 60 + t.secunda;
}
`;
const solDinSec = c`TIMP din_secunde(int s)
{
    TIMP t;
    t.ora = s / 3600;
    t.minut = s / 60 % 60;
    t.secunda = s % 60;
    return t;
}
`;
const solScurs = solInSec + '\n' + solDinSec + '\n' + c`TIMP timp_scurs(TIMP a, TIMP b)
{
    int d = in_secunde(b) - in_secunde(a);
    if (d < 0)
        d += 24 * 3600;
    return din_secunde(d);
}
`;
const read2T = c`TIMP a, b;
scanf("%d%d%d", &a.ora, &a.minut, &a.secunda);
scanf("%d%d%d", &b.ora, &b.minut, &b.secunda);`;
const r3 = P({
  id: 'timp-scurs', titlu: 'Timpul scurs între două momente', sursa: src(3), antet: antetTimp,
  enunt: 'Se definește tipul `TIMP` pentru un moment exprimat prin oră, minute, secunde. Se cere o funcție care calculează timpul scurs între două momente cunoscute. De exemplu, de la `3:45:15` până la `9:44:03` au trecut 5 ore, 58 de minute și 48 de secunde. Atenție la momentele situate înainte și după miezul nopții!',
  cerinte: ['transformarea unui moment în secunde;', 'transformarea unui număr de secunde în `TIMP`;', 'timpul scurs între două momente;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Momentul în secunde',
      enunt: 'Scrie funcția `in_secunde`, care returnează numărul de secunde trecute de la miezul nopții până la momentul `t`.',
      semnatura: 'int in_secunde(TIMP t)', parametri: [{ nume: 't', tip: 'TIMP', rol: 'momentul' }],
      returneaza: { tip: 'int', rol: 'numărul de secunde' },
      indiciu: '`ore * 3600 + minute * 60 + secunde`.',
      solutie: solInSec,
      main: 'TIMP t;\nscanf("%d%d%d", &t.ora, &t.minut, &t.secunda);\nprintf("%d\\n", in_secunde(t));',
      teste: [{ input: inp([3, 45, 15]) }, { input: inp([0, 0, 0]) }, { input: inp([23, 59, 59]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Secundele ca TIMP',
      enunt: 'Scrie funcția `din_secunde`, care transformă un număr de secunde (mai mic decât `24 · 3600`) într-o valoare `TIMP`.',
      semnatura: 'TIMP din_secunde(int s)', parametri: [{ nume: 's', tip: 'int', rol: 'numărul de secunde, `0 ≤ s < 86400`' }],
      returneaza: { tip: 'TIMP', rol: 'ora, minutul și secunda corespunzătoare' },
      indiciu: '`ora = s / 3600`, `minut = s / 60 % 60`, `secunda = s % 60`.',
      solutie: solDinSec,
      main: 'int s;\nscanf("%d", &s);\nTIMP t = din_secunde(s);\nprintf("%d %d %d\\n", t.ora, t.minut, t.secunda);',
      teste: [{ input: inp(13515) }, { input: inp(59) }, { input: inp(86399), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Timpul scurs',
      enunt: 'Scrie funcția `timp_scurs`, care returnează timpul scurs de la momentul `a` până la momentul `b`. Dacă `b` e „mai devreme” decât `a`, înseamnă că s-a trecut de miezul nopții (de exemplu, de la `23:00:00` la `01:30:00` trec 2 ore și 30 de minute).\n\nFuncțiile de la a) și b) sunt deja în editor.',
      semnatura: 'TIMP timp_scurs(TIMP a, TIMP b)', parametri: [{ nume: 'a', tip: 'TIMP', rol: 'momentul de început' }, { nume: 'b', tip: 'TIMP', rol: 'momentul de sfârșit' }],
      returneaza: { tip: 'TIMP', rol: 'durata dintre cele două momente' },
      indiciu: 'Diferența în secunde, `in_secunde(b) - in_secunde(a)`; dacă e negativă, adaugi `24 * 3600`. Apoi o transformi înapoi cu `din_secunde`.',
      cod_initial: '{{cod:t1}}\n\n{{cod:t2}}\n\nTIMP timp_scurs(TIMP a, TIMP b)\n{\n    \n}\n',
      solutie: solScurs,
      main: `${read2T}\nTIMP d = timp_scurs(a, b);\nprintf("%d %d %d\\n", d.ora, d.minut, d.secunda);`,
      teste: [{ input: inp([3, 45, 15], [9, 44, 3]) }, { input: inp([23, 0, 0], [1, 30, 0]) }, { input: inp([10, 0, 0], [10, 0, 0]), ascuns: true }],
    }),
    prog({
      foloseste: ['t3'],
      enunt: 'Citește cele două momente și afișează `au trecut H ore, M minute si S secunde`.',
      intrare: 'Două linii, fiecare cu `ora minut secunda`.', iesire: 'Linia cu durata.',
      indiciu: 'Codul de la c) conține deja toate cele trei funcții.',
      main: `${read2T}\nTIMP d = timp_scurs(a, b);\nprintf("au trecut %d ore, %d minute si %d secunde\\n", d.ora, d.minut, d.secunda);`,
      teste: [{ input: inp([3, 45, 15], [9, 44, 3]) }, { input: inp([22, 30, 0], [0, 15, 30]) }, { input: inp([0, 0, 1], [0, 0, 0]), ascuns: true }],
    }),
  ],
});

// ================================================================ 4
const antetMoment = antetTimp + '\n' + c`typedef struct {
    int zi;
    int luna;
    int an;
} DATA;

typedef struct {
    DATA data;
    TIMP timp;
} MOMENT;
`;
const solSecUrm = c`int secunda_urmatoare(TIMP *t)
{
    t->secunda++;
    if (t->secunda == 60) {
        t->secunda = 0;
        t->minut++;
    }
    if (t->minut == 60) {
        t->minut = 0;
        t->ora++;
    }
    if (t->ora == 24) {
        t->ora = 0;
        return 1;
    }
    return 0;
}
`;
const solZiUrm = c`void ziua_urmatoare(DATA *d)
{
    int zile[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    if ((d->an % 4 == 0 && d->an % 100 != 0) || d->an % 400 == 0)
        zile[1] = 29;
    d->zi++;
    if (d->zi > zile[d->luna - 1]) {
        d->zi = 1;
        d->luna++;
    }
    if (d->luna > 12) {
        d->luna = 1;
        d->an++;
    }
}
`;
const solActual = solSecUrm + '\n' + solZiUrm + '\n' + c`void actualizeaza(MOMENT *m)
{
    if (secunda_urmatoare(&m->timp))
        ziua_urmatoare(&m->data);
}
`;
const readMoment = c`MOMENT m;
int k;
scanf("%d%d%d", &m.data.zi, &m.data.luna, &m.data.an);
scanf("%d%d%d", &m.timp.ora, &m.timp.minut, &m.timp.secunda);
scanf("%d", &k);`;
const printMoment = 'printf("%02d.%02d.%04d %02d:%02d:%02d\\n", m.data.zi, m.data.luna, m.data.an, m.timp.ora, m.timp.minut, m.timp.secunda);';
const r4 = P({
  id: 'actualizare-moment', titlu: 'Actualizarea unui moment (dată și oră)', sursa: src(4), antet: antetMoment,
  greu: true,
  enunt: 'Se definesc tipuri structură pentru un moment descris prin dată calendaristică (zi, lună, an) și moment de timp (oră, minute, secunde). Se cer: o funcție care incrementează momentul de timp cu o secundă, una care incrementează data cu o zi și o a treia, care o apelează pe prima și, dacă se trece de miezul nopții, pe a doua.',
  cerinte: ['secunda următoare (semnalează trecerea de miezul nopții);', 'ziua următoare (lunile și anii bisecți);', 'actualizarea completă a momentului;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Secunda următoare',
      enunt: 'Scrie funcția `secunda_urmatoare`, care adaugă o secundă momentului `*t` (cu trecere la minutul și ora următoare) și returnează `1` dacă s-a trecut de miezul nopții (`23:59:59` → `00:00:00`), altfel `0`.',
      semnatura: 'int secunda_urmatoare(TIMP *t)', parametri: [{ nume: 't', tip: 'TIMP *', rol: 'adresa momentului, pe care îl modifici' }],
      returneaza: { tip: 'int', rol: '`1` dacă s-a trecut de miezul nopții, altfel `0`' },
      indiciu: 'Crești `t->secunda`; dacă ajunge la 60, o faci 0 și crești minutul; la fel pentru minut și oră. Ora 24 devine 0 și atunci returnezi 1.',
      solutie: solSecUrm,
      main: 'TIMP t;\nscanf("%d%d%d", &t.ora, &t.minut, &t.secunda);\nint r = secunda_urmatoare(&t);\nprintf("%02d:%02d:%02d %d\\n", t.ora, t.minut, t.secunda, r);',
      teste: [{ input: inp([10, 15, 30]) }, { input: inp([23, 59, 59]) }, { input: inp([9, 59, 59]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Ziua următoare',
      enunt: 'Scrie funcția `ziua_urmatoare`, care trece data `*d` la ziua următoare, ținând cont de numărul de zile al lunii, de anii bisecți și de trecerea la anul următor.',
      semnatura: 'void ziua_urmatoare(DATA *d)', parametri: [{ nume: 'd', tip: 'DATA *', rol: 'adresa datei (validă), pe care o modifici' }],
      returneaza: voidR('Funcția modifică data.'),
      indiciu: 'Un vector local cu zilele lunilor (februarie 29 în an bisect). După `d->zi++`, dacă ziua depășește numărul de zile al lunii, treci la ziua 1 a lunii următoare; după decembrie urmează ianuarie din anul următor.',
      solutie: solZiUrm,
      main: 'DATA d;\nscanf("%d%d%d", &d.zi, &d.luna, &d.an);\nziua_urmatoare(&d);\nprintf("%02d.%02d.%04d\\n", d.zi, d.luna, d.an);',
      teste: [{ input: inp([28, 2, 2024]) }, { input: inp([31, 12, 2025]) }, { input: inp([28, 2, 2023]), ascuns: true }, { input: inp([30, 4, 2026]), ascuns: true }],
    }),
    fn({
      id: 't3', titlu: 'Actualizarea momentului',
      enunt: 'Scrie funcția `actualizeaza`, care adaugă o secundă momentului `*m` folosind `secunda_urmatoare` și, dacă s-a trecut de miezul nopții, trece și data la ziua următoare cu `ziua_urmatoare`.\n\nFuncțiile de la a) și b) sunt deja în editor.',
      semnatura: 'void actualizeaza(MOMENT *m)', parametri: [{ nume: 'm', tip: 'MOMENT *', rol: 'adresa momentului, pe care îl modifici' }],
      returneaza: voidR('Funcția modifică momentul.'),
      indiciu: 'Câmpurile structurii de la adresa `m` sunt `m->timp` și `m->data`; funcțiile primesc adresele lor: `&m->timp`, `&m->data`.',
      cod_initial: '{{cod:t1}}\n\n{{cod:t2}}\n\nvoid actualizeaza(MOMENT *m)\n{\n    \n}\n',
      solutie: solActual,
      main: `${readMoment}\nfor (int i = 0; i < k; i++)\n    actualizeaza(&m);\n${printMoment}`,
      teste: [{ input: inp([31, 12, 2025], [23, 59, 58], 3) }, { input: inp([6, 12, 2026], [10, 0, 0], 1) }, { input: inp([28, 2, 2024], [23, 0, 0], 3600), ascuns: true }],
    }),
    prog({
      foloseste: ['t3'],
      enunt: 'Citește un moment (data, apoi ora) și un număr `k`. Apelează de `k` ori funcția `actualizeaza` și afișează momentul final în forma `ZZ.LL.AAAA HH:MM:SS`.',
      intrare: 'Pe prima linie `zi luna an`, pe a doua `ora minut secunda`, pe a treia `k` (`0 ≤ k ≤ 1000000`).', iesire: 'Momentul final.',
      indiciu: 'Codul de la c) conține toate funcțiile. Afișarea cu zerouri în față: `%02d`, iar anul cu `%04d`.',
      main: `${readMoment}\nfor (int i = 0; i < k; i++)\n    actualizeaza(&m);\n${printMoment}`,
      teste: [{ input: inp([31, 12, 2025], [23, 59, 58], 3) }, { input: inp([1, 3, 2024], [0, 0, 0], 86400) }, { input: inp([27, 2, 2100], [12, 0, 0], 172800), ascuns: true }],
    }),
  ],
});

// ================================================================ 5
const antetFig = c`#define PI 3.14159265358979

typedef struct {
    char forma[11];   // "cerc" sau "dreptunghi"
    double raza;
    double latura1;
    double latura2;
} FIGURA;
`;
const solCitFig = c`void citeste_figura(FIGURA *f)
{
    scanf("%s", f->forma);
    if (strcmp(f->forma, "cerc") == 0)
        scanf("%lf", &f->raza);
    else
        scanf("%lf%lf", &f->latura1, &f->latura2);
}
`;
const solArie = c`double arie(FIGURA f)
{
    if (strcmp(f.forma, "cerc") == 0)
        return PI * f.raza * f.raza;
    return f.latura1 * f.latura2;
}
`;
const r5 = P({
  id: 'aria-figurilor', titlu: 'Aria unei figuri geometrice', sursa: src(5), antet: antetFig,
  enunt: 'Se definește un tip structură pentru o figură geometrică plană: denumirea formei figurii și, pentru cerc, raza, iar pentru dreptunghi, dimensiunile celor două laturi. Se cere o funcție care are ca rezultat aria unei figuri, folosită într-un program.',
  cerinte: ['citirea unei figuri;', 'aria unei figuri;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Citirea unei figuri',
      enunt: 'Scrie funcția `citeste_figura`, care citește denumirea formei (`cerc` sau `dreptunghi`), apoi raza (pentru cerc) sau cele două laturi (pentru dreptunghi).',
      semnatura: 'void citeste_figura(FIGURA *f)', parametri: [{ nume: 'f', tip: 'FIGURA *', rol: 'adresa structurii în care citești' }],
      returneaza: voidR('Valorile ajung în structura de la adresa `f`.'),
      indiciu: 'Citești denumirea cu `%s`, apoi decizi ce mai citești comparând-o cu `strcmp(f->forma, "cerc") == 0`.',
      solutie: solCitFig,
      main: 'FIGURA f = {"", 0, 0, 0};\nciteste_figura(&f);\nprintf("%s %.2f %.2f %.2f\\n", f.forma, f.raza, f.latura1, f.latura2);',
      teste: [{ input: inp(['cerc', 5]) }, { input: inp(['dreptunghi', 3, 4.5]) }],
    }),
    fn({
      id: 't2', titlu: 'Aria',
      enunt: 'Scrie funcția `arie`, care returnează aria figurii: `PI · raza²` pentru cerc, `latura1 · latura2` pentru dreptunghi.',
      semnatura: 'double arie(FIGURA f)', parametri: [{ nume: 'f', tip: 'FIGURA', rol: 'figura' }],
      returneaza: { tip: 'double', rol: 'aria figurii' },
      indiciu: 'Constanta `PI` e definită în declarațiile existente.',
      solutie: solArie,
      main: 'FIGURA f = {"", 0, 0, 0};\nscanf("%s", f.forma);\nif (strcmp(f.forma, "cerc") == 0)\n    scanf("%lf", &f.raza);\nelse\n    scanf("%lf%lf", &f.latura1, &f.latura2);\nprintf("%.2f\\n", arie(f));',
      teste: [{ input: inp(['cerc', 5]) }, { input: inp(['dreptunghi', 3, 4.5]) }, { input: inp(['cerc', 0.5]), ascuns: true }],
    }),
    prog({
      enunt: 'Citește `n` figuri și afișează, pentru fiecare, `forma: aria` cu 2 zecimale. La final afișează `aria totala: T`.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` figuri: denumirea și dimensiunile.', iesire: '`n` linii și linia `aria totala: …`.',
      indiciu: 'Un tablou `FIGURA v[20];` sau o singură variabilă refolosită în buclă.',
      main: 'int n;\ndouble total = 0;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    FIGURA f;\n    citeste_figura(&f);\n    printf("%s: %.2f\\n", f.forma, arie(f));\n    total += arie(f);\n}\nprintf("aria totala: %.2f\\n", total);',
      teste: [{ input: inp(2, ['cerc', 5], ['dreptunghi', 3, 4.5]) }, { input: inp(1, ['dreptunghi', 10, 10]) }, { input: inp(3, ['cerc', 1], ['cerc', 2], ['dreptunghi', 0.5, 8]), ascuns: true }],
    }),
  ],
});

// ================================================================ 6
const antetCx = c`typedef struct {
    double re;
    double im;
} COMPLEX;
`;
const solAfis = c`void afiseaza(COMPLEX z)
{
    if (z.im >= 0)
        printf("%.2f+%.2fi\n", z.re, z.im);
    else
        printf("%.2f-%.2fi\n", z.re, -z.im);
}
`;
const solCit = c`void citeste(COMPLEX *z)
{
    scanf("%lf%lf", &z->re, &z->im);
}
`;
const op = (name, body) => c`COMPLEX ${name}(COMPLEX a, COMPLEX b)
{
    COMPLEX r;
${body}
    return r;
}
`;
const solSuma = op('suma', '    r.re = a.re + b.re;\n    r.im = a.im + b.im;');
const solDif = op('diferenta', '    r.re = a.re - b.re;\n    r.im = a.im - b.im;');
const solProd = op('produs', '    r.re = a.re * b.re - a.im * b.im;\n    r.im = a.re * b.im + a.im * b.re;');
const solCat = op('impartire', '    double d = b.re * b.re + b.im * b.im;\n    r.re = (a.re * b.re + a.im * b.im) / d;\n    r.im = (a.im * b.re - a.re * b.im) / d;');
const solModul = c`double modul(COMPLEX z)
{
    return sqrt(z.re * z.re + z.im * z.im);
}
`;
const solArg = c`double argument(COMPLEX z)
{
    return atan2(z.im, z.re);
}
`;
const read2Cx = 'COMPLEX a, b;\nscanf("%lf%lf%lf%lf", &a.re, &a.im, &b.re, &b.im);';
const AB = [{ nume: 'a', tip: 'COMPLEX', rol: 'primul număr' }, { nume: 'b', tip: 'COMPLEX', rol: 'al doilea număr' }];
const Z = [{ nume: 'z', tip: 'COMPLEX', rol: 'numărul complex' }];
const opTask = (id, titlu, name, formula, sol, tests, extra = '') => fn({
  id, titlu,
  enunt: `Scrie funcția \`${name}\`, care returnează ${formula}.${extra}`,
  semnatura: `COMPLEX ${name}(COMPLEX a, COMPLEX b)`, parametri: AB,
  returneaza: { tip: 'COMPLEX', rol: 'rezultatul operației' },
  indiciu: 'Declari o variabilă locală `COMPLEX r;`, îi calculezi câmpurile `re` și `im` după formulă și o returnezi.',
  solutie: sol,
  main: `${read2Cx}\nCOMPLEX r = ${name}(a, b);\nprintf("%.2f %.2f\\n", r.re, r.im);`,
  teste: tests,
});
const CX = [[3, 4, 1, -2], [1.5, 0, 0, 2], [-1, -1, 2, 3]];
const r6 = P({
  id: 'operatii-numere-complexe', titlu: 'Operații cu numere complexe', sursa: src(6), antet: antetCx,
  includes: INCLUDES + '#include <math.h>\n',
  enunt: 'Se definește un tip structură pentru numere complexe și, cu ajutorul lui, se simulează operațiile cu numere complexe: adunarea, scăderea, înmulțirea, împărțirea, modulul, argumentul, partea reală și partea imaginară. Se cer și funcții care citesc de la tastatură și afișează un număr complex.',
  cerinte: ['afișarea unui număr complex;', 'citirea unui număr complex;', 'suma;', 'diferența;', 'produsul;', 'împărțirea;', 'modulul;', 'argumentul;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Afișarea',
      enunt: 'Scrie funcția `afiseaza`, care afișează numărul în forma `a+bi` sau `a-bi`, cu câte 2 zecimale (de exemplu `3.00+4.00i`, `1.50-2.00i`), urmată de `\\n`.',
      semnatura: 'void afiseaza(COMPLEX z)', parametri: Z, returneaza: voidR('Funcția afișează numărul.'),
      indiciu: 'Dacă partea imaginară e negativă, afișezi `-` și valoarea ei absolută.',
      solutie: solAfis,
      main: 'COMPLEX z;\nscanf("%lf%lf", &z.re, &z.im);\nafiseaza(z);',
      teste: [{ input: inp([3, 4]) }, { input: inp([1.5, -2]) }, { input: inp([0, 0]), ascuns: true }],
    }),
    fn({
      id: 't2', titlu: 'Citirea',
      enunt: 'Scrie funcția `citeste`, care citește în `*z` partea reală și partea imaginară.',
      semnatura: 'void citeste(COMPLEX *z)', parametri: [{ nume: 'z', tip: 'COMPLEX *', rol: 'adresa numărului în care citești' }],
      returneaza: voidR('Valorile ajung la adresa `z`.'),
      indiciu: '`scanf("%lf%lf", &z->re, &z->im);`',
      solutie: solCit,
      main: 'COMPLEX z;\nciteste(&z);\nprintf("%.2f %.2f\\n", z.re, z.im);',
      teste: [{ input: inp([3, 4]) }, { input: inp([-0.5, 7.25]) }],
    }),
    opTask('t3', 'Suma', 'suma', '`a + b`: se adună separat părțile reale și cele imaginare', solSuma, CX.map((x, i) => ({ input: inp(x), ascuns: i === 2 }))),
    opTask('t4', 'Diferența', 'diferenta', '`a - b`', solDif, CX.map((x, i) => ({ input: inp(x), ascuns: i === 2 }))),
    opTask('t5', 'Produsul', 'produs', '`a · b = (a.re·b.re − a.im·b.im) + (a.re·b.im + a.im·b.re)i`', solProd, CX.map((x, i) => ({ input: inp(x), ascuns: i === 2 }))),
    opTask('t6', 'Împărțirea', 'impartire', '`a / b`. Se înmulțesc numărătorul și numitorul cu conjugatul lui `b`: cu `d = b.re² + b.im²`, partea reală e `(a.re·b.re + a.im·b.im) / d`, iar cea imaginară `(a.im·b.re − a.re·b.im) / d`', solCat, CX.map((x, i) => ({ input: inp(x), ascuns: i === 2 })), ' Se garantează că `b ≠ 0`.'),
    fn({
      id: 't7', titlu: 'Modulul',
      enunt: 'Scrie funcția `modul`, care returnează `|z| = √(re² + im²)`.',
      semnatura: 'double modul(COMPLEX z)', parametri: Z, returneaza: { tip: 'double', rol: 'modulul' },
      indiciu: '`sqrt` din `math.h`.',
      solutie: solModul,
      main: 'COMPLEX z;\nscanf("%lf%lf", &z.re, &z.im);\nprintf("%.4f\\n", modul(z));',
      teste: [{ input: inp([3, 4]) }, { input: inp([-1, 1]) }, { input: inp([0, -2]), ascuns: true }],
    }),
    fn({
      id: 't8', titlu: 'Argumentul',
      enunt: 'Scrie funcția `argument`, care returnează argumentul lui `z`, în radiani, în intervalul `(−π, π]`.',
      semnatura: 'double argument(COMPLEX z)', parametri: Z, returneaza: { tip: 'double', rol: 'argumentul, în radiani' },
      indiciu: '`atan2(im, re)` din `math.h` calculează direct unghiul, în cadranul corect.',
      solutie: solArg,
      main: 'COMPLEX z;\nscanf("%lf%lf", &z.re, &z.im);\nprintf("%.4f\\n", argument(z));',
      teste: [{ input: inp([1, 1]) }, { input: inp([-1, 0]) }, { input: inp([0, -2]), ascuns: true }],
    }),
    prog({
      foloseste: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'],
      enunt: 'Citește două numere complexe `a` și `b` și afișează, pe linii separate, cu etichetele de mai jos:\n\n- `a = …`, `b = …`, `a + b = …`, `a - b = …`, `a * b = …` (cu funcția de afișare);\n- `a / b = …` sau, dacă `b` este 0, `impartire imposibila`;\n- `|a| = …` și `arg a = …` (cu 4 zecimale);\n- `Re a = …` și `Im a = …` (cu 2 zecimale).',
      intrare: 'Două linii, fiecare cu partea reală și partea imaginară.', iesire: 'Liniile de mai sus.',
      indiciu: 'Eticheta se afișează cu `printf("a + b = ");`, urmată de apelul `afiseaza(suma(a, b));`.',
      main: c`COMPLEX a, b;
citeste(&a);
citeste(&b);
printf("a = ");
afiseaza(a);
printf("b = ");
afiseaza(b);
printf("a + b = ");
afiseaza(suma(a, b));
printf("a - b = ");
afiseaza(diferenta(a, b));
printf("a * b = ");
afiseaza(produs(a, b));
if (b.re == 0 && b.im == 0) {
    printf("impartire imposibila\n");
} else {
    printf("a / b = ");
    afiseaza(impartire(a, b));
}
printf("|a| = %.4f\n", modul(a));
printf("arg a = %.4f\n", argument(a));
printf("Re a = %.2f\nIm a = %.2f\n", a.re, a.im);`,
      teste: [{ input: inp([3, 4], [1, -2]) }, { input: inp([1, 1], [0, 0]) }, { input: inp([-2, 0.5], [3, 1]), ascuns: true }],
    }),
  ],
});

// ================================================================ 7
const antetStud = c`typedef struct {
    char nume[21];
    int nota1;
    int nota2;
    double media;
} STUDENT;
`;
const solMedii = c`void calculeaza_medii(STUDENT v[], int n)
{
    for (int i = 0; i < n; i++)
        v[i].media = (v[i].nota1 + v[i].nota2) / 2.0;
}
`;
const solSortMedii = c`void sorteaza(STUDENT v[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (v[i].media < v[j].media ||
                (v[i].media == v[j].media && strcmp(v[i].nume, v[j].nume) > 0)) {
                STUDENT aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
}
`;
const readSt = c`STUDENT v[50];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++)
    scanf("%s%d%d", v[i].nume, &v[i].nota1, &v[i].nota2);`;
const ST = [6, ['Popa', 8, 9], ['Ionescu', 10, 7], ['Barbu', 9, 8], ['Albu', 7, 10], ['Dinu', 10, 10], ['Cazan', 5, 6]];
const VS = [{ nume: 'v', tip: 'STUDENT v[]', rol: 'tabloul de studenți' }, { nume: 'n', tip: 'int', rol: 'numărul de studenți' }];
const r7 = P({
  id: 'studenti-dupa-medie', titlu: 'Studenții ordonați după medie', sursa: src(7), antet: antetStud,
  enunt: 'Pentru `n` studenți se citesc numele și două note la „Programarea calculatoarelor”. Se calculează media fiecărui student și se afișează studenții în ordinea descrescătoare a mediilor, iar la medii egale în ordine alfabetică.',
  cerinte: ['calcularea mediilor;', 'sortarea după medie și nume;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Mediile',
      enunt: 'Scrie funcția `calculeaza_medii`, care completează câmpul `media` al fiecărui student cu media celor două note.',
      semnatura: 'void calculeaza_medii(STUDENT v[], int n)', parametri: VS, returneaza: voidR('Funcția completează câmpul `media`.'),
      indiciu: 'Împarte la `2.0`, nu la `2`, ca să nu pierzi zecimalele.',
      solutie: solMedii,
      main: `${readSt}\ncalculeaza_medii(v, n);\nfor (int i = 0; i < n; i++)\n    printf("%s %.2f\\n", v[i].nume, v[i].media);`,
      teste: [{ input: inp(...ST) }, { input: inp(1, ['Unic', 9, 10]) }],
    }),
    fn({
      id: 't2', titlu: 'Sortarea',
      enunt: 'Scrie funcția `sorteaza`, care ordonează tabloul descrescător după medie, iar la medii egale alfabetic după nume.',
      semnatura: 'void sorteaza(STUDENT v[], int n)', parametri: VS, returneaza: voidR('Funcția modifică tabloul.'),
      indiciu: 'Interschimbi `v[i]` cu `v[j]` dacă `v[i].media < v[j].media`, sau dacă mediile sunt egale și `strcmp(v[i].nume, v[j].nume) > 0`.',
      solutie: solSortMedii,
      main: `${readSt}\nfor (int i = 0; i < n; i++)\n    v[i].media = (v[i].nota1 + v[i].nota2) / 2.0;\nsorteaza(v, n);\nfor (int i = 0; i < n; i++)\n    printf("%s\\n", v[i].nume);`,
      teste: [{ input: inp(...ST) }, { input: inp(3, ['C', 8, 8], ['B', 9, 7], ['A', 7, 9]) }],
    }),
    prog({
      enunt: 'Citește studenții, calculează mediile, sortează și afișează fiecare student pe câte o linie, în forma `nume media` (media cu 2 zecimale).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 50`), apoi `n` linii `nume nota1 nota2`.', iesire: '`n` linii.',
      indiciu: 'Întâi mediile, apoi sortarea, apoi afișarea.',
      main: `${readSt}\ncalculeaza_medii(v, n);\nsorteaza(v, n);\nfor (int i = 0; i < n; i++)\n    printf("%s %.2f\\n", v[i].nume, v[i].media);`,
      teste: [{ input: inp(...ST) }, { input: inp(2, ['Zeta', 10, 9], ['Alfa', 9, 10]) }, { input: inp(4, ['D', 5, 5], ['C', 6, 4], ['B', 10, 1], ['A', 1, 9]), ascuns: true }],
    }),
  ],
});

// ================================================================ 8
const antetConc = c`typedef struct {
    char nume[21];
    char prenume[21];
    int varsta;
    int puncte[6];    // punctajele la cele 6 probe (cel mult 100)
    int total;
} CONCURENT;
`;
const solTotal = c`void calculeaza_total(CONCURENT v[], int n)
{
    for (int i = 0; i < n; i++) {
        v[i].total = 0;
        for (int j = 0; j < 6; j++)
            v[i].total += v[i].puncte[j];
    }
}
`;
const solClasament = c`void sorteaza_clasament(CONCURENT v[], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++)
            if (v[i].total < v[i + 1].total ||
                (v[i].total == v[i + 1].total && v[i].varsta > v[i + 1].varsta)) {
                CONCURENT aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                schimbat = 1;
            }
    } while (schimbat);
}
`;
const solPremii = c`void afiseaza_premii(CONCURENT v[], int n)
{
    char *premiu[] = {"I", "II", "III"};
    int p = 0, i = 0;
    while (i < n && p < 3) {
        printf("Premiul %s:\n", premiu[p]);
        int t = v[i].total;
        while (i < n && v[i].total == t) {
            printf("%s %s, %d ani, %d puncte\n", v[i].prenume, v[i].nume, v[i].varsta, v[i].total);
            i++;
        }
        p++;
    }
}
`;
const readConc = c`CONCURENT v[30];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%s%s%d", v[i].nume, v[i].prenume, &v[i].varsta);
    for (int j = 0; j < 6; j++)
        scanf("%d", &v[i].puncte[j]);
}`;
const CC = [6,
  ['Popa', 'Ana', 15, 90, 85, 80, 95, 88, 92],
  ['Ilie', 'Dan', 14, 80, 80, 80, 80, 80, 80],
  ['Matei', 'Ioana', 13, 90, 85, 80, 95, 88, 92],
  ['Radu', 'Mihai', 16, 70, 75, 80, 85, 90, 95],
  ['Stan', 'Elena', 12, 100, 100, 100, 100, 100, 30],
  ['Vlad', 'Sorin', 15, 50, 60, 70, 80, 90, 100]];
const VC = [{ nume: 'v', tip: 'CONCURENT v[]', rol: 'tabloul de concurenți' }, { nume: 'n', tip: 'int', rol: 'numărul de concurenți' }];
const r8 = P({
  id: 'concurs-gimnastica', titlu: 'Concursul de gimnastică', sursa: src(8), antet: antetConc,
  greu: true,
  enunt: 'La un concurs de gimnastică se înregistrează datele a `n` concurenți: nume, prenume, vârstă, rezultatele la 6 probe (punctaje ≤ 100) și punctajul general (suma celor 6 punctaje). Se cere clasamentul și premiile I, II și III. Concurenții cu punctaje egale primesc același premiu, iar la un premiu sunt afișați în ordinea crescătoare a vârstei.',
  cerinte: ['punctajul general al fiecărui concurent;', 'sortarea pentru clasament;', 'afișarea premiilor;', 'programul complet.'],
  taskuri: [
    fn({
      id: 't1', titlu: 'Punctajul general',
      enunt: 'Scrie funcția `calculeaza_total`, care completează câmpul `total` al fiecărui concurent cu suma celor 6 punctaje.',
      semnatura: 'void calculeaza_total(CONCURENT v[], int n)', parametri: VC, returneaza: voidR('Funcția completează câmpul `total`.'),
      indiciu: 'Câmpul `puncte` e un vector: `v[i].puncte[j]`.',
      solutie: solTotal,
      main: `${readConc}\ncalculeaza_total(v, n);\nfor (int i = 0; i < n; i++)\n    printf("%s %d\\n", v[i].nume, v[i].total);`,
      teste: [{ input: inp(...CC) }, { input: inp(1, ['X', 'Y', 10, 1, 2, 3, 4, 5, 6]) }],
    }),
    fn({
      id: 't2', titlu: 'Clasamentul',
      enunt: 'Scrie funcția `sorteaza_clasament`, care ordonează tabloul descrescător după `total`, iar la punctaje egale crescător după vârstă (cei mai tineri primii). La egalitate și de vârstă, ordinea din tablou se păstrează.',
      semnatura: 'void sorteaza_clasament(CONCURENT v[], int n)', parametri: VC, returneaza: voidR('Funcția modifică tabloul.'),
      indiciu: 'Metoda bulelor, care păstrează ordinea elementelor egale; criteriul secundar, vârsta, se verifică doar când totalurile sunt egale.',
      solutie: solClasament,
      main: `${readConc}\nfor (int i = 0; i < n; i++) {\n    v[i].total = 0;\n    for (int j = 0; j < 6; j++)\n        v[i].total += v[i].puncte[j];\n}\nsorteaza_clasament(v, n);\nfor (int i = 0; i < n; i++)\n    printf("%s %d %d\\n", v[i].nume, v[i].total, v[i].varsta);`,
      teste: [{ input: inp(...CC) }, { input: inp(2, ['A', 'a', 20, 1, 1, 1, 1, 1, 1], ['B', 'b', 10, 1, 1, 1, 1, 1, 1]) }],
    }),
    fn({
      id: 't3', titlu: 'Premiile',
      enunt: 'Tabloul e deja ordonat ca la punctul b). Scrie funcția `afiseaza_premii`, care afișează premiile: cel mai mare punctaj primește premiul I, următorul punctaj distinct premiul II, apoi premiul III. Pentru fiecare premiu acordat se afișează linia `Premiul I:` (respectiv `II`, `III`), urmată de câte o linie `Prenume Nume, V ani, P puncte` pentru fiecare concurent premiat. Dacă sunt mai puțin de trei punctaje distincte, se acordă mai puține premii.',
      semnatura: 'void afiseaza_premii(CONCURENT v[], int n)', parametri: [{ ...VC[0], rol: 'tabloul, ordonat ca în clasament' }, VC[1]],
      returneaza: voidR('Funcția afișează premiile.'),
      indiciu: 'Parcurgi tabloul în grupuri de concurenți cu același total. Pentru fiecare grup afișezi eticheta premiului; numele premiilor le poți pune într-un tablou: `char *premiu[] = {"I", "II", "III"};`.',
      solutie: solPremii,
      main: `${readConc}\nfor (int i = 0; i < n; i++) {\n    v[i].total = 0;\n    for (int j = 0; j < 6; j++)\n        v[i].total += v[i].puncte[j];\n}\nfor (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n        if (v[j].total < v[j + 1].total || (v[j].total == v[j + 1].total && v[j].varsta > v[j + 1].varsta)) {\n            CONCURENT aux = v[j];\n            v[j] = v[j + 1];\n            v[j + 1] = aux;\n        }\nafiseaza_premii(v, n);`,
      teste: [{ input: inp(...CC) }, { input: inp(2, ['A', 'a', 20, 1, 1, 1, 1, 1, 1], ['B', 'b', 10, 1, 1, 1, 1, 1, 1]) }],
    }),
    prog({
      enunt: 'Citește concurenții (`nume prenume varsta` și cele 6 punctaje), calculează punctajele generale, realizează clasamentul și afișează premiile, ca la punctul c).',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 30`), apoi `n` linii `nume prenume varsta p1 p2 p3 p4 p5 p6`.', iesire: 'Premiile, în forma de la punctul c).',
      indiciu: 'Cele trei funcții, apelate în ordine.',
      main: `${readConc}\ncalculeaza_total(v, n);\nsorteaza_clasament(v, n);\nafiseaza_premii(v, n);`,
      teste: [{ input: inp(...CC) }, { input: inp(1, ['Unic', 'Ion', 9, 10, 10, 10, 10, 10, 10]) }, { input: inp(4, ['A', 'a', 12, 5, 5, 5, 5, 5, 5], ['B', 'b', 11, 6, 6, 6, 6, 6, 0], ['C', 'c', 13, 1, 1, 1, 1, 1, 1], ['D', 'd', 14, 2, 2, 2, 2, 2, 2]), ascuns: true }],
    }),
  ],
});

// ================================================================ 9
const antetAng = c`typedef struct {
    int zi;
    int luna;
    int an;
} DATA;

typedef struct {
    char nume[21];
    char prenume[21];
    DATA nastere;
    DATA angajare;
    char functie[21];
    char telefon[21];   // valid: exact 10 cifre
    int salariu;
} ANGAJAT;
`;
const solDataVal = c`int data_valida(DATA d)
{
    int zile[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    if ((d.an % 4 == 0 && d.an % 100 != 0) || d.an % 400 == 0)
        zile[1] = 29;
    return d.an >= 1900 && d.luna >= 1 && d.luna <= 12 && d.zi >= 1 && d.zi <= zile[d.luna - 1];
}
`;
const solTel = c`int telefon_valid(char *t)
{
    int n = strlen(t);
    if (n != 10)
        return 0;
    for (int i = 0; i < n; i++)
        if (t[i] < '0' || t[i] > '9')
            return 0;
    return 1;
}
`;
const solSortAng = c`void sorteaza_angajati(ANGAJAT v[], int n)
{
    int schimbat;
    do {
        schimbat = 0;
        for (int i = 0; i < n - 1; i++) {
            int cmp = strcmp(v[i].functie, v[i + 1].functie);
            if (cmp > 0 || (cmp == 0 && v[i].salariu < v[i + 1].salariu)) {
                ANGAJAT aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                schimbat = 1;
            }
        }
    } while (schimbat);
}
`;
const solVarsta = c`void aceeasi_varsta(ANGAJAT v[], int n)
{
    int k = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (v[i].nastere.an == v[j].nastere.an && v[i].salariu != v[j].salariu) {
                printf("%s %s - %s %s\n", v[i].nume, v[i].prenume, v[j].nume, v[j].prenume);
                k++;
            }
    if (k == 0)
        printf("nicio pereche\n");
}
`;
const solTelPren = c`void acelasi_prenume_telefon(ANGAJAT v[], int n)
{
    int k = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (strcmp(v[i].prenume, v[j].prenume) == 0 && strncmp(v[i].telefon, v[j].telefon, 4) == 0) {
                printf("%s %s - %s %s\n", v[i].nume, v[i].prenume, v[j].nume, v[j].prenume);
                k++;
            }
    if (k == 0)
        printf("nicio pereche\n");
}
`;
const readAngOne = c`scanf("%s%s%d%d%d%d%d%d%s%s%d", a.nume, a.prenume, &a.nastere.zi, &a.nastere.luna, &a.nastere.an,
      &a.angajare.zi, &a.angajare.luna, &a.angajare.an, a.functie, a.telefon, &a.salariu);`;
const readAng = c`ANGAJAT v[20];
int n;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    ANGAJAT a;
    ${readAngOne.split('\n').join('\n    ')}
    v[i] = a;
}`;
const ANG = [5,
  ['Popescu', 'Ana', 12, 3, 1990, 1, 9, 2015, 'inginer', '0722123456', 7000],
  ['Ionescu', 'Dan', 5, 7, 1985, 15, 2, 2010, 'contabil', '0744111222', 5000],
  ['Matei', 'Ana', 30, 11, 1990, 1, 6, 2018, 'inginer', '0722999888', 8000],
  ['Radu', 'Ion', 1, 1, 1985, 3, 3, 2012, 'contabil', '0755000111', 5000],
  ['Stan', 'Dan', 9, 9, 1992, 1, 1, 2020, 'analist', '0744777666', 6500]];
const ANGbad = [6,
  ...ANG.slice(1),
  ['Greseala', 'Data', 31, 2, 1999, 1, 1, 2020, 'inginer', '0722000000', 4000]];
const VA = [{ nume: 'v', tip: 'ANGAJAT v[]', rol: 'tabloul de angajați' }, { nume: 'n', tip: 'int', rol: 'numărul de angajați' }];
const printAng = 'for (int i = 0; i < n; i++)\n    printf("%s %s, %s, %d\\n", v[i].nume, v[i].prenume, v[i].functie, v[i].salariu);';
const r9 = P({
  id: 'evidenta-angajati', titlu: 'Evidența angajaților', sursa: src(9), antet: antetAng,
  greu: true,
  enunt: 'Se citesc datele angajaților unei firme: nume, prenume, data nașterii, data angajării, funcția, numărul de telefon și salariul. La citire se fac verificările necesare pentru ca datele să fie corecte. Se cere:',
  cerinte: [
    'validarea unei date calendaristice;',
    'validarea numărului de telefon (10 cifre);',
    'afișarea angajaților în ordinea alfabetică a funcției, iar în cadrul aceleiași funcții descrescător după salariu;',
    'angajații care au aceeași vârstă, dar salarii diferite;',
    'angajații cu același prenume ale căror numere de telefon încep cu aceleași 4 cifre;',
    'programul complet.',
  ],
  taskuri: [
    fn({
      id: 't1', titlu: 'Data e validă?',
      enunt: 'Scrie funcția `data_valida`, care returnează `1` dacă data e validă (anul cel puțin 1900, luna între 1 și 12, ziua în limitele lunii, cu februarie de 29 de zile în anii bisecți), și `0` altfel.',
      semnatura: 'int data_valida(DATA d)', parametri: [{ nume: 'd', tip: 'DATA', rol: 'data verificată' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: 'Un vector local cu zilele lunilor; un an e bisect dacă `(an % 4 == 0 && an % 100 != 0) || an % 400 == 0`.',
      solutie: solDataVal,
      main: 'int t;\nscanf("%d", &t);\nfor (int k = 0; k < t; k++) {\n    DATA d;\n    scanf("%d%d%d", &d.zi, &d.luna, &d.an);\n    printf("%d\\n", data_valida(d));\n}',
      teste: [{ input: inp(4, [29, 2, 2024], [29, 2, 2023], [31, 6, 2000], [15, 8, 1850]) }, { input: inp(2, [1, 13, 2000], [31, 12, 1999]) }],
    }),
    fn({
      id: 't2', titlu: 'Telefonul e valid?',
      enunt: 'Scrie funcția `telefon_valid`, care returnează `1` dacă șirul are exact 10 caractere, toate cifre, și `0` altfel.',
      semnatura: 'int telefon_valid(char *t)', parametri: [{ nume: 't', tip: 'char *t', rol: 'numărul de telefon, ca șir' }],
      returneaza: { tip: 'int', rol: '`1` sau `0`' },
      indiciu: 'Verifici lungimea cu `strlen`, apoi fiecare caracter.',
      solutie: solTel,
      main: 'int t;\nchar s[21];\nscanf("%d", &t);\nfor (int k = 0; k < t; k++) {\n    scanf("%s", s);\n    printf("%d\\n", telefon_valid(s));\n}',
      teste: [{ input: inp(4, '0722123456', '072212345', '07221234x6', '07221234567') }],
    }),
    fn({
      id: 't3', titlu: 'Ordonarea după funcție și salariu',
      enunt: 'Scrie funcția `sorteaza_angajati`, care ordonează tabloul alfabetic după `functie`, iar la aceeași funcție descrescător după `salariu`. Angajații cu aceeași funcție și același salariu își păstrează ordinea din tablou.',
      semnatura: 'void sorteaza_angajati(ANGAJAT v[], int n)', parametri: VA, returneaza: voidR('Funcția modifică tabloul.'),
      indiciu: 'Criteriul principal cu `strcmp`; doar când e 0 compari salariile. Ca să se păstreze ordinea elementelor egale, folosește metoda bulelor (compară vecinii `v[i]` și `v[i + 1]`).',
      solutie: solSortAng,
      main: `${readAng}\nsorteaza_angajati(v, n);\n${printAng}`,
      teste: [{ input: inp(...ANG) }],
    }),
    fn({
      id: 't4', titlu: 'Aceeași vârstă, salarii diferite',
      enunt: 'Scrie funcția `aceeasi_varsta`, care afișează fiecare pereche de angajați (în ordinea din tablou, `i < j`) născuți în același an și cu salarii diferite, în forma `Nume1 Prenume1 - Nume2 Prenume2`. Dacă nu există nicio pereche, afișează `nicio pereche`. Aici, „aceeași vârstă” înseamnă același an de naștere.',
      semnatura: 'void aceeasi_varsta(ANGAJAT v[], int n)', parametri: VA, returneaza: voidR('Funcția afișează perechile.'),
      indiciu: 'Două bucle după perechi; anul de naștere este `v[i].nastere.an`.',
      solutie: solVarsta,
      main: `${readAng}\naceeasi_varsta(v, n);`,
      teste: [{ input: inp(...ANG) }, { input: inp(2, ANG[1], ANG[5]) }],
    }),
    fn({
      id: 't5', titlu: 'Același prenume, același început de telefon',
      enunt: 'Scrie funcția `acelasi_prenume_telefon`, care afișează fiecare pereche de angajați (`i < j`) cu același prenume și ale căror numere de telefon încep cu exact aceleași 4 cifre, în forma `Nume1 Prenume1 - Nume2 Prenume2`, sau `nicio pereche`.',
      semnatura: 'void acelasi_prenume_telefon(ANGAJAT v[], int n)', parametri: VA, returneaza: voidR('Funcția afișează perechile.'),
      indiciu: '`strncmp(a, b, 4) == 0` compară doar primele 4 caractere.',
      solutie: solTelPren,
      main: `${readAng}\nacelasi_prenume_telefon(v, n);`,
      teste: [{ input: inp(...ANG) }, { input: inp(2, ANG[1], ANG[2]) }],
    }),
    prog({
      enunt: 'Citește `n` angajați. Un angajat cu o dată invalidă, cu telefonul invalid sau cu salariul ≤ 0 nu se păstrează; pentru el afișează `date invalide: Nume Prenume`. Apoi afișează, pentru angajații păstrați:\n\n- linia `a)` și angajații ordonați ca la punctul c), câte unul pe linie, în forma `Nume Prenume, functie, salariu`;\n- linia `b)` și perechile de la punctul d), în ordinea citirii;\n- linia `c)` și perechile de la punctul e), în ordinea citirii.',
      intrare: 'Pe prima linie `n` (`1 ≤ n ≤ 20`), apoi `n` linii `nume prenume zi luna an zi luna an functie telefon salariu` (prima dată e nașterea, a doua angajarea).',
      iesire: 'Eventualele mesaje `date invalide: …`, apoi secțiunile `a)`, `b)`, `c)`.',
      indiciu: 'Citești fiecare angajat într-o variabilă `ANGAJAT a`, îl verifici și doar dacă e corect îl adaugi în tablou. Pentru `a)` sortezi o **copie** a tabloului, ca perechile de la `b)` și `c)` să rămână în ordinea citirii.',
      main: c`ANGAJAT v[20], w[20];
int n, k = 0;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    ANGAJAT a;
    ${readAngOne.split('\n').join('\n    ')}
    if (data_valida(a.nastere) && data_valida(a.angajare) && telefon_valid(a.telefon) && a.salariu > 0)
        v[k++] = a;
    else
        printf("date invalide: %s %s\n", a.nume, a.prenume);
}
for (int i = 0; i < k; i++)
    w[i] = v[i];
sorteaza_angajati(w, k);
printf("a)\n");
for (int i = 0; i < k; i++)
    printf("%s %s, %s, %d\n", w[i].nume, w[i].prenume, w[i].functie, w[i].salariu);
printf("b)\n");
aceeasi_varsta(v, k);
printf("c)\n");
acelasi_prenume_telefon(v, k);`,
      teste: [{ input: inp(...ANG) }, { input: inp(...ANGbad) }, { input: inp(2, ['A', 'B', 1, 1, 2000, 1, 1, 2020, 'x', '0700000000', 0], ['C', 'D', 1, 1, 2000, 1, 1, 2020, 'x', '07000', 100]), ascuns: true }],
    }),
  ],
});

export default {
  id: 'structuri-propuse',
  titlu: 'Tipul structură – probleme propuse',
  sursa: 'Lista de probleme propuse pentru tipul structură',
  recapitulare,
  probleme: [r1, r2, r3, r4, r5, r6, r7, r8, r9],
};
