// Pure helpers shared by the browser app and the content build script (Node).
// Keeping them in one place guarantees students' code is compiled exactly like the reference solutions.

export const CFLAGS = [
  '-std=gnu17', '-Wall',
  '-O0', // like in the lab: UB bugs (e.g. /0) trap instead of being optimized away
  '-fno-color-diagnostics',
  // wasm-ld's default stack is only 64 KB; local arrays like `int v[100000]`
  // would silently corrupt memory. Give 8 MB, like a typical Linux stack.
  '-Wl,-z,stack-size=8388608',
  '-lm',
];

/**
 * Builds the C source that actually gets compiled for a task.
 * - `functie`:  student code first (so compiler line numbers match the editor), then the hidden harness.
 * - `fragment`: the harness is a full program with a `{{cod}}` line inside main; the student's code
 *               goes there, in its own block. #line directives keep error line numbers matching the editor.
 * - `program`:  just the student code.
 */
// Headers available to function/fragment tasks without the student writing them.
export const PRELUDE = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n#include <math.h>\n';

// Shared declarations of the problem (e.g. struct definitions), visible to the student's code and the harness.
const antetOf = task => (task.antet ? `#line 1 "antet.h"\n${task.antet}\n` : '');

export function buildSource(task, userCode) {
  if (task.tip === 'functie') {
    return `${PRELUDE}${antetOf(task)}#line 1 "solutie.c"\n${userCode}\n\n#line 1 "harness.c"\n${task.harness}\n`;
  }
  if (task.tip === 'fragment') {
    const lines = task.harness.split('\n');
    const at = lines.findIndex(l => l.trim() === '{{cod}}');
    if (at < 0) throw new Error(`Task ${task.id}: harness has no {{cod}} line`);
    return PRELUDE + antetOf(task) + [
      '#line 1 "harness.c"',
      ...lines.slice(0, at),
      '{',
      '#line 1 "solutie.c"',
      userCode,
      '}',
      `#line ${at + 2} "harness.c"`,
      ...lines.slice(at + 1),
    ].join('\n') + '\n';
  }
  return userCode;
}

/** Ignore trailing spaces on each line and trailing blank lines (like most online judges). */
export function normalize(s) {
  return s.replace(/\r\n?/g, '\n').split('\n').map(l => l.trimEnd()).join('\n').replace(/\n+$/, '');
}

/**
 * A run matches a test if stdout matches and every expected output file exists with the expected
 * content (`test.fisiere_rezultat`, filled in at content generation from the reference solution).
 */
export function sameOutput(test, run) {
  if (normalize(run.stdout) !== normalize(test.output)) return false;
  return Object.entries(test.fisiere_rezultat ?? {}).every(([name, text]) =>
    run.files?.[name] != null && normalize(run.files[name]) === normalize(text));
}

/**
 * Fills a task's starting code. A line containing only `{{cod:ID}}` (or `{{cod_anterior}}`, the previous
 * task) is replaced by that task's code, indented like the placeholder.
 * `codeOf(id)` returns the student's current code for a task id.
 */
export function fillTemplate(template, codeOf, previousId) {
  // ID is a task id in the same problem, or "problemId/taskId" for another problem of the same chapter
  return template.replace(/^([ \t]*)\{\{(cod:([\w/-]+)|cod_anterior)\}\}[ \t]*$/gm, (_, indent, __, id) => {
    const code = (codeOf(id ?? previousId) ?? '').replace(/\s+$/, '');
    return code.split('\n').map(l => (l ? indent + l : l)).join('\n');
  });
}
