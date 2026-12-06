// Small helpers for writing content. C code is written with String.raw (`c`), so "\n" stays a C escape.
export const c = String.raw;

/** A hidden main for `fragment` tasks: declarations, reading, the student's code ({{cod}}), then output. */
export function harness({ decl, read, after = '' }) {
  return [
    '#include <stdio.h>',
    '',
    'int main(void)',
    '{',
    indent(decl, 4),
    indent(read, 4),
    '{{cod}}',
    after ? indent(after, 4) : null,
    '    return 0;',
    '}',
  ].filter(l => l !== null).join('\n') + '\n';
}

export const indent = (s, n) => s.split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');

export const readVector = (v = 'v', n = 'n') => c`scanf("%d", &${n});
for (int i = 0; i < ${n}; i++)
    scanf("%d", &${v}[i]);`;

export const readSquare = (a = 'a', n = 'n') => c`scanf("%d", &${n});
for (int i = 0; i < ${n}; i++)
    for (int j = 0; j < ${n}; j++)
        scanf("%d", &${a}[i][j]);`;

export const readMatrix = (a = 'a', m = 'm', n = 'n') => c`scanf("%d%d", &${m}, &${n});
for (int i = 0; i < ${m}; i++)
    for (int j = 0; j < ${n}; j++)
        scanf("%d", &${a}[i][j]);`;

/** Prints `label: x0 x1 ...` on one line. */
export const printVector = (label, v = 'v', n = 'n') => c`printf("${label}:");
for (int i = 0; i < ${n}; i++)
    printf(" %d", ${v}[i]);
printf("\n");`;

export const printMatrix = (a = 'a', m = 'm', n = 'n') => c`for (int i = 0; i < ${m}; i++) {
    for (int j = 0; j < ${n}; j++)
        printf("%d ", ${a}[i][j]);
    printf("\n");
}`;

/** Reads one line into `s` (max `size` chars) and strips the newline. */
export const readLine = (s, size = 101) => c`fgets(${s}, ${size}, stdin);
${s}[strcspn(${s}, "\n")] = '\0';`;

export const INCLUDES = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n';
export const INCLUDES_CTYPE = INCLUDES + '#include <ctype.h>\n';

/** A `fragment` task: the student's code runs inside a hidden main made of `decl`, `read`, {{cod}}, `after`. */
export function frag({ decl, read, after = '', ...t }) {
  return { tip: 'fragment', cod_initial: '', ...t, harness: harness({ decl, read, after }) };
}

/**
 * Starting code of a final program built from fragment steps: `parts` are step ids (each placed in its own
 * block, filled with the student's code) or comment lines ("// ...") followed by room to write.
 */
export function schelet(decl, parts, includes = '#include <stdio.h>\n') {
  const body = parts.map(p => (p.startsWith('//')
    ? `    ${p}\n\n`
    : `    {\n        {{cod:${p}}}\n    }`)).join('\n');
  return `${includes}\nint main(void)\n{\n${indent(decl.trimEnd(), 4)}\n\n${body}\n\n    return 0;\n}\n`;
}

/** A `functie` task. `main` is the body of the hidden main (unindented); it calls the student's function. */
export function fn({ main, cod_initial, ...t }) {
  return {
    tip: 'functie',
    ...t,
    cod_initial: cod_initial ?? `${t.semnatura}\n{\n    \n}\n`,
    harness: `int main(void)\n{\n${indent(main.trimEnd(), 4)}\n    return 0;\n}\n`,
  };
}

/**
 * A `program` task. Give `main` (the body of main in the reference solution); `prob()` then builds the full
 * reference solution and the starting code from the problem's earlier function steps.
 * `schelet`: comment lines shown inside main in the starting code.
 * `extern`: functions from other problems of the chapter: [{ ref: 'problemId/taskId', solutie }].
 */
export function prog({ id = 'final', titlu = 'Programul complet', ...t }) {
  return { id, tip: 'program', titlu, ...t };
}

/**
 * A problem. Copies the shared declarations (`antet`, e.g. struct definitions) into function steps and
 * assembles each program step from the function steps before it (or the ones listed in `foloseste`).
 */
export function prob({ includes = INCLUDES, antet = '', taskuri, ...p }) {
  const header = includes + (antet ? '\n' + antet.trimEnd() + '\n' : '');
  taskuri.forEach((t, i) => {
    if (t.tip !== 'program') {
      if (antet) t.antet = antet.trimEnd() + '\n';
      return;
    }
    const used = t.foloseste
      ? taskuri.filter(x => t.foloseste.includes(x.id))
      : taskuri.slice(0, i).filter(x => x.tip === 'functie');
    const ext = t.extern ?? [];
    if (t.main !== undefined) {
      t.solutie ??= header + '\n' +
        [...ext.map(e => e.solutie), ...used.map(x => x.solutie)].map(s => s.trimEnd()).join('\n\n') +
        '\n\nint main(void)\n{\n' + indent(t.main.trimEnd(), 4) + '\n    return 0;\n}\n';
    }
    t.cod_initial ??= header + '\n' +
      [...ext.map(e => `{{cod:${e.ref}}}`), ...used.map(x => `{{cod:${x.id}}}`)].join('\n\n') +
      '\n\nint main(void)\n{\n' +
      indent((t.schelet ?? '// citește datele, apelează funcțiile și afișează rezultatele').trimEnd(), 4) +
      '\n\n\n    return 0;\n}\n';
    delete t.main; delete t.foloseste; delete t.extern; delete t.schelet;
  });
  return { ...p, taskuri };
}

/** Test input from rows of values: inp([5], [4, 9, -2]) → "5\n4 9 -2\n". */
export const inp = (...rows) => rows.map(r => (Array.isArray(r) ? r.join(' ') : String(r))).join('\n') + '\n';
export const show = input => '```\n' + input.trimEnd() + '\n```';
