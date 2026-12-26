/* Horizons: the nine stages of chapter 13 "The Listeners": a reef of singing stones where nobody speaks, except Marlo. Same format as stages12.js, loaded after it and after foes13.js. It adds 13-1 to 13-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages12.js') : root.HZSTAGES, F = node ? require('./foes13.js') : root.HZFOES13, F12 = node ? require('./foes12.js') : root.HZFOES12, F11 = node ? require('./foes11.js') : root.HZFOES11;
const ALL = Object.assign({}, F11.mobs, F12.mobs, F.mobs, { lastword: F.mini['13-3'], old_tuesday: F.mini['13-6'], held_note: F.boss['13'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const AIR = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter13() {
  const L = [
    Object.assign({ id: '13-1', name: 'Soft Feet', level: 25, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['echo13'], goal: 'Clear the outer ring of the reef. Every skill sounds twice here.', starTexts: ['Clear the stage', 'Nobody falls', 'Beat 3 enemies with an echo'],
      groups: [{ x: 18, w: 24, list: [['sayagain', 4]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 45, w: 26, list: [['sayagain', 3], ['dampling', 2]], second: [['sayagain', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('reef', 'day', AIR)),
    Object.assign({ id: '13-2', name: 'A Shelf of Weather', level: 25, kind: 'normal', len: 50, pieces: [0, 1, 2, 3], team: 4, teach: ['glass13'], goal: 'Lightning leaves warm glass. Pick up ten pieces before they go cold.', starTexts: ['Collect 10 pieces of glass', 'Nobody falls', 'Pick up all ten while they still glow'],
      groups: [{ x: 25, w: 27, list: [['sureglass', 2], ['dampling', 2]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('shelf', 'storm', AIR)),
    Object.assign({ id: '13-3', name: 'The End of Every Argument', level: 25, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['answer13'], goal: 'Win an argument that is forty years old.', starTexts: ['Beat Lastword', 'Nobody falls', 'Block 5 answers in time'],
      groups: [{ x: 15, list: [['sayagain', 4]], second: [['sayagain', 2], ['dampling', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.2, list: [['lastword', 1]], hp: 1.1, attack: 1.1 }] }, where('reef', 'evening', EVE)),
    Object.assign({ id: '13-4', name: 'The Closed Chapel', level: 26, kind: 'normal', len: 50, pieces: [1, 0, 2, 3], team: 4, teach: ['listen13'], goal: 'Protect Anselm for 60 seconds while he listens at the door.', starTexts: ['Let him listen to the end', 'Nobody falls', 'Nobody interrupts Anselm'],
      groups: [{ x: 25, w: 27, list: [['sayagain', 2], ['keelover', 1]], from: 'both', hp: 1.05, attack: 1.45 }] }, where('chapel', 'day', AIR)),
    Object.assign({ id: '13-5', name: 'Stones You Can Only See Once', level: 26, kind: 'normal', len: 92, pieces: [3, 2, 1, 0, 2, 3], team: 4, teach: ['flash13'], goal: 'Cross the gap. You see the path only while the lightning shines.', starTexts: ['Reach the other side', 'Nobody falls', 'Cross without one wrong step'],
      groups: [{ x: 18, w: 23, list: [['sureglass', 2], ['headlong', 1]], second: [['headlong', 2]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 74, w: 23, list: [['dampling', 3], ['sureglass', 1]], second: [['sayagain', 3]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('reef', 'night', NIGHT)),
    Object.assign({ id: '13-6', name: 'Old Tuesday', level: 26, kind: 'mini', len: 58, pieces: [3, 2, 1, 0], team: 4, teach: ['hide13'], goal: 'Calm the small storm that broke out of its bottle.', starTexts: ['Calm Old Tuesday', 'Nobody falls', 'Let it hide behind you twice'],
      groups: [{ x: 15, list: [['sureglass', 1], ['sayagain', 3]], second: [['dampling', 3]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.2, list: [['old_tuesday', 1]], hp: 1.1, attack: 1.1 }] }, where('shelf', 'inside', EVE)),
    Object.assign({ id: '13-7', name: 'Marlo Says Nothing', level: 26, kind: 'normal', len: 98, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['marlo13'], goal: 'Bring Marlo up the Quiet Stairs. He has promised not to talk.', starTexts: ['Bring Marlo to the top', 'Nobody falls', 'Marlo talks at most twice'],
      groups: [{ x: 24, w: 23, list: [['sayagain', 3], ['sternlamp', 1]], from: 'right', hp: 1.2, attack: 1.75 }, { x: 60, w: 23, list: [['keelover', 1], ['sayagain', 3]], second: [['sayagain', 2]], from: 'both', hp: 1.2, attack: 1.75 }] }, where('quietstairs', 'evening', EVE)),
    Object.assign({ id: '13-8', name: 'Third Row, Second from the Left', level: 27, kind: 'normal', len: 62, pieces: [0, 3, 2, 1], team: 4, teach: ['swell13'], goal: 'Clear the steps, so that Anselm can walk up to the choir.', starTexts: ['Clear the stage', 'Nobody falls', 'The choir pushes you down only once, or never'],
      groups: [{ x: 18, w: 24, list: [['sureglass', 1], ['mind_your_head', 1], ['sayagain', 2]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 45, w: 26, list: [['sternlamp', 1], ['sayagain', 3]], second: [['dampling', 2], ['sayagain', 1]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('theatre', 'evening', EVE)),
    Object.assign({ id: '13-9', falls: 3, name: 'The Held Note', level: 27, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['row13', 'round13', 'all13'], goal: 'Help Anselm to reach the empty step, so that he can end the song.', starTexts: ['End the song', 'At most three falls', 'Break every row twice'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['held_note', 1]], hp: 0.95, attack: 1.42 }] }, where('theatre', 'night', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter13()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter13 = chapter13;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
