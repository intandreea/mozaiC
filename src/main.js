import './style.css';
import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import content from './content/continut.json';
import { judge, preloadCompiler, TIME_LIMIT_MS } from './judge.js';

const $ = sel => document.querySelector(sel);

// ---------- persistence (localStorage may be unavailable, e.g. private mode) ----------
const store = {
  get(key) { try { return localStorage.getItem('mozaic:' + key); } catch { return null; } },
  set(key, val) { try { localStorage.setItem('mozaic:' + key, val); } catch { /* ignore */ } },
};

// ---------- state ----------
const chapter = content.capitole[0];
const problem = chapter.probleme[0];
let taskIndex = Math.min(Number(store.get(`${problem.id}:task`)) || 0, problem.taskuri.length - 1);
let running = false;
let compilerReady = false;

const task = () => problem.taskuri[taskIndex];
const key = (t = task()) => `${chapter.id}/${problem.id}/${t.id}`;
const isDone = t => store.get(key(t) + ':done') === '1';

/** Starting code for a task: saved code, else cod_initial with the previous task's code spliced in. */
function codeFor(i) {
  const t = problem.taskuri[i];
  const saved = store.get(key(t) + ':code');
  if (saved !== null) return saved;
  return initialCode(i);
}
function initialCode(i) {
  const t = problem.taskuri[i];
  const previous = i > 0 ? codeFor(i - 1).trim() + '\n' : '';
  return (t.cod_initial ?? '').replace('{{cod_anterior}}', previous);
}

// ---------- tiny, safe text formatting: paragraphs + `code` ----------
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function formatText(s) {
  return s.split(/\n{2,}/).map(p => `<p>${escapeHtml(p).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>`).join('');
}

// ---------- editor ----------
const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const editor = new EditorView({
  parent: $('#editor'),
  extensions: [
    basicSetup,
    cpp(),
    keymap.of([indentWithTab]),
    Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { run(); return true; } }])),
    EditorView.updateListener.of(u => { if (u.docChanged && !loadingCode) store.set(key() + ':code', u.state.doc.toString()); }),
    ...(dark ? [oneDark] : []),
  ],
});
// Programmatic loads aren't saved, so a task's starting code keeps following the previous task until edited.
let loadingCode = false;
function setCode(code) {
  loadingCode = true;
  editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: code } });
  loadingCode = false;
}

// ---------- render statement ----------
function renderTask() {
  const t = task();
  store.set(`${problem.id}:task`, String(taskIndex));
  $('#crumbs').textContent = `${chapter.titlu} › ${problem.titlu}`;
  $('#problem-title').textContent = problem.titlu;
  $('#problem-text').textContent = problem.enunt;
  $('#steps').innerHTML = problem.taskuri.map((s, i) => `
    <li><button data-i="${i}" class="${i === taskIndex ? 'active' : ''} ${isDone(s) ? 'done' : ''}">
      ${i + 1}. ${escapeHtml(s.tip === 'program' ? 'Problema finală' : s.titlu)}
    </button></li>`).join('');
  $('#task-title').textContent = t.titlu;
  $('#task-text').innerHTML = formatText(t.enunt);
  $('#task-signature').innerHTML = t.semnatura
    ? `<div class="label">Semnătura funcției</div><pre>${escapeHtml(t.semnatura)}</pre>` : '';
  setCode(codeFor(taskIndex));
  $('#results').innerHTML = `<p class="hint">${t.tip === 'functie'
    ? 'Scrie doar funcția cerută. Un <code>main</code> ascuns o va apela pe fiecare test.'
    : 'Scrie programul complet: citește de la tastatură (stdin) și afișează rezultatul (stdout).'}</p>`;
}

$('#steps').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b || running) return;
  taskIndex = Number(b.dataset.i);
  renderTask();
});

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
  return 'Răspuns greșit.';
}

const pre = s => s === '' ? '<pre class="empty">(nimic)</pre>' : `<pre>${escapeHtml(s)}</pre>`;

function testRow(i, r) {
  const hidden = r?.test.ascuns;
  const name = `Test ${i + 1}${hidden ? ' (ascuns)' : ''}`;
  if (!r) return `<li class="test wait"><summary><span class="icon">·</span>${name}<span class="why">în așteptare…</span></summary></li>`;
  if (r.passed) return `<li class="test pass"><summary><span class="icon">✓</span>${name}<span class="ms">${Math.round(r.ms)} ms</span></summary></li>`;
  const details = hidden ? '' : `<div class="io">
      <div><div class="label">Input</div>${pre(r.test.input)}</div>
      <div><div class="label">Așteptat</div>${pre(r.test.output)}</div>
      <div><div class="label">Obținut</div>${pre(r.stdout + (r.stderr ? r.stderr : ''))}</div>
    </div>`;
  return `<li><details class="test fail" ${hidden ? '' : 'open'}>
      <summary><span class="icon">✗</span>${name}<span class="why">${escapeHtml(explain(r))}</span></summary>${details}
    </details></li>`;
}

async function run() {
  if (running || !compilerReady) return;
  running = true;
  $('#btn-run').disabled = true;
  const t = task();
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
      store.set(key(t) + ':done', '1');
      const hasNext = taskIndex < problem.taskuri.length - 1;
      out.insertAdjacentHTML('beforeend', `<div class="success-note">${hasNext
        ? 'Bravo! Poți trece la pasul următor; codul tău va fi păstrat.<button class="primary" id="btn-next">Pasul următor →</button>'
        : 'Bravo! Ai rezolvat problema completă. 🎉'}</div>`);
      $('#btn-next')?.addEventListener('click', () => { taskIndex++; renderTask(); });
      // refresh step pills (✓)
      const pill = $(`#steps button[data-i="${taskIndex}"]`);
      pill?.classList.add('done');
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
renderTask();
