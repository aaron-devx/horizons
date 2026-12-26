/* Horizons: the enemies of chapter 14 "First Promise" (the clean ship with nobody aboard). Same format as foes13.js. Loaded after it.
 *   HZFOES14 = { mobs:{id:def}, mini:{'14-3':def,'14-6':def}, boss:{'14':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules14.js uses it. The special behaviour (the bow, the soup, the count of the eleven courses, the lady who turns with the wind, the sixty chairs) is in rules14.js.
 * look: '~' = the simple drawing or a borrowed figure of things14.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a dinner plate with a gold rim, a knife and a fork. It was laid for a guest who never came, and it is still polite */
  cover_for_one: { id: 'cover_for_one', name: 'Cover-for-One', kind: 'normal', r: 0.42, hp: 0.8, attack: 0.95, defence: 0.9, speed: 2.9, far: 0, material: 'glass', attacks: [
    at('Fork, Then Knife', 1.1, 'arc', 2.4, 'turn', { ang: 100 * D }), at('Pass the Salt', 0.8, 'line', 4.4, 'turn', { effect: 'weak' })] },
  /* a silver soup bowl on four feet. The soup was hot forty years ago, and the tureen is ashamed */
  old_tureen: { id: 'old_tureen', name: 'Old Tureen', kind: 'normal', r: 0.62, hp: 1.7, attack: 0.85, defence: 1.05, speed: 1.5, far: 0, material: 'iron', attacks: [
    at('Oh Dear', 1.15, 'cone', 4.4, 'walk', { effect: 'slow', ang: 60 * D }), at('Eat Something', 0, 'circle', 2.6, 'walk', { phases: [9] })] }
};
const mini = {
  /* a serving trolley that has practised for a month. Nobody ever saw the courses two to eleven */
  '14-3': { id: 'eleven_courses', name: 'Eleven Courses', kind: 'mini', r: 0.95, hp: 1.0, attack: 1.0, defence: 1.0, speed: 2.8, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Try This', 0.9, 'line', 6.5, 'turn', { effect: 'slow' }),
    at('Just One More', 1.2, 'arc', 3.4, 'turn', { ang: 130 * D }),
    at('Hot Plate', 1.2, 'circle', 2.8, 'walk', { effect: 'burn' }),
    at('Coming Through', 1.35, 'line', 15, 'walk', { phases: [9] })] },
  /* the carved lady from the bow of the ship. She looks into the wind, and her back is bare old wood */
  '14-6': { id: 'dame_promise', name: 'Dame Promise', kind: 'mini', r: 1.15, hp: 1.0, attack: 1.0, defence: 1.0, speed: 1.4, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Forward', 1.3, 'line', 8, 'turn', { phases: [9] }),
    at('Cloak', 0.8, 'ring', 5, 'turn', { phases: [9] }),
    at('Bow Wave', 1.2, 'cone', 7, 'walk', { phases: [9], effect: 'slow', ang: 70 * D }),
    at('Look Ahead', 1.05, 'line', 14, 'walk', { phases: [9], effect: 'weak' })] }
};
const boss = {
  /* a boy of fourteen laid this table alone and said that he would be right back. It has waited for him for forty years */
  '14': { id: 'table_of_sixty', name: 'The Table of Sixty', kind: 'boss', r: 1.7, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Soup Is Served', 1.0, 'circle', 2.7, 'walk', { phases: [9], effect: 'slow' }),
    at('Pull Up a Chair', 0.85, 'line', 15, 'turn', { phases: [9] }),
    at('Silver Rain', 1.0, 'line', 7, 'walk', { phases: [9] }),
    at('The Cloth', 1.3, 'cone', 13, 'walk', { phases: [9], effect: 'weak', ang: 84 * D }),
    at('Carving', 1.45, 'ring', 14, 'turn', { phases: [9], effect: 'cracked' }),
    at('Sit. Down.', 1.6, 'ring', 14, 'walk', { phases: [9], effect: 'burn' })] }
};
const look = { cover_for_one: '~cover_for_one', old_tureen: '~old_tureen', eleven_courses: '~eleven_courses', dame_promise: '~dame_promise', table_of_sixty: '~table_of_sixty' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['14'] = boss['14']; }
root.HZFOES14 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
