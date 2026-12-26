/* Horizons: the enemies of chapter 9 "Stolen Property" (the Stacks, the archive of the Registry, world 2). Same format as foes8.js. Loaded after foes8.js.
 *   HZFOES9 = { mobs:{id:def}, mini:{'9-3':def,'9-6':def}, boss:{'9':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules9.js uses it. The special behaviour (a drawer that is hard while it is shut, wax seals that take the next three hits, the ear of the lamp, the two halves of the dog with one health, the drawers with letters) is in rules9.js.
 * look: '~' = the simple drawing or a borrowed figure of things9.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a long oak card drawer on four brass feet. Shut it is hard, open it is soft */
  slidejaw: { id: 'slidejaw', name: 'Slidejaw', kind: 'normal', r: 0.66, hp: 0.95, attack: 1.0, defence: 1.1, speed: 2.2, far: 0, material: 'wood', attacks: [
    at('Shut', 1.25, 'arc', 2.3, 'turn', { ang: 100 * D }), at('Pull Out', 1.2, 'line', 4.6, 'walk', { effect: 'cracked' })] },
  /* a candle of red sealing wax. It closes everything, friends too */
  dripseal: { id: 'dripseal', name: 'Dripseal', kind: 'normal', r: 0.5, hp: 0.7, attack: 0.75, defence: 0.75, speed: 2.5, far: 3.6, material: 'cloth', attacks: [
    at('Seal a Friend', 0, 'circle', 1, 'either', { phases: [9] }), at('Hot Drip', 0.9, 'circle', 2.0, 'walk', { effect: 'slow' })] }
};
const mini = {
  '9-3': { id: 'hushlamp', name: 'The Hushlamp', kind: 'mini', r: 0.9, hp: 1.0, attack: 1.0, defence: 0.95, speed: 1.6, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Finger', 1.3, 'line', 6, 'turn', { shot: 'bright' }),
    at('Green Light', 1.1, 'circle', 2.8, 'walk', { effect: 'weak' }),
    at('QUIET', 2.0, 'ring', 13, 'turn', { phases: [9], effect: 'stun' })] },
  '9-6': { id: 'bookends', name: 'The Bookends', kind: 'mini', r: 0.95, hp: 1.05, attack: 1.0, defence: 1.0, speed: 2.4, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Bark', 1.2, 'cone', 4.4, 'turn', { ang: 60 * D }),
    at('Wag', 1.35, 'arc', 3.0, 'turn', { phases: [9] }),
    at('Kick the Shelf', 1.0, 'circle', 2.6, 'walk', { effect: 'slow' }),
    at('Push', 1.7, 'line', 9, 'walk', { phases: [9], effect: 'cracked' })] }
};
/* the back half of the dog: a second body, the health belongs to the front half (rules9.js) */
mobs.bookend_back = Object.assign({}, mini['9-6'], { id: 'bookend_back', name: 'The Bookends' });
const boss = {
  '9': { id: 'the_index', name: 'The Index', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 1.05, speed: 1.3, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Drawer', 1.3, 'line', 6, 'turn'),
    at('Filed', 0.55, 'circle', 1.9, 'walk', { phases: [9] }),
    at('Loose Cards', 1.0, 'cone', 5.2, 'walk', { effect: 'weak', ang: 62 * D }),
    at('Cross Reference', 1.45, 'line', 11, 'walk', { phases: [9] }),
    at('Full Turn', 1.45, 'circle', 4, 'turn', { phases: [9], effect: 'cracked' }),
    at('One Short', 1.9, 'ring', 12, 'turn', { phases: [9], effect: 'stun' })] }
};
const look = { slidejaw: '~slidejaw', dripseal: '~dripseal', hushlamp: '~hushlamp', bookends: '~bookends', bookend_back: '~bookend_back', the_index: '~the_index' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['9'] = boss['9']; }
root.HZFOES9 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
