# mozaiC — aplicație de exerciții C (Limbaje de programare, UPB)

## Scopul
Web app pentru exersarea problemelor de C de la laboratorul de Limbaje de programare.
Problemele sunt împărțite pe capitole. Fiecare problemă e descompusă în taskuri mici care,
rezolvate în ordine, construiesc împreună problema mare. Taskurile apar ca flashcard-uri:
enunț → editor de cod → „Rulează” → rezultatul testelor.

**Interfața este în limba română.** Conținutul folosește chei în română (`capitole`, `enunt`,
`teste`…), iar codul JS folosește identificatori și comentarii în engleză.

## Decizii luate
- **Compilare locală, în browser, cu WebAssembly.** Fără server, fără costuri. Codul utilizatorului
  nu pleacă de pe calculatorul lui.
- **Verificare în stil LeetCode, doar cu teste.** Fără `scanf` interactiv: fiecare test primește tot
  input-ul de la început (stdin), iar output-ul (stdout) se compară cu cel așteptat.
- **Compilatorul + testele decid ✓/✗.** AI-ul nu judecă corectitudinea. Dacă se adaugă, doar explică
  de ce a picat un test și dă indicii.
- **Conținutul se generează din materialele cursului** (`PCLP_docs/`, PDF-uri: cursurile cap. 1–11, seturile
  de laborator S1–S9, listele de probleme propuse și setul 12 cu fișiere). **`PCLP_docs/` nu se urcă în repo** (e în `.gitignore`:
  repo-ul e public, iar materialele aparțin cursului).
- **Soluțiile de referință sunt mereu disponibile** („Vezi soluția”, cu confirmare), plus un **indiciu**
  pe fiecare task și o **recapitulare** pe fiecare capitol.
- **Claude Code scrie codul**, utilizatorul testează.
- Repo: https://github.com/intandreea/mozaiC — public, deploy automat pe GitHub Pages
  (`.github/workflows/deploy.yml`, la fiecare push pe `main`). Site: https://intandreea.github.io/mozaiC/

## Stack
- Vite 8 + JavaScript simplu (fără framework). `base: '/mozaiC/'`.
- Editor: CodeMirror 6 + `@codemirror/lang-cpp`, temă one-dark pe dark mode. Indentare de 4 spații
  (`indentUnit` + `tabSize`; implicit era 2, iar Enter muta linia nouă cu jumătate de nivel înapoi).
  Ligaturile de font sunt dezactivate (altfel `<=` apare ca `≤`).
- Compilator: `@yowasp/clang` (LLVM 22, versiune fixată exact în package.json), include sysroot-ul
  wasi-libc. ~104 MB necomprimat (~23 MB gzip), descărcat o singură dată, apoi din cache-ul browserului.
  Trebuie exclus din `optimizeDeps` (își încarcă fișierele cu `new URL(..., import.meta.url)`).
- Rulare: `@bjorn3/browser_wasi_shim` — stdin din test, stdout/stderr captate.
- Progres în `localStorage`, prefix `mozaic:` (`<capitol>/<problema>/<task>:code` și `:done`,
  plus capitolul/problema/taskul deschis).

## Arhitectura
- `src/source.js` — **comun browser + Node**: `CFLAGS`, `buildSource` (ce se compilează pentru fiecare
  tip de task), `normalize` (compararea output-ului), `fillTemplate` (codul inițial).
  Flaguri: `-std=gnu17 -Wall -O0 -Wl,-z,stack-size=8388608 -lm`. `-O0` intenționat: la `-O1`
  comportamentul nedefinit (ex. `/0`) era optimizat și apărea ca „răspuns greșit”. Stivă de 8 MB.
- `src/workers/compiler.worker.js` — worker permanent cu Clang.
- `src/run-wasi.js` — **comun browser + Node**: rulează programul compilat pe un test (stdin, stdout,
  stderr și un director curent ținut în memorie, cu fișierele testului). Limită de output 1 MB.
  Clasifică erorile: împărțire la zero, acces în afara memoriei, depășire de stivă, abort. Îl folosesc
  `src/workers/runner.worker.js` (aplicația) și `scripts/build-content.mjs` (generarea testelor).
