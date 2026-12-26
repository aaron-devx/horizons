/* Horizons: the nine stages of chapter 15 "One Hour": the chain of Tarpaulin is cut, and Teo holds the town for one hour while everybody walks out. Same format as stages14.js, loaded after it and after foes15.js. It adds 15-1 to 15-9 to HZSTAGES.all().
 * out: a hero who cannot walk with the team here (Teo holds the chain). must: a hero who has to be in the team. See screens/map.js and app.js "who walks" */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages14.js') : root.HZSTAGES, F = node ? require('./foes15.js') : root.HZFOES15, F14 = node ? require('./foes14.js') : root.HZFOES14, F13 = node ? require('./foes13.js') : root.HZFOES13, F12 = node ? require('./foes12.js') : root.HZFOES12, F11 = node ? require('./foes11.js') : root.HZFOES11;
const ALL = Object.assign({}, F11.mobs, F12.mobs, F13.mobs, F14.mobs, F.mobs, { first_cut: F.mini['15-3'], save_yourselves: F.mini['15-6'], chainwright: F.boss['15'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'], HOUR = { out: ['teo'] };
function chapter15() {
  const L = [
    Object.assign({ id: '15-1', name: 'Ten to Noon', level: 29, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['child15'], goal: 'Stop the strangers who have come aboard.', starTexts: ['Clear the stage', 'Nobody falls', 'All six children sit on the high side'],
      groups: [{ x: 19, w: 25, list: [['loosed_cutter', 3]], from: 'right', hp: 1.2, attack: 1.6 }, { x: 45, w: 27, list: [['loosed_cutter', 3]], second: [['loosed_cutter', 2], ['luffling', 2]], from: 'both', hp: 1.2, attack: 1.6 }] }, where('tiltmarket', 'morning', DAY)),
    Object.assign({ id: '15-2', name: 'Noon', level: 29, kind: 'normal', len: 86, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['rung15'], goal: 'Reach the chain before the strangers start to cut.', starTexts: ['Reach the chain', 'Nobody falls', 'Never stand on a rung that falls'],
      groups: [{ x: 30, w: 25, list: [['loosed_cutter', 2], ['headlong', 1]], from: 'right', hp: 1.15, attack: 1.55 }, { x: 62, w: 25, list: [['loosed_cutter', 2], ['headlong', 1]], second: [['loosed_cutter', 2]], from: 'right', hp: 1.15, attack: 1.55 }] }, where('longladder', 'noon', DAY)),
    Object.assign({ id: '15-3', name: 'Four Minutes', level: 29, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['watch15', 'edge15'], goal: 'Beat the woman who guards the cut.', starTexts: ['Beat the First Cut', 'Nobody falls', 'Hit her 3 times while she looks at her watch'],
      groups: [{ x: 15, list: [['loosed_cutter', 3]], second: [['loosed_cutter', 1]], from: 'right', hp: 1.2, attack: 1.6 }, { x: 43, w: 25, first: 4.2, list: [['first_cut', 1]], hp: 1.4, attack: 1.1 }] }, where('luck', 'noon', DAY)),
    Object.assign({ id: '15-4', hour: 58, name: 'Fifty-Eight Minutes', level: 30, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 1, 2, 3], team: 4, teach: ['folk15', 'coat15'], goal: 'Bring the first two hundred people to the Cloud Hold.', starTexts: ['Bring them to the hold', 'Nobody falls', 'Arrive with 3 lufflings on your coat'],
      groups: [{ x: 33, w: 23, list: [['headlong', 2]], from: 'both', hp: 1.15, attack: 1.55 }, { x: 72, w: 23, list: [['mind_your_head', 1]], second: [['headlong', 2]], from: 'both', hp: 1.15, attack: 1.55 }] }, HOUR, where('lowdecks', 'day', DAY)),
    Object.assign({ id: '15-5', hour: 44, name: 'Forty-Four Minutes', level: 30, kind: 'normal', len: 50, pieces: [3, 2, 1, 0], team: 4, teach: ['thing15'], goal: 'Find six people who went back for something.', starTexts: ['Find all six', 'Nobody falls', 'Bring all six things too, and drop none'],
      groups: [{ x: 25, w: 27, list: [['dampling', 2]], from: 'both', hp: 1.1, attack: 1.45 }] }, HOUR, where('lowdecks', 'empty', EVE)),
    Object.assign({ id: '15-6', hour: 30, name: 'Thirty Minutes', level: 30, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['shout15'], goal: 'Keep the people calm while an old shout tells them to run.', starTexts: ['Make the shout quiet', 'Nobody falls', 'Nobody in the line begins to run'],
      groups: [{ x: 15, list: [['sayagain', 3]], second: [['sayagain', 2]], from: 'right', hp: 1.2, attack: 1.6 }, { x: 43, w: 25, first: 4.2, list: [['save_yourselves', 1]], hp: 1.05, attack: 1.1 }] }, HOUR, where('cloudhold', 'dark', NIGHT)),
    Object.assign({ id: '15-7', hour: 19, name: 'Nineteen Minutes', level: 30, kind: 'normal', len: 50, pieces: [1, 0, 3, 2], team: 4, teach: ['bridge15'], goal: 'Guard Mikkel and the bridge until everybody has crossed.', starTexts: ['Everybody in the line crosses', 'Nobody falls', 'No enemy reaches Mikkel'],
      groups: [{ x: 25, w: 27, list: [['headlong', 1], ['sayagain', 1]], from: 'left', hp: 1.05, attack: 1.4 }] }, HOUR, where('cloudhold', 'bridge', EVE)),
    Object.assign({ id: '15-8', hour: 9, name: 'Nine Minutes', level: 31, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 2, 1, 0], team: 4, teach: ['suvi15'], goal: 'Carry Suvi from the lowest deck to the bridge.', starTexts: ['Carry Suvi to the bridge', 'Nobody falls', 'Step only where Suvi points'],
      groups: [{ x: 36, w: 23, list: [['long_topman', 1], ['headlong', 1]], from: 'both', hp: 1.15, attack: 1.55 }, { x: 74, w: 23, list: [['mind_your_head', 1], ['headlong', 1]], from: 'both', hp: 1.15, attack: 1.55 }] }, HOUR, where('lowdecks', 'cloud', NIGHT)),
    Object.assign({ id: '15-9', hour: 1, falls: 3, name: 'One Hour', level: 31, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, must: ['brisa'], teach: ['boats15', 'lines15', 'wait15'], goal: 'Keep the Chainwright away from Teo until the last boat is full.', starTexts: ['Stand until everybody is in the boats', 'At most three falls', 'No chalk line reaches the boats'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['chainwright', 1]], hp: 0.95, attack: 1.42 }] }, HOUR, where('stump', 'hour', EVE))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter15()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter15 = chapter15;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
