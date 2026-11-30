# mozaiC — aplicație de exerciții C (Limbaje de programare, UPB)

## Scopul
Web app pentru exersarea problemelor de C de la laboratorul de Limbaje de programare.
Problemele sunt împărțite pe capitole. Fiecare problemă e descompusă în taskuri mici care,
rezolvate în ordine, construiesc împreună problema mare. Taskurile apar ca flashcard-uri:
enunț → editor de cod → „Rulează” → rezultatul testelor.

**Interfața este în limba română.** Conținutul JSON folosește chei în română (`capitole`, `enunt`,
`teste`…), iar codul JS folosește identificatori și comentarii în engleză.

## Decizii luate
- **Compilare locală, în browser, cu WebAssembly.** Fără server, fără costuri. Codul utilizatorului
  nu pleacă de pe calculatorul lui.
- **Verificare în stil LeetCode, doar cu teste.** Fără `scanf` interactiv: fiecare test primește tot
  input-ul de la început (stdin), iar output-ul (stdout) se compară cu cel așteptat.
- **Compilatorul + testele decid ✓/✗.** AI-ul nu judecă corectitudinea. Dacă se adaugă, doar explică
  de ce a picat un test și dă indicii.
- **Conținutul se generează o singură dată** din cursuri și problemele recomandate (fișiere puse de
  utilizator în proiect înainte de pasul 2) și se salvează ca JSON. Aplicația doar le citește.
- **Claude Code scrie codul**, utilizatorul testează.
- Repo: https://github.com/intandreea/mozaiC — public, deploy automat pe GitHub Pages
  (`.github/workflows/deploy.yml`, la fiecare push pe `main`). Site: https://intandreea.github.io/mozaiC/

## Stack (confirmat în pasul 1)
- Vite 8 + JavaScript simplu (fără framework). `base: '/mozaiC/'`.
- Editor: CodeMirror 6 + `@codemirror/lang-cpp`, temă one-dark pe dark mode. Indentare de 4 spații
  (`indentUnit` + `tabSize`; implicit era 2, iar Enter muta linia nouă cu jumătate de nivel înapoi). Ligaturile de font sunt
  dezactivate (altfel `<=` apare ca `≤`).
- Compilator: `@yowasp/clang` (LLVM 22, versiune fixată exact în package.json), include sysroot-ul
  wasi-libc. ~104 MB necomprimat (~23 MB gzip), descărcat o singură dată, apoi din cache-ul browserului.
  Trebuie exclus din `optimizeDeps` (își încarcă fișierele cu `new URL(..., import.meta.url)`).
- Rulare: `@bjorn3/browser_wasi_shim` — stdin din test, stdout/stderr captate.
- Progres în `localStorage` (cheile `mozaic:<capitol>/<problema>/<task>:code` și `:done`).

## Arhitectura
- `src/workers/compiler.worker.js` — worker permanent cu Clang. Flaguri: `-std=gnu17 -Wall -O0
  -Wl,-z,stack-size=8388608 -lm`. `-O0` intenționat: la `-O1` comportamentul nedefinit (ex. `/0`)
  era optimizat și apărea ca „răspuns greșit” în loc de eroare. Stiva de 8 MB pentru tablouri locale mari.
- `src/workers/runner.worker.js` — rulează programul compilat (`WebAssembly.Module` trimis prin
  postMessage) pe un test. Limită de output 1 MB. Clasifică erorile: împărțire la zero, acces în
  afara memoriei, depășire de stivă, abort.
- `src/judge.js` — compilează → rulează fiecare test cu limită de 4 s (worker-ul e oprit cu
  `terminate()` și recreat) → compară output-ul (ignoră spațiile de la final de linie și liniile goale
  de la final). După primul timeout, testele rămase nu mai sunt rulate.
- `src/main.js` — interfața. `src/content/continut.json` — conținutul.

## Cum se verifică un task
1. **Task de tip funcție.** Utilizatorul scrie doar funcția. Sursa compilată = codul lui + `#line 1
   "harness.c"` + `harness` (un `main` ascuns care **citește input-ul testului din stdin**, apelează
   funcția și afișează rezultatul). Astfel toate testele au același format input/output, iar
   numerele de linie din erori corespund editorului.
2. **Problema finală, program complet.** Primește input pe stdin, output-ul se compară pe 3–5 teste
   (unele ascunse: se afișează doar ✓/✗, fără input/output).
3. Panoul taskului arată mereu: semnătura, parametrii (nume, tip, rol), ce returnează (sau „Nimic” la
   `void`), intrare/ieșire la programe, funcțiile scrise la pașii anteriori și un exemplu (`exemplu` la
   funcții; primul test vizibil la programe). **Fiecare task de tip funcție trebuie să aibă `parametri`
   și `returneaza`.**
4. Codul taskurilor anterioare e reutilizat: `cod_initial` poate conține `{{cod_anterior}}`, înlocuit
   cu codul salvat la taskul precedent (cât timp utilizatorul n-a editat taskul curent).

## Limitări cunoscute (WebAssembly)
- Dereferențierea lui `NULL` și depășirile mici de tablou **nu** dau eroare (adresa 0 e memorie validă
  în wasm). Doar accesele foarte departe dau „acces în afara limitelor”.
- `-fsanitize=address` nu e disponibil în wasm32-wasi.

## Format de conținut
```json
{
  "capitole": [{
    "id": "tablouri", "titlu": "...",
    "probleme": [{
      "id": "matrice-diag", "titlu": "...", "enunt": "...",
      "taskuri": [{
        "id": "t1", "tip": "functie", "titlu": "...",
        "enunt": "Text; paragrafe separate prin linie goală; `cod` între backtick-uri.",
        "semnatura": "int suma_diag(int a[][10], int n)",
        "parametri": [{ "nume": "a", "tip": "int a[][10]", "rol": "matricea; ..." }],
        "returneaza": { "tip": "int", "rol": "suma ..." },   // tip "void" → afișat „Nimic”
        "exemplu": "Pentru `n = 3` ... funcția returnează `15`.",   // text; 
 = linie nouă
        "cod_initial": "...",
        "harness": "/* main ascuns care citește din stdin și apelează funcția */",
        "teste": [{ "input": "...", "output": "...", "ascuns": false }]
      }, {
        "id": "final", "tip": "program", "titlu": "...", "enunt": "...",
        "intrare": "formatul datelor de intrare", "iesire": "formatul datelor de ieșire",
        "cod_initial": "#include <stdio.h>\n\n{{cod_anterior}}\nint main(void) { ... }",
        "teste": [{ "input": "...", "output": "...", "ascuns": true }]
      }]
    }]
  }]
}
```

## Plan
1. ✅ **Prototip tehnic:** editor + „Rulează” + un exercițiu (2 taskuri, 3–4 teste). Clang rulează în
   browser, primește stdin, returnează stdout. Testat end-to-end în Chrome headless.
2. **Conținut:** din cursurile și problemele de laborator → JSON pe capitole, probleme, taskuri și teste.
3. **Interfață:** flashcard-uri pe capitole, navigare între capitole/probleme, progres.
4. **Opțional:** feedback de la AI la teste picate.

## Încă nedecis
- Dacă și cum se adaugă feedback de la AI.
