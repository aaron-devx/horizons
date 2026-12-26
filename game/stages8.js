/* Horizons: the nine stages of chapter 8 "Terrace Road" (CH8.md), three thousand steps in the rain. Same format as stages7.js, loaded after it and after foes8.js. It adds 8-1 to 8-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages7.js') : root.HZSTAGES, F = node ? require('./foes8.js') : root.HZFOES8, F7 = node ? require('./foes7.js') : root.HZFOES7, F6 = node ? require('./foes6.js') : root.HZFOES6;
const ALL = Object.assign({}, F6.mobs, F7.mobs, F.mobs, { parade_canopy: F.mini['8-3'], full_measure: F.mini['8-6'], tollkeeper: F.boss['8'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter8() {
  const L = [
    Object.assign({ id: '8-1', name: 'Lost Property', level: 15, kind: 'normal', len: 80, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['umbrella'], goal: 'Clear a way through the umbrellas that nobody has come back for.', starTexts: ['Clear the stage', 'Nobody falls', 'Beat 4 Ferrules while they are closed'],
      groups: [{ x: 16, list: [['ferrule', 2]], second: [['ferrule', 1]], from: 'right', hp: 1.2, attack: 1.95 }, { x: 42, list: [['ferrule', 1], ['curlbark', 3]], second: [['ferrule', 1], ['curlbark', 1]], from: 'right', hp: 1.2, attack: 2 }, { x: 68, list: [['ferrule', 2], ['curlbark', 2]], second: [['ferrule', 1], ['curlbark', 1]], from: 'both', hp: 1.2, attack: 2.05 }] }, where('rainfoot', 'rain', 'steps', 'morning')),
    Object.assign({ id: '8-2', name: 'Uphill Water', level: 15, kind: 'normal', len: 92, pieces: [2, 1, 3, 2, 0, 1], team: 4, teach: ['surge8'], goal: 'Climb to the broken drain while the rain of the whole hill comes down the steps.', starTexts: ['Reach the drain', 'Nobody falls', 'The team never slides'],
      groups: [{ x: 18, list: [['downspout', 2], ['curlbark', 1]], second: [['downspout', 1], ['curlbark', 1]], from: 'left', hp: 1.4, attack: 2.1 }, { x: 50, list: [['downspout', 2], ['ferrule', 1]], second: [['ferrule', 1], ['curlbark', 2]], from: 'left', hp: 1.4, attack: 2.15 }] }, where('rainfoot', 'pour', 'steps', 'noon')),
    Object.assign({ id: '8-3', name: 'The Parade', level: 15, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['parade'], goal: 'Stop the great umbrella that marches here alone when it rains.', starTexts: ['Beat the Parade Canopy', 'Nobody falls', 'Walk 40 steps under it'],
      groups: [{ x: 15, list: [['ferrule', 2]], second: [['ferrule', 1], ['downspout', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 22, first: 4.4, list: [['parade_canopy', 1]], hp: 1.2, attack: 1.4 }] }, where('parade', 'rain', 'steps', 'noon')),
    Object.assign({ id: '8-4', name: 'Goats First', level: 16, kind: 'normal', len: 88, pieces: [0, 2, 1, 3, 0, 1], team: 4, teach: ['goats8'], goal: 'Bring at least 4 of the 6 goats to the farm. They do not hurry.', starTexts: ['4 goats come home', 'Nobody falls', 'All 6 goats come home'],
      groups: [{ x: 22, list: [['parcelmite', 2], ['ferrule', 1]], second: [['ferrule', 1], ['curlbark', 1]], from: 'both', hp: 1.45, attack: 2.2 }, { x: 56, list: [['downspout', 1], ['curlbark', 2]], second: [['downspout', 1], ['parcelmite', 1], ['curlbark', 1]], from: 'both', hp: 1.45, attack: 2.25 }] }, where('terraces', 'green', 'field', 'day')),
    Object.assign({ id: '8-5', name: 'The Farm Behind the Water', level: 16, kind: 'normal', len: 48, pieces: [1, 0, 2], team: 4, teach: ['gates8'], goal: 'Turn both cranks 3 times until the waterfall opens like a curtain.', starTexts: ['Open the waterfall', 'Nobody falls', 'Wash away 8 enemies'],
      groups: [{ x: 24, w: 28, list: [['downspout', 1], ['wordmoth', 1], ['curlbark', 1]], from: 'both', hp: 1.25, attack: 1.55 }] }, where('waterfarm', 'dusk', 'field', 'gold')),
    Object.assign({ id: '8-6', name: 'Forty Fingers of Rain', level: 16, kind: 'mini', len: 58, pieces: [3, 2, 1, 0], team: 4, teach: ['forty'], goal: 'Stop the rain gauge that makes its own rain.', starTexts: ['Beat Full Measure', 'Nobody falls', 'Be behind it 2 times when it pours out'],
      groups: [{ x: 15, list: [['downspout', 2]], second: [['downspout', 1], ['ferrule', 1]], from: 'right', hp: 1.45, attack: 2.2 }, { x: 43, w: 22, first: 4.4, list: [['full_measure', 1]], hp: 1.25, attack: 1.5 }] }, where('parade', 'dry', 'field', 'gold')),
    Object.assign({ id: '8-7', name: 'The Slipping Field', level: 16, kind: 'normal', len: 48, pieces: [3, 2, 0], team: 4, teach: ['slope8'], goal: 'Protect the bean poles for 70 seconds while the farmers prop up the wall.', starTexts: ['The wall holds', 'Nobody falls', 'Not one pole breaks'],
      groups: [{ x: 24, w: 26, list: [['curlbark', 1], ['ferrule', 1]], from: 'right', hp: 1.3, attack: 1.8 }] }, where('terraces', 'slip', 'field', 'morning')),
    Object.assign({ id: '8-8', name: 'Small Change', level: 17, kind: 'normal', len: 76, pieces: [0, 1, 2, 3, 1], team: 4, teach: ['toll8'], goal: 'Get past the walking stairs that guard the last bend.', starTexts: ['Clear the stage', 'Nobody falls', 'Do not pay'],
      groups: [{ x: 18, list: [['half_landing', 2]], second: [['ferrule', 1], ['nayblock', 1]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 56, w: 24, list: [['half_landing', 2], ['ferrule', 1]], second: [['half_landing', 1], ['ferrule', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('tollbend', 'night', 'steps', 'night')),
    Object.assign({ id: '8-9', falls: 3, name: 'The Price Has Changed', level: 17, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['doors8', 'box8'], goal: 'Get through the Tollkeeper without paying four hundred thousand coins.', starTexts: ['Beat the Tollkeeper', 'At most three falls', 'Walk through its open doors once'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['tollkeeper', 1]], hp: 1.05, attack: 1.85 }] }, where('tollbend', 'gate', 'steps', 'night'))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter8()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter8 = chapter8;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
