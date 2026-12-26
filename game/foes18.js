/* Horizons: the enemies of chapter 18 "The Long Shift" (the forge halls of the Chainworks, a shift of five days). Same format as foes17.js. Loaded after it. The voting mitten and the field kitchen come back from chapter 16, the gauge with the painted smile from chapter 17.
 *   HZFOES18 = { mobs:{id:def}, mini:{'18-3':def,'18-6':def}, boss:{'18':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules18.js uses it. The special behaviour (the brick that gets hotter, the guest in the oven, the rivet that flies back, the whistle of the clock, the twelve bars, the envelope, the anvils) is in rules18.js.
 * look: '~' = the simple drawing or a borrowed figure of things18.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* a hot brick in a flannel bag. The beds are empty, so it went out to look for the feet */
  bedbrick: { id: 'bedbrick', name: 'Bedbrick', kind: 'normal', r: 0.42, hp: 0.82, attack: 0.95, defence: 0.85, speed: 2.9, far: 0, material: 'cloth', attacks: [
    at('Toe Toast', 0.9, 'arc', 1.8, 'turn', { ang: 100 * D }), at('Nice and Warm', 1.3, 'circle', 2, 'walk', { effect: 'burn' })] },
  /* a stove on four legs. Whoever shivers must come inside */
  hobmother: { id: 'hobmother', name: 'Hobmother', kind: 'normal', r: 0.92, hp: 1.75, attack: 1.1, defence: 1.2, speed: 1.4, far: 0, material: 'iron', attacks: [
    at('You Are Freezing', 1.4, 'cone', 3.4, 'walk', { ang: 70 * D, effect: 'burn' }), at('Out of My Kitchen', 1.2, 'arc', 2.4, 'turn', { ang: 110 * D })] },
  /* tongs on two long legs. The partner who caught the rivets went home sick, so now they throw to you */
  tosstong: { id: 'tosstong', name: 'Tosstong', kind: 'normal', r: 0.5, hp: 0.72, attack: 1.0, defence: 0.7, speed: 2.6, far: 4.8, material: 'iron', attacks: [
    at('Heads Up', 1.0, 'line', 7, 'turn', { effect: 'burn' }), at('Pick Up the Pieces', 0.8, 'arc', 1.9, 'walk', { ang: 120 * D })] },
  /* a time clock without hands. It can only say when a day begins */
  clockstamp: { id: 'clockstamp', name: 'Clockstamp', kind: 'normal', r: 0.8, hp: 1.9, attack: 1.2, defence: 1.1, speed: 1.2, far: 0, material: 'wood', attacks: [
    at('Clocked In', 1.45, 'circle', 2.4, 'turn', { effect: 'slow' }), at('Late Again', 1.05, 'ring', 4, 'walk', { effect: 'weak' })] }
};
const mini = {
  /* black iron that nobody broke apart. She keeps her twelve bars so close that none of them has become anything */
  '18-3': { id: 'sow_of_bed_four', name: 'The Sow of Bed Four', kind: 'mini', r: 1.15, hp: 1.05, attack: 1.0, defence: 1.05, speed: 1.6, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Hands Off', 1.25, 'arc', 3.5, 'turn', { ang: 140 * D }),
    at('Hot Channel', 1.5, 'line', 9, 'walk', { phases: [9], effect: 'burn' }),
    at('Lie Down Now', 1.7, 'circle', 3, 'walk', { phases: [9] }),
    at('Hot Sand', 0.8, 'cone', 4.4, 'turn', { ang: 80 * D, effect: 'weak' })] },
  /* a safe with the wages of one week. All must sign, and one name was missing for thirty years */
  '18-6': { id: 'back_pay', name: 'Back Pay', kind: 'mini', r: 0.95, hp: 1.0, attack: 1.0, defence: 1.05, speed: 2.4, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Closed for Lunch', 1.3, 'arc', 2.8, 'turn', { ang: 120 * D, effect: 'stun' }),
    at('Small Change', 0.9, 'cone', 5, 'turn', { ang: 60 * D }),
    at('Interest', 1.5, 'circle', 2.6, 'walk', { phases: [9] }),
    at('That Is Not Yours', 1.5, 'line', 9, 'walk', { phases: [9], effect: 'cracked' })] }
};
const boss = {
  /* a forge on two legs. It holds the great whistle shut in its fist, because after the whistle everybody goes home */
  '18': { id: 'overtime', name: 'Overtime', kind: 'boss', r: 1.5, hp: 1.0, attack: 1.0, defence: 1.0, speed: 0, far: 0, side: 'walk', material: 'iron', attacks: [
    at('Next Piece', 1.5, 'circle', 26, 'turn', { phases: [9] }),
    at('Hold This', 1.4, 'line', 9, 'walk', { phases: [9] }),
    at('Good Work, Everybody', 1.0, 'cone', 26, 'turn', { phases: [9], ang: 80 * D, effect: 'burn' }),
    at('No Chairs', 1.4, 'circle', 2.2, 'walk', { phases: [9], effect: 'burn' }),
    at('Left, Right, Left', 0.95, 'arc', 26, 'turn', { phases: [9], ang: 140 * D }),
    at('Hold the Whistle', 1.05, 'ring', 26, 'turn', { phases: [9], effect: 'weak' })] }
};
const look = { bedbrick: '~bedbrick', hobmother: '~hobmother', tosstong: '~tosstong', clockstamp: '~clockstamp', sow_of_bed_four: '~sow_of_bed_four', back_pay: '~back_pay', overtime: '~overtime' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['18'] = boss['18']; }
root.HZFOES18 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
