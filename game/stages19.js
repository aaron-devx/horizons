/* Horizons: the nine stages of chapter 19 "The Great Shears": Shear Tower, one long day and one night. Same format as stages18.js, loaded after it and after foes19.js. It adds 19-1 to 19-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages18.js') : root.HZSTAGES, F = node ? require('./foes19.js') : root.HZFOES19, F16 = node ? require('./foes16.js') : root.HZFOES16, F17 = node ? require('./foes17.js') : root.HZFOES17, F18 = node ? require('./foes18.js') : root.HZFOES18;
const ALL = Object.assign({}, F.mobs, { committen: F16.mobs.committen, eavesdrop: F16.mobs.eavesdrop, tiptub: F17.mobs.tiptub, fibgauge: F17.mobs.fibgauge, hobmother: F18.mobs.hobmother, clockstamp: F18.mobs.clockstamp, thin_wheel: F.mini['19-3'], reidun_stithe: F.mini['19-6'], isaura_great_shears: F.boss['19'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter19() {
  const L = [
    Object.assign({ id: '19-1', name: 'The Left Stair', level: 37, kind: 'normal', len: 84, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['pot19', 'cut19'], goal: 'Bring the strike pot up four hundred steps.', starTexts: ['Clear the stair', 'Nobody falls', 'At least twenty bowls arrive'],
      groups: [{ x: 19, w: 25, list: [['burner', 3]], from: 'right', hp: 1.2, attack: 1.45 }, { x: 53, w: 27, list: [['burner', 4]], from: 'both', hp: 1.15, attack: 1.4 }] }, where('leftstair', 'day', DAY)),
    Object.assign({ id: '19-2', name: 'Loose Plates', level: 37, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 1, 2], team: 4, teach: ['plate19', 'cross19'], goal: 'Reach the far ladder before the floor is gone.', starTexts: ['Reach the ladder', 'Nobody falls', 'Use only plates with a cross in the last part'],
      groups: [{ x: 17, w: 25, list: [['burner', 2], ['committen', 3]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 46, w: 27, list: [['burner', 3], ['eavesdrop', 3]], from: 'both', hp: 1.05, attack: 1.35 }] }, where('platefloor', 'day', DAY)),
    Object.assign({ id: '19-3', name: 'The Grinding Floor', level: 37, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['wheel19', 'tub19'], goal: 'Stop the wheel that grinds itself away.', starTexts: ['Beat the Thin Wheel', 'Nobody falls', 'Freeze the floor with two tubs'],
      groups: [{ x: 14, w: 25, list: [['burner', 3]], from: 'right', hp: 1.2, attack: 1.45 }, { x: 42, w: 27, first: 4.2, list: [['thin_wheel', 1]], hp: 1.2, attack: 1.12 }] }, where('grindhall', 'sparks', EVE)),
    Object.assign({ id: '19-4', name: 'Fair Weight', level: 38, kind: 'normal', len: 74, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['scale19', 'lie19'], goal: 'Fill the scale until the bridge comes down.', starTexts: ['Cross the bridge', 'Nobody falls', 'Cross only when the bridge is really down'],
      groups: [{ x: 15, w: 25, list: [['tiptub', 2], ['burner', 2]], from: 'right', hp: 1.05, attack: 1.35 }, { x: 47, w: 27, list: [['tiptub', 2], ['fibgauge', 1], ['burner', 1]], from: 'both', hp: 1.0, attack: 1.3 }] }, where('platefloor', 'gap', DAY)),
    Object.assign({ id: '19-5', name: 'Fourteen Tin Plates', level: 38, kind: 'normal', len: 76, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['tin19', 'isle19'], goal: 'Collect the tin plates that the wind has thrown around.', starTexts: ['Clear the workroom', 'Nobody falls', 'Find all fourteen plates'],
      groups: [{ x: 18, w: 25, list: [['burner', 3], ['fibgauge', 1]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 50, w: 27, list: [['hobmother', 1], ['burner', 2], ['fibgauge', 1]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('workroom', 'evening', EVE)),
    Object.assign({ id: '19-6', name: 'The Left Hand', level: 38, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['wedge19', 'belt19'], goal: 'Get past Reidun, who keeps the door.', starTexts: ['Beat Reidun', 'Nobody falls', 'Let her use up all six wedges'],
      groups: [{ x: 14, w: 25, list: [['burner', 4]], from: 'right', hp: 1.15, attack: 1.4 }, { x: 42, w: 27, first: 4.2, list: [['reidun_stithe', 1]], hp: 1.22, attack: 1.12 }] }, where('leftstair', 'evening', EVE)),
    Object.assign({ id: '19-7', name: 'Eight Reins', level: 38, kind: 'normal', len: 66, pieces: [3, 2, 1, 0, 3], team: 4, teach: ['rein19', 'lean19'], goal: 'Break four of the eight rein chains.', starTexts: ['Break four reins', 'Nobody falls', 'Break one rein while the floor leans'],
      groups: [{ x: 17, w: 25, list: [['hobmother', 1], ['burner', 3]], from: 'right', hp: 1.12, attack: 1.42 }, { x: 49, w: 27, list: [['clockstamp', 1], ['hobmother', 1], ['burner', 2]], from: 'both', hp: 1.12, attack: 1.42 }] }, where('reinhall', 'dark', NIGHT)),
    Object.assign({ id: '19-8', name: 'Ten Notches', level: 39, kind: 'normal', len: 84, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['bed19', 'loud19'], goal: 'Walk past the sleeping cutters without a sound.', starTexts: ['Reach the last stair', 'Nobody falls', 'Nobody wakes up'],
      groups: [{ x: 19, w: 25, list: [['burner', 3]], from: 'right', hp: 1.15, attack: 1.42 }, { x: 52, w: 27, list: [['burner', 3], ['committen', 3]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('loosedbeds', 'night', NIGHT)),
    Object.assign({ id: '19-9', falls: 3, name: 'Two Sisters', level: 39, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['chalk19', 'side19', 'bolt19'], goal: 'Stop Isaura before the Shears close.', starTexts: ['Stop the Shears', 'At most three falls', 'Nobody stands on a chalk line when the blade falls'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['isaura_great_shears', 1]], hp: 0.95, attack: 1.25 }] }, where('sheartop', 'snow night', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter19()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter19 = chapter19;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
