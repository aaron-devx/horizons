/* Horizons: the enemies of chapter 16 "The Cold Road" (Slag Road, thirty winters of snow that nobody walked on). Same format as foes15.js. Loaded after it.
 *   HZFOES16 = { mobs:{id:def}, mini:{'16-3':def,'16-6':def}, boss:{'16':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules16.js uses it. The special behaviour (the steps, the vote, the listening icicles, the bowls, the milestone that walks away, the look over the shoulder, the road and the chocks) is in rules16.js.
 * look: '~' = the simple drawing or a borrowed figure of things16.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a heap of snow with a blue cap. It keeps the steps of people who left, and it walks last in every line */
  followfoot: { id: 'followfoot', name: 'Followfoot', kind: 'normal', r: 0.45, hp: 0.8, attack: 0.85, defence: 0.7, speed: 2.6, far: 0, material: 'snow', attacks: [
    at('Snow Nudge', 0.9, 'arc', 1.9, 'turn', { ang: 110 * D }), at('Same Boots', 0.8, 'circle', 0.8, 'walk', { phases: [9], effect: 'slow' })] },
  /* a grey felt mitten that never closed the meeting. An odd number can decide, an even number can only argue */
  committen: { id: 'committen', name: 'Committen', kind: 'normal', r: 0.36, hp: 0.42, attack: 0.55, defence: 0.5, speed: 3.6, far: 0, material: 'cloth', attacks: [
    at('All in Favour', 1.05, 'arc', 2.4, 'turn', { phases: [9], ang: 120 * D })] },
  /* an icicle with two big ears. It loves talk and cannot bear noise */
  eavesdrop: { id: 'eavesdrop', name: 'Eavesdrop', kind: 'normal', r: 0.42, hp: 0.75, attack: 1.0, defence: 0.6, speed: 0, far: 0, side: 'walk', material: 'glass', attacks: [
    at('Point of Order', 1.35, 'circle', 1.5, 'walk', { phases: [9], effect: 'slow' }), at('Sharp Remark', 0.8, 'line', 5, 'turn')] },
  /* a field kitchen that was told that nobody may go away hungry. It cannot hear the word no */
  brimful: { id: 'brimful', name: 'Brimful', kind: 'normal', r: 0.8, hp: 1.55, attack: 0.85, defence: 0.9, speed: 1.7, far: 0, material: 'iron', attacks: [
    at('Lid Clap', 1.05, 'arc', 2.2, 'turn', { ang: 120 * D }), at('Mind, It Is Hot', 1.0, 'circle', 1.9, 'walk', { effect: 'burn' })] }
};
const mini = {
  /* the milestone of Quench. People sat on it, took off their boots and talked. Then they always stood up. So it began to walk ahead */
  '16-3': { id: 'still_nine', name: 'Still Nine', kind: 'mini', r: 0.75, hp: 0.95, attack: 0.95, defence: 1.1, speed: 2.4, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Only Nine More', 1.4, 'line', 13, 'walk', { phases: [9] }),
    at('Have a Seat', 1.45, 'circle', 2.4, 'walk', { phases: [2, 3] }),
    at('Long Way Round', 0.9, 'cone', 4.4, 'turn', { ang: 70 * D, effect: 'slow' })] },
  /* thirty winters of snow, pushed aside every morning. It says that it is nothing */
  '16-6': { id: 'cold_shoulder', name: 'The Cold Shoulder', kind: 'mini', r: 2.1, hp: 1.05, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'snow', attacks: [
    at('Shrug', 1.25, 'arc', 4.6, 'turn', { ang: 130 * D }),
    at('It Is Nothing', 1.15, 'circle', 3, 'walk', { effect: 'slow' }),
    at('Shove', 1.4, 'line', 10, 'turn'),
    at('Thirty Winters', 1.6, 'cone', 9, 'walk', { phases: [9], ang: 62 * D, effect: 'slow' })] }
};
const boss = {
  /* a snow engine that keeps the road open until they come back. It has never had to learn a number above none */
  '16': { id: 'faithful_plough', name: 'The Faithful Plough', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 1.05, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Blade Down', 1.35, 'arc', 4.4, 'turn', { ang: 130 * D }),
    at('To the Side, Please', 1.0, 'cone', 7, 'turn', { phases: [1, 2], ang: 66 * D, effect: 'slow' }),
    at('Clear Ahead', 1.75, 'line', 30, 'walk', { phases: [9] }),
    at('Turning Place', 1.5, 'circle', 4, 'walk', { phases: [9] }),
    at('A Very Good Morning', 1.15, 'ring', 13, 'turn', { phases: [9], effect: 'weak' })] }
};
const look = { followfoot: '~followfoot', committen: '~committen', eavesdrop: '~eavesdrop', brimful: '~brimful', still_nine: '~still_nine', cold_shoulder: '~cold_shoulder', faithful_plough: '~faithful_plough' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['16'] = boss['16']; }
root.HZFOES16 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
