/* Horizons: the nine stages of chapter 6 "A Form for Everything" (CH6.md), the first of world 2. Same format as stages5.js, loaded after it and after foes6.js. It adds 6-1 to 6-9 to HZSTAGES.all(). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, S = node ? require('./stages5.js') : root.HZSTAGES, F = node ? require('./foes6.js') : root.HZFOES6;
const ALL = Object.assign({}, F.mobs, { window_nine: F.mini['6-3'], forty_first_step: F.mini['6-6'], the_queue: F.boss['6'] });
const pics = () => root.HZ_ART && root.HZ_ART.places || {};
const where = (want, look, old, oldLook) => pics()[want] ? { place: want, look, want } : { place: old, look: oldLook, want };
function chapter6() {
  const L = [
    Object.assign({ id: '6-1', name: 'Please Wait Here', level: 11, kind: 'normal', len: 78, pieces: [0, 1, 2, 3, 4], team: 4, teach: ['wait6', 'no6'], goal: 'Beat the Nayblocks that stamp everybody who crosses the painted line.', starTexts: ['Clear the stage', 'Nobody falls', 'The team walks over fewer than 4 stamps'],
      groups: [{ x: 16, list: [['nayblock', 3]], second: [['nayblock', 2]], from: 'right', hp: 1.3, attack: 1.7 }, { x: 42, list: [['nayblock', 3], ['triplicate', 1]], second: [['nayblock', 2]], from: 'both', hp: 1.3, attack: 1.75 }, { x: 67, list: [['nayblock', 4]], second: [['nayblock', 2], ['triplicate', 1]], from: 'both', hp: 1.3, attack: 1.8 }] }, where('hall', 'day', 'steps', null)),
    Object.assign({ id: '6-2', name: 'White, Pink, Yellow', level: 11, kind: 'normal', len: 58, pieces: [1, 0, 2, 3], team: 4, teach: ['copies'], goal: 'Gather one white, one pink and one yellow sheet of Brisa\u2019s form.', starTexts: ['Gather the three sheets', 'Nobody falls', 'Finish before the press has printed twice'],
      groups: [{ x: 16, list: [['triplicate', 1], ['nayblock', 2]], second: [['triplicate', 1], ['nayblock', 2]], from: 'right', hp: 1.35, attack: 1.8 }, { x: 44, w: 24, list: [['triplicate', 1], ['nayblock', 2]], from: 'both', hp: 1.9, attack: 2 }] }, where('copyroom', 'lamp', 'mill', null)),
    Object.assign({ id: '6-3', name: 'Back in Five Minutes', level: 11, kind: 'mini', len: 58, pieces: [3, 2, 4, 1], team: 4, teach: ['shutter'], goal: 'Get window nine to open and stay open.', starTexts: ['Beat Window Nine', 'Nobody falls', 'Use 3 skills while the shutter is open'],
      groups: [{ x: 15, list: [['nayblock', 3], ['triplicate', 1]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 43, w: 22, first: 4.8, list: [['window_nine', 1]], hp: 1.55, attack: 1.6 }] }, where('hall', 'evening', 'steps', null)),
    Object.assign({ id: '6-4', name: 'Cut Here', level: 12, kind: 'normal', len: 72, pieces: [2, 3, 1, 4, 0], team: 4, teach: ['tape6'], goal: 'Cut the 6 red ribbons that hold the permit doors shut.', starTexts: ['Cut 6 ribbons', 'Nobody falls', 'Nobody is caught by a Red Tape'],
      groups: [{ x: 18, w: 24, list: [['red_tape', 2], ['nayblock', 1]], second: [['nayblock', 2]], from: 'both', hp: 1.3, attack: 1.8 }, { x: 53, w: 24, list: [['red_tape', 2], ['nayblock', 2]], second: [['red_tape', 1], ['triplicate', 1]], from: 'both', hp: 1.35, attack: 1.9 }] }, where('copyroom', 'corridor', 'mill', null)),
    Object.assign({ id: '6-5', name: 'The Ink Cellar', level: 12, kind: 'normal', len: 48, pieces: [0, 1, 2], team: 4, teach: ['posy'], goal: 'Protect Posy while she closes the five ink taps.', starTexts: ['All five taps are closed', 'Nobody falls', 'Posy keeps more than half her health'],
      groups: [{ x: 24, w: 26, list: [['wellspit', 2], ['nayblock', 2]], from: 'both', hp: 1.25, attack: 1.8 }] }, where('inkcellar', 'violet', 'cistern', null)),
    Object.assign({ id: '6-6', name: 'One Step More', level: 12, kind: 'mini', len: 58, pieces: [1, 0, 2, 3], team: 4, teach: ['step6'], goal: 'Find the step that makes the whole town stumble, and beat it.', starTexts: ['Beat the Forty-First Step', 'Nobody falls', 'Stumble no more than once'],
      groups: [{ x: 15, list: [['triplicate', 1], ['wellspit', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 43, w: 22, first: 4.8, list: [['forty_first_step', 1]], hp: 1.8, attack: 1.7 }] }, where('stair', 'night', 'steps', null)),
    Object.assign({ id: '6-7', name: 'Paper Slide', level: 12, kind: 'normal', len: 90, pieces: [2, 0, 3, 1, 4, 0], team: 4, teach: ['slide6'], goal: 'Climb six landings before the old forms bury the stair.', starTexts: ['Reach the top', 'Nobody falls', 'No wave of paper touches the team'],
      groups: [{ x: 19, list: [['half_landing', 1], ['nayblock', 2]], from: 'right', hp: 1.25, attack: 1.8 }, { x: 47, list: [['half_landing', 1], ['triplicate', 1]], second: [['nayblock', 2]], from: 'right', hp: 1.3, attack: 1.85 }, { x: 77, list: [['half_landing', 1], ['wellspit', 1]], second: [['triplicate', 1], ['nayblock', 1]], from: 'both', hp: 1.3, attack: 1.9 }] }, where('stair', 'white', 'steps', null)),
    Object.assign({ id: '6-8', name: 'A Sandwich for a Coat', level: 13, kind: 'normal', len: 88, pieces: [0, 2, 1, 3, 4, 2], team: 4, teach: ['oona'], goal: 'Walk with Oona to the green coat. She brings it a sandwich every day.', starTexts: ['Oona reaches the green coat', 'Nobody falls', 'The sandwich is not squashed'],
      groups: [{ x: 23, list: [['red_tape', 1], ['nayblock', 2]], second: [['nayblock', 1], ['red_tape', 1]], from: 'right', hp: 1.3, attack: 1.9 }, { x: 52, list: [['half_landing', 1], ['wellspit', 1]], second: [['triplicate', 1], ['wellspit', 1]], from: 'both', hp: 1.3, attack: 1.95 }] }, where('landing', 'evening', 'ladle', null)),
    Object.assign({ id: '6-9', falls: 3, name: 'The Queue', level: 13, kind: 'boss', len: 50, bossGround: true, lostHelp: 0.3, pieces: null, team: 4, teach: ['queue6', 'inline'], goal: 'Get past forty coats that will not lose their place.', starTexts: ['Beat the Queue', 'At most three falls', 'Nobody pushes in'],
      groups: [{ x: 25, w: 27, first: 3.4, list: [['the_queue', 1]], hp: 1.4, attack: 2.45 }] }, where('landing', 'closing', 'ladle', null))];
  const out = {}; for (const s of L) { s.mobs = Object.assign({}, ALL); out[s.id] = s; } return out;
}
let made = null; const old = S.all, all = () => made || (made = Object.assign({}, old(), chapter6()));
S.all = all; Object.defineProperty(S, 'list', { get: all, configurable: true }); S.chapter6 = chapter6;
if (node) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
