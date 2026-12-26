/* Horizons: the enemies of chapter 2 "Lift Oil". Same format as foes.js and the MOBS of engine.js. Loaded after foes.js.
 *   HZFOES2 = { mobs:{id:def}, mini:{'2-3':def,'2-6':def}, boss:{'2':def}, look:{id:name of an atlas} }
 * More fields than in foes.js: fly = height in tiles (rules2.js moves the height), feather = it is light: the wind carries it further, gives = points for the last hit.
 * look: until the own figure of an enemy exists (HZ_ART.atlas[id]), the picture of another one stands in for it, or a simple drawing of things2.js. Nothing must change when the real figure comes.
 * Attacks: answer 'turn' = white star, 'walk' = red floor, 'either' = both. The special behaviour (string, nest, reel, oil, wind, lamp) is in rules2.js. */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a kite with a cut string. It hangs in the air: a sword or a lid reaches it only half. Walk over its string */
  cutstring: { id: 'cutstring', name: 'Cutstring', kind: 'normal', r: 0.5, hp: 0.62, attack: 0.95, defence: 0.55, speed: 3.0, far: 3.4, fly: 1.7, feather: 1.5, material: 'cloth', attacks: [
    at('Bow Shot', 1.0, 'line', 6, 'turn', { shot: 'bright' }), at('Static Drop', 1.1, 'circle', 1.5, 'walk', { effect: 'slow' })] },
  /* a stump with a nest. Beaten gulls rest in it and come back */
  broodstump: { id: 'broodstump', name: 'Broodstump', kind: 'normal', r: 0.75, hp: 2.5, attack: 0.85, defence: 1.1, speed: 1.2, far: 0, feather: 0.4, material: 'wood', attacks: [
    at('Root Stomp', 1.4, 'circle', 1.9, 'either')] },
  /* the false lamp of Leander over the clouds (2-7): an enemy that is a thing */
  falselamp: { id: 'falselamp', name: 'Blue lamp', kind: 'normal', r: 0.6, hp: 1.5, attack: 0, defence: 1, speed: 0, far: 0, thing: 1, material: 'iron', attacks: [] }
};
const mini = {
  '2-3': { id: 'comealong', name: 'Comealong', kind: 'mini', r: 1.1, hp: 0.62, attack: 0.95, defence: 0.85, speed: 3.0, far: 0, fly: 2.3, side: 'jump', material: 'cloth', attacks: [
    at('Come Along', 1.1, 'line', 6, 'walk', { pull: true }),
    at('Box Slam', 1.6, 'circle', 2.4, 'walk'),
    at('Ribbon Slap', 1.0, 'arc', 3, 'turn', { ang: 120 * D }),
    at('Tug', 0.9, 'line', 7, 'turn', { phases: [9] })] },      // phase 9: only rules2.js uses it
  '2-6': { id: 'aunt_verjuice', name: 'Aunt Verjuice', kind: 'mini', r: 1.35, hp: 0.95, attack: 1.0, defence: 1.1, speed: 0, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Press Down', 2.0, 'circle', 2.5, 'walk', { effect: 'cracked' }),
    at('Bucket Swing', 1.2, 'arc', 3, 'turn', { ang: 130 * D }),
    at('Hot Drip', 1.1, 'line', 7, 'walk', { effect: 'burn' }),
    at('Taste', 1.3, 'line', 3.4, 'turn')] }
};
const boss = {
  '2': { id: 'mother_updraft', name: 'Mother Updraft', kind: 'boss', r: 1.9, hp: 1.0, attack: 0.95, defence: 0.95, speed: 0, far: 0, side: 'walk', material: 'feather', attacks: [
    at('Wing Wall', 1.4, 'arc', 4.5, 'turn', { phases: [1, 2], ang: 130 * D }),
    at('Boat Beak', 1.6, 'line', 5, 'turn'),
    at('Down Fall', 1.0, 'circle', 2.0, 'walk', { effect: 'slow' }),
    at('Mast Roll', 1.5, 'line', 8, 'walk', { phases: [2] }),
    at('Great Gust', 0.9, 'arc', 5, 'turn', { phases: [9] }),
    at('Light as an Egg', 1.8, 'circle', 2.6, 'walk', { phases: [9], effect: 'stun' })] }
};
/* which picture an enemy uses until it has its own one. '~' = the simple drawing of things2.js */
const look = { cutstring: '~cutstring', broodstump: '~broodstump', comealong: '~comealong', aunt_verjuice: '~aunt_verjuice', mother_updraft: '~mother_updraft' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['2'] = boss['2']; }
root.HZFOES2 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
