// Runs one compiled program on one test input. The main thread terminates this
// worker if it exceeds the time limit (infinite loops), then spawns a new one.
import { WASI, File, OpenFile, ConsoleStdout, WASIProcExit } from '@bjorn3/browser_wasi_shim';

const OUTPUT_LIMIT = 1 << 20; // 1 MB — stops runaway printf loops from eating memory

class OutputLimit extends Error {}

function sink() {
  const chunks = []; let size = 0;
  const fd = new ConsoleStdout(bytes => {
    size += bytes.byteLength;
    if (size > OUTPUT_LIMIT) throw new OutputLimit();
    chunks.push(bytes.slice());
  });
  fd.text = () => new TextDecoder().decode(concat(chunks, Math.min(size, OUTPUT_LIMIT)));
  return fd;
}

function concat(chunks, size) {
  const out = new Uint8Array(size); let off = 0;
  for (const c of chunks) { out.set(c.subarray(0, size - off), off); off += c.byteLength; if (off >= size) break; }
  return out;
}

self.onmessage = async ({ data: { id, module, input } }) => {
  const stdout = sink(), stderr = sink();
  const stdin = new OpenFile(new File(new TextEncoder().encode(input)));
  const wasi = new WASI(['program'], [], [stdin, stdout, stderr]);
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
  self.postMessage({ id, stdout: stdout.text(), stderr: stderr.text(), exitCode, error, ms: performance.now() - t0 });
};
