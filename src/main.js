import './style.css';
import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { Prec, EditorState } from '@codemirror/state';
import { indentUnit } from '@codemirror/language';
import { indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import content from './content/continut.json';
import { judge, preloadCompiler, TIME_LIMIT_MS } from './judge.js';
import { fillTemplate, normalize } from './source.js';
import { markdown, inline, escapeHtml } from './markdown.js';

const $ = sel => document.querySelector(sel);

// ---------- persistence (localStorage may be unavailable, e.g. private mode) ----------
const store = {
  get(key) { try { return localStorage.getItem('mozaic:' + key); } catch { return null; } },
  set(key, val) { try { localStorage.setItem('mozaic:' + key, val); } catch { /* ignore */ } },
};

// ---------- state: which chapter / problem / task is open ----------
const clampIndex = (v, len) => Math.min(Math.max(Number(v) || 0, 0), len - 1);
// The open chapter is remembered by id, so adding chapters in between doesn't move the student elsewhere.
let chapterIndex = Math.max(0, content.capitole.findIndex(c => c.id === store.get('chapter-id')));
let problemIndex = 0;
let taskIndex = 0;
let running = false;
let compilerReady = false;

const chapter = () => content.capitole[chapterIndex];
const problem = () => chapter().probleme[problemIndex];
const task = () => problem().taskuri[taskIndex];
const key = (t = task(), p = problem()) => `${chapter().id}/${p.id}/${t.id}`;
const isDone = (t, p) => store.get(key(t, p) + ':done') === '1';
const problemDone = p => p.taskuri.every(t => isDone(t, p));

/** Code for a task: what the student saved, else the starting code (with earlier tasks' code filled in). */
function codeFor(i) {
  const saved = store.get(key(problem().taskuri[i]) + ':code');
  return saved !== null ? saved : initialCode(i);
}
function initialCode(i) {
  const tasks = problem().taskuri;
  const codeOf = id => {
    if (id.includes('/')) { // a step of another problem in this chapter: "problemId/taskId"
      const [pid, tid] = id.split('/');
      const p = chapter().probleme.find(x => x.id === pid);
      const t = p?.taskuri.find(x => x.id === tid);
      return t ? (store.get(key(t, p) + ':code') ?? t.cod_initial ?? '') : '';
    }
    const j = tasks.findIndex(t => t.id === id);
    return j >= 0 && j !== i ? codeFor(j) : '';
  };
  return fillTemplate(tasks[i].cod_initial ?? '', codeOf, tasks[i - 1]?.id);
}

// ---------- editor ----------
const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const editor = new EditorView({
  parent: $('#editor'),
  extensions: [
    basicSetup,
    cpp(),
    // 4-space indentation everywhere (Tab, Enter, auto-indent), matching the starting code.
    // The default unit is 2 spaces, which made a new line jump back half a level.
    indentUnit.of('    '),
    EditorState.tabSize.of(4),
    keymap.of([indentWithTab]),
    Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { run(); return true; } }])),
    EditorView.updateListener.of(u => { if (u.docChanged && !loadingCode) store.set(key() + ':code', u.state.doc.toString()); }),
    ...(dark ? [oneDark] : []),
  ],
});
// Programmatic loads aren't saved, so a task's starting code keeps following earlier tasks until edited.
let loadingCode = false;
function setCode(code) {
  loadingCode = true;
  editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: code } });
  loadingCode = false;
}

// ---------- task info panel ----------
const section = (title, body) => `<section class="info"><h3>${title}</h3>${body}</section>`;
const varList = vars => `<dl class="params">${vars.map(p => `
  <dt><code>${escapeHtml(p.nume)}</code><span class="type">${escapeHtml(p.tip)}</span></dt>
  <dd>${inline(p.rol)}</dd>`).join('')}</dl>`;

