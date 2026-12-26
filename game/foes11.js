/* Horizons: the enemies of chapter 11 "Town of Sails" (Tarpaulin, sixty wrecks that are tied together, the start of world 3). Same format as foes9.js. Loaded after foes10.js.
 *   HZFOES11 = { mobs:{id:def}, mini:{'11-3':def,'11-6':def}, boss:{'11':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules11.js uses it. The special behaviour (the wind that carries all lufflings one step, the hull that is hard until it lies on its back, the yellow light in which enemies are stronger, the puddles, the plank that tips, the boat that rescues, the sail that breathes) is in rules11.js.
 * look: '~' = the simple drawing or a borrowed figure of things11.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* the cut-off corner of a sail. It wants to cover something */
  luffling: { id: 'luffling', name: 'Luffling', kind: 'normal', r: 0.42, hp: 0.42, attack: 0.62, defence: 0.5, speed: 3.7, far: 0, material: 'cloth', attacks: [
    at('Wrap', 0.8, 'arc', 2.0, 'turn', { ang: 110 * D, effect: 'slow' }), at('Flap in the Face', 0.95, 'line', 3.4, 'turn')] },
  /* an upturned rowing boat on four oars. The hull is hard, the inside is not */
  keelover: { id: 'keelover', name: 'Keelover', kind: 'normal', r: 0.8, hp: 1.35, attack: 1.0, defence: 1.2, speed: 1.6, far: 0, material: 'wood', attacks: [
    at('Oar Poke', 1.0, 'line', 3.3, 'turn'), at('Lift and Drop', 1.35, 'circle', 2.3, 'walk', { effect: 'cracked' })] },
  /* a strict brass lamp from the back of a ship. Whoever stands in its light works harder */
  sternlamp: { id: 'sternlamp', name: 'Sternlamp', kind: 'normal', r: 0.5, hp: 0.8, attack: 0.7, defence: 0.8, speed: 2.1, far: 4.4, material: 'iron', attacks: [
    at('Look Sharp', 0, 'circle', 1, 'either', { phases: [9] }), at('Hot Glass', 0.9, 'cone', 3.6, 'turn', { effect: 'burn', ang: 54 * D })] },
  /* a small lost cloud. It rains when it is hit, when it is happy and when nobody looks */
  dampling: { id: 'dampling', name: 'Dampling', kind: 'normal', r: 0.52, hp: 0.68, attack: 0.65, defence: 0.55, speed: 2.1, far: 0, material: 'cloth', attacks: [
    at('Cold Hug', 0.85, 'circle', 1.9, 'walk', { effect: 'slow' }), at('Cry', 0.6, 'circle', 2.4, 'walk', { effect: 'slow' })] }
};
const mini = {
  /* a gangplank as long as a street. The floor of the fight is the enemy, the brass knob at its end is the head */
  '11-3': { id: 'old_gangway', name: 'Old Gangway', kind: 'mini', r: 0.85, hp: 0.9, attack: 0.95, defence: 1.1, speed: 0.6, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Rail Clap', 1.3, 'arc', 3.6, 'turn', { ang: 140 * D }),
    at('After You', 0.9, 'line', 16, 'walk', { phases: [9] }),
    at('Wipe Your Feet', 1.1, 'circle', 2.3, 'walk', { phases: [9], effect: 'slow' })] },
  /* the lifeboat of First Promise. She has waited forty years for somebody to be in danger */
  '11-6': { id: 'spare', name: 'Spare', kind: 'mini', r: 1.05, hp: 0.95, attack: 0.95, defence: 0.9, speed: 3.6, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Bump', 1.2, 'arc', 3.0, 'turn', { ang: 110 * D }),
    at('Women, Children, You', 1.0, 'circle', 3.4, 'walk', { effect: 'slow' }),
    at('I Have You!', 0.6, 'line', 13, 'walk', { phases: [9] })] }
};
const boss = {
  /* sixty old sails in one, as big as a field. It has listened for falling things since the night in which it caught a boy */
  '11': { id: 'mainsail', name: 'The Mainsail', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 0.9, speed: 0.8, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Corner Snap', 1.3, 'line', 7.5, 'turn'),
    at('Fold', 1.1, 'circle', 2.6, 'walk', { phases: [9], effect: 'weak' }),
    at('Deep Breath', 0.7, 'ring', 16, 'turn', { phases: [9] }),
    at('Sixty Patches', 1.3, 'circle', 1.9, 'walk', { phases: [9], effect: 'slow' }),
    at('The Big Wave', 1.5, 'ring', 14, 'turn', { phases: [9] }),
    at('All of You', 1.9, 'circle', 4.6, 'walk', { phases: [9], effect: 'weak' })] }
};
const look = { luffling: '~luffling', keelover: '~keelover', sternlamp: '~sternlamp', dampling: '~dampling', old_gangway: '~old_gangway', spare: '~spare', mainsail: '~mainsail' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['11'] = boss['11']; }
root.HZFOES11 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
