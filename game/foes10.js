/* Horizons: the big enemies of chapter 10 "The Struck Name" (the Struck Room and the roofs of Inkstair, the end of world 2). Same format as foes9.js. Loaded after foes9.js. The small ones all come back from the chapters 6 to 9.
 *   HZFOES10 = { mobs:{}, mini:{'10-3':def,'10-6':def}, boss:{'10':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules10.js uses it. The special behaviour (the name that is stolen, the hot wax in which the seal gets stuck, the wet red lines that nobody may cross) is in rules10.js.
 * look: '~' = the simple drawing or a borrowed figure of things10.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {};
const mini = {
  /* a person made of paper strips. On each strip is a struck name. It would like to have yours */
  '10-3': { id: 'no_such_person', name: 'No Such Person', kind: 'mini', r: 0.6, hp: 0.95, attack: 1.0, defence: 0.9, speed: 3.0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Is It Me?', 1.25, 'arc', 2.7, 'turn', { ang: 110 * D }),
    at('Loose Names', 1.0, 'cone', 4.8, 'walk', { ang: 64 * D }),
    at('Borrow', 0.5, 'line', 6, 'turn', { phases: [9], effect: 'weak' })] },
  /* a wax press in the form of a sea animal. The smith had looked the word up in the wrong book */
  '10-6': { id: 'great_seal', name: 'The Great Seal', kind: 'mini', r: 1.25, hp: 1.05, attack: 1.0, defence: 1.1, speed: 1.7, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Stamp', 1.55, 'circle', 2.7, 'walk', { effect: 'burn' }),
    at('Flipper', 1.25, 'arc', 3.3, 'turn', { ang: 120 * D }),
    at('Whiskers', 0.9, 'cone', 4.0, 'turn', { effect: 'stun', ang: 58 * D }),
    at('Belly Slide', 1.5, 'line', 14, 'walk', { phases: [9] })] }
};
const boss = {
  '10': { id: 'perpetua_crail', name: 'Perpetua Crail', kind: 'boss', r: 0.62, hp: 1.0, attack: 1.0, defence: 0.95, speed: 2.6, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Underline', 1.25, 'arc', 3.2, 'turn', { phases: [1, 2], ang: 115 * D }),
    at('Full Stop', 1.55, 'circle', 2.5, 'turn', { effect: 'cracked' }),
    at('Margin Notes', 0.95, 'line', 7, 'turn', { phases: [2, 3], shot: 'ink' }),
    at('Strike Out', 1.4, 'line', 15, 'walk', { phases: [9], effect: 'weak' }),
    at('See Me', 1.1, 'line', 8, 'walk', { phases: [9] }),
    at('Fair Copy', 1.9, 'ring', 15, 'walk', { phases: [9], effect: 'weak' })] }
};
const look = { no_such_person: '~no_such_person', great_seal: '~great_seal', perpetua_crail: '~perpetua_crail' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['10'] = boss['10']; }
root.HZFOES10 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