function renderTaskInfo(t, i) {
  let html = '';
  if (t.tip === 'fragment') {
    html += section('Variabile care există deja', varList(t.variabile ?? []));
    if (t.iesire) html += section('Ce trebuie să facă codul tău', `<div class="md">${markdown(t.iesire)}</div>`);
  }

  if (t.tip === 'functie') {
    html += section('Semnătura funcției', `<pre class="code">${escapeHtml(t.semnatura)}</pre>`);
    html += section('Ce primește funcția', t.parametri?.length ? varList(t.parametri) : '<p class="muted">Nu are parametri.</p>');
    const r = t.returneaza;
    if (r) {
      html += section('Ce returnează', r.tip === 'void'
        ? `<p><b>Nimic</b> (<code>void</code>): nu scrie <code>return valoare;</code>. ${inline(r.rol ?? '')}</p>`
        : `<p><code>${escapeHtml(r.tip)}</code>: ${inline(r.rol)}</p>`);
    }
  }

  if (t.antet) {
    html += section('Declarații care există deja', `<pre class="code">${escapeHtml(t.antet.trimEnd())}</pre>`);
  }
  if (t.tip === 'functie') {
    html += section('Cum e apelată funcția', `<details class="harness"><summary>Vezi <code>main</code>-ul ascuns</summary>
      <pre class="code">${escapeHtml(t.harness.trimEnd())}</pre></details>`);
  }

  // Tasks that work with files: which files exist for reading and which ones the program must write.
  const inFiles = Object.keys(t.teste[0]?.fisiere ?? {});
  if (inFiles.length || t.fisiere_iesire?.length) {
    const list = names => names.map(n => `<code>${escapeHtml(n)}</code>`).join(', ');
    html += section('Fișiere', `<ul class="files">${inFiles.length ? `<li>se citește din: ${list(inFiles)}</li>` : ''}` +
      `${t.fisiere_iesire?.length ? `<li>se scrie în: ${list(t.fisiere_iesire)}</li>` : ''}</ul>`);
  }

  if (t.tip === 'program') {
    const files = inFiles.length || t.fisiere_iesire?.length;
    if (t.intrare) html += section(files ? 'Date de intrare' : 'Date de intrare (stdin)', `<div class="md">${markdown(t.intrare)}</div>`);
    if (t.iesire) html += section(files ? 'Date de ieșire' : 'Date de ieșire (stdout)', `<div class="md">${markdown(t.iesire)}</div>`);
  }

  // Functions written in earlier steps: they are already in the editor and can be reused.
  const earlier = problem().taskuri.slice(0, i).filter(p => p.tip === 'functie' && p.semnatura);
  if (earlier.length) {
    html += section('Funcții scrise deja (le poți folosi)', `<ul class="earlier">${earlier.map(p =>
      `<li><pre class="code">${escapeHtml(p.semnatura)}</pre><span>${inline(p.returneaza?.rol ?? p.titlu)}</span></li>`).join('')}</ul>`);
  }

  // Function/fragment tasks: a written example (students don't see stdin there). Programs: the first visible test.
  const example = t.tip === 'program' && t.teste.find(x => !x.ascuns);
  if (t.exemplu) {
    html += section('Exemplu', `<div class="md">${markdown(t.exemplu)}</div>`);
  } else if (example) {
    const box = (label, text) => `<div><div class="label">${label}</div><pre class="code">${escapeHtml(text)}</pre></div>`;
    const ins = [
      ...(example.input || !example.fisiere ? [box('Input (tastatură)', example.input)] : []),
      ...Object.entries(example.fisiere ?? {}).map(([n, s]) => box(`Fișierul ${escapeHtml(n)}`, s)),
    ];
    const outs = [
      ...(example.output || !example.fisiere_rezultat ? [box('Output (ecran)', example.output)] : []),
      ...Object.entries(example.fisiere_rezultat ?? {}).map(([n, s]) => box(`Fișierul ${escapeHtml(n)}, după rulare`, s)),
    ];
    html += section('Exemplu', `<div class="example">${ins.join('')}${outs.join('')}</div>`);
  }
  return html;
}

