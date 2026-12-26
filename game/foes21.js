/* Horizons: the enemies of chapter 21 "Slackwater" (the Slack Isles, the first chapter of world 5). Same format as foes20.js. Loaded after it.
 *   HZFOES21 = { mobs:{id:def}, mini:{'21-3':def,'21-6':def}, boss:{'21':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules21.js uses it. The special behaviour (tussles that jump together, the shoo that pushes, the driftjack that stands up again, the rain that follows) is in slack() of rules21.js.
 * look: '~' = the simple drawing or a borrowed figure of things21.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a tuft of grass that got tired of waiting for a good wind */
  tussle: { id: 'tussle', name: 'Tussle', kind: 'normal', r: 0.34, hp: 0.44, attack: 0.6, defence: 0.5, speed: 3.5, far: 0, material: 'cloth', attacks: [
    at('All Together', 1.0, 'line', 4.2, 'turn', { phases: [9] }), at('Knee High', 0.75, 'line', 3.2, 'walk')] },
  /* a gust of evening wind. It knows one job: whoever stands alone goes back to the others */
  shoo: { id: 'shoo', name: 'Shoo', kind: 'normal', r: 0.4, hp: 0.56, attack: 0.6, defence: 0.5, speed: 4.5, far: 2.6, material: 'cloth', attacks: [
    at('Off You Go', 0.55, 'cone', 3.4, 'turn', { ang: 80 * D }), at('Round Up', 0.75, 'ring', 3.2, 'walk', { effect: 'slow' })] },
  /* driftwood that tries to be something again. It has never seen the plan */
  driftjack: { id: 'driftjack', name: 'Driftjack', kind: 'normal', r: 0.5, hp: 0.95, attack: 1.0, defence: 0.7, speed: 2.8, far: 0, material: 'wood', attacks: [
    at('Longer Arm', 1.05, 'arc', 2.4, 'turn', { phases: [1], ang: 120 * D }), at('Its Own Leg', 1.2, 'line', 4.6, 'turn', { phases: [2] }), at('Wrong Way Up', 0.9, 'circle', 1.9, 'walk', { phases: [2] })] },
  /* a shower of rain that lost its cloud. From below, anybody could be a cloud */
  mizzle: { id: 'mizzle', name: 'Mizzle', kind: 'normal', r: 0.42, hp: 0.66, attack: 0.85, defence: 0.55, speed: 2.1, far: 4.8, material: 'glass', attacks: [
    at('Fat Drops', 0.85, 'line', 7, 'turn'), at('Personal Rain', 0.4, 'circle', 1.9, 'walk', { phases: [9], effect: 'slow' })] }
};
const mini = {
  /* an isle, one acre big, that was alone for sixty years. It only wants to say hello */
  '21-3': { id: 'friendly_acre', name: 'The Friendly Acre', kind: 'mini', r: 2.1, hp: 1.12, attack: 0.95, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Hello', 1.45, 'line', 12, 'walk', { phases: [9] }),
    at('A Very Big Hello', 1.8, 'line', 12, 'walk', { phases: [9], effect: 'stun' }),
    at('Hedge Hug', 1.2, 'arc', 26, 'turn', { phases: [9], ang: 130 * D, effect: 'weak' }),
    at('Chimney Cough', 0.95, 'line', 26, 'turn', { phases: [9] })] },
  /* it is as big as the grass around it, and as big as people say. That is the whole trouble */
  '21-6': { id: 'big_rustle', name: 'The Big Rustle', kind: 'mini', r: 1.15, hp: 0.98, attack: 1.05, defence: 0.85, speed: 0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Something Runs', 1.2, 'line', 26, 'turn', { phases: [9] }),
    at('Something Jumps', 1.4, 'circle', 3, 'walk', { phases: [9] }),
    at('A Terrible Roar', 0.85, 'ring', 26, 'turn', { phases: [9], effect: 'weak' }),
    at('Panic', 0.8, 'line', 26, 'turn', { phases: [9] })] }
};
const boss = {
  /* a herder of grass and storm. Every evening he counts his isles, and every evening he is one short */
  '21': { id: 'drover', name: 'The Drover', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('The Crook', 1.3, 'line', 26, 'turn', { phases: [9] }),
    at('One, Two, Three, Four', 0.85, 'line', 26, 'turn', { phases: [9] }),
    at('Swathe', 1.65, 'cone', 8, 'walk', { phases: [9], ang: 84 * D, effect: 'slow' }),
    at('Isle Shove', 1.8, 'line', 12, 'walk', { phases: [9] }),
    at('Let Me See You', 1.45, 'ring', 26, 'turn', { phases: [9], effect: 'weak' })] }
};
const look = { tussle: '~tussle', shoo: '~shoo', driftjack: '~driftjack', mizzle: '~mizzle', friendly_acre: '~friendly_acre', big_rustle: '~big_rustle', drover: '~drover' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mini, mini); F.boss['21'] = boss['21']; }
root.HZFOES21 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
