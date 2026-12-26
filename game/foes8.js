/* Horizons: the enemies of chapter 8 "Terrace Road" (the rain steps below the Stacks, world 2). Same format as foes7.js. Loaded after foes7.js.
 *   HZFOES8 = { mobs:{id:def}, mini:{'8-3':def,'8-6':def}, boss:{'8':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules8.js uses it. The special behaviour (an open umbrella that stops hits from the front, water that pushes the team, the parade on its white line, the glass that fills up to forty, the doors and the money box of the gate) is in rules8.js.
 * look: '~' = the simple drawing or a borrowed figure of things8.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a black umbrella that walks on its handle. Open it is a shield, closed it is a spear */
  ferrule: { id: 'ferrule', name: 'Ferrule', kind: 'normal', r: 0.62, hp: 0.95, attack: 0.95, defence: 1.0, speed: 2.4, far: 0, material: 'cloth', attacks: [
    at('Point', 1.2, 'line', 3.4, 'turn'), at('Shake Dry', 0.85, 'circle', 2.2, 'walk', { effect: 'slow' })] },
  /* a rain pipe that walks like a caterpillar and pours the water back */
  downspout: { id: 'downspout', name: 'Downspout', kind: 'normal', r: 0.6, hp: 0.8, attack: 0.85, defence: 0.85, speed: 2.4, far: 3.4, material: 'iron', attacks: [
    at('Water Jet', 0.95, 'line', 7, 'turn', { shot: 'bright' }), at('Overflow', 1.0, 'circle', 2.3, 'walk', { effect: 'slow' })] }
};
const mini = {
  '8-3': { id: 'parade_canopy', name: 'The Parade Canopy', kind: 'mini', r: 0.9, hp: 1.0, attack: 1.0, defence: 0.9, speed: 2.4, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Step, Step, Hop', 1.35, 'circle', 2.6, 'turn', { phases: [9] }),
    at('Gold Fringe', 1.25, 'ring', 4.6, 'walk', { phases: [9], effect: 'slow' }),
    at('Grand Bow', 1.7, 'arc', 3.6, 'turn', { phases: [9] }),
    at('Needles of Rain', 1.0, 'ring', 14, 'walk', { phases: [9] })] },
  '8-6': { id: 'full_measure', name: 'Full Measure', kind: 'mini', r: 0.95, hp: 0.95, attack: 1.0, defence: 0.9, speed: 2.2, far: 3, side: 'walk', material: 'iron', attacks: [
    at('Shower', 1.0, 'circle', 2.4, 'walk', { effect: 'slow' }),
    at('Reading', 1.15, 'line', 6.5, 'turn', { shot: 'bright' }),
    at('Three Legs', 1.25, 'arc', 2.4, 'turn'),
    at('Forty', 1.9, 'line', 9, 'walk', { phases: [9], effect: 'slow' })] }
};
const boss = {
  '8': { id: 'tollkeeper', name: 'The Tollkeeper', kind: 'boss', r: 1.45, hp: 1.0, attack: 1.0, defence: 1.05, speed: 1.5, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Barrier', 1.4, 'arc', 3.4, 'turn', { phases: [9] }),
    at('Exact Change', 1.1, 'arc', 5, 'walk', { phases: [9], ang: 74 * D }),
    at('The Price Has Gone Up', 0, 'circle', 1, 'either', { phases: [9] }),
    at('Iron Doors', 1.5, 'line', 3.4, 'turn', { phases: [9], effect: 'cracked' }),
    at('Across the Road', 1.7, 'line', 6.4, 'walk', { phases: [9] }),
    at('Two Hundred Years of Coins', 1.25, 'ring', 5.5, 'walk', { phases: [9], effect: 'slow' })] }
};
const look = { ferrule: '~ferrule', downspout: '~downspout', parade_canopy: '~parade_canopy', full_measure: '~full_measure', tollkeeper: '~tollkeeper' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['8'] = boss['8']; }
root.HZFOES8 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
