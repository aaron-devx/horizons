/* Horizons: the enemies of chapter 12 "The Mast Forest" (above and behind Tarpaulin). Same format as foes11.js. Loaded after it.
 *   HZFOES12 = { mobs:{id:def}, mini:{'12-3':def,'12-6':def}, boss:{'12':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules12.js uses it. The special behaviour (the topman who is too tall until he bends, the ram that must be in front, the boom that hits its own friends, the cutters who fight in pairs, the wheel on its worn line, the minute of silence, the lamps of the Lookout) is in rules12.js.
 * look: '~' = the simple drawing or a borrowed figure of things12.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a lookout basket on two mast legs, three heroes high. It throws things at people who climb too slowly */
  long_topman: { id: 'long_topman', name: 'Long Topman', kind: 'normal', r: 0.55, hp: 0.85, attack: 0.9, defence: 0.6, speed: 1.9, far: 5.2, material: 'wood', attacks: [
    at('Mind Below', 1.1, 'circle', 1.5, 'walk'), at('Long Kick', 0.9, 'line', 3.2, 'turn')] },
  /* a ram's head from the bow of a ship. Second is not a place that it knows */
  headlong: { id: 'headlong', name: 'Headlong', kind: 'normal', r: 0.55, hp: 0.75, attack: 0.85, defence: 0.7, speed: 4.4, far: 0, material: 'wood', attacks: [
    at('After Me', 1.2, 'line', 6, 'turn'), at('Sharp Turn', 0.85, 'arc', 2.0, 'turn', { ang: 120 * D, effect: 'slow' })] },
  /* the stump of a mast with a long boom. It thinks that "mind your head" is its name */
  mind_your_head: { id: 'mind_your_head', name: 'Mind-Your-Head', kind: 'normal', r: 0.85, hp: 1.7, attack: 1.05, defence: 1.1, speed: 1.2, far: 0, material: 'wood', attacks: [
    at('Swing Round', 1.35, 'ring', 4, 'turn'), at('Boom Down', 1.4, 'line', 5, 'walk', { effect: 'cracked' })] },
  /* people whose isles were pulled apart by their own chains. They never cut near somebody who has fallen */
  loosed_cutter: { id: 'loosed_cutter', name: 'Loosed Cutter', kind: 'normal', r: 0.45, hp: 0.95, attack: 0.95, defence: 0.85, speed: 3.2, far: 0, material: 'cloth', attacks: [
    at('Two Hands', 1.15, 'arc', 2.0, 'turn', { ang: 110 * D, effect: 'cracked' }), at('Chalk and Snap', 1.25, 'line', 5, 'walk')] },
  /* one of the sixty coats that watch. There is nobody in it */
  night_coat: { id: 'night_coat', name: 'Night Coat', kind: 'normal', r: 0.45, hp: 0.5, attack: 0.65, defence: 0.5, speed: 2.4, far: 0, material: 'cloth', attacks: [
    at('Empty Sleeve', 0.85, 'arc', 2.0, 'turn', { ang: 110 * D, effect: 'weak' })] }
};
const mini = {
  /* a ship's wheel as high as a house. It looks for a hand since thirty-five years */
  '12-3': { id: 'good_wheel', name: 'The Good Wheel', kind: 'mini', r: 1.15, hp: 1.0, attack: 1.0, defence: 1.0, speed: 2.6, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Eight Hands', 1.15, 'arc', 3.0, 'turn', { ang: 130 * D }),
    at('Down the Line', 1.5, 'line', 24, 'walk', { phases: [9] }),
    at('Lean', 1.35, 'circle', 3.2, 'walk', { phases: [9], effect: 'cracked' })] },
  /* a black signal mast that has mourned a mess boy for forty years. He washes cups two decks below */
  '12-6': { id: 'half_mast', name: 'Half-Mast', kind: 'mini', r: 0.9, hp: 1.0, attack: 0.95, defence: 1.0, speed: 1.2, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Pennant Sweep', 1.15, 'arc', 3.5, 'turn', { ang: 120 * D, effect: 'weak' }),
    at('One Minute, Please', 1.25, 'ring', 14, 'turn', { phases: [9] }),
    at('Laid to Rest', 1.35, 'line', 6.5, 'walk', { effect: 'slow' })] }
};
const boss = {
  /* sixty coats on one mast. It finds sixty lights at its feet each night and takes them for ships in trouble */
  '12': { id: 'last_lookout', name: 'The Last Lookout', kind: 'boss', r: 1.4, hp: 0.95, attack: 1.0, defence: 0.9, speed: 0.8, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Spar Swing', 1.25, 'arc', 4.2, 'turn', { ang: 130 * D }),
    at('White Beam', 1.0, 'line', 20, 'walk', { phases: [9], effect: 'weak' }),
    at('Ship Ahoy', 0.6, 'ring', 16, 'turn', { phases: [9] }),
    at('Coat Down', 0.8, 'circle', 1.7, 'walk', { phases: [9], effect: 'slow' }),
    at('Take My Lamp', 1.2, 'circle', 2.0, 'walk', { phases: [9], effect: 'burn' })] }
};
const look = { long_topman: '~long_topman', headlong: '~headlong', mind_your_head: '~mind_your_head', loosed_cutter: '~loosed_cutter', night_coat: '~night_coat', good_wheel: '~good_wheel', half_mast: '~half_mast', last_lookout: '~last_lookout' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['12'] = boss['12']; }
root.HZFOES12 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
