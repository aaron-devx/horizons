/* Horizons: the nine stages of chapter 12 "The Mast Forest": the way up, from mast to mast, behind Tarpaulin. Same format as stages11.js, loaded after it and after foes12.js. It adds 12-1 to 12-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages11.js') : root.HZSTAGES, F = node ? require('./foes12.js') : root.HZFOES12, F11 = node ? require('./foes11.js') : root.HZFOES11;
const ALL = Object.assign({}, F11.mobs, F.mobs, { good_wheel: F.mini['12-3'], half_mast: F.mini['12-6'], last_lookout: F.boss['12'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const AIR = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter12() {
  const L = [
    Object.assign({ id: '12-1', name: 'The Easy Masts', level: 23, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['tall12'], goal: 'Clear the platforms. A topman is tall: tap him while he bends down.', starTexts: ['Clear the stage', 'Nobody falls', 'Tap 3 topmen while they bend'],
      groups: [{ x: 18, w: 24, list: [['long_topman', 2], ['luffling', 3]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 45, w: 26, list: [['long_topman', 2], ['luffling', 4]], second: [['long_topman', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('mastway', 'day', AIR)),
    Object.assign({ id: '12-2', name: 'One Wheel Too Many', level: 23, kind: 'normal', len: 50, pieces: [0, 1, 2, 3], team: 4, teach: ['helm12', 'boom12'], goal: 'Keep both wheels straight for 70 seconds, until the twins agree.', starTexts: ['Hold out until they agree', 'Nobody falls', 'No wheel slips for more than 3 seconds'],
      groups: [{ x: 25, w: 27, list: [['mind_your_head', 1], ['luffling', 2]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('fairshare', 'day', AIR)),
    Object.assign({ id: '12-3', name: 'Nobody at the Helm', level: 23, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['wheel12'], goal: 'Stop the big wheel that nobody steers.', starTexts: ['Beat the Good Wheel', 'Nobody falls', 'Make it hit the end wall 3 times'],
      groups: [{ x: 15, list: [['luffling', 5]], second: [['headlong', 2], ['luffling', 2]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.2, list: [['good_wheel', 1]], hp: 1.15, attack: 1.1 }] }, where('mastway', 'evening', EVE)),
    Object.assign({ id: '12-4', name: 'Always in Front', level: 24, kind: 'normal', len: 98, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['log12', 'race12'], goal: 'Run along the fallen mast to its end. It turns under your feet.', starTexts: ['Reach the end', 'Nobody falls', 'Be there before every headlong'],
      groups: [{ x: 21, w: 24, list: [['headlong', 3]], second: [['luffling', 3]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 53, w: 24, list: [['headlong', 2], ['dampling', 2]], second: [['long_topman', 1], ['dampling', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('longlog', 'day', AIR)),
    Object.assign({ id: '12-5', name: 'The Cabin Up There', level: 24, kind: 'normal', len: 92, pieces: [1, 0, 3, 2, 1, 0], team: 4, teach: ['trim12'], goal: 'Set 3 small sails with the wind, so that the bridge lies still.', starTexts: ['Reach the cabin', 'Nobody falls', 'Set the sails with 4 turns or fewer'],
      groups: [{ x: 18, w: 23, list: [['sternlamp', 1], ['long_topman', 2]], second: [['luffling', 3]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 45, w: 23, list: [['mind_your_head', 1], ['dampling', 2]], second: [['headlong', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('mastway', 'day', AIR)),
    Object.assign({ id: '12-6', name: 'A Minute of Silence', level: 24, kind: 'mini', len: 58, pieces: [3, 2, 1, 0], team: 4, teach: ['hush12'], goal: 'End the longest funeral in the Fleet.', starTexts: ['Beat Half-Mast', 'Nobody falls', 'Never tap in a silence'],
      groups: [{ x: 15, list: [['long_topman', 1], ['dampling', 3]], second: [['mind_your_head', 1], ['luffling', 2]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.2, list: [['half_mast', 1]], hp: 1.1, attack: 1.1 }] }, where('fairshare', 'evening', EVE)),
    Object.assign({ id: '12-7', name: 'Three Strangers', level: 24, kind: 'normal', len: 62, pieces: [0, 3, 2, 1], team: 4, teach: ['pair12'], goal: 'Find out who measures the great chain, and stop them.', starTexts: ['Clear the stage', 'Nobody falls', 'Beat 3 pairs, each within 6 seconds'],
      groups: [{ x: 18, w: 24, list: [['loosed_cutter', 3]], second: [['loosed_cutter', 1]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 45, w: 26, list: [['loosed_cutter', 4]], second: [['loosed_cutter', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('longlog', 'evening', EVE)),
    Object.assign({ id: '12-8', name: 'Above the Weather', level: 25, kind: 'normal', len: 112, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['ray12'], goal: 'Go from mast to mast to the top. The white beam must not find you.', starTexts: ['Reach the highest mast', 'Nobody falls', 'The beam never finds you'],
      groups: [{ x: 32, w: 22, list: [['headlong', 2], ['sternlamp', 1]], second: [['luffling', 3]], from: 'both', hp: 1.2, attack: 1.75 }, { x: 75, w: 22, list: [['long_topman', 2], ['headlong', 1]], second: [['luffling', 2], ['headlong', 1]], from: 'both', hp: 1.2, attack: 1.75 }] }, where('topstars', 'night', NIGHT)),
    Object.assign({ id: '12-9', falls: 3, name: 'The Last Lookout', level: 25, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['lamp12', 'beam12', 'sway12'], goal: 'Get close enough to the Lookout to tell it the news.', starTexts: ['Calm the Last Lookout', 'At most three falls', 'Miss at most 2 lamps'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['last_lookout', 1]], hp: 0.95, attack: 1.42 }] }, where('topstars', 'night', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter12()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter12 = chapter12;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
