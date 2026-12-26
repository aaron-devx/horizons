/* Horizons: the nine stages of chapter 9 "Stolen Property" (CH9 in CH678.md), the archive under the Registry where everything is kept and nothing is given back. Same format as stages8.js, loaded after it and after foes9.js. It adds 9-1 to 9-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages8.js') : root.HZSTAGES, F = node ? require('./foes9.js') : root.HZFOES9, F7 = node ? require('./foes7.js') : root.HZFOES7, F6 = node ? require('./foes6.js') : root.HZFOES6;
const ALL = Object.assign({}, F6.mobs, F7.mobs, F.mobs, { hushlamp: F.mini['9-3'], bookends: F.mini['9-6'], the_index: F.boss['9'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const STONE = ['cellar', 'lamps'], WATER = ['cistern', 'lamps'];
function chapter9() {
  const L = [
    Object.assign({ id: '9-1', name: 'Two to Three', level: 17, kind: 'normal', len: 84, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['drawers9'], goal: 'Reach the ladder while Hugo pretends to sleep. Do not wake the drawers.', starTexts: ['Reach the ladder', 'Nobody falls', 'Wake no more than 3 drawers'],
      groups: [{ x: 30, list: [['slidejaw', 2]], second: [['slidejaw', 1], ['nayblock', 1]], from: 'right', hp: 1.25, attack: 1.85 }, { x: 62, list: [['slidejaw', 1], ['nayblock', 2]], second: [['slidejaw', 2]], from: 'both', hp: 1.25, attack: 1.9 }] }, where('vault', 'night', ['copyroom', 'lamp'], STONE)),
    Object.assign({ id: '9-2', name: 'Shelf Mark', level: 17, kind: 'normal', len: 52, pieces: [0, 1, 2, 3], team: 4, teach: ['cranks9'], goal: 'Push all four shelves back into the wall. Each crank moves two of them.', starTexts: ['Open the exit', 'Nobody falls', 'Turn the cranks no more than 5 times'],
      groups: [{ x: 25, w: 28, list: [['slidejaw', 1], ['wellspit', 1], ['triplicate', 1]], from: 'both', hp: 1.2, attack: 1.55 }] }, where('stacks', 'lamps', ['copyroom', 'corridor'], STONE)),
    Object.assign({ id: '9-3', name: 'Quiet, Please', level: 17, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['ear9'], goal: 'Get past the lamp that has kept the room quiet for ninety years.', starTexts: ['Beat the Hushlamp', 'Nobody falls', 'The ear is full no more than twice'],
      groups: [{ x: 15, list: [['wordmoth', 2], ['slidejaw', 1]], second: [['wordmoth', 1], ['slidejaw', 1]], from: 'right', hp: 1.3, attack: 1.95 }, { x: 43, w: 22, first: 4.4, list: [['hushlamp', 1]], hp: 1.15, attack: 1.15 }] }, where('reading', 'green', ['hall', 'evening'], STONE)),
    Object.assign({ id: '9-4', name: 'Hot Wax', level: 18, kind: 'normal', len: 88, pieces: [2, 0, 3, 1, 2, 0], team: 4, teach: ['wax9', 'glow9'], goal: 'Break the 4 great seals. Cold wax is hard, hot wax is soft.', starTexts: ['Break 4 seals', 'Nobody falls', 'Break each seal while it glows'],
      groups: [{ x: 22, w: 24, list: [['dripseal', 2], ['nayblock', 1]], second: [['dripseal', 1], ['slidejaw', 1]], from: 'both', hp: 1.3, attack: 1.8 }, { x: 62, w: 24, list: [['dripseal', 2], ['slidejaw', 1]], second: [['dripseal', 1], ['nayblock', 2]], from: 'both', hp: 1.3, attack: 1.85 }] }, where('vault', 'wax', ['copyroom', 'lamp'], STONE)),
    Object.assign({ id: '9-5', name: 'Row Nine', level: 18, kind: 'normal', len: 104, pieces: [3, 1, 0, 2, 3, 0, 1], team: 4, teach: ['jaws9'], goal: 'Run to the vault door before the shelves meet.', starTexts: ['Reach the vault door', 'Nobody falls', 'Touch no closing shelf'],
      groups: [{ x: 32, list: [['half_landing', 1], ['slidejaw', 1]], second: [['slidejaw', 1]], from: 'right', hp: 0.95, attack: 1.7 }, { x: 66, list: [['half_landing', 1], ['triplicate', 1]], second: [['dripseal', 1]], from: 'right', hp: 0.95, attack: 1.75 }] }, where('stacks', 'dark', ['copyroom', 'corridor'], STONE)),
    Object.assign({ id: '9-6', name: 'Two Halves of a Good Dog', level: 18, kind: 'mini', len: 60, pieces: [1, 0, 2, 3], team: 4, teach: ['dog9'], goal: 'Get past both ends of the longest shelf in the Stacks.', starTexts: ['Beat the Bookends', 'Nobody falls', 'Never stand between them when they push'],
      groups: [{ x: 15, list: [['slidejaw', 2]], second: [['slidejaw', 1], ['dripseal', 1]], from: 'right', hp: 1.35, attack: 2 }, { x: 43, w: 26, first: 4.4, list: [['bookends', 1]], hp: 1.15, attack: 1.15 }] }, where('stacks', 'lamps', ['copyroom', 'lamp'], STONE)),
    Object.assign({ id: '9-7', name: 'Due Back in Two Weeks', level: 18, kind: 'normal', len: 48, pieces: [1, 3, 2], team: 4, teach: ['card9'], goal: 'Protect Phoebe while she writes the loan card. She has very neat handwriting.', starTexts: ['The card is finished', 'Nobody falls', 'Not one blot on the card'],
      groups: [{ x: 24, w: 26, list: [['nayblock', 1], ['wellspit', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('vault', 'day', ['hall', 'day'], STONE)),
    Object.assign({ id: '9-8', name: 'Crossed Sevens', level: 19, kind: 'normal', len: 52, pieces: [0, 1, 2, 3], team: 4, teach: ['sevens9'], goal: 'Gather the 6 pages that Isaura wrote. She puts a line through each seven.', starTexts: ['Gather 6 pages', 'Nobody falls', 'Take no wrong page'],
      groups: [{ x: 25, w: 28, list: [['wordmoth', 1], ['slidejaw', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('lowstack', 'deep', ['inkcellar', 'violet'], WATER)),
    Object.assign({ id: '9-9', falls: 3, name: 'Everything in Its Place', level: 19, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['filed9', 'short9'], goal: 'Beat the machine that wants to file the party.', starTexts: ['Beat the Index', 'At most three falls', 'Free each filed hero within 5 seconds'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['the_index', 1]], hp: 1.05, attack: 1.9 }] }, where('heart', 'lamps', ['landing', 'closing'], WATER))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter9()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter9 = chapter9;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