- `src/judge.js` — compilează → rulează fiecare test cu limită de 4 s (worker-ul e oprit cu
  `terminate()` și recreat) → compară. După primul timeout, testele rămase nu mai sunt rulate.
- `src/main.js` — interfața (alegere capitol/problemă, pași, panoul taskului, indiciu, soluție,
  recapitulare în `<dialog>`). `src/markdown.js` — Markdown minimal și sigur pentru textele din conținut.

## Conținutul: cum se scrie și cum se generează
- **Sursa:** `content-src/<capitol>.mjs` (un modul JS per capitol, ordinea în `content-src/index.mjs`).
  Codul C se scrie cu `String.raw` (helperul `c`), ca `\n` să rămână escape de C. Helperi în
  `content-src/helpers.mjs` (harness pentru fragmente, citire/afișare vectori și matrice, `inp(...)`).
- **Generare:** `npm run content` → `scripts/build-content.mjs` → `src/content/continut.json`
  (fișier generat, nu se editează de mână). Scriptul:
  1. compilează **soluția de referință** (`solutie`) a fiecărui task cu aceleași flaguri ca aplicația;
     trebuie să compileze **fără warning-uri** și să se termine cu 0;
  2. **output-urile așteptate nu se scriu niciodată de mână**: sunt output-ul soluției pe fiecare input;
  3. verifică faptul că un răspuns gol **pică** testele (altfel testele nu verifică nimic);
  4. verifică câmpurile obligatorii; înlocuiește `{{iesire}}` din `exemplu` cu output-ul primului test vizibil.
- După orice schimbare de conținut: `npm run content`, apoi verificare în browser. Generarea completă
  durează câteva minute; pentru depanare: `ONLY=<id capitol> VERBOSE=1 node scripts/build-content.mjs`
  (verifică un singur capitol, afișează fiecare task și nu scrie JSON-ul).
- **Probleme cu fișiere:** un test poate avea `fisiere: { "text.txt": "..." }` (fișierele de intrare, puse
  în directorul curent al programului), iar taskul `fisiere_iesire: ["rezultat.txt"]` (fișierele pe care
  programul trebuie să le scrie). La generare, conținutul lor, scris de soluția de referință, se salvează
  în `test.fisiere_rezultat`; un test trece doar dacă se potrivesc și ecranul, și fiecare fișier
  (`sameOutput` din `source.js`). Un test fără fișierul de intrare verifică tratarea lui `fopen == NULL`.
- Stilul enunțurilor: indici de la 0, format de output exact (etichete fără diacritice, ex.
  `pare: 2 4`), fiecare element precedat de un spațiu; programele interactive din laborator se adaptează
  la input complet pe stdin; se sar întrebările teoretice; `gets()` → `fgets()`.

## Tipuri de taskuri
1. **`fragment`** (capitolele dinainte de funcții, S3–S4): utilizatorul scrie cod care va fi pus **în
   interiorul unui `main` ascuns**, într-un bloc propriu. `harness` e un program complet cu o linie
   `{{cod}}`; directivele `#line` păstrează numerele de linie din editor. Panoul arată **variabilele care
   există deja** (`variabile`: nume, tip, rol) și **ce trebuie să facă codul** (`iesire`: afișează sau doar
   modifică variabile, iar `main`-ul ascuns afișează).
2. **`functie`** (de la S5): utilizatorul scrie doar funcția; sursa = `PRELUDE` (stdio, stdlib, string,
   ctype, math) + `antet` + codul lui + `harness` (un `main` ascuns care citește input-ul testului din
   stdin, apelează funcția și afișează). Obligatoriu: `semnatura`, `parametri`, `returneaza` (tip `void` →
   afișat „Nimic”); `exemplu` e opțional (implicit: primul test vizibil). Panoul arată și `main`-ul ascuns
   („Cum e apelată funcția”). Un task care folosește funcția altui pas are `cod_initial` cu `{{cod:tX}}`,
   iar soluția lui include și acea funcție.
