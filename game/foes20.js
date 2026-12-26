/* Horizons: the enemies of chapter 20 "Read It Aloud" (the drum hall under the Chainworks, one long day). Same format as foes19.js. Loaded after it. All small enemies of world 4 come back: mitten, kettle and icicle (16), tub, pickaxe and gauge (17), brick, stove, tongs and time clock (18).
 *   HZFOES20 = { mobs:{}, mini:{'20-3':def,'20-6':def}, boss:{'20':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules20.js uses it. The special behaviour (the wool that listens to old messages, the lamps that lie, the wire that wants an answer) is in rules20.js.
 * look: '~' = the simple drawing or a borrowed figure of things20.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {};
const mini = {
  /* forty winters of scarves in the throat of a horn. It has caught every word that came down from the sky, also the good ones */
  '20-3': { id: 'great_muffler', name: 'The Great Muffler', kind: 'mini', r: 2.0, hp: 1.12, attack: 0.95, defence: 0.95, speed: 0, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Long Scarf', 1.1, 'line', 26, 'turn', { phases: [9] }),
    at('Wrapped Up Warm', 1.0, 'circle', 2.3, 'walk', { phases: [9], effect: 'slow' }),
    at('Shh', 1.3, 'circle', 5.4, 'walk', { phases: [9], effect: 'weak' }),
    at('Tumble', 1.5, 'line', 26, 'turn', { phases: [9] })] },
  /* the master gauge. Somebody nailed its needle to the word FINE, twenty years ago */
  '20-6': { id: 'all_is_well', name: 'All Is Well', kind: 'mini', r: 1.7, hp: 1.05, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Perfectly Safe', 1.6, 'line', 13, 'walk', { phases: [9], effect: 'burn' }),
    at('Needle Point', 1.3, 'line', 26, 'turn', { phases: [9] }),
    at('Nothing to See', 0.8, 'circle', 2.6, 'walk', { phases: [9], effect: 'weak' }),
    at('Round Figure', 1.2, 'ring', 26, 'turn', { phases: [9] })] }
};
const boss = {
  /* the first drum of the Chainworks. Every evening for three hundred years she asked one question, and one day nothing came back */
  '20': { id: 'winch_queen', name: 'The Winch Queen', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 1.05, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Two Pulls', 1.3, 'line', 26, 'turn', { phases: [9] }),
    at('The Long Dress', 1.7, 'circle', 8, 'walk', { phases: [9] }),
    at('Earrings', 1.2, 'ring', 26, 'turn', { phases: [9], effect: 'stun' }),
    at('All Five', 1.7, 'line', 12, 'walk', { phases: [9] }),
    at('Come Home', 2.0, 'cone', 9, 'walk', { phases: [9], ang: 78 * D, effect: 'slow' })] }
};
const look = { great_muffler: '~great_muffler', all_is_well: '~all_is_well', winch_queen: '~winch_queen' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mini, mini); F.boss['20'] = boss['20']; }
root.HZFOES20 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
