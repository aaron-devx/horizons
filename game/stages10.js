/* Horizons: the nine stages of chapter 10 "The Struck Name", the end of world 2: the hidden stair, the room of the struck names, the attic, the roofs of Inkstair and the office of the Examiner. Same format as stages9.js, loaded after it and after foes10.js. It adds 10-1 to 10-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages9.js') : root.HZSTAGES, F = node ? require('./foes10.js') : root.HZFOES10, F9 = node ? require('./foes9.js') : root.HZFOES9, F8 = node ? require('./foes8.js') : root.HZFOES8, F7 = node ? require('./foes7.js') : root.HZFOES7, F6 = node ? require('./foes6.js') : root.HZFOES6;
const ALL = Object.assign({}, F6.mobs, F7.mobs, F8.mobs, F9.mobs, { no_such_person: F.mini['10-3'], great_seal: F.mini['10-6'], perpetua_crail: F.boss['10'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const STONE = ['cellar', 'lamps'], WATER = ['cistern', 'lamps'], AIR = ['yard', 'evening'], ROOF = ['terraces', 'rain'];
function chapter10() {
  const L = [
    Object.assign({ id: '10-1', name: 'Bread at Nine', level: 19, kind: 'normal', len: 86, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['steps10'], goal: 'Follow the Examiner down to the hidden door. She must not turn round.', starTexts: ['Reach the hidden door', 'Nobody falls', 'She never hears a step'],
      groups: [{ x: 30, list: [['nayblock', 2], ['slidejaw', 1]], second: [['nayblock', 1], ['wellspit', 1]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 62, list: [['red_tape', 1], ['wellspit', 1]], second: [['red_tape', 1], ['slidejaw', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('backstair', 'night', ['stair', 'night'], STONE)),
    Object.assign({ id: '10-2', name: 'Names on the Floor', level: 19, kind: 'normal', len: 52, pieces: [0, 1, 2, 3], team: 4, teach: ['names10'], goal: 'Gather 7 names that Hobart knows, before the drawers sweep them up.', starTexts: ['Gather 7 names', 'Nobody falls', 'Step on the names no more than twice'],
      groups: [{ x: 25, w: 28, list: [['slidejaw', 1], ['wordmoth', 1]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('struck', 'lamp', ['vault', 'night'], WATER)),
    Object.assign({ id: '10-3', name: 'No Such Person', level: 19, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['borrow10'], goal: 'Stand against somebody who has no name and wants yours.', starTexts: ['Beat No Such Person', 'Nobody falls', 'Win back your name within 5 seconds'],
      groups: [{ x: 15, list: [['triplicate', 2]], second: [['triplicate', 1], ['wordmoth', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 23, first: 4.4, list: [['no_such_person', 1]], hp: 1.15, attack: 1.15 }] }, where('struck', 'dark', ['vault', 'night'], WATER)),
    Object.assign({ id: '10-4', name: 'The Attic of Forms', level: 20, kind: 'normal', len: 92, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['forms10'], goal: 'Clear a way to the roof door.', starTexts: ['Clear the stage', 'Nobody falls', 'Tear down all the forms'],
      groups: [{ x: 18, w: 22, list: [['nayblock', 2], ['dripseal', 1]], second: [['nayblock', 1], ['slidejaw', 1]], from: 'right', hp: 1.25, attack: 1.75 }, { x: 47, w: 22, list: [['triplicate', 1], ['wellspit', 1]], second: [['triplicate', 1], ['nayblock', 1]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 76, w: 22, list: [['half_landing', 1], ['nayblock', 1]], second: [['dripseal', 1], ['nayblock', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('attic', 'rain', ['copyroom', 'lamp'], STONE)),
    Object.assign({ id: '10-5', name: "The Registrar's Beans", level: 20, kind: 'normal', len: 50, pieces: [0, 1, 2, 3], team: 4, teach: ['beans10', 'pull10'], goal: 'Protect the bean plants for 60 seconds.', starTexts: ['One box is left', 'Nobody falls', 'All 4 boxes are left'],
      groups: [{ x: 25, w: 27, list: [['downspout', 2]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('roofs', 'evening', ROOF, AIR)),
    Object.assign({ id: '10-6', name: 'The Wrong Kind of Seal', level: 20, kind: 'mini', len: 60, pieces: [1, 0, 2, 3], team: 4, teach: ['wax10', 'slide10'], goal: 'Beat the Great Seal of Tallymark. Yes, that one.', starTexts: ['Beat the Great Seal', 'Nobody falls', 'Get it stuck in its own wax twice'],
      groups: [{ x: 15, list: [['dripseal', 1], ['ferrule', 1]], second: [['dripseal', 1], ['downspout', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.4, list: [['great_seal', 1]], hp: 1.15, attack: 1.05 }] }, where('roofs', 'rain', ROOF, AIR)),
    Object.assign({ id: '10-7', name: 'The North Roof', level: 20, kind: 'normal', len: 133, pieces: [2, 3, 0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['tiles10'], goal: "Cross nine roofs to the Examiner's window. The good tiles are a little darker.", starTexts: ['Reach the window', 'Nobody falls', 'Slide down no more than twice'],
      groups: [{ x: 44.5, w: 17, list: [['downspout', 1], ['ferrule', 1]], second: [['downspout', 1], ['curlbark', 1]], from: 'right', hp: 1.2, attack: 1.75 }, { x: 90, w: 17, list: [['curlbark', 2], ['downspout', 1]], second: [['curlbark', 1], ['wordmoth', 1]], from: 'both', hp: 1.2, attack: 1.8 }] }, where('roofs', 'night', ROOF, AIR)),
    Object.assign({ id: '10-8', name: 'The Red Pipe', level: 21, kind: 'normal', len: 52, pieces: [3, 1, 2, 0], team: 4, teach: ['pipes10'], goal: "Break the 3 red ink pipes that feed the Examiner's pen.", starTexts: ['Break 3 pipes', 'Nobody falls', 'Hit 5 enemies with the spray'],
      groups: [{ x: 25, w: 28, list: [['red_tape', 1], ['wellspit', 1]], from: 'both', hp: 1.3, attack: 1.6 }] }, where('office', 'gallery', ['inkcellar', 'violet'], WATER)),
    Object.assign({ id: '10-9', falls: 3, name: 'The Red Pen', level: 21, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['lines10', 'hook10', 'fair10'], goal: "Win against Perpetua Crail and get Isaura's page.", starTexts: ['Beat Perpetua Crail', 'At most three falls', 'The team crosses no wet line'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['perpetua_crail', 1]], hp: 1.05, attack: 1.8 }] }, where('office', 'lamp', ['hall', 'evening'], STONE))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter10()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter10 = chapter10;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
