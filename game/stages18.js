/* Horizons: the nine stages of chapter 18 "The Long Shift": the forge halls of the Chainworks, a shift of five days. Same format as stages17.js, loaded after it and after foes18.js. It adds 18-1 to 18-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages17.js') : root.HZSTAGES, F = node ? require('./foes18.js') : root.HZFOES18, F16 = node ? require('./foes16.js') : root.HZFOES16, F17 = node ? require('./foes17.js') : root.HZFOES17;
const ALL = Object.assign({}, F.mobs, { committen: F16.mobs.committen, brimful: F16.mobs.brimful, fibgauge: F17.mobs.fibgauge, sow_of_bed_four: F.mini['18-3'], back_pay: F.mini['18-6'], overtime: F.boss['18'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
/* the first painted place that is there. The last one of the list is always there */
const where = (want, look, ...old) => { const p = pics(); if (p[want]) return { place: want, look, want }; const o = old.find(q => p[q[0]]) || old[old.length - 1]; return { place: o[0], look: o[1], want }; };
const DAY = ['quay', 'day'], EVE = ['quay', 'evening'], NIGHT = ['quay', 'night'];
function chapter18() {
  const L = [
    Object.assign({ id: '18-1', name: 'Forty Empty Beds', level: 35, kind: 'normal', len: 66, pieces: [0, 1, 2, 3, 0], team: 4, teach: ['brick18', 'bed18'], goal: 'Bring the hot bricks back to bed.', starTexts: ['Clear the hall', 'Nobody falls', 'Warm six beds'],
      groups: [{ x: 16, w: 25, list: [['bedbrick', 4]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 48, w: 27, list: [['bedbrick', 4]], second: [['bedbrick', 4]], from: 'both', hp: 1.2, attack: 1.5 }] }, where('sleephall', 'night', NIGHT)),
    Object.assign({ id: '18-2', name: 'Shut That Door', level: 35, kind: 'normal', len: 78, pieces: [0, 1, 2, 3, 1], team: 4, teach: ['oven18', 'snow18'], goal: 'Break the three locks on the workers\' gate.', starTexts: ['Open the gate', 'Nobody falls', 'No guest leaves an oven warm'],
      groups: [{ x: 18, w: 25, list: [['hobmother', 1], ['bedbrick', 3]], from: 'right', hp: 1.1, attack: 1.42 }, { x: 48, w: 27, list: [['hobmother', 2], ['bedbrick', 3]], from: 'both', hp: 1.05, attack: 1.4 }] }, where('doorway', 'snow', DAY)),
    Object.assign({ id: '18-3', name: 'The Sow of Bed Four', level: 35, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['bar18', 'mould18'], goal: 'Free the twelve iron bars from the Sow.', starTexts: ['Beat the Sow of Bed Four', 'Nobody falls', 'Break off all twelve bars'],
      groups: [{ x: 14, w: 25, list: [['bedbrick', 4]], from: 'right', hp: 1.2, attack: 1.5 }, { x: 42, w: 27, first: 4.2, list: [['sow_of_bed_four', 1]], hp: 1.2, attack: 1.12 }] }, where('casthall', 'sand', EVE)),
    Object.assign({ id: '18-4', name: 'Catch', level: 36, kind: 'normal', len: 62, pieces: [0, 1, 2, 3], team: 4, teach: ['toss18', 'stove18'], goal: 'Light three stoves with hot rivets, so that the bridge can move.', starTexts: ['Move the bridge', 'Nobody falls', 'Light two stoves in one wave'],
      groups: [{ x: 14, w: 25, list: [['tosstong', 2], ['bedbrick', 2]], from: 'right', hp: 1.0, attack: 1.25 }, { x: 44, w: 27, list: [['tosstong', 3]], from: 'both', hp: 0.95, attack: 1.2 }] }, where('rivets', 'high', DAY)),
    Object.assign({ id: '18-5', name: 'Still Monday', level: 36, kind: 'normal', len: 88, pieces: [0, 1, 2, 3, 0, 1], team: 4, teach: ['stamp18', 'ida18'], goal: 'Bring Ida to the great clock, so that she can set it right.', starTexts: ['Set the great clock right', 'Nobody falls', 'No whistle blows'],
      groups: [{ x: 21, w: 25, list: [['clockstamp', 1], ['bedbrick', 3]], from: 'right', hp: 1.1, attack: 1.42 }, { x: 56, w: 27, list: [['clockstamp', 1], ['tosstong', 3]], from: 'both', hp: 1.1, attack: 1.42 }] }, where('timehall', 'dust', EVE)),
    Object.assign({ id: '18-6', name: 'All Must Sign', level: 36, kind: 'mini', len: 58, pieces: [2, 3, 0, 1], team: 4, teach: ['pay18', 'counter18'], goal: 'Make the safe pay out.', starTexts: ['Beat Back Pay', 'Nobody falls', 'Hold on to one envelope until the end'],
      groups: [{ x: 14, w: 25, list: [['clockstamp', 1], ['committen', 3]], from: 'right', hp: 1.15, attack: 1.45 }, { x: 42, w: 27, first: 4.2, list: [['back_pay', 1]], hp: 1.25, attack: 1.12 }] }, where('timehall', 'pay', NIGHT)),
    Object.assign({ id: '18-7', name: 'Sit Down', level: 36, kind: 'normal', len: 62, pieces: [2, 3, 0, 1], team: 4, teach: ['bowl18', 'press18'], goal: 'Protect the twelve who sat down, until all have eaten.', starTexts: ['All twelve have eaten', 'Nobody falls', 'Nobody spills a bowl'],
      groups: [{ x: 14, w: 25, list: [['brimful', 1], ['bedbrick', 3]], from: 'right', hp: 1.0, attack: 1.25 }, { x: 44, w: 27, list: [['bedbrick', 2]], from: 'both', hp: 0.9, attack: 1.2 }] }, where('casthall', 'chains', DAY)),
    Object.assign({ id: '18-8', name: 'Down Tools', level: 37, kind: 'normal', len: 66, pieces: [3, 2, 1, 0, 3], team: 4, teach: ['belt18', 'hatch18'], goal: 'Beat the last machines that keep the belts running.', starTexts: ['Stop the belts', 'Nobody falls', 'Send two Hobmothers out into the snow'],
      groups: [{ x: 17, w: 25, list: [['clockstamp', 1], ['hobmother', 1], ['bedbrick', 2]], from: 'right', hp: 1.15, attack: 1.45 }, { x: 49, w: 27, list: [['hobmother', 2], ['clockstamp', 1], ['fibgauge', 1]], from: 'both', hp: 1.15, attack: 1.45 }] }, where('rivets', 'belts', EVE)),
    Object.assign({ id: '18-9', falls: 3, name: 'Overtime', level: 37, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['anvil18', 'door18', 'glow18'], goal: 'End the shift.', starTexts: ['End the shift', 'At most three falls', 'All twelve anvils go quiet'],
      groups: [{ x: 25, w: 27, first: 3.6, list: [['overtime', 1]], hp: 0.95, attack: 1.27 }] }, where('mainforge', 'one lamp', NIGHT))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter18()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter18 = chapter18;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
