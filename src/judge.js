// Orchestrates compile → run each test (with time limit) → compare output.
import CompilerWorker from './workers/compiler.worker.js?worker';
import RunnerWorker from './workers/runner.worker.js?worker';

export const TIME_LIMIT_MS = 4000;

// ---------- compiler (single long-lived worker) ----------
const compiler = new CompilerWorker();
const pending = new Map();
let nextId = 1;
const loadListeners = new Set();

compiler.onmessage = ({ data }) => {
  if (data.type === 'compiled') { pending.get(data.id)?.(data); pending.delete(data.id); }
  else for (const fn of loadListeners) fn(data); // progress / ready / loadError
};

/** Start downloading the compiler right away; `onEvent` gets progress/ready/loadError. */
export function preloadCompiler(onEvent) {
  loadListeners.add(onEvent);
  compiler.postMessage({ type: 'warmup' });
}

function compile(source) {
  const id = nextId++;
  return new Promise(resolve => { pending.set(id, resolve); compiler.postMessage({ type: 'compile', id, source }); });
}

// ---------- runner (killable worker) ----------
let runner = null;

function runOnce(module, input) {
  runner ??= new RunnerWorker();
  const worker = runner;
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      worker.terminate();
      if (runner === worker) runner = null;
      resolve({ stdout: '', stderr: '', exitCode: null, error: 'timeout' });
    }, TIME_LIMIT_MS);
    worker.onmessage = ({ data }) => { clearTimeout(timer); resolve(data); };
    worker.postMessage({ id: 0, module, input });
  });
}

// ---------- comparison ----------
/** Ignore trailing spaces on each line and trailing blank lines (like most online judges). */
export function normalize(s) {
  return s.replace(/\r\n?/g, '\n').split('\n').map(l => l.trimEnd()).join('\n').replace(/\n+$/, '');
}

/**
 * Builds the source that actually gets compiled for a task.
 * - `functie`: student code first (so compiler line numbers match the editor), then the hidden harness.
 * - `program`: just the student code.
 */
export function buildSource(task, userCode) {
  if (task.tip === 'functie') return `${userCode}\n\n#line 1 "harness.c"\n${task.harness}\n`;
  return userCode;
}

/**
 * @returns {Promise<{compiled: boolean, diagnostics: string, results: Array}>}
 * onTest(i, result) is called as each test finishes so the UI can update live.
 */
export async function judge(task, userCode, onTest = () => {}) {
  const c = await compile(buildSource(task, userCode));
  const diagnostics = c.diagnostics.trim();
  if (!c.ok) return { compiled: false, diagnostics, results: [] };

  const results = [];
  let timedOut = false;
  for (const [i, test] of task.teste.entries()) {
    // After one timeout the rest would most likely hang too; don't make the student wait for each.
    const r = timedOut
      ? { stdout: '', stderr: '', exitCode: null, error: 'skipped', ms: 0 }
      : await runOnce(c.module, test.input);
    if (r.error === 'timeout') timedOut = true;
    const passed = !r.error && r.exitCode === 0 && normalize(r.stdout) === normalize(test.output);
    const result = { ...r, passed, test };
    results.push(result);
    onTest(i, result);
  }
  return { compiled: true, diagnostics, results };
}