const TYPE_HINT = {
  functie: 'Scrie doar funcția cerută. Un <code>main</code> ascuns o va apela pe fiecare test.',
  fragment: 'Scrie doar codul cerut. El va fi pus în interiorul unui <code>main</code> ascuns, unde variabilele de mai sus există deja.',
  program: 'Scrie programul complet: citește datele (stdin) și afișează rezultatul (stdout).',
};

// ---------- pickers (chapter / problem) ----------
function renderPickers() {
  $('#pick-chapter').innerHTML = content.capitole.map((c, i) =>
    `<option value="${i}" ${i === chapterIndex ? 'selected' : ''}>${escapeHtml(c.titlu)}</option>`).join('');
  $('#pick-chapter').hidden = content.capitole.length < 2;
  // Lab-sheet problems first; problems from the "proposed" lists in their own group at the end.
  const option = (p, i) => `<option value="${i}" class="${kind(p)}" ${i === problemIndex ? 'selected' : ''}>` +
    `${problemDone(p) ? '✓ ' : ''}${i + 1}. ${escapeHtml(p.titlu)}${p.greu ? ' *' : ''}` +
    `${kind(p) === 'extra' ? ' (suplimentară)' : ''}</option>`;
  const all = chapter().probleme.map((p, i) => ({ p, i }));
  const sheet = all.filter(x => !x.p.propusa), proposed = all.filter(x => x.p.propusa);
  const group = (label, xs) => (xs.length ? `<optgroup label="${escapeHtml(label)}">${xs.map(x => option(x.p, x.i)).join('')}</optgroup>` : '');
  $('#pick-problem').innerHTML = proposed.length
    ? group(chapter().sursa ?? 'Laborator', sheet) + group('Probleme propuse', proposed)
    : sheet.map(x => option(x.p, x.i)).join('');
  $('#pick-problem').className = problem() ? kind(problem()) : '';
}

// rec = recommended on the lab sheet (green), extra = on the sheet but not recommended (violet),
// prop = from the separate "proposed problems" lists (teal)
const kind = p => (p.propusa ? 'prop' : p.recomandat ? 'rec' : 'extra');
const BADGES = {
  rec: '<span class="badge rec" title="Problemă recomandată în fișa de laborator">Recomandată la laborator</span>',
  extra: '<span class="badge extra" title="Problemă din fișă care nu e pe lista celor recomandate">Suplimentară</span>',
  prop: '<span class="badge prop" title="Din lista separată de probleme propuse pentru acest capitol">Problemă propusă</span>',
};

function openChapter(i) {
  chapterIndex = i;
  store.set('chapter-id', content.capitole[i].id);
  // A chapter with no problems is theory only: its recap is shown in the page instead of the task view.
  const theory = chapter().probleme.length === 0;
  document.querySelector('.layout').classList.toggle('theory-only', theory);
  $('#pick-problem').hidden = theory;
  $('#btn-recap').hidden = theory;
  if (theory) {
    renderPickers();
    $('#theory').innerHTML = `<p class="crumbs">${escapeHtml(chapter().sursa ?? '')}</p>` +
      `<h1>${escapeHtml(chapter().titlu)}</h1><p class="muted">Capitol de teorie: recapitularea din curs, fără exerciții.</p>` +
      `<div class="recap-body">${markdown(chapter().recapitulare)}</div>`;
    return;
  }
  problemIndex = clampIndex(store.get(`${chapter().id}:problem`), chapter().probleme.length);
  openProblem(problemIndex);
}
function openProblem(i) {
  problemIndex = i;
  store.set(`${chapter().id}:problem`, String(i));
  taskIndex = clampIndex(store.get(`${chapter().id}/${problem().id}:task`), problem().taskuri.length);
  renderPickers();
  renderTask();
}
$('#pick-chapter').addEventListener('change', e => { if (!running) openChapter(Number(e.target.value)); });
$('#pick-problem').addEventListener('change', e => { if (!running) openProblem(Number(e.target.value)); });

