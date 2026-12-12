// Capitolul 11 „Directive preprocesor. Funcții cu număr variabil de parametri” — doar recapitulare (din curs);
// nu există fișă de laborator pentru acest capitol.
const recapitulare = `
Directivele preprocesor sunt comenzi pentru **compilator**, nu pentru procesor: se execută înainte de compilarea propriu-zisă și modifică textul programului sursă. Toate încep cu \`#\` și **nu** se termină cu \`;\`.

### \`#define\` pentru constante

~~~c
#define PI 3.14159          // fără = și fără ; la final
#define DOI_PI 2.0 * PI     // se poate folosi o altă definiție

aria = PI * r * r;          // preprocesorul înlocuiește PI cu 3.14159
~~~

- Prin convenție, numele se scriu **cu majuscule**, ca să se deosebească de variabile.
- Avantaje: programul e mai clar, iar valoarea se schimbă într-un singur loc.
- Înlocuirea e **textuală**: preprocesorul nu știe C, doar copiază textul.
- O definiție lungă poate continua pe linia următoare cu \`\\\` la sfârșitul liniei.

### Macro-definiții (macro-instrucțiuni)

~~~c
#define LA_PATRAT(x) ((x) * (x))    // între nume și ( NU se pune spațiu
#define MAX(a, b) (((a) > (b)) ? (a) : (b))

y = LA_PATRAT(v + 1);               // devine ((v + 1) * (v + 1))
~~~

- Avantaj față de o funcție: merge pentru orice tip (\`int\`, \`double\`…).
- **Capcana parantezelor:** cu \`#define LA_PATRAT(x) x*x\`, \`LA_PATRAT(v+1)\` devine \`v+1*v+1\`; cu \`#define SUM(x,y) (x)+(y)\`, \`10*SUM(3,4)\` devine \`10*3+4\`. Regula: paranteze în jurul **fiecărui argument** și în jurul **întregii expresii**.
- **Capcana efectelor secundare:** \`MAX(i++, j)\` poate incrementa \`i\` de două ori, pentru că argumentul apare de două ori în text.
- Toate argumentele declarate trebuie folosite, iar la apel numărul de argumente trebuie să fie același ca la definire.
- \`#x\` transformă argumentul în **șir de caractere**: cu \`#define OUT(x) printf(#x " este egal cu %d.\\n", x)\`, \`OUT(valoare);\` afișează \`valoare este egal cu 123.\`
- \`##\` **lipește** două simboluri: cu \`#define TEST(x) functie##x\`, \`TEST(1)\` devine \`functie1\`.

### \`#include\`

~~~c
#include <stdio.h>      // fișier header al compilatorului (căutat în directorul bibliotecilor)
#include "arii.h"       // fișier header propriu (căutat întâi în directorul curent)
~~~

- Conținutul fișierului e copiat în locul directivei.
- Un **fișier header** (\`.h\`) conține declarații: constante (\`#define\`), definiții de tipuri, prototipuri de funcții. Așa le poți folosi în mai multe programe.

### Compilarea condiționată: \`#if\`, \`#elif\`, \`#else\`, \`#endif\`

~~~c
#define DEBUG 1

#if DEBUG == 1
    printf("x = %d\\n", x);     // se compilează doar dacă DEBUG e 1
#endif

#if TARA == 1
    #include "romania.h"
#elif TARA == 2
    #include "franta.h"
#else
    #include "implicit.h"
#endif
~~~

- Se compilează **cel mult un** bloc: primul a cărui condiție e adevărată (sau blocul \`#else\`).
- \`#if defined(NUME)\` (sau \`#ifdef NUME\`) verifică dacă \`NUME\` a fost definit; \`#if !defined(NUME)\` (sau \`#ifndef NUME\`), dacă nu.
- Tiparul care împiedică includerea de două ori a unui header:

~~~c
#ifndef ARII_H
#define ARII_H
...                     // conținutul header-ului
#endif
~~~

### \`#undef\`

\`#undef DEBUG\` anulează o definiție; de acolo încolo numele nu mai e definit. Împreună cu \`#define\` și \`#if\`, permite activarea și dezactivarea unor porțiuni de cod.

### Macro-uri predefinite

- \`__FILE__\`: numele fișierului sursă; \`__LINE__\`: numărul liniei curente;
- \`__DATE__\`, \`__TIME__\`: data și ora compilării.

Utile în mesajele de eroare: \`printf("%s, linia %d: fisierul nu poate fi deschis\\n", __FILE__, __LINE__);\`

### Funcții cu număr variabil de parametri

Exemplul cunoscut este \`printf\`, cu prototipul \`int printf(const char *format, ...);\`. Cele trei puncte înseamnă „oricâți parametri în plus”. Pentru a scrie o astfel de funcție, se folosesc elementele din \`stdarg.h\`:

1. o variabilă de tip \`va_list\`, care va parcurge parametrii „variabili”;
2. \`va_start(lista, ultimul_parametru_fix)\`, care o inițializează;
3. \`va_arg(lista, tip)\`, apelată o dată pentru fiecare parametru, care dă valoarea următorului parametru (trebuie să-i știi tipul);
4. \`va_end(lista)\` la final.

~~~c
#include <stdarg.h>

float media(int numar, ...)         // numar = câte valori urmează
{
    va_list arg_ptr;
    int total = 0;
    va_start(arg_ptr, numar);
    for (int i = 0; i < numar; i++)
        total += va_arg(arg_ptr, int);
    va_end(arg_ptr);
    return (float)total / numar;
}
...
x = media(5, 121, 206, 76, 31, 5);  // 87.8
~~~

- Funcția trebuie să afle **câți** parametri sunt și de ce **tip**: dintr-un parametru fix (ca \`numar\` mai sus) sau dintr-un șir de format (ca la \`printf\`, unde \`%d\`, \`%f\`, \`%s\` spun tipul fiecărei valori).
- Valorile \`float\` și \`char\` ajung în funcție convertite la \`double\`, respectiv \`int\`, așa că se citesc cu \`va_arg(ap, double)\` și \`va_arg(ap, int)\`.
`;

export default {
  id: 'preprocesor',
  titlu: 'Directive preprocesor. Funcții cu număr variabil de parametri',
  sursa: 'Capitolul 11 (curs)',
  recapitulare,
  probleme: [],
};
