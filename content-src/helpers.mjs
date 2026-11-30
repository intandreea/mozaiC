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

/** Test input from rows of values: inp([5], [4, 9, -2]) → "5\n4 9 -2\n". */
export const inp = (...rows) => rows.map(r => (Array.isArray(r) ? r.join(' ') : String(r))).join('\n') + '\n';
export const show = input => '```\n' + input.trimEnd() + '\n```';
