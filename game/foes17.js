/* Horizons: the enemies of chapter 17 "Coldlink Mine" (twelve years of one song). Same format as foes16.js. Loaded after it. The icicle with the big ears (eavesdrop) comes back from chapter 16.
 *   HZFOES17 = { mobs:{id:def}, mini:{'17-3':def,'17-6':def}, boss:{'17':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules17.js uses it. The special behaviour (the third peck sticks, the tubs on their rails, the gauge that lies about every health bar, the ring that gets smaller, the jacks under the roof, the lift and the count) is in rules17.js.
 * look: '~' = the simple drawing or a borrowed figure of things17.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a miner's pick that was left in the middle of a stroke. Everything that shines a little is ore to it */
  peckaxe: { id: 'peckaxe', name: 'Peckaxe', kind: 'normal', r: 0.4, hp: 0.82, attack: 0.95, defence: 0.75, speed: 3.0, far: 0, material: 'iron', attacks: [
    at('One, Two', 0.9, 'arc', 1.9, 'turn', { ang: 90 * D }), at('And Three', 1.25, 'line', 3.1, 'walk', { effect: 'cracked' })] },
  /* an ore cart that carries the same lump up and down. It rings its bell after the crash, not before */
  tiptub: { id: 'tiptub', name: 'Tiptub', kind: 'normal', r: 0.72, hp: 1.05, attack: 1.05, defence: 1.0, speed: 3.6, far: 0, material: 'iron', attacks: [
    at('Mind Your Back', 1.25, 'line', 24, 'walk', { phases: [9] })] },
  /* a pressure gauge with a painted smile. While it stands, no health bar tells the truth */
  fibgauge: { id: 'fibgauge', name: 'Fibgauge', kind: 'normal', r: 0.55, hp: 0.85, attack: 0.75, defence: 0.75, speed: 2.2, far: 0, material: 'glass', attacks: [
    at('Hot Air', 0.95, 'cone', 3, 'turn', { ang: 70 * D, effect: 'weak' }), at('Good News', 0, 'circle', 2.6, 'walk', { phases: [9] })] }
};
const mini = {
  /* seven tubs in a ring. Each one believes that the tub in front of it knows the way */
  '17-3': { id: 'round_trip', name: 'Round Trip', kind: 'mini', r: 0.95, hp: 0.95, attack: 1.0, defence: 1.05, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Load Shift', 1.0, 'line', 9, 'turn'),
    at('Pull Together', 1.35, 'ring', 5, 'walk', { phases: [9] }),
    at('Next Stop', 1.3, 'arc', 3.4, 'turn', { ang: 150 * D, effect: 'cracked' })] },
  /* a pit prop that has held the roof for eighty years. He says sorry each time, because he cannot look down */
  '17-6': { id: 'old_stull', name: 'Old Stull', kind: 'mini', r: 0.95, hp: 1.05, attack: 1.0, defence: 1.05, speed: 0, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Not Now, Please', 1.3, 'arc', 3.8, 'turn', { ang: 130 * D }),
    at('Shift the Weight', 1.6, 'circle', 1.9, 'walk', { phases: [9] }),
    at('Iron Shoe', 1.2, 'ring', 8, 'turn', { effect: 'slow' }),
    at('Eighty Years of Dust', 0.85, 'cone', 4.6, 'walk', { ang: 60 * D, effect: 'weak' })] }
};
const boss = {
  /* the alarm bird of the mine. It sings because one tag never came up, and it has never looked at its own leg */
  '17': { id: 'iron_canary', name: 'The Iron Canary', kind: 'boss', r: 1.45, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Two Notes', 1.1, 'ring', 14, 'turn', { phases: [9] }),
    at('The Roof Listens', 1.55, 'circle', 2, 'walk', { phases: [9], effect: 'slow' }),
    at('Move Along', 0.95, 'cone', 6, 'turn', { phases: [1, 2], ang: 80 * D }),
    at('Under My Wing', 1.5, 'circle', 2.9, 'walk', { phases: [9], effect: 'slow' }),
    at('Get Up, Get Up', 1.2, 'line', 6, 'turn', { phases: [3], effect: 'cracked' })] }
};
const look = { peckaxe: '~peckaxe', tiptub: '~tiptub', fibgauge: '~fibgauge', round_trip: '~round_trip', old_stull: '~old_stull', iron_canary: '~iron_canary' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['17'] = boss['17']; }
root.HZFOES17 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
