// Runs one compiled program on one test. The main thread terminates this worker if it exceeds the
// time limit (infinite loops), then spawns a new one.
import { runProgram } from '../run-wasi.js';

self.onmessage = async ({ data: { id, module, input, files, outFiles } }) => {
  self.postMessage({ id, ...(await runProgram(module, { input, files, outFiles })) });
};
