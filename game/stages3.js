/* Horizons: the nine stages of chapter 3 "The Low Side" (CH3.md). Same format as stages2.js, loaded after stages2.js and foes3.js. It adds 3-1 to 3-9 to HZSTAGES.all().
 * goal, starTexts: where this chapter plays another idea than the sheet, these texts win (as in stages4.js).
 * place: the real place when its pictures exist, else the place that stands in for it (want = the real name). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages2.js') : root.HZSTAGES, F = node ? require('./foes3.js') : root.HZFOES3;
const M = F.mobs, ALL = { kerbling: M.kerbling, rollick: M.rollick, spoonbell: M.spoonbell, wedding_cask: F.mini['3-3'], makefast: F.mini['3-6'], ballast: F.boss['3'] };
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter3() {
  const L = [
    Object.assign({ id: '3-1', name: 'Everything Rolls', level: 5, kind: 'normal', len: 80, pieces: [1, 3, 0, 4, 2], team: 4, teach: ['catch', 'throw'], goal: "Stand in the gold ring and catch what falls. Then throw it.", starTexts: ["Clear the stage", "Nobody falls", "Hit three enemies with the bath"],
      groups: [{ x: 16, list: [['kerbling', 4]], second: [['snagling', 2]], from: 'right', hp: 1.15, attack: 2 }, { x: 42, list: [['kerbling', 4]], second: [['snagling', 2], ['kerbling', 2]], from: 'both', hp: 1.15, attack: 2.1 }, { x: 68, list: [['rollick', 1], ['kerbling', 3]], second: [['kerbling', 5]], from: 'left', hp: 1.15, attack: 2.2 }] }, where('steps', 'morning', 'quay', null)),
    Object.assign({ id: '3-2', name: 'The Chair Stays', level: 5, kind: 'normal', len: 72, pieces: [0, 2, 4, 1, 3], team: 4, teach: ['heave'], goal: "Push Dorcas up the hill. Tap her chair when the ring is closed.", starTexts: ["Clear the stage", "Nobody falls", "Dorcas does not spill her tea"],
      groups: [{ x: 23, list: [['kerbling', 4]], from: 'right', hp: 1.1, attack: 1.7 }, { x: 40, enter: true, list: [['rollick', 1], ['kerbling', 3]], from: 'right', attack: 1.8 }, { x: 56, enter: true, list: [['rollick', 1], ['snagling', 2], ['kerbling', 2]], from: 'both', attack: 1.9 }] }, where('steps', 'noon', 'quay', null)),
    Object.assign({ id: '3-3', name: 'Forty Years in the Cellar', level: 5, kind: 'mini', len: 60, pieces: [1, 0, 3, 2], team: 4, teach: ['cork', 'kick'], goal: "Run through the cork and kick it back into the cask.", starTexts: ["Beat the Wedding Cask", "Nobody falls", "Put the cork back in twice"],
      groups: [{ x: 15, list: [['rollick', 1], ['kerbling', 3]], from: 'right', attack: 1.5 }, { x: 43, w: 22, first: 4.6, list: [['wedding_cask', 1]], hp: 1.9, attack: 1.7 }] }, where('cellar', 'lamps', 'cave', null)),
    Object.assign({ id: '3-4', name: 'Soup for the Low Side', level: 5, kind: 'normal', len: 48, pieces: [4, 1, 2], team: 4, teach: ['weight'], goal: "The room tips like a scale. Keep the soup pot away from the walls.", starTexts: ["Clear the stage", "Nobody falls", "Not one bowl is spilled"],
      groups: [{ x: 25, w: 24, first: 5, list: [['snagling', 3], ['spoonbell', 1]], second: [['kerbling', 4], ['rollick', 1]], from: 'both', attack: 1.7 }] }, where('ladle', 'evening', 'cave', null)),
    Object.assign({ id: '3-5', name: 'Seven Doors', level: 6, kind: 'normal', len: 64, pieces: [2, 0, 1, 4], team: 4, teach: ['door', 'queue'], goal: "Knock at seven doors. Lead the families to the stairs.", starTexts: ["Clear the stage", "Nobody falls", "Bring the goat to the stairs"],
      groups: [{ x: 32, w: 64, list: [], attack: 2.6 }] }, where('lower', 'flood', 'quay', null)),
    Object.assign({ id: '3-6', name: 'Seven Ships', level: 6, kind: 'mini', len: 60, pieces: [3, 1, 0, 2], team: 4, teach: ['sling'], goal: "Lean into the ropes at the side. They throw the team at Makefast.", starTexts: ["Beat Makefast", "Nobody falls", "Free four houses with the ropes"],
      groups: [{ x: 15, list: [['kerbling', 5]], from: 'right', attack: 1.6 }, { x: 43, w: 24, first: 5, list: [['makefast', 1]], hp: 2.3, attack: 1.8 }] }, where('lower', 'storm', 'quay', null)),
    Object.assign({ id: '3-7', name: 'The Old Cistern', level: 6, kind: 'normal', len: 80, pieces: [0, 3, 2, 1, 0], team: 4, teach: ['wheel'], goal: "Lead them into the channel, then turn the wheel.", starTexts: ["Clear the stage", "Nobody falls", "Wash four enemies away with one turn"],
      groups: [{ x: 16, list: [['kerbling', 5]], from: 'right', hp: 1.7, attack: 2.1 }, { x: 42, list: [['rivet_crab', 2]], second: [['spoonbell', 1], ['kerbling', 3]], from: 'both', hp: 1.4, attack: 2.2 }, { x: 68, list: [['rollick', 1], ['spoonbell', 1]], second: [['kerbling', 5]], from: 'both', hp: 1.4, attack: 2.3 }] }, where('cistern', 'lamps', 'cave', null)),
    Object.assign({ id: '3-8', name: 'The Stone Comes Down', level: 6, kind: 'normal', len: 96, pieces: [4, 0, 2, 1, 3, 4], team: 4, teach: ['stone'], goal: "A stone rolls down behind you. Knock at a door and let it pass.", starTexts: ["Clear the stage", "Nobody falls", "The stone passes you three times without a touch"],
      groups: [{ x: 33, list: [['kerbling', 5]], second: [['snagling', 2]], from: 'right', hp: 1.1, attack: 2 }, { x: 65, list: [['rollick', 1], ['snagling', 3]], second: [['kerbling', 4]], from: 'both', hp: 1.1, attack: 2.2 }] }, where('steps', 'night', 'quay', null)),
    Object.assign({ id: '3-9', falls: 3, name: 'Ballast', level: 7, kind: 'boss', len: 48, bossGround: true, lostHelp: 0.25, pieces: null, team: 4, teach: ['below', 'wedge'], goal: "Ballast rolls to the place just below you. Lead it into a gutter.", starTexts: ["Beat Ballast", "At most three falls", "No house on the low side breaks"],
      groups: [{ x: 24, w: 24, first: 6, list: [['ballast', 1]], hp: 1.26, attack: 3.75 }] }, where('square', 'night', 'cave', null))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter3()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter3 = chapter3;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
