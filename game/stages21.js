/* Horizons: the nine stages of chapter 21 "Slackwater": the Slack Isles, the first chapter of world 5. Same format as stages20.js, loaded after it and after foes21.js. It adds 21-1 to 21-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages20.js') : root.HZSTAGES, F = node ? require('./foes21.js') : root.HZFOES21;
const ALL = Object.assign({}, { tussle: F.mobs.tussle, shoo: F.mobs.shoo, driftjack: F.mobs.driftjack, mizzle: F.mobs.mizzle, friendly_acre: F.mini['21-3'], big_rustle: F.mini['21-6'], drover: F.boss['21'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter21() {
  const L = [
    Object.assign({ id: '21-1', name: 'No Knots Here', level: 41, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['gate21', 'disc21'], goal: 'Beat the Tussles and catch the gate when it comes past.', starTexts: ['Go through both gates', 'Nobody falls', 'Never let a gate pass by'],
      groups: [{ x: 17, w: 25, list: [['tussle', 6]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 48, w: 27, list: [['tussle', 7], ['shoo', 1]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('turnmeadow', 'morning', DAY)),
    Object.assign({ id: '21-2', name: 'Fish Street, Until Noon', level: 41, kind: 'normal', len: 92, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['junia21', 'gap21'], goal: 'Walk with Junia while she shouts the names of the streets.', starTexts: ['All three corners know the way', 'Nobody falls', 'Junia is never hit'],
      groups: [{ x: 24, w: 25, list: [['tussle', 4], ['shoo', 2]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 58, w: 27, list: [['tussle', 4], ['shoo', 3]], from: 'both', hp: 1.1, attack: 1.4 }] }, where('fishstreet', 'day', DAY)),
    Object.assign({ id: '21-3', name: 'The Friendly Acre', level: 41, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['acre21', 'hay21'], goal: 'Stop the Friendly Acre before it hugs the market flat.', starTexts: ['Beat the Friendly Acre', 'Nobody falls', 'Never stand where the isles meet'],
      groups: [{ x: 14, w: 25, list: [['shoo', 4]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 42, w: 27, first: 4.2, list: [['friendly_acre', 1]], hp: 1.15, attack: 1.12 }] }, where('marketisle', 'noon', DAY)),
    Object.assign({ id: '21-4', name: 'White Chalk', level: 42, kind: 'normal', len: 72, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['tall21', 'chalk21'], goal: 'Bring five chalk stones to Nell.', starTexts: ['All five stones for Nell', 'Nobody falls', 'Cut less than half of the grass'],
      groups: [{ x: 17, w: 25, list: [['driftjack', 2], ['tussle', 3]], from: 'right', hp: 1.05, attack: 1.38 }, { x: 51, w: 27, list: [['driftjack', 3], ['tussle', 3]], from: 'both', hp: 1.05, attack: 1.38 }] }, where('driftgrass', 'silver', DAY)),
    Object.assign({ id: '21-5', name: 'The Flock Moves', level: 42, kind: 'normal', len: 98, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['isle21', 'wet21'], goal: 'Run across nine isles before the last one is squeezed shut.', starTexts: ['Reach the last isle', 'Nobody falls', 'Arrive with four isles to spare'],
      groups: [{ x: 26, w: 25, list: [['mizzle', 3]], from: 'right', hp: 1.0, attack: 1.36 }, { x: 62, w: 27, list: [['mizzle', 2], ['driftjack', 2]], from: 'right', hp: 0.95, attack: 1.36 }] }, where('isleline', 'wind', DAY)),
    Object.assign({ id: '21-6', name: 'As Big as People Say', level: 42, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['bush21', 'rustle21'], goal: 'Find out what the Big Rustle really is.', starTexts: ['Find the Big Rustle', 'Nobody falls', 'Cut at least eight bushes'],
      groups: [{ x: 14, w: 25, list: [['tussle', 6]], from: 'right', hp: 1.12, attack: 1.42 }, { x: 42, w: 27, first: 4.2, list: [['big_rustle', 1]], hp: 1.15, attack: 1.12 }] }, where('rustlehollow', 'dusk', EVE)),
    Object.assign({ id: '21-7', name: 'Three Signposts', level: 42, kind: 'normal', len: 72, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['post21', 'gust21'], goal: 'Turn three signposts to the empty gap in the flock.', starTexts: ['Clear the stage', 'Nobody falls', 'Turn all signs while enemies are left'],
      groups: [{ x: 17, w: 25, list: [['shoo', 3], ['mizzle', 2]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 51, w: 27, list: [['driftjack', 3], ['shoo', 2]], from: 'both', hp: 1.08, attack: 1.38 }] }, where('countplace', 'evening', EVE)),
    Object.assign({ id: '21-8', name: 'Hold the Chalk Still', level: 43, kind: 'normal', len: 44, pieces: [0, 1, 2], team: 4, teach: ['nell21', 'press21'], goal: 'Protect Nell for sixty seconds while she draws.', starTexts: ['The map is ready', 'Nobody falls', 'No rain falls on the map'],
      groups: [{ x: 24, w: 27, first: 2.4, list: [['tussle', 4]], from: 'both', hp: 0.95, attack: 1.3 }] }, where('chalkraft', 'cloud', DAY)),
    Object.assign({ id: '21-9', falls: 3, name: 'The Evening Count', level: 43, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['empty21', 'count21', 'isle21b'], goal: 'Keep the Drover busy until noon.', starTexts: ['Bring the Drover to rest', 'At most three falls', 'Show him the gap three times'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['drover', 1]], hp: 1.2, attack: 1.2 }] }, where('flockheart', 'storm', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter21()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter21 = chapter21;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
