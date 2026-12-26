/* Horizons: the nine stages of chapter 16 "The Cold Road": the walk to Quench, the town that Otta left thirty years ago. Same format as stages15.js, loaded after it and after foes16.js. It adds 16-1 to 16-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages15.js') : root.HZSTAGES, F = node ? require('./foes16.js') : root.HZFOES16;
const ALL = Object.assign({}, F.mobs, { still_nine: F.mini['16-3'], cold_shoulder: F.mini['16-6'], faithful_plough: F.boss['16'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter16() {
  const L = [
    Object.assign({ id: '16-1', name: 'Nobody\'s Footprints', level: 31, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['steps16', 'boots16'], goal: 'Get down the slope and reach the road.', starTexts: ['Clear the stage', 'Nobody falls', 'Never walk back over the team\'s own steps'],
      groups: [{ x: 21, w: 25, list: [['followfoot', 3]], from: 'right', hp: 1.2, attack: 1.55 }, { x: 47, w: 27, list: [['followfoot', 3]], second: [['followfoot', 3]], from: 'both', hp: 1.2, attack: 1.55 }] }, where('whiteslope', 'morning', DAY)),
    Object.assign({ id: '16-2', name: 'Hands in the Snow', level: 31, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['log16', 'vote16'], goal: 'Bring six dry logs to the stove before the lamp goes out.', starTexts: ['Light the stove', 'Nobody falls', 'Leave an even number of mittens twice'],
      groups: [{ x: 18, w: 25, list: [['committen', 5]], from: 'right', hp: 1.25, attack: 1.55 }, { x: 47, w: 27, list: [['committen', 5]], second: [['committen', 2], ['followfoot', 1]], from: 'both', hp: 1.25, attack: 1.55 }] }, where('gloveshed', 'lamp', EVE)),
    Object.assign({ id: '16-3', name: 'Quench, Nine Miles', level: 31, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['seat16', 'pole16'], goal: 'Stop the milestone that walks away from you.', starTexts: ['Beat Still Nine', 'Nobody falls', 'Break two marker poles with its own charge'],
      groups: [{ x: 15, list: [['followfoot', 3]], second: [['followfoot', 1]], from: 'right', hp: 1.2, attack: 1.55 }, { x: 43, w: 27, first: 4.2, list: [['still_nine', 1]], hp: 1.3, attack: 1.1 }] }, where('whiteslope', 'evening', EVE)),
    Object.assign({ id: '16-4', name: 'Left, Right, Left', level: 32, kind: 'normal', len: 92, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['ice16', 'ear16'], goal: 'Bring Sergeant Fenna and her patrol to the stone hut.', starTexts: ['Bring them to the hut', 'Nobody falls', 'No icicle hits the patrol'],
      groups: [{ x: 32, w: 25, list: [['eavesdrop', 2], ['followfoot', 1]], from: 'right', hp: 1.15, attack: 1.5 }, { x: 67, w: 25, list: [['eavesdrop', 2], ['committen', 3]], second: [['eavesdrop', 1]], from: 'right', hp: 1.15, attack: 1.5 }] }, where('icewall', 'day', DAY)),
    Object.assign({ id: '16-5', name: 'Soup for Six', level: 32, kind: 'normal', len: 50, pieces: [2, 1, 0, 3], team: 4, teach: ['pot16', 'bowl16'], goal: 'Protect the pot for ninety seconds, until the soup is ready.', starTexts: ['Keep the pot on the fire', 'Nobody falls', 'The pot loses less than one third'],
      groups: [{ x: 25, w: 27, list: [['brimful', 1], ['followfoot', 2]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('icewall', 'night', NIGHT)),
    Object.assign({ id: '16-6', name: 'Pushed Aside', level: 32, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['back16', 'look16'], goal: 'Get past the snow bank that blocks the road.', starTexts: ['Beat the Cold Shoulder', 'Nobody falls', 'Hit it three times when it looks round'],
      groups: [{ x: 15, list: [['committen', 3]], second: [['committen', 2]], from: 'right', hp: 1.25, attack: 1.55 }, { x: 43, w: 25, first: 4.2, list: [['cold_shoulder', 1]], hp: 1.15, attack: 1.1 }] }, where('snowwalls', 'day', DAY)),
    Object.assign({ id: '16-7', name: 'Whisper Pass', level: 32, kind: 'normal', len: 84, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['whisper16', 'stripe16'], goal: 'Cross the pass before the snow wakes up.', starTexts: ['Cross the pass', 'Nobody falls', 'The noise bar is never full'],
      groups: [{ x: 30, w: 25, list: [['eavesdrop', 2], ['followfoot', 1]], from: 'right', hp: 1.05, attack: 1.5 }, { x: 62, w: 25, list: [['eavesdrop', 2], ['followfoot', 2]], second: [['eavesdrop', 1]], from: 'both', hp: 1.05, attack: 1.5 }] }, where('snowwalls', 'blue', NIGHT)),
    Object.assign({ id: '16-8', name: 'Make Way', level: 33, kind: 'normal', len: 96, pieces: [0, 1, 2, 3, 2, 1, 0], team: 4, teach: ['niche16'], goal: 'Get through the tunnel. The Plough does not look down.', starTexts: ['Reach the end', 'Nobody falls', 'The Plough pushes away four enemies for you'],
      groups: [{ x: 34, w: 25, list: [['followfoot', 2], ['committen', 3]], from: 'right', hp: 1.15, attack: 1.5 }, { x: 72, w: 25, list: [['brimful', 1], ['committen', 3]], second: [['followfoot', 2]], from: 'both', hp: 1.15, attack: 1.5 }] }, where('lamptunnel', 'lamps', NIGHT)),
    Object.assign({ id: '16-9', falls: 3, name: 'Road Open', level: 33, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['road16', 'take16', 'chock16'], goal: 'Stop the Faithful Plough.', starTexts: ['Beat the Faithful Plough', 'At most three falls', 'Chock all four wheels twice'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['faithful_plough', 1]], hp: 1.0, attack: 1.4 }] }, where('quenchgate', 'snow', EVE))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter16()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter16 = chapter16;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
