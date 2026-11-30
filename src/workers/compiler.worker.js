// Long-lived worker that holds Clang (≈100 MB, loaded once) and compiles C to wasm32-wasi.
import { runClang } from '@yowasp/clang';

export const CFLAGS = [
  '-std=gnu17', '-Wall', '-O0', // -O0 like in the lab: UB bugs (e.g. /0) trap instead of being optimized away
  '-fno-color-diagnostics',
  // wasm-ld's default stack is only 64 KB; local arrays like `int v[100000]`
  // would silently corrupt memory. Give 8 MB, like a typical Linux stack.
  '-Wl,-z,stack-size=8388608',
  '-lm',
];

const decoder = new TextDecoder();
let ready = null;

// Warm-up: running clang once forces download + compilation of the toolchain.
function warmUp() {
  ready ??= runClang(['clang', '--version'], {}, {
    stdout: null, stderr: null,
    fetchProgress: ({ doneLength, totalLength }) =>
      self.postMessage({ type: 'progress', done: doneLength, total: totalLength }),
  }).then(() => self.postMessage({ type: 'ready' }));
  return ready;
}

self.onmessage = async ({ data }) => {
  if (data.type === 'warmup') { warmUp().catch(e => self.postMessage({ type: 'loadError', message: String(e) })); return; }
  if (data.type !== 'compile') return;

  const { id, source } = data;
  let diagnostics = '';
  const collect = bytes => { if (bytes) diagnostics += decoder.decode(bytes, { stream: true }); };
  try {
    await warmUp();
    const t0 = performance.now();
    const files = await runClang(['clang', ...CFLAGS, 'solutie.c', '-o', 'program.wasm'],
      { 'solutie.c': source }, { stdout: collect, stderr: collect });
    const module = await WebAssembly.compile(files['program.wasm']);
    self.postMessage({ type: 'compiled', id, ok: true, module, diagnostics, ms: performance.now() - t0 });
  } catch (e) {
    // runClang throws an `Exit` error with a non-zero code when compilation fails.
    const msg = e?.code !== undefined ? '' : `\n${e}`;
    self.postMessage({ type: 'compiled', id, ok: false, diagnostics: diagnostics + msg });
  }
};