- **Structuri: convenția de la laborator** — tipurile se definesc cu `typedef struct { ... } NUME;`, cu
  numele tipului **cu majuscule** (`TIMP`, `STUDENT`, `CARTE`), și se folosesc fără cuvântul `struct`
  (`TIMP t;`, `void f(STUDENT v[], int n)`).
  Pentru structuri auto-referite (liste) se păstrează și numele etichetei, ca în curs:
  `typedef struct element { int val; struct element *urm; } ELEM;`.
- **Pași care se bazează unul pe altul:** dacă mai mulți pași ar include aceleași funcții ajutătoare, se
  înlănțuie (`cod_initial` cu `{{cod:pasul_anterior}}`, iar soluția include tot lanțul), iar programul final
  folosește doar ultimul pas (`foloseste: ['tN']`); altfel funcțiile ar fi definite de două ori.
- **`antet`** (la nivel de problemă, ex. definițiile `struct`): copiat de `prob()` în pașii de tip
  funcție/fragment și pus automat în codul inițial al programului final; panoul îl arată la
  „Declarații care există deja”.
- **Helperii din `content-src/helpers.mjs`:** `frag()` (task fragment: `decl`, `read`, `after`),
  `schelet()` (codul inițial al programului final dintr-un capitol cu fragmente),
  `fn()` (task funcție, `main` = corpul main-ului ascuns),
  `prog()` (program; dai doar `main`), `prob()` (construiește automat soluția și scheletul programului
  final din funcțiile pașilor anteriori sau din `foloseste: [...]`; `extern` pentru funcții din altă
  problemă, cu `{{cod:problema/task}}`).
3. **`program`** (ultimul pas al fiecărei probleme): program complet; obligatoriu `intrare`, `iesire`.
- Testele ascunse (`ascuns: true`) arată doar ✓/✗.
- Codul pașilor anteriori e reutilizat: în `cod_initial`, o linie care conține doar `{{cod:ID}}` (sau
  `{{cod_anterior}}`) se înlocuiește cu codul acelui task, indentat ca placeholder-ul. La fragmente,
  placeholder-ul stă într-un bloc `{ }`, ca variabilele locale din pași diferiți să nu se ciocnească.

## Format de conținut (câmpuri)
- Capitol: `id`, `titlu`, `sursa`, `recapitulare` (Markdown), `probleme`.
- Problemă: `id`, `titlu`, `sursa` (ex. „Setul 3, problema 1”), `enunt` (fraza de introducere),
  `cerinte` (lista de cerințe, **câte una pentru fiecare task, în aceeași ordine** — verificat la
  generare), `greu` (opțional), `taskuri`.
- **Numerotare cu litere:** cerințele și pașii se afișează a), b), c)… (pasul final e ultima literă).
  În texte se scrie „punctul a)”, niciodată „pasul 1”.
- **Se includ TOATE problemele din fiecare set**, nu doar cele recomandate, în ordinea din fișă.
  Câmpul obligatoriu `recomandat: true/false` (după lista „se recomandă … în timpul orelor de laborator”
  din fișă) colorează problema: verde „Recomandată la laborator” / violet „Suplimentară”.
- **Problemele/punctele mai grele (marcate cu * în fișele de laborator) NU se sar:** se implementează
  și primesc `greu: true` (problemă sau task), afișat ca `*` („* = mai dificil”).
- Task: `id`, `tip`, `titlu`, `enunt` (Markdown), `indiciu`, `solutie`, `cod_initial`, `teste: [{input, ascuns}]`
  (+ `output` adăugat la generare) și câmpurile tipului (vezi mai sus).
