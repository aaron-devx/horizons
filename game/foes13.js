/* Horizons: the enemies of chapter 13 "The Listeners" (the reef of singing stones). Same format as foes12.js. Loaded after it.
 *   HZFOES13 = { mobs:{id:def}, mini:{'13-3':def,'13-6':def}, boss:{'13':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules13.js uses it. The special behaviour (the trumpet that throws a skill back, the glass that shows its next attack, the quarrel that must answer, the small storm that hides behind the team, the three rows of the choir) is in rules13.js.
 * look: '~' = the simple drawing or a borrowed figure of things13.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* an old speaking trumpet that floats. It is a late answer and still looks for the question */
  sayagain: { id: 'sayagain', name: 'Sayagain', kind: 'normal', r: 0.42, hp: 0.6, attack: 0.8, defence: 0.55, speed: 2.5, far: 4.8, fly: 0.35, material: 'iron', attacks: [
    at('Pardon?', 0.9, 'line', 6, 'turn'), at('Come Again', 0.55, 'circle', 1.9, 'walk', { phases: [9] })] },
  /* a captain's weather glass that was always wrong. It has stopped guessing the weather and makes it now */
  sureglass: { id: 'sureglass', name: 'Sureglass', kind: 'normal', r: 0.5, hp: 0.9, attack: 0.95, defence: 0.7, speed: 1.6, far: 4.4, material: 'iron', attacks: [
    at('Local Thunder', 1.2, 'circle', 1.8, 'walk', { effect: 'stun' }), at('Sudden Hail', 0.8, 'cone', 4.4, 'turn', { effect: 'slow', ang: 54 * D })] }
};
const mini = {
  /* two brass trumpets back to back, and the quarrel of two captains between them. The captains are friends since forty years */
  '13-3': { id: 'lastword', name: 'Lastword', kind: 'mini', r: 0.95, hp: 0.95, attack: 0.95, defence: 0.9, speed: 2.0, far: 0, fly: 0.3, side: 'walk', material: 'iron', attacks: [
    at('And Another Thing', 1.05, 'line', 7.5, 'turn'),
    at('You Always Do This', 1.3, 'arc', 4.6, 'walk', { ang: 150 * D, effect: 'weak' }),
    at('No, You', 1.1, 'ring', 14, 'turn', { phases: [9] })] },
  /* a storm as small as a washtub. It was born in a bottle, and it is afraid of thunder */
  '13-6': { id: 'old_tuesday', name: 'Old Tuesday', kind: 'mini', r: 0.75, hp: 0.9, attack: 0.95, defence: 0.85, speed: 4.2, far: 0, fly: 0.25, side: 'walk', material: 'cloth', attacks: [
    at('Small Lightning', 1.1, 'line', 6.5, 'turn', { effect: 'stun' }),
    at('Rain Indoors', 0.8, 'circle', 2.8, 'walk', { effect: 'slow' }),
    at('Big Thunder', 1.35, 'circle', 4.4, 'walk', { phases: [9] })] }
};
const boss = {
  /* twenty-four people who sang sixty ships home. Somebody forgot to tell them that all sixty came */
  '13': { id: 'held_note', name: 'The Held Note', kind: 'boss', r: 1.6, hp: 1.0, attack: 1.0, defence: 0.95, speed: 0, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Low Row', 1.2, 'line', 15, 'turn', { phases: [9], effect: 'slow' }),
    at('Middle Row', 1.05, 'ring', 14, 'turn', { phases: [9] }),
    at('High Row', 0.9, 'line', 15, 'turn', { phases: [9] }),
    at('Round', 1.2, 'circle', 2.3, 'walk', { phases: [9], effect: 'stun' }),
    at('Swell', 1.35, 'ring', 16, 'turn', { phases: [9], effect: 'weak' }),
    at('Half a Breath', 1.6, 'ring', 18, 'turn', { phases: [9] })] }
};
const look = { sayagain: '~sayagain', sureglass: '~sureglass', lastword: '~lastword', old_tuesday: '~old_tuesday', held_note: '~held_note' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['13'] = boss['13']; }
root.HZFOES13 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
