/* Horizons: the nine stages of chapter 11 "Town of Sails", the start of world 3: Tarpaulin, sixty wrecks that are tied together, with a roof of canvas over everything. Same format as stages10.js, loaded after it and after foes11.js. It adds 11-1 to 11-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages10.js') : root.HZSTAGES, F = node ? require('./foes11.js') : root.HZFOES11;
const ALL = Object.assign({}, F.mobs, { old_gangway: F.mini['11-3'], spare: F.mini['11-6'], mainsail: F.boss['11'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const AIR = ['yard', 'evening'], TOWN = ['terraces', 'evening'], DAY = ['quay', 'day'], DARK = ['cellar', 'lamps'];
function chapter11() {
  const L = [
    Object.assign({ id: '11-1', name: 'You Are on Our Roof', level: 21, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['canvas11'], goal: 'Clear the roof. Each skill that hits makes a wave in the canvas.', starTexts: ['Clear the stage', 'Nobody falls', 'Lift 5 lufflings with one wave'],
      groups: [{ x: 18, w: 24, list: [['luffling', 5]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 45, w: 26, list: [['luffling', 7]], second: [['luffling', 6]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('canvasroof', 'day', AIR, DAY)),
    Object.assign({ id: '11-2', name: 'The Weight of a Vote', level: 21, kind: 'normal', len: 50, pieces: [0, 1, 2, 3], team: 4, teach: ['tilt11', 'hull11'], goal: 'Keep the beam level for 60 seconds, until the town has voted.', starTexts: ['Hold out until the vote', 'Nobody falls', 'Slide 2 keelovers off the beam'],
      groups: [{ x: 25, w: 26, list: [['keelover', 1], ['luffling', 3]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('tiltmarket', 'day', TOWN, DAY)),
    Object.assign({ id: '11-3', name: 'Shoes, Please', level: 21, kind: 'mini', len: 58, pieces: [0, 1, 2, 3], team: 4, teach: ['plank11'], goal: 'Get past the plank that decides who may come in.', starTexts: ['Beat Old Gangway', 'Nobody falls', 'Slide off the plank no more than once'],
      groups: [{ x: 15, list: [['luffling', 5]], second: [['luffling', 3], ['keelover', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 23, first: 4.2, list: [['old_gangway', 1]], hp: 1.1, attack: 1.1 }] }, where('gangway', 'evening', AIR)),
    Object.assign({ id: '11-4', name: 'Lamp Lane', level: 22, kind: 'normal', len: 84, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['light11', 'shutter11'], goal: 'Close 3 lamp shutters, so that the lane is dark enough to pass.', starTexts: ['Close 3 shutters', 'Nobody falls', 'Leave the lamp in the last window alone'],
      groups: [{ x: 18, w: 23, list: [['sternlamp', 1], ['luffling', 4]], second: [['luffling', 3], ['keelover', 1]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 45, w: 23, list: [['sternlamp', 1], ['keelover', 1], ['luffling', 2]], second: [['dampling', 2]], from: 'both', hp: 1.25, attack: 1.8 }, { x: 69, w: 22, list: [['sternlamp', 2], ['keelover', 1]], second: [['luffling', 4]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('lamplane', 'night', TOWN, DARK)),
    Object.assign({ id: '11-5', name: "Esko's Tray", level: 22, kind: 'normal', len: 50, pieces: [2, 3, 0, 1], team: 4, teach: ['cups11'], goal: 'Catch 8 tin cups before they roll off the deck.', starTexts: ['Catch 8 cups', 'Nobody falls', 'Lose no more than 2 cups'],
      groups: [{ x: 25, w: 27, list: [['dampling', 2], ['luffling', 2]], from: 'both', hp: 1.2, attack: 1.7 }] }, where('lamplane', 'day', TOWN, DAY)),
    Object.assign({ id: '11-6', name: 'The Sixty-First Ship', level: 22, kind: 'mini', len: 60, pieces: [1, 0, 2, 3], team: 4, teach: ['rescue11'], goal: 'Stop the lifeboat that rescues people who are not in danger.', starTexts: ['Beat Spare', 'Nobody falls', 'Get rescued no more than once'],
      groups: [{ x: 15, list: [['dampling', 2], ['luffling', 3]], second: [['keelover', 1], ['luffling', 3]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 25, first: 4.2, list: [['spare', 1]], hp: 1.15, attack: 1.1 }] }, where('gangway', 'night', AIR)),
    Object.assign({ id: '11-7', name: 'Agda Goes to Work', level: 22, kind: 'normal', len: 104, pieces: [2, 3, 0, 1, 2, 3, 0], team: 4, teach: ['agda11'], goal: 'Walk with Agda, who is 81, to the corner of the sail.', starTexts: ['Agda is at the corner', 'Nobody falls', 'Agda never has to say "Well?"'],
      groups: [{ x: 26, w: 23, list: [['luffling', 3], ['keelover', 1]], second: [['luffling', 3]], from: 'right', hp: 1.2, attack: 1.75 }, { x: 54, w: 23, list: [['dampling', 2], ['sternlamp', 1]], second: [['luffling', 3], ['dampling', 1]], from: 'right', hp: 1.2, attack: 1.75 }, { x: 82, w: 23, list: [['luffling', 4], ['dampling', 1]], second: [['keelover', 1], ['sternlamp', 1]], from: 'right', hp: 1.2, attack: 1.75 }] }, where('canvasroof', 'evening', AIR, DAY)),
    Object.assign({ id: '11-8', name: 'Twelve Too Few', level: 23, kind: 'normal', len: 54, pieces: [0, 1, 2, 3], team: 4, teach: ['folds11'], goal: 'Open 6 folds of the sail and let twelve people out.', starTexts: ['Open 6 folds', 'Nobody falls', 'Open every fold in one breath'],
      groups: [{ x: 26, w: 29, list: [['luffling', 3], ['sternlamp', 1]], from: 'both', hp: 1.25, attack: 1.65 }] }, where('sailfold', 'day', AIR, DARK)),
    Object.assign({ id: '11-9', falls: 3, name: 'The Mainsail', level: 23, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['gust11', 'seam11', 'wave11'], goal: 'Calm the sail that wants to catch everybody.', starTexts: ['Calm the Mainsail', 'At most three falls', 'Stand firm in 4 gusts'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['mainsail', 1]], hp: 1.05, attack: 1.58 }] }, where('maindeck', 'evening', AIR, DARK))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter11()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter11 = chapter11;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