- Markdown suportat: paragrafe, `### titlu`, liste `- `, blocuri ``` / ~~~, `cod`, **bold**.

## Limitări cunoscute (WebAssembly)
- Dereferențierea lui `NULL` și depășirile mici de tablou **nu** dau eroare (adresa 0 e memorie validă
  în wasm). Doar accesele foarte departe dau „acces în afara limitelor”.
- `-fsanitize=address` nu e disponibil în wasm32-wasi.
- Testele nu pot verifica restricții de tipul „fără tablou suplimentar”; ele apar doar în enunț.

## Plan
1. ✅ **Prototip tehnic:** Clang în browser, stdin/stdout, testare end-to-end în Chrome headless.
2. ✅ **Conținut** — toate materialele din `PCLP_docs/` sunt acoperite, în 11 capitole, în ordinea din
   `content-src/index.mjs`:
   - S1 „Date și tipuri de date. Operații de I/O” (9 probleme, recapitulare din cursurile 1–3) și
     S2 „Operatori și instrucțiuni” (14, recapitulare din cursul 4): înainte de funcții și tablouri, deci
     toți pașii sunt de tip `program` (câte un program mic pe punct). S1 2d (afișarea unui `float` cu `%d`)
     e sărită: e comportament nedefinit. Dimensiunile tipurilor sunt cele din wasm32 (`long` = 4 octeți).
   - S3 „Tablouri” (9 probleme; recapitularea include și cursul 5.1), S4 „Căutare și ordonare” (11 + „Problema 1 – Timpi de alergare”),
     S5 „Funcții definite de utilizator” (6 + 7 din „Setul 5 suplimentar”), S6 „Tablouri și funcții”
     (18; nr. 19 trimite la manual), S7 „Șiruri de caractere” (17 + 34 propuse din 50),
     S8 „Tipul structură” (8 + 9 propuse), S9 „Pointeri și structuri. Liste înlănțuite” (6 probleme,
     recapitularea din cursul 8.6; adresele nu se pot testa, deci la problema 3 legătura se afișează prin
     cuvântul următor), capitolul 10 „Fișiere” (recapitularea din curs + un rezumat al
     exemplelor rezolvate din curs; problemele: „Setul 12. Fișiere” — 19 probleme, numerotate 1–20, fără 16,
     în `fisiere-setul12.mjs` — urmate de cele 10 probleme cu fișiere din lista propusă la șiruri: 6, 18,
     23, 24, 25, 26, 27, 31, 33, 34; toate `propusa: true`, deci turcoaz), capitolul 11 „Directive
     preprocesor. Funcții cu număr variabil de parametri” (doar recapitulare).
   - **Capitole de teorie:** un capitol cu `probleme: []` se afișează doar ca recapitulare (pagina
     `#theory`, fără selector de problemă și fără editor).
   - **Listele de probleme propuse NU sunt capitole separate**: sunt scrise în `siruri-propuse.mjs` și
     `structuri-propuse.mjs`, dar `cuPropuse()` din `index.mjs` le pune la sfârșitul capitolului lor, cu
     `propusa: true` (grup separat „Probleme propuse” în meniu, culoare turcoaz, eticheta „Problemă
     propusă”), iar recapitularea lor se adaugă la cea a capitolului.
   - Trei culori: verde = recomandată în fișă, violet = din fișă, dar suplimentară, turcoaz = propusă.
   - Din lista de 50 de probleme propuse la șiruri lipsesc intenționat doar 49 (parolă mascată la tastare)
     și duplicatele exacte (15 = 8, 37 = 13, 40 = 22, 43 = 12, 41 = 23).
   - Problemele din listele „propuse” și din setul suplimentar au `recomandat: false`.
   - Capitolul deschis se ține minte după `id` (`mozaic:chapter-id`), ca inserarea de capitole noi să nu
     mute studentul în alt capitol.
   - Când o problemă cere o ordine la egalitate, enunțul o spune explicit, iar soluția folosește o sortare
     stabilă (metoda bulelor); altfel o soluție corectă a studentului ar putea pica testele.
3. **Interfață:** flashcard-uri, navigare mai bună între capitole/probleme, progres. (Există deja un
   selector simplu de capitol/problemă.)
4. **Opțional:** feedback de la AI la teste picate.

## Încă nedecis
- Dacă și cum se adaugă feedback de la AI.
