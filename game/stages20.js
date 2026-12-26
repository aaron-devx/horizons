/* Horizons: the nine stages of chapter 20 "Read It Aloud": the drum hall under the Chainworks. Same format as stages19.js, loaded after it and after foes20.js. It adds 20-1 to 20-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages19.js') : root.HZSTAGES, F = node ? require('./foes20.js') : root.HZFOES20, F16 = node ? require('./foes16.js') : root.HZFOES16, F17 = node ? require('./foes17.js') : root.HZFOES17, F18 = node ? require('./foes18.js') : root.HZFOES18;
const ALL = Object.assign({}, { committen: F16.mobs.committen, brimful: F16.mobs.brimful, eavesdrop: F16.mobs.eavesdrop, tiptub: F17.mobs.tiptub, peckaxe: F17.mobs.peckaxe, fibgauge: F17.mobs.fibgauge, bedbrick: F18.mobs.bedbrick, hobmother: F18.mobs.hobmother, tosstong: F18.mobs.tosstong, clockstamp: F18.mobs.clockstamp, great_muffler: F.mini['20-3'], all_is_well: F.mini['20-6'], winch_queen: F.boss['20'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter20() {
  const L = [
    Object.assign({ id: '20-1', name: 'The Wrong Way Down', level: 39, kind: 'normal', len: 88, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['belt20', 'rib20'], goal: 'Get to the bottom before the belt reaches full speed.', starTexts: ['Reach the bottom', 'Nobody falls', 'Never ride back to the top'],
      groups: [{ x: 20, w: 25, list: [['tiptub', 2], ['peckaxe', 2]], from: 'right', hp: 1.05, attack: 1.35 }, { x: 54, w: 27, list: [['tiptub', 2], ['bedbrick', 4]], from: 'both', hp: 1.05, attack: 1.35 }] }, where('orebelt', 'dark', NIGHT)),
    Object.assign({ id: '20-2', name: 'Forty Winters of Wool', level: 39, kind: 'normal', len: 72, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['bale20', 'mute20'], goal: 'Break six bales of wool out of the horn.', starTexts: ['Clear the stage', 'Nobody falls', 'Turn in time three times'],
      groups: [{ x: 17, w: 25, list: [['committen', 5], ['brimful', 1]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 51, w: 27, list: [['committen', 4], ['eavesdrop', 3]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('hornhall', 'quiet', EVE)),
    Object.assign({ id: '20-3', name: 'Hush', level: 39, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['voice20', 'scarf20'], goal: 'Pull the Great Muffler out of the horn.', starTexts: ['Beat the Great Muffler', 'Nobody falls', 'Listen to all four messages'],
      groups: [{ x: 14, w: 25, list: [['committen', 5]], from: 'right', hp: 1.15, attack: 1.42 }, { x: 42, w: 27, first: 4.2, list: [['great_muffler', 1]], hp: 1.2, attack: 1.12 }] }, where('hornhall', 'throat', NIGHT)),
    Object.assign({ id: '20-4', name: 'Two of Them Lie', level: 40, kind: 'normal', len: 72, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['dial20', 'steam20'], goal: 'Open the right valve three times.', starTexts: ['Clear the stage', 'Nobody falls', 'No wrong valve'],
      groups: [{ x: 17, w: 25, list: [['fibgauge', 1], ['peckaxe', 3]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 51, w: 27, list: [['fibgauge', 2], ['tosstong', 3]], from: 'both', hp: 1.05, attack: 1.38 }] }, where('pipegallery', 'steam', EVE)),
    Object.assign({ id: '20-5', name: 'The Night Crew', level: 40, kind: 'normal', len: 72, pieces: [2, 3, 0, 1, 2], team: 4, teach: ['hook20', 'chain20'], goal: 'Clear the way to the gauge hall.', starTexts: ['Clear the stage', 'Nobody falls', 'The hook takes two enemies away'],
      groups: [{ x: 17, w: 25, list: [['tosstong', 2], ['bedbrick', 3]], from: 'right', hp: 1.12, attack: 1.4 }, { x: 51, w: 27, list: [['clockstamp', 1], ['hobmother', 1], ['tosstong', 2]], from: 'both', hp: 1.05, attack: 1.38 }] }, where('crewroom', 'night', NIGHT)),
    Object.assign({ id: '20-6', name: 'All Is Well', level: 40, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['lamp20', 'nail20'], goal: 'Pull the nail out of the master gauge.', starTexts: ['Beat All Is Well', 'Nobody falls', 'Hit the nail three times while it says FINE'],
      groups: [{ x: 14, w: 25, list: [['fibgauge', 1], ['peckaxe', 3]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 42, w: 27, first: 4.2, list: [['all_is_well', 1]], hp: 1.15, attack: 1.12 }] }, where('gaugehall', 'green', NIGHT)),
    Object.assign({ id: '20-7', name: 'Read It Aloud', level: 40, kind: 'normal', len: 44, pieces: [0, 1, 2], team: 4, out: ['ilo'], teach: ['page20', 'town20'], goal: 'Protect Ilo until he has read the whole page.', starTexts: ['All five lamps burn', 'Nobody falls', 'Ilo never has to stop'],
      groups: [{ x: 24, w: 27, first: 2.4, list: [['committen', 3], ['fibgauge', 1]], from: 'both', hp: 1.0, attack: 1.36 }] }, where('smallend', 'lamps', NIGHT)),
    Object.assign({ id: '20-8', name: 'Five Signatures', level: 41, kind: 'normal', len: 92, pieces: [3, 2, 1, 0, 3, 2], team: 4, teach: ['quenby20', 'aim20'], goal: 'Walk with Quenby to the last winch.', starTexts: ['Reach the last winch', 'Nobody falls', 'Quenby is not hit'],
      groups: [{ x: 24, w: 25, list: [['hobmother', 1], ['tosstong', 3]], from: 'right', hp: 1.12, attack: 1.42 }, { x: 58, w: 27, list: [['clockstamp', 1], ['brimful', 1], ['bedbrick', 3]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('orderwalk', 'morning', DAY)),
    Object.assign({ id: '20-9', falls: 3, name: 'The First Drum', level: 41, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['wire20', 'dress20', 'five20'], goal: 'Bring the Winch Queen to rest.', starTexts: ['Bring the Winch Queen to rest', 'At most three falls', 'Answer her four times'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['winch_queen', 1]], hp: 1.2, attack: 1.22 }] }, where('drumhall', 'dusk', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter20()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter20 = chapter20;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
