/* Horizons: the enemies of chapter 3 "The Low Side". Same format as foes2.js. Loaded after foes2.js.
 *   HZFOES3 = { mobs:{id:def}, mini:{'3-3':def,'3-6':def}, boss:{'3':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor, 'either' = both. phases [9] = only rules3.js uses it. The special behaviour (row, roll, bell, cork, ropes, gutters) is in rules3.js. */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a paving stone on four feet. They run in a row behind the one with the chalk cross */
  kerbling: { id: 'kerbling', name: 'Kerbling', kind: 'normal', r: 0.42, hp: 0.5, attack: 0.62, defence: 0.9, speed: 3.6, far: 0, material: 'stone', attacks: [
    at('Toe Drop', 0.9, 'arc', 1.2, 'turn')] },
  /* a barrel of old lamp oil. It rolls through everything until a rope stops it */
  rollick: { id: 'rollick', name: 'Rollick', kind: 'normal', r: 0.85, hp: 1.75, attack: 1.15, defence: 1.0, speed: 2.1, far: 0, material: 'wood', attacks: [
    at('Big Roll', 1.5, 'line', 8, 'walk'), at('Bung Pop', 1.0, 'line', 5, 'turn', { shot: 'bright', effect: 'burn' })] },
  /* a kitchen bell with a spoon. Its call makes its friends fast. Turn to it, and the note goes wrong */
  spoonbell: { id: 'spoonbell', name: 'Spoonbell', kind: 'normal', r: 0.5, hp: 0.95, attack: 0.55, defence: 0.9, speed: 2.2, far: 0, material: 'iron', attacks: [
    at('Supper Call', 0.35, 'ring', 5, 'turn'), at('Spoon Tap', 0.7, 'arc', 1.3, 'turn', { effect: 'weak' })] }
};
const mini = {
  '3-3': { id: 'wedding_cask', name: 'The Wedding Cask', kind: 'mini', r: 1.35, hp: 1.0, attack: 1.0, defence: 1.05, speed: 1.7, far: 0, side: 'walk', material: 'wood', attacks: [
    at('First Dance', 1.6, 'line', 8, 'walk'),
    at('Cork Shot', 1.2, 'line', 7, 'turn', { shot: 'bright', phases: [9] }),
    at('Foam', 0.8, 'circle', 2.4, 'walk', { effect: 'slow' }),
    at('Belly Bump', 1.1, 'arc', 2.0, 'turn', { ang: 120 * D })] },
  '3-6': { id: 'makefast', name: 'Makefast', kind: 'mini', r: 1.2, hp: 1.0, attack: 0.95, defence: 1.1, speed: 1.3, far: 0, side: 'jump', material: 'stone', attacks: [
    at('Tighten', 1.4, 'line', 8, 'walk'),
    at('Heave', 1.2, 'circle', 1.9, 'walk'),
    at('Rope End', 1.1, 'arc', 2.8, 'turn', { ang: 120 * D }),
    at('Made Fast', 1.0, 'line', 6, 'turn', { shot: 'bright', effect: 'slow' })] }
};
const boss = {
  '3': { id: 'ballast', name: 'Ballast', kind: 'boss', r: 1.8, hp: 1.0, attack: 0.95, defence: 1.0, speed: 2.6, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Mind the Step', 1.7, 'line', 9, 'walk'),
    at('Lean on Me', 1.4, 'arc', 3.2, 'turn', { phases: [1, 2, 3], ang: 130 * D }),
    at('Town Square', 1.8, 'circle', 2.6, 'walk', { phases: [1, 3], effect: 'stun' }),
    at('Net Shawl', 0.9, 'arc', 4.5, 'turn', { phases: [2, 3], effect: 'slow', ang: 90 * D }),
    at('Home by Dark', 1.1, 'ring', 5, 'walk', { phases: [2] }),
    at('Hold the Edge', 1.4, 'arc', 5, 'turn', { phases: [9] })] }
};
/* which picture an enemy uses until it has its own one. '~' = the simple drawing of things3.js */
const look = { kerbling: '~kerbling', rollick: '~rollick', spoonbell: '~spoonbell', wedding_cask: '~wedding_cask', makefast: '~makefast', ballast: '~ballast' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['3'] = boss['3']; }
root.HZFOES3 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
