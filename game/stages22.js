/* Horizons: the nine stages of chapter 22 "The Old Helm": the green ruin where the first builders learned to steer. Same format as stages21.js, loaded after it and after foes22.js. It adds 22-1 to 22-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages21.js') : root.HZSTAGES, F = node ? require('./foes22.js') : root.HZFOES22, F1 = node ? require('./foes21.js') : root.HZFOES21;
const ALL = Object.assign({}, { hushmoss: F.mobs.hushmoss, northling: F.mobs.northling, hardaport: F.mobs.hardaport, tussle: F1.mobs.tussle, shoo: F1.mobs.shoo, driftjack: F1.mobs.driftjack, mizzle: F1.mobs.mizzle, old_contrary: F.mini['22-3'], first_passenger: F.mini['22-6'], first_mate: F.boss['22'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter22() {
  const L = [
    Object.assign({ id: '22-1', name: 'The Green Door', level: 43, kind: 'normal', len: 64, pieces: [0, 1, 2, 3], team: 4, teach: ['moss22', 'stone22'], goal: 'Clean three steering stones, and the green door opens.', starTexts: ['Open the green door', 'Nobody falls', 'Clean all stones while enemies are left'],
      groups: [{ x: 17, w: 25, list: [['hushmoss', 3]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 48, w: 27, list: [['hushmoss', 2], ['tussle', 4]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('greenstair', 'moss', DAY)),
    Object.assign({ id: '22-2', name: 'The Chart Room', level: 43, kind: 'normal', len: 48, pieces: [0, 1, 2], team: 4, teach: ['needle22', 'north22'], goal: 'Beat every enemy on the compass floor.', starTexts: ['Clear the stage', 'Nobody falls', 'The needle hits the team at most twice'],
      groups: [{ x: 24, w: 31, first: 3, list: [['northling', 3]], from: 'right', hp: 1.12, attack: 1.4 }] }, where('chartroom', 'lamps', EVE)),
    Object.assign({ id: '22-3', name: 'Old Contrary', level: 43, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['corner22', 'glass22'], goal: 'Beat the compass that was right once.', starTexts: ['Beat Old Contrary', 'Nobody falls', 'Stand in the safe corner three times'],
      groups: [{ x: 14, w: 25, list: [['northling', 4]], from: 'right', hp: 1.1, attack: 1.4 }, { x: 42, w: 27, first: 4.2, list: [['old_contrary', 1]], hp: 1.15, attack: 1.12 }] }, where('drawerroom', 'dust', EVE)),
    Object.assign({ id: '22-4', name: 'Steering Lesson', level: 44, kind: 'normal', len: 46, pieces: [0, 1, 2], team: 4, teach: ['wheel22', 'port22'], goal: 'Roll the stone ball into the hollow at the end of the deck.', starTexts: ['The ball lies in the hollow', 'Nobody falls', 'Roll the ball over three enemies'],
      groups: [{ x: 23, w: 38, first: 2.6, list: [['hardaport', 1], ['tussle', 3]], from: 'right', hp: 1.05, attack: 1.36 }] }, where('schooldeck', 'day', DAY)),
    Object.assign({ id: '22-5', name: 'The Long Gear', level: 44, kind: 'normal', len: 98, pieces: [0, 1, 2, 3, 0, 1, 2], team: 4, teach: ['gear22', 'back22'], goal: 'Reach the far hatch before the great gear does.', starTexts: ['Reach the hatch', 'Nobody falls', 'The gear stops twice'],
      groups: [{ x: 28, w: 25, list: [['driftjack', 3], ['northling', 2]], from: 'both', hp: 0.95, attack: 1.36 }, { x: 64, w: 27, list: [['driftjack', 3], ['tussle', 3]], from: 'both', hp: 0.95, attack: 1.36 }] }, where('longgear', 'lamps', NIGHT)),
    Object.assign({ id: '22-6', name: 'Are We There Yet', level: 44, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['spot22', 'coat22'], goal: 'Answer the oldest question of all journeys.', starTexts: ['Give the First Passenger an answer', 'Nobody falls', 'Answer him twice'],
      groups: [{ x: 14, w: 25, list: [['hushmoss', 3], ['tussle', 2]], from: 'right', hp: 1.08, attack: 1.4 }, { x: 42, w: 27, first: 4.2, list: [['first_passenger', 1]], hp: 1.08, attack: 0.92 }] }, where('waitingroom', 'green', DAY)),
    Object.assign({ id: '22-7', name: 'The Toast That Never Came', level: 44, kind: 'normal', len: 72, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['cup22', 'table22'], goal: 'Carry five cups of rain to the long table.', starTexts: ['Drink the toast to spring', 'Nobody falls', 'At most three cups are spilled'],
      groups: [{ x: 17, w: 25, list: [['hushmoss', 1], ['driftjack', 2], ['northling', 2]], from: 'right', hp: 1.05, attack: 1.38 }, { x: 51, w: 27, list: [['hardaport', 1], ['hushmoss', 1], ['mizzle', 2]], from: 'right', hp: 1.05, attack: 1.38 }] }, where('springtable', 'rain', DAY)),
    Object.assign({ id: '22-8', name: 'Keep Her Steady', level: 45, kind: 'normal', len: 44, pieces: [0, 1, 2], team: 4, teach: ['isa22', 'call22'], goal: 'Protect Isaura for seventy seconds while she wakes the steering.', starTexts: ['The old steering is awake', 'Nobody falls', 'Isaura is hit at most once'],
      groups: [{ x: 22, w: 31, first: 2.4, list: [['driftjack', 2], ['northling', 1]], from: 'both', hp: 0.95, attack: 1.3 }] }, where('oldbridge', 'cloud', DAY)),
    Object.assign({ id: '22-9', falls: 3, name: 'The Wheel Is Warm', level: 45, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['orders22', 'log22', 'post22'], goal: 'Relieve the First Mate.', starTexts: ['Relieve the First Mate', 'At most three falls', 'The wheel post never goes cold'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['first_mate', 1]], hp: 1.2, attack: 1.2 }] }, where('helmtop', 'gold', EVE))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter22()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter22 = chapter22;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
