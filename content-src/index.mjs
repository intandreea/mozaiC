// Ordinea capitolelor din aplicație (ordinea seturilor de laborator, apoi listele de probleme propuse
// imediat după capitolul lor).
import tablouri from './tablouri.mjs';
import cautareOrdonare from './cautare-ordonare.mjs';
import functii from './functii.mjs';
import tablouriFunctii from './tablouri-functii.mjs';
import siruri from './siruri.mjs';
import siruriPropuse from './siruri-propuse.mjs';
import structuri from './structuri.mjs';
import structuriPropuse from './structuri-propuse.mjs';

export const chapters = [tablouri, cautareOrdonare, functii, tablouriFunctii, siruri, siruriPropuse, structuri, structuriPropuse];
