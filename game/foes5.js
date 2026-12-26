/* Horizons: the enemies of chapter 5 "Leave the Post". Same format as foes4.js. Loaded after foes4.js.
 *   HZFOES5 = { mobs:{id:def}, mini:{'5-3':def,'5-6':def}, boss:{'5':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules5.js uses it. The special behaviour (bags, the wind, two people with one saw, light, rings, the line) is in rules5.js.
 * look: '~' = the simple drawing of things5.js, until HZ_ART.atlas[id] has the real figure. fly = tiles above the ground */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a heavy scout under a small glider of bed sheets. Four bags of sand, and then he is too light */
  sandbagger: { id: 'sandbagger', name: 'Loosed Sandbagger', kind: 'normal', r: 0.62, hp: 1.0, attack: 1.15, defence: 0.75, speed: 2.4, far: 3.2, fly: 1.5, material: 'cloth', attacks: [
    at('Bag Drop', 1.4, 'circle', 1.8, 'walk', { phases: [9] }), at('Boot Pass', 1.0, 'line', 5, 'turn')] },
  /* the short one of the two with the saw. She has no life of her own: rules5.js gives each hit to the one bar of the pair */
  crosscut_dot: { id: 'crosscut_dot', name: 'Dot Crosscut', kind: 'normal', r: 0.6, hp: 9, attack: 1.05, defence: 0.95, speed: 2.8, far: 0, material: 'cloth', attacks: [
    at('Push', 1.3, 'line', 5, 'turn', { phases: [9] })] }
};
const mini = {
  '5-3': { id: 'the_crosscuts', name: 'The Crosscuts', kind: 'mini', r: 0.62, hp: 1.0, attack: 1.05, defence: 0.95, speed: 2.8, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Pull', 1.3, 'line', 5, 'turn', { phases: [9] }),
    at('Timber', 1.8, 'line', 9, 'walk', { phases: [9] })] },
  '5-6': { id: 'sour_dora', name: 'Sour Dora', kind: 'mini', r: 1.5, hp: 1.1, attack: 0.95, defence: 1.1, speed: 1.6, far: 0, side: 'jump', material: 'iron', attacks: [
    at('Toll', 1.0, 'ring', 6, 'turn', { phases: [9] }),
    at('Hop', 1.7, 'circle', 2.6, 'walk', { effect: 'stun' }),
    at('Iron Tongue', 1.3, 'arc', 2.4, 'turn'),
    at('Rolling Alarm', 1.5, 'line', 9, 'walk', { phases: [9], effect: 'weak' })] }
};
const boss = {
  '5': { id: 'sorrel_keech', name: 'Sorrel Keech', kind: 'boss', r: 0.75, hp: 0.95, attack: 1.0, defence: 0.9, speed: 3.6, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Harpoon', 1.4, 'line', 8, 'turn', { shot: 'bright', phases: [9] }),
    at('Come In Low', 1.6, 'line', 10, 'walk', { phases: [9] }),
    at('Spear Step', 1.1, 'line', 3, 'turn', { phases: [2, 3] }),
    at('Cut the Ground', 1.7, 'arc', 4, 'walk', { phases: [2, 3], ang: 100 * D, effect: 'cracked' }),
    at('What Is Not Tied', 0.9, 'ring', 5, 'turn', { phases: [2] }),
    at('Double Knot', 2.1, 'circle', 3.4, 'walk', { phases: [9], effect: 'stun' })] }
};
const look = { sandbagger: '~sandbagger', the_crosscuts: '~the_crosscuts', crosscut_dot: '~crosscut_dot', sour_dora: '~sour_dora', sorrel_keech: '~sorrel_keech' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['5'] = boss['5']; }
root.HZFOES5 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
