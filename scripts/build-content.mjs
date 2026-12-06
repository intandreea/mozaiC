// Builds src/content/continut.json from content-src/*.mjs.
//
// Expected outputs are NEVER written by hand: every reference solution (`solutie`) is compiled with
// the same Clang + flags the app uses, run on each test input, and its stdout becomes the expected output.
// The script also checks that content is complete and that tests actually catch an empty answer.
//
// Usage: npm run content
import { runClang } from '@yowasp/clang';
import { WASI, File, OpenFile, ConsoleStdout, WASIProcExit } from '@bjorn3/browser_wasi_shim';
import { writeFileSync } from 'node:fs';
import { CFLAGS, buildSource, normalize } from '../src/source.js';
import { chapters } from '../content-src/index.mjs';

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

async function compile(source) {
  let diag = '';
  const collect = b => { if (b) diag += new TextDecoder().decode(b); };
  try {
    const files = await runClang(['clang', ...CFLAGS, 'solutie.c', '-o', 'p.wasm'], { 'solutie.c': source },
      { stdout: collect, stderr: collect });
    return { module: await WebAssembly.compile(files['p.wasm']), diag };
  } catch {
    return { module: null, diag };
  }
}

async function run(module, input) {
  let out = '';
  const dec = new TextDecoder();
  const wasi = new WASI([], [], [
    new OpenFile(new File(new TextEncoder().encode(input))),
    new ConsoleStdout(b => { out += dec.decode(b, { stream: true }); }),
    new ConsoleStdout(() => {}),
  ]);
  try {
    const inst = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: wasi.wasiImport });
    const code = wasi.start(inst); // run first: `out` must be read after the program finishes
    return { out, code };
  } catch (e) {
    if (e instanceof WASIProcExit) return { out, code: e.code };
    return { out, code: -1, error: String(e) };
  }
}

const REQUIRED = {
  functie: ['semnatura', 'parametri', 'returneaza', 'harness'],
  fragment: ['variabile', 'harness'],
  program: ['intrare', 'iesire'],
};

let nTasks = 0, nTests = 0;
for (const ch of chapters) {
  console.log(`… ${ch.titlu}`);
  if (!ch.recapitulare) fail(ch.id, 'lipsește recapitulare');
  const problemIds = new Set();
  for (const pb of ch.probleme) {
    // progress is stored per chapter/problem id, so ids must be unique within a chapter
    if (problemIds.has(pb.id)) fail(`${ch.id}/${pb.id}`, 'id de problemă duplicat în capitol');
    problemIds.add(pb.id);
    const ids = new Set();
    if (typeof pb.recomandat !== 'boolean') fail(`${ch.id}/${pb.id}`, 'lipsește "recomandat" (true/false)');
    // requirement list a), b), … must line up with the steps a), b), … shown in the app
    if (pb.cerinte?.length !== pb.taskuri.length) {
      fail(`${ch.id}/${pb.id}`, `"cerinte" are ${pb.cerinte?.length ?? 0} elemente, dar sunt ${pb.taskuri.length} taskuri`);
    }
    for (const t of pb.taskuri) {
      const where = `${ch.id}/${pb.id}/${t.id}`;
      nTasks++;
      if (ids.has(t.id)) fail(where, 'id duplicat');
      ids.add(t.id);
      for (const f of ['titlu', 'enunt', 'indiciu', 'solutie', 'teste', ...(REQUIRED[t.tip] ?? [])]) {
        if (t[f] === undefined) fail(where, `lipsește câmpul "${f}"`);
      }
      if (!REQUIRED[t.tip]) { fail(where, `tip necunoscut "${t.tip}"`); continue; }
      if (!t.teste?.length) continue;
      if (!t.teste.some(x => !x.ascuns)) fail(where, 'niciun test vizibil');

      // 1) reference solution: must compile without warnings and exit 0 on every test
      const ref = await compile(buildSource(t, t.solutie));
      if (!ref.module) { fail(where, 'soluția nu compilează:\n' + ref.diag); continue; }
      if (ref.diag.trim()) fail(where, 'soluția are warning-uri:\n' + ref.diag);
      for (const [i, test] of t.teste.entries()) {
        const r = await run(ref.module, test.input);
        if (r.code !== 0) fail(where, `testul ${i + 1}: soluția s-a terminat cu ${r.code} ${r.error ?? ''}`);
        test.output = r.out;
        nTests++;
      }

      // example text: {{iesire}} → the first visible test's output.
      // Function tasks without an example get one from the first visible test (input → what main prints).
      const visible = t.teste.find(x => !x.ascuns);
      if (typeof t.exemplu === 'string' && t.exemplu.includes('{{iesire}}')) {
        t.exemplu = t.exemplu.replace('{{iesire}}', '```\n' + visible.output.trimEnd() + '\n```');
      }
      if ((t.tip === 'functie' || t.tip === 'fragment') && t.exemplu === undefined) {
        t.exemplu = 'Pentru inputul\n```\n' + visible.input.trimEnd() + '\n```\n`main`-ul ascuns afișează:\n```\n' +
          (visible.output.trimEnd() || ' ') + '\n```';
      }

      // 2) the tests must reject an empty answer (catches tests that check nothing)
      const stubBody = t.returneaza?.tip === 'void' ? '{ }' : '{ return 0; }';
      const empty = t.tip === 'program' ? 'int main(void) { return 0; }'
        : t.tip === 'fragment' ? ''
        : t.tip === 'functie' ? `${t.semnatura} ${stubBody}` : null;
      if (empty !== null) {
        const e = await compile(buildSource(t, empty));
        if (e.module) {
          const outs = await Promise.all(t.teste.map(x => run(e.module, x.input)));
          if (outs.every((o, i) => normalize(o.out) === normalize(t.teste[i].output))) {
            fail(where, 'un răspuns gol trece toate testele');
          }
        }
      }
    }
  }
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} probleme:\n\n` + errors.join('\n\n'));
  process.exit(1);
}
writeFileSync(new URL('../src/content/continut.json', import.meta.url),
  JSON.stringify({ capitole: chapters }, null, 2) + '\n');
console.log(`✓ ${chapters.length} capitole, ${nTasks} taskuri, ${nTests} teste generate → src/content/continut.json`);
