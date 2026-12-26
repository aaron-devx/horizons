/* Horizons: the nine stages of chapter 14 "First Promise": the flagship is clean, the soup is warm and nobody is aboard. Same format as stages13.js, loaded after it and after foes14.js. It adds 14-1 to 14-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages13.js') : root.HZSTAGES, F = node ? require('./foes14.js') : root.HZFOES14, F13 = node ? require('./foes13.js') : root.HZFOES13, F12 = node ? require('./foes12.js') : root.HZFOES12, F11 = node ? require('./foes11.js') : root.HZFOES11;
const ALL = Object.assign({}, F11.mobs, F12.mobs, F13.mobs, F.mobs, { eleven_courses: F.mini['14-3'], dame_promise: F.mini['14-6'], table_of_sixty: F.boss['14'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const AIR = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter14() {
  const L = [
    Object.assign({ id: '14-1', name: 'Wipe Your Feet', level: 27, kind: 'normal', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['bow14'], goal: 'Pass the welcome committee without bad manners.', starTexts: ['Clear the stage', 'Nobody falls', 'Answer 2 bows'],
      groups: [{ x: 19, w: 24, list: [['cover_for_one', 3]], from: 'right', hp: 1.3, attack: 1.75 }, { x: 43, w: 25, list: [['cover_for_one', 3]], second: [['cover_for_one', 2]], from: 'both', hp: 1.3, attack: 1.75 }] }, where('welcome', 'evening', EVE)),
    Object.assign({ id: '14-2', name: 'The Soup Is Cold', level: 27, kind: 'normal', len: 50, pieces: [0, 1, 2, 3], team: 4, teach: ['stove14', 'soup14'], goal: 'Light the three stoves, so that the soup gets warm again.', starTexts: ['Light 3 stoves', 'Nobody falls', 'Warm two tureens before you beat them'],
      groups: [{ x: 25, w: 27, list: [['cover_for_one', 3]], from: 'both', hp: 1.15, attack: 1.6 }] }, where('galley', 'fire', EVE)),
    Object.assign({ id: '14-3', name: 'No Thank You', level: 27, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['full14'], goal: 'Survive dinner. It has eleven courses.', starTexts: ['Beat Eleven Courses', 'Nobody falls', 'No hero is full more than twice'],
      groups: [{ x: 15, list: [['cover_for_one', 3]], second: [['cover_for_one', 2]], from: 'right', hp: 1.3, attack: 1.8 }, { x: 43, w: 25, first: 4.2, list: [['eleven_courses', 1]], hp: 1.1, attack: 1.1 }] }, where('corridor', 'evening', EVE)),
    Object.assign({ id: '14-4', name: 'Sixty Doors', level: 28, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['doors14'], goal: 'Walk to the end of the corridor and wake nobody.', starTexts: ['Reach the end', 'Nobody falls', 'Open no door'],
      groups: [{ x: 32, w: 23, list: [['sayagain', 4]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 74, w: 23, list: [['sternlamp', 1], ['sayagain', 2]], second: [['sternlamp', 1], ['sayagain', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('corridor', 'night', NIGHT)),
    Object.assign({ id: '14-5', name: 'A Spoon for Every Ship', level: 28, kind: 'normal', len: 50, pieces: [3, 2, 1, 0], team: 4, teach: ['spoon14'], goal: 'Collect twelve silver spoons. Each one has the name of a ship on it.', starTexts: ['Collect 12 spoons', 'Nobody falls', 'Find the spoon of the Fair Share. It has two handles'],
      groups: [{ x: 25, w: 27, list: [['cover_for_one', 2], ['sureglass', 1]], from: 'both', hp: 1.15, attack: 1.6 }] }, where('galley', 'moon', NIGHT)),
    Object.assign({ id: '14-6', name: 'Her Face to the Wind', level: 28, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['wind14'], goal: 'Meet the lady who has left her post at the front of the ship.', starTexts: ['Beat Dame Promise', 'Nobody falls', 'Be behind her at 3 changes of the wind'],
      groups: [{ x: 15, list: [['headlong', 3]], second: [['headlong', 2]], from: 'right', hp: 1.3, attack: 1.8 }, { x: 43, w: 25, first: 4.2, list: [['dame_promise', 1]], hp: 1.1, attack: 1.1 }] }, where('prow', 'evening', EVE)),
    Object.assign({ id: '14-7', name: 'The Log Has a Voice', level: 28, kind: 'normal', len: 50, pieces: [1, 0, 3, 2], team: 4, teach: ['log14'], goal: 'Keep the lamp on the desk burning for 60 seconds, while the log speaks.', starTexts: ['Hear the whole log', 'Nobody falls', 'The voice never has to start again'],
      groups: [{ x: 25, w: 27, list: [['sayagain', 2], ['old_tureen', 1]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('welcome', 'cabin', NIGHT)),
    Object.assign({ id: '14-8', name: 'Silas Is Nearly There', level: 29, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 1, 2, 3], team: 4, teach: ['silas14'], goal: 'Bring Silas to the door of the dining hall.', starTexts: ['Bring Silas to the door', 'Nobody falls', 'Silas never walks alone'],
      groups: [{ x: 31, w: 23, list: [['cover_for_one', 3], ['old_tureen', 1]], from: 'both', hp: 1.2, attack: 1.7 }, { x: 68, w: 23, list: [['cover_for_one', 3], ['sternlamp', 1]], second: [['cover_for_one', 2]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('welcome', 'night', NIGHT)),
    Object.assign({ id: '14-9', falls: 3, name: 'The Table of Sixty', level: 29, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['chair14', 'cloth14', 'ring14'], goal: 'Seat all sixty chairs, and then get up from the table.', starTexts: ['Get up from the table', 'At most three falls', 'Seat all sixty chairs without a miss'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['table_of_sixty', 1]], hp: 0.95, attack: 1.42 }] }, where('dining', 'candles', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter14()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter14 = chapter14;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