// ---------- render statement ----------
// Steps and requirements share the same letters: a), b), c)… Harder ones (greu) get a *.
const letter = i => String.fromCharCode(97 + i);
const star = x => (x.greu ? '<span class="star" title="mai dificil">*</span>' : '');

function renderSteps() {
  $('#steps').innerHTML = problem().taskuri.map((s, i) => `
    <li><button data-i="${i}" class="${i === taskIndex ? 'active' : ''} ${isDone(s, problem()) ? 'done' : ''}">
      ${letter(i)}) ${escapeHtml(s.titlu)}${star(s)}
    </button></li>`).join('');
  // highlight the requirement that matches the open step
  document.querySelectorAll('#problem-text .cerinte li').forEach((li, i) => li.classList.toggle('current', i === taskIndex));
}

function renderProblemText(p) {
  const items = p.cerinte ?? [];
  const anyHard = p.taskuri.some(t => t.greu);
  return `<p>${inline(p.enunt)}</p>` + (items.length ? `<ol class="cerinte">${items.map((c, i) =>
    `<li><span class="mark">${letter(i)})</span><span>${inline(c)}${star(p.taskuri[i] ?? {})}</span></li>`).join('')}</ol>` : '') +
    (anyHard ? '<p class="legend">* = mai dificil</p>' : '');
}

function renderTask() {
  const t = task(), p = problem();
  store.set(`${chapter().id}/${p.id}:task`, String(taskIndex));
  $('#crumbs').textContent = `${chapter().titlu} › ${p.sursa ?? p.titlu}`;
  $('#problem-title').innerHTML = escapeHtml(p.titlu) + star(p) + ' ' + BADGES[kind(p)];
  $('#problem-text').innerHTML = renderProblemText(p);
  renderSteps();
  $('#task-title').innerHTML = `${letter(taskIndex)}) ${escapeHtml(t.titlu)}${star(t)}`;
  $('#task-text').innerHTML = markdown(t.enunt);
  $('#task-signature').innerHTML = renderTaskInfo(t, taskIndex);
  $('#hint').hidden = true;
  $('#hint').innerHTML = markdown(t.indiciu ?? '');
  $('#btn-hint').hidden = !t.indiciu;
  $('#solution').hidden = true;
  $('#btn-solution').hidden = !t.solutie;
  setCode(codeFor(taskIndex));
  $('#results').innerHTML = `<p class="hint">${TYPE_HINT[t.tip] ?? ''}</p>`;
}

$('#steps').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b || running) return;
  taskIndex = Number(b.dataset.i);
  renderTask();
});

// ---------- hint, solution, recap ----------
$('#btn-hint').addEventListener('click', () => { $('#hint').hidden = !$('#hint').hidden; });

$('#btn-solution').addEventListener('click', () => {
  const box = $('#solution');
  if (!box.hidden) { box.hidden = true; return; }
  if (!confirm('Sigur vrei să vezi soluția? Încearcă întâi singur, eventual cu indiciul.')) return;
  box.innerHTML = `<div class="solution-head"><span>Soluția de referință</span>
      <button class="ghost small" id="btn-use-solution">Pune-o în editor</button></div>
    <pre class="code">${escapeHtml(task().solutie)}</pre>`;
  box.hidden = false;
  $('#btn-use-solution').addEventListener('click', () => {
    if (!confirm('Codul tău din editor va fi înlocuit cu soluția. Continui?')) return;
    editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: task().solutie } });
  });
});

$('#btn-recap').addEventListener('click', () => {
  $('#recap-title').textContent = `Recapitulare: ${chapter().titlu}`;
  $('#recap-body').innerHTML = markdown(chapter().recapitulare ?? 'Nu există încă o recapitulare pentru acest capitol.');
  $('#recap').showModal();
});
// close the recap when clicking outside it
$('#recap').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

