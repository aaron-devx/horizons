/* Horizons: the nine stages of chapter 2 "Lift Oil" (CH2.md). Same format as stages.js, loaded after stages.js and foes2.js. It adds 2-1 to 2-9 to HZSTAGES.all().
 * More fields: air = colours of the wind. place: the real place when its pictures exist, else the place that stands in for it (want = the real name). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages.js') : root.HZSTAGES, F = node ? require('./foes2.js') : root.HZFOES2;
const M = F.mobs, ALL = { cutstring: M.cutstring, broodstump: M.broodstump, falselamp: M.falselamp, comealong: F.mini['2-3'], aunt_verjuice: F.mini['2-6'], mother_updraft: F.boss['2'] };
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the real place, or the one that stands in for it */
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter2() {
  const L = [
    Object.assign({ id: '2-1', name: 'The Leaning Wood', level: 3, kind: 'normal', len: 80, pieces: [3, 1, 4, 0, 2], team: 4, teach: ['wind'],
      groups: [{ x: 16, list: [['snagling', 3]], second: [['hookgull', 2]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 42, list: [['rivet_crab', 1], ['snagling', 2]], second: [['hookgull', 3]], from: 'both', hp: 1.05, attack: 1.55 }, { x: 68, list: [['rivet_crab', 2]], second: [['snagling', 2], ['hookgull', 2]], from: 'left', attack: 1.6 }] }, where('wood', 'morning', 'field', 'morning')),
    Object.assign({ id: '2-2', name: 'Forty Loose Kites', level: 3, kind: 'normal', len: 64, pieces: [0, 2, 4, 1], team: 4, teach: ['string'],
      groups: [{ x: 16, list: [['cutstring', 3]], hp: 1.3, attack: 1.6 }, { x: 46, w: 26, first: 4, list: [['cutstring', 2], ['snagling', 2]], second: [['cutstring', 2], ['snagling', 2]], from: 'both', hp: 1.15, attack: 2 }] }, where('wood', 'day', 'field', 'day')),
    Object.assign({ id: '2-3', name: 'Somebody Hold Me', level: 3, kind: 'mini', len: 60, pieces: [2, 0, 3, 1], team: 4, teach: ['reel', 'pull'],
      groups: [{ x: 15, list: [['cutstring', 3]], from: 'right', attack: 1.4 }, { x: 43, w: 24, first: 4.6, list: [['comealong', 1]], hp: 3.1, attack: 2.0 }] }, where('hill', 'day', 'field', 'morning')),
    Object.assign({ id: '2-4', name: 'The Walking Nests', level: 3, kind: 'normal', len: 80, pieces: [4, 3, 1, 2, 0], team: 4, teach: ['nest'],
      groups: [{ x: 16, list: [['broodstump', 1], ['hookgull', 2]], from: 'right', first: 'hookgull', attack: 1.7 }, { x: 42, list: [['broodstump', 1], ['hookgull', 3]], second: [['cutstring', 2]], from: 'left', attack: 1.9 }, { x: 68, list: [['broodstump', 2], ['hookgull', 2]], second: [['hookgull', 2], ['cutstring', 1]], from: 'both', attack: 2 }] }, where('wood', 'green', 'field', 'gold')),
    Object.assign({ id: '2-5', name: 'Quiet as Wool', level: 4, kind: 'normal', len: 84, pieces: [1, 4, 3, 0, 2, 4], team: 4, teach: ['hush'],
      groups: [{ x: 71, list: [['hookgull', 4]], second: [['hookgull', 2], ['broodstump', 1]], from: 'both', hp: 1.45, attack: 1.7 }] }, where('wood', 'night', 'quay', null)),
    Object.assign({ id: '2-6', name: 'The Hungry Press', level: 4, kind: 'mini', len: 60, pieces: [0, 2, 1, 3], team: 4, teach: ['oil', 'bucket'],
      groups: [{ x: 15, list: [['snagling', 3]], second: [['rivet_crab', 1]], from: 'left', attack: 1.6 }, { x: 43, w: 22, first: 4.6, list: [['aunt_verjuice', 1]], hp: 1.7, attack: 1.48 }] }, where('press', 'evening', 'cave', null)),
    Object.assign({ id: '2-7', name: 'The Pilot Floats', level: 4, kind: 'normal', len: 84, pieces: [2, 1, 3, 0, 4, 2], team: 4, teach: ['pilot', 'line2'],
      groups: [{ x: 16, list: [['cutstring', 2], ['snagling', 2]], hp: 1.2, attack: 2 }, { x: 28, enter: true, list: [['hookgull', 3], ['cutstring', 1]], from: 'both', hp: 1.2, attack: 2.1 }, { x: 46, enter: true, list: [['broodstump', 1], ['cutstring', 2], ['hookgull', 1]], from: 'right', hp: 1.2, attack: 2.2 }, { x: 62, enter: true, list: [['snagling', 3]], from: 'both', hp: 1.2, attack: 2.2 }] }, where('ridge', 'day', 'field', 'day')),
    Object.assign({ id: '2-8', name: 'Up the Trunk', level: 4, kind: 'normal', len: 88, pieces: [3, 2, 0, 1, 4, 3], team: 4, teach: ['lane'],
      groups: [{ x: 33, list: [['snagling', 3], ['hookgull', 1]], second: [['snagling', 1], ['hookgull', 1]], from: 'right', hp: 1.1, attack: 1.9 }, { x: 63, list: [['broodstump', 1], ['hookgull', 2]], second: [['cutstring', 3]], from: 'right', hp: 1.1, attack: 2.1 }] }, where('trunk', 'gold', 'field', 'gold')),
    Object.assign({ id: '2-9', falls: 3, name: 'Mother Updraft', level: 5, kind: 'boss', len: 48, bossGround: true, lostHelp: 0.25, pieces: null, team: 4, teach: ['bow', 'glow'],
      groups: [{ x: 24, w: 24, first: 7, list: [['mother_updraft', 1]], hp: 1.17, attack: 2.55 }] }, where('nest', 'sunset', 'cave', null))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter2()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter2 = chapter2;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
