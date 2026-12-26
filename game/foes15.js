/* Horizons: the enemies of chapter 15 "One Hour" (the Loosed come to Tarpaulin and cut the chain). Same format as foes14.js. Loaded after it.
 *   HZFOES15 = { mobs:{id:def}, mini:{'15-3':def,'15-6':def}, boss:{'15':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules15.js uses it. The Loosed Cutters are in foes12.js. The special behaviour (the children, the watch, the shout, the chalk lines, the wait) is in rules15.js.
 * look: '~' = the simple drawing or a borrowed figure of things15.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {};
const mini = {
  /* Hedra Marl, second hand of the Loosed. She does not need to win. She needs four minutes */
  '15-3': { id: 'first_cut', name: 'The First Cut', kind: 'mini', r: 0.5, hp: 1.0, attack: 1.0, defence: 1.0, speed: 3.6, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Clean Edge', 1.25, 'arc', 2.9, 'turn', { ang: 120 * D, effect: 'cracked' }),
    at('Not Yet', 0.7, 'cone', 4.4, 'turn', { ang: 70 * D, effect: 'slow' }),
    at('Two Chalk Lines', 1.35, 'line', 15, 'walk', { phases: [9] })] },
  /* a shout of two words from a bad night forty years ago. It means well. It cannot find the door */
  '15-6': { id: 'save_yourselves', name: 'Save Yourselves', kind: 'mini', r: 1.6, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'air', attacks: [
    at('SAVE', 1.2, 'cone', 14, 'turn', { phases: [9], ang: 34 * D }),
    at('YOURSELVES', 1.2, 'line', 16, 'walk', { phases: [9], effect: 'weak' }),
    at('Footsteps', 0.9, 'circle', 2.6, 'walk', { phases: [9], effect: 'stun' }),
    at('Everybody at Once', 1.4, 'ring', 15, 'turn', { phases: [9] })] }
};
const boss = {
  /* the leader of the Loosed. She never cuts without a letter first, and she has never met a town that believed the letter */
  '15': { id: 'chainwright', name: 'The Chainwright', kind: 'boss', r: 0.55, hp: 1.0, attack: 1.0, defence: 1.0, speed: 3.4, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Clean Cut', 1.2, 'arc', 3.2, 'turn', { ang: 130 * D, effect: 'cracked' }),
    at('Dropped Link', 1.15, 'circle', 3, 'walk', { phases: [1, 2], effect: 'slow' }),
    at('Left-Handed', 1.45, 'line', 5.4, 'turn', { phases: [2, 3] }),
    at('Measure Twice', 1.35, 'line', 18, 'walk', { phases: [9] }),
    at('Waiting', 1.1, 'arc', 3.6, 'turn', { phases: [9], ang: 160 * D }),
    at('Everything Falls', 1.6, 'ring', 15, 'turn', { phases: [9] })] }
};
const look = { first_cut: '~first_cut', save_yourselves: '~save_yourselves', chainwright: '~chainwright' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['15'] = boss['15']; }
root.HZFOES15 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
