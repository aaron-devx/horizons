/* Horizons: the nine stages of chapter 7 "Undelivered" (CH7.md), Paperbark Wood by night. Same format as stages6.js, loaded after it and after foes7.js. It adds 7-1 to 7-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages6.js') : root.HZSTAGES, F = node ? require('./foes7.js') : root.HZFOES7, F6 = node ? require('./foes6.js') : root.HZFOES6;
const ALL = Object.assign({}, F6.mobs, F.mobs, { my_dearest: F.mini['7-3'], old_highpost: F.mini['7-6'], dead_letter: F.boss['7'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter7() {
  const L = [
    Object.assign({ id: '7-1', name: 'The Wrong Door', level: 13, kind: 'normal', len: 88, pieces: [0, 1, 2, 4, 1, 3], team: 4, teach: ['lamps7'], goal: 'Cross three circles of lamp light and reach the gate of the wood.', starTexts: ['Reach the gate', 'Nobody falls', 'No lamp finds the team'],
      groups: [{ x: 27, list: [['nayblock', 3]], second: [['nayblock', 2]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 58, list: [['curlbark', 3]], second: [['curlbark', 2], ['nayblock', 1]], from: 'both', hp: 1.3, attack: 1.95 }] }, where('woodgate', 'night', 'wood', 'night')),
    Object.assign({ id: '7-2', name: 'White Trees', level: 13, kind: 'normal', len: 80, pieces: [0, 2, 1, 3, 4], team: 4, teach: ['bark'], goal: 'Clear the path of rolling bark, so that Ilo can find his marks.', starTexts: ['Clear the stage', 'Nobody falls', '4 Curlbarks hit a tree'],
      groups: [{ x: 16, list: [['curlbark', 3]], from: 'right', hp: 1.35, attack: 1.9 }, { x: 42, list: [['curlbark', 3], ['nayblock', 1]], second: [['curlbark', 2]], from: 'both', hp: 1.35, attack: 1.95 }, { x: 68, list: [['curlbark', 4]], second: [['curlbark', 2], ['nayblock', 2]], from: 'both', hp: 1.35, attack: 2 }] }, where('paperwood', 'moon', 'wood', 'night')),
    Object.assign({ id: '7-3', name: 'Nine Hundred Love Letters', level: 13, kind: 'mini', len: 58, pieces: [1, 0, 3, 2], team: 4, teach: ['ps'], goal: 'Get past the great moth that has eaten the post of a whole summer.', starTexts: ['Beat My Dearest', 'Nobody falls', 'At most one P.S. hits the team'],
      groups: [{ x: 15, list: [['wordmoth', 3]], second: [['wordmoth', 2]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 22, first: 4.4, list: [['my_dearest', 1]], hp: 1.4, attack: 1.7 }] }, where('postglade', 'lamp', 'wood', 'night')),
    Object.assign({ id: '7-4', name: 'This Side Up', level: 14, kind: 'normal', len: 78, pieces: [3, 1, 4, 0, 2], team: 4, teach: ['parcel'], goal: 'Catch 5 lost parcels before they run off to look for an address.', starTexts: ['Catch 5 parcels', 'Nobody falls', 'Catch 10 parcels'],
      groups: [{ x: 16, list: [['parcelmite', 3]], from: 'right', hp: 1.4, attack: 1.95 }, { x: 41, list: [['parcelmite', 2], ['wordmoth', 2]], second: [['parcelmite', 1]], from: 'both', hp: 1.4, attack: 2 }, { x: 66, list: [['parcelmite', 3]], second: [['parcelmite', 2], ['wordmoth', 1]], from: 'both', hp: 1.4, attack: 2.05 }] }, where('paperwood', 'dell', 'wood', 'night')),
    Object.assign({ id: '7-5', name: 'Follow the Thread', level: 14, kind: 'normal', len: 92, pieces: [4, 2, 0, 3, 1, 2], team: 4, teach: ['ilolamp'], goal: 'Walk with Ilo to the big tree and keep his lamp burning.', starTexts: ['Ilo reaches the tree', 'Nobody falls', 'The lamp never goes out'],
      groups: [{ x: 26, list: [['wordmoth', 3], ['curlbark', 1]], second: [['curlbark', 1], ['wordmoth', 1]], from: 'both', hp: 1.5, attack: 2.5 }, { x: 60, list: [['wordmoth', 3], ['parcelmite', 1]], second: [['parcelmite', 1], ['curlbark', 1], ['wordmoth', 1]], from: 'both', hp: 1.5, attack: 2.6 }] }, where('paperwood', 'deep', 'wood', 'night')),
    Object.assign({ id: '7-6', name: 'Ten Metres Up', level: 14, kind: 'mini', len: 58, pieces: [3, 2, 1, 0], team: 4, teach: ['highpost'], goal: 'Bring down the post box that nobody has been able to reach for seventy years.', starTexts: ['Beat Old Highpost', 'Nobody falls', 'Nobody stays in the box longer than 8 seconds'],
      groups: [{ x: 15, list: [['parcelmite', 3]], second: [['curlbark', 2]], from: 'right', hp: 1.4, attack: 2 }, { x: 43, w: 22, first: 4.8, list: [['old_highpost', 1]], hp: 1.2, attack: 1.7 }] }, where('postglade', 'dusk', 'wood', 'night')),
    Object.assign({ id: '7-7', name: 'The Letter Tree', level: 14, kind: 'normal', len: 48, pieces: [3, 4, 1], team: 4, teach: ['letters7'], goal: 'Hold the foot of the tree for 70 seconds while Ilo cuts letters free.', starTexts: ['Ilo finishes', 'Nobody falls', 'No letter is eaten'],
      groups: [{ x: 24, w: 26, list: [['curlbark', 2], ['wordmoth', 2]], from: 'both', hp: 1.3, attack: 1.95 }] }, where('postglade', 'letters', 'wood', 'night')),
    Object.assign({ id: '7-8', name: 'The Folded Bridge', level: 15, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['crank7'], goal: 'Turn the crank 3 times to unfold the bridge, and cross it.', starTexts: ['Cross the bridge', 'Nobody falls', 'The bridge never folds back'],
      groups: [{ x: 23, w: 26, list: [['red_tape', 1], ['curlbark', 2]], from: 'left', hp: 1.25, attack: 1.8 }] }, where('foldgap', 'moon', 'wood', 'night')),
    Object.assign({ id: '7-9', falls: 3, name: 'I Hope This Finds You', level: 15, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['wind7', 'seal7'], goal: 'Stop the Dead Letter before the wind takes it apart.', starTexts: ['Beat the Dead Letter', 'At most three falls', 'It never reaches the edge of the hill'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['dead_letter', 1]], hp: 1.1, attack: 2.05 }] }, where('windhill', 'storm', 'wood', 'night'))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter7()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter7 = chapter7;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