$('#btn-reset').addEventListener('click', () => {
  if (!confirm('Sigur vrei să înlocuiești codul tău cu cel inițial?')) return;
  setCode(initialCode(taskIndex));
  store.set(key() + ':code', editor.state.doc.toString());
});

// ---------- compiler loading indicator ----------
const status = $('#compiler-status');
const mb = n => (n / 1048576).toFixed(0);
preloadCompiler(ev => {
  if (ev.type === 'progress' && ev.total) {
    status.querySelector('.label').textContent =
      `Se descarcă compilatorul C… ${mb(ev.done)} / ${mb(ev.total)} MB (doar prima dată)`;
    status.querySelector('.fill').style.width = `${(100 * ev.done / ev.total).toFixed(1)}%`;
  } else if (ev.type === 'ready') {
    compilerReady = true;
    status.className = 'compiler-status ready';
    status.querySelector('.label').textContent = 'Compilator pregătit';
    $('#btn-run').disabled = false;
  } else if (ev.type === 'loadError') {
    status.className = 'compiler-status error';
    status.querySelector('.label').textContent = 'Compilatorul nu s-a putut încărca. Reîncarcă pagina.';
    console.error(ev.message);
  }
});

// ---------- running tests ----------
function explain(r) {
  if (r.error === 'timeout') return `Limita de timp (${TIME_LIMIT_MS / 1000} s) a fost depășită. Poate ai o buclă infinită?`;
  if (r.error === 'skipped') return 'Nerulat, din cauza depășirii de timp de mai sus.';
  if (r.error === 'stack') return 'Depășire de stivă. Recursivitate prea adâncă sau fără condiție de oprire?';
  if (r.error === 'output') return 'Programul a afișat prea mult (peste 1 MB).';
  if (r.error === 'abort') return 'Programul s-a oprit cu abort() (de ex. un assert eșuat).';
  if (r.error?.startsWith('trap:')) {
    const m = r.error.toLowerCase();
    if (m.includes('divide by zero') || m.includes('remainder by zero')) return 'Împărțire la zero.';
    if (m.includes('out of bounds')) return 'Acces la memorie în afara limitelor (pointer invalid?).';
    if (m.includes('integer overflow')) return 'Depășire la o operație cu întregi (de ex. INT_MIN / -1).';
    if (m.includes('unreachable')) return 'Programul a ajuns într-o stare imposibilă (comportament nedefinit).';
    return 'Eroare la rulare: ' + r.error.slice(5);
  }
  if (r.error) return 'Eroare la rulare: ' + r.error.replace(/^other:/, '');
  if (r.exitCode !== 0) return `Programul s-a terminat cu codul ${r.exitCode} (în loc de 0).`;
  for (const [name, text] of Object.entries(r.test.fisiere_rezultat ?? {})) {
    if (r.files?.[name] == null) return `Fișierul ${name} nu a fost creat.`;
    if (normalize(r.files[name]) !== normalize(text)) return `Conținutul fișierului ${name} nu este cel așteptat.`;
  }
  return 'Răspuns greșit.';
}

const pre = s => s === '' ? '<pre class="empty">(nimic)</pre>' : `<pre>${escapeHtml(s)}</pre>`;

