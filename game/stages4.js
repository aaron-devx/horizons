/* Horizons: the nine stages of chapter 4 "The Old Ropemill" (CH4.md). Same format as stages2.js, loaded after stages.js, stages2.js (stages3.js) and foes4.js. It adds 4-1 to 4-9 to HZSTAGES.all().
 * goal, starTexts: where this chapter plays another idea than the sheet, these texts win (core.js takes them, see tools/ch4_wire.py). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages.js') : root.HZSTAGES, F = node ? require('./foes4.js') : root.HZFOES4;
const M = F.mobs, ALL = { bobbinjack: M.bobbinjack, shearling: M.shearling, fifth_wheel: F.mini['4-3'], general_nuisance: F.mini['4-6'], great_snarl: F.boss['4'] };
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the real place, or the one that stands in for it */
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter4() {
  const L = [
    Object.assign({ id: '4-1', name: 'The Long Walk', level: 7, kind: 'normal', len: 80, pieces: [0, 2, 1, 3, 4], team: 4, teach: ['tripline'],
      groups: [{ x: 16, list: [['bobbinjack', 1], ['snagling', 2]], second: [['snagling', 3]], from: 'right', hp: 1.2, attack: 1.6 }, { x: 42, list: [['bobbinjack', 1], ['snagling', 3]], second: [['rivet_crab', 1], ['snagling', 2]], from: 'both', hp: 1.2, attack: 1.7 }, { x: 68, list: [['bobbinjack', 2], ['snagling', 2]], second: [['snagling', 4]], from: 'right', hp: 1.2, attack: 1.75 }] }, where('mill', 'day', 'cave', null)),
    Object.assign({ id: '4-2', name: 'Beans and Shears', level: 7, kind: 'normal', len: 72, pieces: [1, 3, 2, 0, 4], team: 4, teach: ['grass'], goal: 'Surprise the Loosed in their camp, before they carry the shears away.',
      groups: [{ x: 18, w: 24, list: [['shearling', 3]], second: [['shearling', 2]], from: 'right', hp: 1.6, attack: 1.9 }, { x: 52, w: 24, list: [['shearling', 3], ['bobbinjack', 1]], second: [['shearling', 3]], from: 'right', hp: 1.5, attack: 2 }] }, where('camp', 'gold', 'field', 'gold')),
    Object.assign({ id: '4-3', name: 'The Spare', level: 7, kind: 'mini', len: 60, pieces: [3, 0, 2, 1], team: 4, teach: ['walls'],
      groups: [{ x: 15, list: [['bobbinjack', 1], ['snagling', 3]], from: 'right', hp: 1.2, attack: 1.7 }, { x: 43, w: 22, first: 4.6, list: [['fifth_wheel', 1]], hp: 1.65, attack: 1.65 }] }, where('mill', 'lamp', 'cave', null)),
    Object.assign({ id: '4-4', name: 'The Empty House', level: 7, kind: 'normal', len: 64, pieces: [2, 1, 0, 3], team: 4, teach: ['tune'], goal: 'Ring the bell cords in the order that Otta hums, and open the workshop.',
      groups: [{ x: 14, list: [['shearling', 2], ['snagling', 2]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 48, list: [['shearling', 3], ['bobbinjack', 1]], second: [['snagling', 3]], from: 'both', hp: 1.4, attack: 2.1 }] }, where('house', 'evening', 'quay', null)),
    Object.assign({ id: '4-5', name: 'The Warm Lamp', level: 8, kind: 'normal', len: 48, pieces: [1, 0, 2], team: 4, teach: ['lamps'], goal: 'Keep the lamps burning until the phone has taken forty pictures.',
      groups: [{ x: 24, w: 24, list: [['shearling', 3]], from: 'both', hp: 1.15, attack: 1.55 }] }, where('house', 'night', 'quay', null)),
    Object.assign({ id: '4-6', name: 'Attention!', level: 8, kind: 'mini', len: 60, pieces: [0, 3, 1, 2], team: 4, teach: ['drill'],
      groups: [{ x: 15, list: [['shearling', 2], ['snagling', 2]], from: 'left', hp: 1.2, attack: 1.8 }, { x: 43, w: 22, first: 4.6, list: [['general_nuisance', 1]], hp: 2.2, attack: 1.8 }] }, where('camp', 'morning', 'field', 'morning')),
    Object.assign({ id: '4-7', name: 'Loose Ends', level: 8, kind: 'normal', len: 80, pieces: [4, 2, 0, 1, 3], team: 4, teach: ['loop'], goal: 'Take a rope end, walk round your enemies and tie them up.', starTexts: ['Clear the stage', 'Nobody falls', 'Tie three enemies with one loop'],
      groups: [{ x: 16, list: [['snagling', 4]], second: [['snagling', 2]], from: 'left', hp: 1.1, attack: 1.4 }, { x: 42, list: [['bobbinjack', 1], ['snagling', 3]], second: [['rivet_crab', 1], ['snagling', 1]], from: 'both', hp: 1, attack: 1.35 }, { x: 68, list: [['winchhand', 1], ['snagling', 2]], second: [['snagling', 3]], from: 'both', hp: 1, attack: 1.35 }] }, where('store', 'dark', 'cave', null)),
    Object.assign({ id: '4-8', name: 'The Floor Walks', level: 8, kind: 'normal', len: 80, pieces: [2, 4, 1, 3, 0], team: 4, teach: ['belt'], goal: 'Beat three strong groups. Let the floor take away who cannot stand.',
      groups: [{ x: 16, list: [['winchhand', 1], ['snagling', 2]], second: [['snagling', 2]], from: 'left', hp: 1.35, attack: 2 }, { x: 42, list: [['bobbinjack', 1], ['shearling', 3]], second: [['snagling', 3]], from: 'left', hp: 1.3, attack: 2.1 }, { x: 68, list: [['winchhand', 1], ['rivet_crab', 1]], second: [['shearling', 3]], from: 'left', hp: 1.3, attack: 2.2 }] }, where('mill', 'moon', 'cave', null)),
    Object.assign({ id: '4-9', falls: 3, name: 'The Great Snarl', level: 9, kind: 'boss', len: 48, bossGround: true, lostHelp: 0.25, pieces: null, team: 4, teach: ['ends'],
      groups: [{ x: 24, w: 24, first: 0.5, list: [['great_snarl', 1]], hp: 0.95, attack: 2.28 }] }, where('snarl', 'dark', 'cave', null))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter4()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter4 = chapter4;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
