/* Horizons: the enemies of chapter 19 "The Great Shears" (Shear Tower, one long day). Same format as foes18.js. Loaded after it. The voting mitten and the listening icicle come back from chapter 16, the tub and the gauge from chapter 17, the stove and the time clock from chapter 18.
 *   HZFOES19 = { mobs:{id:def}, mini:{'19-3':def,'19-6':def}, boss:{'19':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules19.js uses it. The special behaviour (the rope that is cut, the wheel that must drink, the six wedges, the blades that fall along a chalk line) is in rules19.js.
 * look: '~' = the simple drawing or a borrowed figure of things19.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a chain maker who read Isaura's sums and did not go to work. Awake for three days. Says sorry behind the mask */
  burner: { id: 'burner', name: 'Loosed Burner', kind: 'normal', r: 0.45, hp: 0.92, attack: 1.0, defence: 0.8, speed: 3.6, far: 0, material: 'cloth', attacks: [
    at('Cut Off', 1.0, 'line', 3.4, 'turn'), at('Stand Back, Please', 1.0, 'cone', 2.7, 'walk', { ang: 70 * D, effect: 'burn' })] }
};
const mini = {
  /* a grindstone as thin as a slice of bread. It sharpens everything except itself */
  '19-3': { id: 'thin_wheel', name: 'The Thin Wheel', kind: 'mini', r: 0.95, hp: 0.98, attack: 1.0, defence: 0.9, speed: 2.6, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Edge On', 1.6, 'line', 9, 'walk', { phases: [9], effect: 'cracked' }),
    at('Spark Fan', 1.0, 'cone', 4.6, 'turn', { ang: 75 * D, effect: 'burn' }),
    at('Let Me See That', 1.2, 'arc', 2.7, 'turn', { ang: 120 * D })] },
  /* Roald's daughter. Behind her door somebody sleeps for the first time in three days */
  '19-6': { id: 'reidun_stithe', name: 'Reidun Stithe', kind: 'mini', r: 0.6, hp: 1.02, attack: 1.0, defence: 1.0, speed: 2.8, far: 0, side: 'walk', material: 'cloth', attacks: [
    at("Father's Swing", 1.4, 'arc', 2.9, 'turn', { ang: 130 * D }),
    at('Drive It In', 1.5, 'line', 7, 'walk', { phases: [9], effect: 'cracked' }),
    at('Off My Step', 0.85, 'line', 3.6, 'turn'),
    at('All Six', 1.8, 'circle', 4.4, 'walk', { phases: [9], effect: 'stun' })] }
};
const boss = {
  /* Brisa's sister and two blades as long as ships. In the last part the blades do not listen to her any more, and the health bar is theirs */
  '19': { id: 'isaura_great_shears', name: 'Isaura and the Great Shears', kind: 'boss', r: 0.55, hp: 1.0, attack: 1.0, defence: 0.95, speed: 2.9, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Clean Cut, Twice', 1.05, 'arc', 26, 'turn', { phases: [9], ang: 150 * D, effect: 'cracked' }),
    at('Cut Once', 1.8, 'line', 8, 'walk', { phases: [9] }),
    at('Let Go', 1.35, 'line', 26, 'turn', { phases: [9] }),
    at('The Floor Leans', 1.1, 'line', 14, 'walk', { phases: [9], effect: 'slow' }),
    at('Fourteen Plates', 0.95, 'line', 26, 'turn', { phases: [9] }),
    at('They Close', 1.35, 'ring', 26, 'turn', { phases: [9], effect: 'stun' })] }
};
const look = { burner: '~burner', thin_wheel: '~thin_wheel', reidun_stithe: '~reidun_stithe', isaura_great_shears: '~isaura_great_shears' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['19'] = boss['19']; }
root.HZFOES19 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