function testRow(i, r) {
  const hidden = r?.test.ascuns;
  const name = `Test ${i + 1}${hidden ? ' (ascuns)' : ''}`;
  if (!r) return `<li class="test wait"><summary><span class="icon">·</span>${name}<span class="why">în așteptare…</span></summary></li>`;
  if (r.passed) return `<li class="test pass"><summary><span class="icon">✓</span>${name}<span class="ms">${Math.round(r.ms)} ms</span></summary></li>`;
  const cell = (label, text) => `<div><div class="label">${label}</div>${pre(text)}</div>`;
  const outFiles = Object.entries(r.test.fisiere_rezultat ?? {});
  const fileRows = [
    ...Object.entries(r.test.fisiere ?? {}).map(([n, s]) => cell(`Fișierul ${escapeHtml(n)}`, s) + '<div></div><div></div>'),
    ...outFiles.map(([n, s]) => '<div class="label file-out">' + `Fișierul ${escapeHtml(n)}</div>` +
      cell('Așteptat', s) + cell('Obținut', r.files?.[n] ?? '(fișierul nu a fost creat)')),
  ];
  const obtained = r.stdout + (r.stderr ? r.stderr : '');
  // file-only tasks: skip the keyboard/screen row when there is nothing to show in it
  const screenRow = r.test.fisiere && !r.test.input && !r.test.output && !obtained ? '' :
    cell(r.test.fisiere ? 'Input (tastatură)' : 'Input', r.test.input) +
    cell(r.test.fisiere ? 'Așteptat (ecran)' : 'Așteptat', r.test.output) +
    cell(r.test.fisiere ? 'Obținut (ecran)' : 'Obținut', obtained);
  const details = hidden ? '' : `<div class="io">${screenRow}${fileRows.join('')}</div>`;
  return `<li><details class="test fail" ${hidden ? '' : 'open'}>
      <summary><span class="icon">✗</span>${name}<span class="why">${escapeHtml(explain(r))}</span></summary>${details}
    </details></li>`;
}

async function run() {
  if (running || !compilerReady || chapter().probleme.length === 0) return;
  running = true;
  $('#btn-run').disabled = true;
  const t = task(), p = problem();
  const out = $('#results');
  out.innerHTML = '<p class="verdict busy">Se compilează…</p>';

  const rows = new Array(t.teste.length).fill(null);
  let diagHtml = '';
  const paint = header => {
    out.innerHTML = header + diagHtml + `<ul class="tests">${rows.map((r, i) => testRow(i, r)).join('')}</ul>`;
  };

  try {
    const res = await judge(t, editor.state.doc.toString(), (i, r) => {
      rows[i] = r;
      paint('<p class="verdict busy">Se rulează testele…</p>');
    });

    if (!res.compiled) {
      out.innerHTML = `<p class="verdict bad">✗ Eroare de compilare</p><pre class="diag error">${escapeHtml(res.diagnostics || 'Compilarea a eșuat.')}</pre>`;
      return;
    }
    if (res.diagnostics) {
      diagHtml = `<p class="diag-title">Avertismente (-Wall)</p><pre class="diag">${escapeHtml(res.diagnostics)}</pre>`;
    }
    const passed = res.results.filter(r => r.passed).length;
    const all = passed === res.results.length;
    paint(`<p class="verdict ${all ? 'ok' : 'bad'}">${all ? '✓' : '✗'} ${passed} din ${res.results.length} teste trecute</p>`);

    if (all) {
      store.set(key(t, p) + ':done', '1');
      const hasNextTask = taskIndex < p.taskuri.length - 1;
      const hasNextProblem = problemIndex < chapter().probleme.length - 1;
      out.insertAdjacentHTML('beforeend', `<div class="success-note">${hasNextTask
        ? 'Bravo! Poți trece la pasul următor; codul tău va fi păstrat.<button class="primary" id="btn-next">Pasul următor →</button>'
        : `Bravo! Ai rezolvat problema completă. 🎉${hasNextProblem ? '<button class="primary" id="btn-next-problem">Problema următoare →</button>' : ''}`}</div>`);
      $('#btn-next')?.addEventListener('click', () => { taskIndex++; renderTask(); });
      $('#btn-next-problem')?.addEventListener('click', () => openProblem(problemIndex + 1));
      renderSteps();
      renderPickers();
    }
  } catch (e) {
    out.innerHTML = `<p class="verdict bad">Eroare internă: ${escapeHtml(String(e))}</p>`;
    console.error(e);
  } finally {
    running = false;
    $('#btn-run').disabled = false;
  }
}

$('#btn-run').addEventListener('click', run);
window.__mozaicEditor = editor; // handle for automated browser tests
openChapter(chapterIndex);
