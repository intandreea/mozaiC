// Ordinea capitolelor din aplicație (ordinea seturilor de laborator).
// Listele de „probleme propuse” fac parte din capitolul lor: problemele lor vin la sfârșit, marcate
// `propusa: true` (afișate separat, în altă culoare), iar recapitularea lor se adaugă la cea a capitolului.
import dateTipuri from './date-tipuri.mjs';
import instructiuni from './instructiuni.mjs';
import tablouri from './tablouri.mjs';
import cautareOrdonare from './cautare-ordonare.mjs';
import functii from './functii.mjs';
import tablouriFunctii from './tablouri-functii.mjs';
import siruri from './siruri.mjs';
import siruriPropuse from './siruri-propuse.mjs';
import structuri from './structuri.mjs';
import structuriPropuse from './structuri-propuse.mjs';
import liste from './liste.mjs';
import fisiere from './fisiere.mjs';
import preprocesor from './preprocesor.mjs';

function cuPropuse(capitol, propuse) {
  return {
    ...capitol,
    recapitulare: capitol.recapitulare.trimEnd() + '\n\n' + propuse.recapitulare.trim() + '\n',
    probleme: [...capitol.probleme, ...propuse.probleme.map(p => ({ ...p, propusa: true }))],
  };
}

export const chapters = [
  dateTipuri, // setul 1 (cursurile 1–3)
  instructiuni, // setul 2 (cursul 4)
  tablouri,
  cautareOrdonare,
  functii,
  tablouriFunctii,
  cuPropuse(siruri, siruriPropuse),
  cuPropuse(structuri, structuriPropuse),
  liste, // setul 9: pointeri și structuri, liste înlănțuite (curs, cap. 8.6)
  fisiere, // capitolul 10: recapitulare + setul 12 + problemele cu fișiere din lista de la șiruri (toate propuse)
  preprocesor, // capitolul 11: doar recapitulare (fără probleme)
];
