/* Horizons: the enemies of chapter 7 "Undelivered" (Paperbark Wood, world 2). Same format as foes6.js. Loaded after foes6.js.
 *   HZFOES7 = { mobs:{id:def}, mini:{'7-3':def,'7-6':def}, boss:{'7':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules7.js uses it. The special behaviour (bark that rolls into trees, moths that eat words and letters, parcels that run off, the P.S., the box that swallows a hero, the wind on the hill) is in rules7.js.
 * look: '~' = the simple drawing or a borrowed figure of things7.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a strip of white bark. Rolled up it is a wheel, open it is a page with two knot holes */
  curlbark: { id: 'curlbark', name: 'Curlbark', kind: 'normal', r: 0.5, hp: 0.85, attack: 0.95, defence: 0.7, speed: 3.3, far: 2.6, material: 'wood', attacks: [
    at('Roll Out', 1.15, 'line', 5.5, 'turn'), at('Flat Slap', 0.9, 'arc', 1.7, 'turn')] },
  /* a pale moth as big as a hat. It licks the name off a skill */
  wordmoth: { id: 'wordmoth', name: 'Wordmoth', kind: 'normal', r: 0.42, hp: 0.5, attack: 0.75, defence: 0.5, speed: 3.9, far: 2.4, fly: 1.35, feather: 1.3, material: 'cloth', attacks: [
    at('Eat a Word', 0.7, 'line', 4.2, 'turn'), at('Wing Dust', 0.7, 'arc', 2.9, 'walk', { effect: 'slow', ang: 80 * D })] },
  /* a parcel on six legs of string. Beaten, it opens at last */
  parcelmite: { id: 'parcelmite', name: 'Parcelmite', kind: 'normal', r: 0.46, hp: 0.65, attack: 0.85, defence: 0.75, speed: 3.7, far: 2.2, material: 'cloth', attacks: [
    at('Special Delivery', 1.05, 'line', 4.8, 'turn')] },
  /* one of the four small stags of the Dead Letter (only in 7-9) */
  small_stag: { id: 'small_stag', name: 'One of Four Pages', kind: 'normal', r: 0.6, hp: 1.0, attack: 1.0, defence: 0.8, speed: 4.4, far: 0, material: 'cloth', attacks: [
    at('Every Address at Once', 0.85, 'line', 7, 'turn', { phases: [9] })] }
};
const mini = {
  '7-3': { id: 'my_dearest', name: 'My Dearest', kind: 'mini', r: 1.2, hp: 0.95, attack: 0.95, defence: 0.85, speed: 2.6, far: 1.6, fly: 1.5, side: 'walk', material: 'cloth', attacks: [
    at('Dear You', 1.1, 'line', 7, 'turn', { shot: 'bright' }),
    at('Embrace', 1.4, 'arc', 2.8, 'turn', { effect: 'slow' }),
    at('With All My Heart', 1.7, 'circle', 2.7, 'walk'),
    at('P.S.', 0.85, 'arc', 4.2, 'walk', { phases: [9], effect: 'weak', ang: 72 * D })] },
  '7-6': { id: 'old_highpost', name: 'Old Highpost', kind: 'mini', r: 1.35, hp: 1.1, attack: 1.0, defence: 1.1, speed: 1.4, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Collection', 0.7, 'arc', 2.9, 'turn', { phases: [9] }),
    at('Root Step', 1.35, 'circle', 2.3, 'turn', { phases: [9], effect: 'cracked' }),
    at('Return Post', 1.2, 'circle', 2.1, 'walk', { phases: [9], shot: 'bright' }),
    at('Box Swing', 1.7, 'line', 5.2, 'walk', { phases: [9] })] }
};
const boss = {
  '7': { id: 'dead_letter', name: 'The Dead Letter', kind: 'boss', r: 1.25, hp: 0.95, attack: 1.0, defence: 0.9, speed: 3.2, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Dear', 1.4, 'line', 8, 'turn', { phases: [9] }),
    at('Sharp Crease', 1.25, 'arc', 2.6, 'turn', { phases: [9], effect: 'cracked' }),
    at('Rain of Paper', 1.15, 'circle', 1.9, 'walk', { phases: [9], effect: 'slow' }),
    at('Every Address at Once', 0.95, 'line', 7, 'turn', { phases: [9] }),
    at('Return to Sender', 1.3, 'arc', 5, 'walk', { phases: [9], effect: 'weak', ang: 76 * D }),
    at('Unfold', 1.6, 'line', 14, 'walk', { phases: [9] })] }
};
const look = { curlbark: '~curlbark', wordmoth: '~wordmoth', parcelmite: '~parcelmite', small_stag: '~small_stag', my_dearest: '~my_dearest', old_highpost: '~old_highpost', dead_letter: '~dead_letter' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['7'] = boss['7']; }
root.HZFOES7 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
