/* Horizons: the enemies of chapter 22 "The Old Helm" (the green ruin where the first builders learned to steer). Same format as foes21.js. Loaded after it.
 *   HZFOES22 = { mobs:{id:def}, mini:{'22-3':def,'22-6':def}, boss:{'22':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules22.js uses it. The special behaviour (moss that swallows hits and sounds, needles that come back, the rudder that can only turn left) is in helm() of rules22.js.
 * look: '~' = the simple drawing or a borrowed figure of things22.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a stone under a very thick coat of moss. It loves the quiet and puts itself in front of everything that makes a sound */
  hushmoss: { id: 'hushmoss', name: 'Hushmoss', kind: 'normal', r: 0.52, hp: 0.86, attack: 0.72, defence: 0.95, speed: 2.0, far: 0, material: 'cloth', attacks: [
    at('Shh Now', 0.9, 'arc', 1.9, 'turn', { ang: 120 * D, effect: 'weak' }), at('Lie Here', 1.15, 'circle', 2.0, 'walk', { effect: 'slow' })] },
  /* an old compass on one thin leg. It knows exactly where north is, and it is wrong */
  northling: { id: 'northling', name: 'Northling', kind: 'normal', r: 0.36, hp: 0.52, attack: 0.9, defence: 0.6, speed: 2.7, far: 5.2, material: 'iron', attacks: [
    at('Point Made', 1.0, 'line', 7.5, 'turn'), at('Lost North', 0.8, 'ring', 2.6, 'walk')] },
  /* a block of rudder gear. The last order was "hard to port", so it can only turn left */
  hardaport: { id: 'hardaport', name: 'Hardaport', kind: 'normal', r: 0.7, hp: 1.55, attack: 1.2, defence: 1.0, speed: 1.6, far: 0, material: 'iron', attacks: [
    at('Beam Swing', 1.5, 'arc', 2.7, 'turn', { ang: 130 * D }), at('Full Rudder', 1.6, 'circle', 2.4, 'walk', { effect: 'cracked' })] }
};
const mini = {
  /* the compass that was right once. Nobody wanted to hear it, so now it points the wrong way on purpose */
  '22-3': { id: 'old_contrary', name: 'Old Contrary', kind: 'mini', r: 1.1, hp: 1.05, attack: 1.0, defence: 0.95, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('That Way', 1.7, 'line', 14, 'walk', { phases: [9] }),
    at('Needle Work', 0.95, 'line', 26, 'turn', { phases: [9], effect: 'cracked' }),
    at('Lost Your Way', 0.6, 'ring', 26, 'turn', { phases: [9], effect: 'slow' }),
    at('Every Way at Once', 1.2, 'ring', 26, 'turn', { phases: [9] })] },
  /* he bought the first ticket for the first journey. They told him that it would only be a moment */
  '22-6': { id: 'first_passenger', name: 'The First Passenger', kind: 'mini', r: 0.95, hp: 1.05, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Are We There Yet', 1.18, 'ring', 26, 'turn', { phases: [9], effect: 'weak' }),
    at('Suitcase', 0.99, 'arc', 26, 'turn', { phases: [9], ang: 120 * D }),
    at('Excuse Me', 1.2, 'line', 12, 'walk', { phases: [9] }),
    at('Next Bench', 1.6, 'circle', 3, 'walk', { phases: [9], effect: 'slow' })] }
};
const boss = {
  /* the first captain said "keep her warm, I will be back in a minute". That was three hundred years ago */
  '22': { id: 'first_mate', name: 'The First Mate', kind: 'boss', r: 1.15, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Hard Over', 1.7, 'line', 14, 'walk', { phases: [9] }),
    at('Spoke Swing', 0.95, 'arc', 26, 'turn', { phases: [9], ang: 130 * D }),
    at('Take a Bearing', 1.2, 'line', 26, 'turn', { phases: [9], effect: 'cracked' }),
    at('Off the Wheel', 1.3, 'ring', 26, 'turn', { phases: [9] }),
    at('The Wheel Flies', 1.8, 'circle', 3.4, 'walk', { phases: [9], effect: 'stun' }),
    at('Whose Orders', 1.35, 'ring', 26, 'walk', { phases: [9], effect: 'weak' }),
    at('Out of My Way', 1.5, 'line', 14, 'walk', { phases: [9] })] }
};
const look = { hushmoss: '~hushmoss', northling: '~northling', hardaport: '~hardaport', old_contrary: '~old_contrary', first_passenger: '~first_passenger', first_mate: '~first_mate' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mini, mini); F.boss['22'] = boss['22']; }
root.HZFOES22 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
