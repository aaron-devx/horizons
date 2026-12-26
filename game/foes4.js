/* Horizons: the enemies of chapter 4 "The Old Ropemill". Same format as foes2.js. Loaded after foes.js.
 *   HZFOES4 = { mobs:{id:def}, mini:{'4-3':def,'4-6':def}, boss:{'4':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules4.js uses it. The special behaviour (lines, grass, walls, lessons, ropes) is in rules4.js.
 * look: '~' = the simple drawing of things4.js, until HZ_ART.atlas[id] has the real figure. */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a spool on needle legs. It ties lines across the ground. When it falls, its lines fall */
  bobbinjack: { id: 'bobbinjack', name: 'Bobbinjack', kind: 'normal', r: 0.5, hp: 1.05, attack: 0.9, defence: 0.8, speed: 2.4, far: 2.6, material: 'wood', attacks: [
    at('Needle Leg', 1.1, 'arc', 2.2, 'turn', { ang: 70 * D }), at('Flying Needle', 1.0, 'line', 6, 'turn', { shot: 'bright' })] },
  /* a grown young person with sheep shears. The last one that stands gives up */
  shearling: { id: 'shearling', name: 'Loosed Shearling', kind: 'normal', r: 0.5, hp: 0.95, attack: 1.0, defence: 0.8, speed: 3.2, far: 0, material: 'cloth', attacks: [
    at('Snip', 1.0, 'arc', 1.5, 'turn', { effect: 'cracked' }), at('Running Cut', 1.3, 'line', 4, 'turn'), at('Thrown Shears', 1.2, 'circle', 1.6, 'walk')] }
};
const mini = {
  '4-3': { id: 'fifth_wheel', name: 'The Fifth Wheel', kind: 'mini', r: 1.25, hp: 0.95, attack: 1.0, defence: 1.0, speed: 1.6, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Let Me', 1.7, 'line', 9, 'walk', { phases: [9] }),
    at('I Have It', 1.2, 'arc', 2.6, 'turn', { ang: 120 * D }),
    at('Spin Up', 1.0, 'ring', 3, 'turn', { effect: 'slow' })] },
  '4-6': { id: 'general_nuisance', name: 'General Nuisance', kind: 'mini', r: 0.65, hp: 0.9, attack: 1.0, defence: 1.0, speed: 2.8, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Lesson One', 1.2, 'arc', 2.0, 'turn'),
    at('Lesson Two', 1.3, 'line', 4, 'turn'),
    at("Isaura's Trick", 1.5, 'line', 5, 'walk', { phases: [2], effect: 'cracked' }),
    at('Inspection', 1.4, 'circle', 2.5, 'walk')] }
};
const boss = {
  '4': { id: 'great_snarl', name: 'The Great Snarl', kind: 'boss', r: 1.9, hp: 1.0, attack: 0.95, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Loose Loop', 1.3, 'arc', 4.2, 'turn', { ang: 120 * D }),
    at('Roll Over', 1.6, 'line', 8.5, 'walk'),
    at('Hold Still', 1.0, 'circle', 2.0, 'walk', { effect: 'slow' }),
    at('I Had It', 1.2, 'ring', 5.5, 'turn', { phases: [3], effect: 'weak' }),
    at('Do Not Pull', 1.6, 'circle', 4.4, 'walk', { phases: [9] })] }
};
const look = { bobbinjack: '~bobbinjack', shearling: '~shearling', fifth_wheel: '~fifth_wheel', general_nuisance: '~general_nuisance', great_snarl: '~great_snarl' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['4'] = boss['4']; }
root.HZFOES4 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
