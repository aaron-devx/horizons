/* Horizons: the nine stages of chapter 17 "Coldlink Mine": the mine under Quench where the first chain was made. Same format as stages16.js, loaded after it and after foes17.js. It adds 17-1 to 17-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages16.js') : root.HZSTAGES, F = node ? require('./foes17.js') : root.HZFOES17, F16 = node ? require('./foes16.js') : root.HZFOES16;
const ALL = Object.assign({}, F.mobs, { eavesdrop: F16.mobs.eavesdrop, round_trip: F.mini['17-3'], old_stull: F.mini['17-6'], iron_canary: F.boss['17'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter17() {
  const L = [
    Object.assign({ id: '17-1', name: 'Going Down', level: 33, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['peck17', 'crank17'], goal: 'Turn the crank three times and bring the lift up.', starTexts: ['Bring the lift up', 'Nobody falls', 'The crank never turns back to the start'],
      groups: [{ x: 15, w: 25, list: [['peckaxe', 3]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 44, w: 27, list: [['peckaxe', 2]], from: 'both', hp: 1.0, attack: 1.32 }] }, where('lifthouse', 'day', DAY)),
    Object.assign({ id: '17-2', name: 'Tubs on the Loose', level: 33, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['rail17', 'tip17'], goal: 'Clear the yard, so that the tracks can be used again.', starTexts: ['Clear the yard', 'Nobody falls', 'Tip over three tubs'],
      groups: [{ x: 18, w: 25, list: [['tiptub', 3]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 47, w: 27, list: [['tiptub', 2], ['peckaxe', 3]], from: 'both', hp: 1.2, attack: 1.5 }] }, where('tubyard', 'lamps', EVE)),
    Object.assign({ id: '17-3', name: 'Round Trip', level: 33, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['ring17', 'pin17'], goal: 'Pull the pin that joins the train to its own tail.', starTexts: ['Beat the Round Trip', 'Nobody falls', 'Open the ring before it is small'],
      groups: [{ x: 14, w: 25, list: [['tiptub', 3]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 42, w: 27, first: 4.2, list: [['round_trip', 1]], hp: 1.2, attack: 1.1 }] }, where('tubyard', 'hall', NIGHT)),
    Object.assign({ id: '17-4', name: 'Twelve Dry Gauges', level: 34, kind: 'normal', len: 74, pieces: [0, 1, 2, 3, 1], team: 4, teach: ['gauge17', 'pipe17'], goal: 'Break the four painted pipes, so that the pumps can start.', starTexts: ['Start the pumps', 'Nobody falls', 'Beat each Fibgauge before two others fall'],
      groups: [{ x: 20, w: 25, list: [['fibgauge', 1], ['peckaxe', 3]], from: 'right', hp: 1.15, attack: 1.45 }, { x: 55, w: 25, list: [['fibgauge', 2], ['peckaxe', 3]], from: 'both', hp: 1.15, attack: 1.45 }] }, where('pumproom', 'wet', DAY)),
    Object.assign({ id: '17-5', name: 'The Song Wall', level: 34, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['lamp17', 'wall17'], goal: 'Walk with Isak and his lamp to the end of the wall.', starTexts: ['Reach the end of the wall', 'Nobody falls', 'Isak is not hit'],
      groups: [{ x: 33, w: 25, list: [['eavesdrop', 2], ['peckaxe', 3]], from: 'right', hp: 1.05, attack: 1.4 }, { x: 72, w: 25, list: [['fibgauge', 1], ['eavesdrop', 1], ['peckaxe', 2]], second: [['peckaxe', 2]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('songwall', 'dark', NIGHT)),
    Object.assign({ id: '17-6', name: 'He Holds the Roof', level: 34, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['jack17', 'roof17'], goal: 'Get Old Stull away from under the roof, and put three jacks in his place.', starTexts: ['Beat Old Stull', 'Nobody falls', 'Place all three jacks before he falls'],
      groups: [{ x: 14, w: 25, list: [['peckaxe', 4]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 42, w: 27, first: 4.2, list: [['old_stull', 1]], hp: 1.25, attack: 1.1 }] }, where('songwall', 'low', EVE)),
    Object.assign({ id: '17-7', name: 'First Seam', level: 34, kind: 'normal', len: 82, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['lump17', 'throw17'], goal: 'Load eight lumps of first iron into the cart.', starTexts: ['Fill the cart', 'Nobody falls', 'Send three lumps by tub'],
      groups: [{ x: 24, w: 25, list: [['tiptub', 1], ['peckaxe', 3]], from: 'right', hp: 1.05, attack: 1.4 }, { x: 60, w: 25, list: [['fibgauge', 1], ['tiptub', 2], ['eavesdrop', 1]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('firstseam', 'blue', NIGHT)),
    Object.assign({ id: '17-8', name: 'The Roof Listens', level: 35, kind: 'normal', len: 92, pieces: [3, 2, 1, 0, 3, 2], team: 4, teach: ['notes17', 'close17'], goal: 'Reach the bird chamber before the gallery closes.', starTexts: ['Reach the bird chamber', 'Nobody falls', 'At most four stones hit the team'],
      groups: [{ x: 30, w: 25, list: [['eavesdrop', 2], ['tiptub', 2]], from: 'right', hp: 1.05, attack: 1.4 }, { x: 66, w: 25, list: [['tiptub', 1], ['peckaxe', 4]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('firstseam', 'beams', EVE)),
    Object.assign({ id: '17-9', falls: 3, name: 'Everybody Out', level: 35, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['cage17', 'echo17', 'under17'], goal: 'Calm the Iron Canary.', starTexts: ['Calm the Iron Canary', 'At most three falls', 'Let the bird count three times'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['iron_canary', 1]], hp: 1.0, attack: 1.35 }] }, where('birdchamber', 'hooks', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter17()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter17 = chapter17;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
