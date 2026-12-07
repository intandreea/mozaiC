// Runs a compiled C program (WebAssembly module) once. Shared by the browser runner worker and the
// content build script (Node), so tests are generated exactly the way they are checked.
//
// The program gets: stdin = `input`, captured stdout/stderr, and a working directory held in memory
// with the test's input `files` ({ name: text }). After the run, the files listed in `outFiles` are read
// back (null if the program did not create them).
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory, WASIProcExit } from '@bjorn3/browser_wasi_shim';

const OUTPUT_LIMIT = 1 << 20; // 1 MB — stops runaway printf loops from eating memory

class OutputLimit extends Error {}

function sink() {
  const chunks = []; let size = 0;
  const fd = new ConsoleStdout(bytes => {
    size += bytes.byteLength;
    if (size > OUTPUT_LIMIT) throw new OutputLimit();
    chunks.push(bytes.slice());
  });
  fd.text = () => {
    const n = Math.min(size, OUTPUT_LIMIT), out = new Uint8Array(n); let off = 0;
    for (const c of chunks) { out.set(c.subarray(0, n - off), off); off += c.byteLength; if (off >= n) break; }
    return new TextDecoder().decode(out);
  };
  return fd;
}

export async function runProgram(module, { input = '', files = {}, outFiles = [] } = {}) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const stdout = sink(), stderr = sink();
  const stdin = new OpenFile(new File(enc.encode(input)));
  const dir = new PreopenDirectory('.', new Map(Object.entries(files).map(([name, text]) => [name, new File(enc.encode(text))])));
  const wasi = new WASI(['program'], [], [stdin, stdout, stderr, dir], { debug: false });
  let exitCode = 0, error = null;
  const t0 = performance.now();
  try {
    const instance = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: wasi.wasiImport });
    exitCode = wasi.start(instance);
  } catch (e) {
    if (e instanceof WASIProcExit) exitCode = e.code;
    else if (e instanceof OutputLimit) error = 'output';
    else if (e instanceof RangeError) error = 'stack';          // call stack overflow (deep recursion)
    else if (e instanceof WebAssembly.RuntimeError) error = 'trap:' + e.message;
    else if (typeof e === 'string' && e.startsWith('raised signal')) error = 'abort';
    else error = 'other:' + String(e);
  }
  const outputs = {};
  for (const name of outFiles) {
    const f = dir.dir.contents.get(name);
    outputs[name] = f instanceof File ? dec.decode(f.data) : null;
  }
  return { stdout: stdout.text(), stderr: stderr.text(), exitCode, error, files: outputs, ms: performance.now() - t0 };
}
