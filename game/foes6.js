/* Horizons: the enemies of chapter 6 "A Form for Everything" (Inkstair, world 2). Same format as foes5.js. Loaded after foes5.js.
 *   HZFOES6 = { mobs:{id:def}, mini:{'6-3':def,'6-6':def}, boss:{'6':def}, look:{id:name of an atlas} }
 * Attacks: answer 'turn' = white star, 'walk' = red floor. phases [9] = only rules6.js uses it. The special behaviour (the word NO, copies, ink, ribbons, a stair that lies down, the shutter, the step without a shadow, forty coats) is in rules6.js.
 * look: '~' = the simple drawing or a borrowed figure of things6.js, until HZ_ART.atlas[id] has the real one */
(function (root) {
'use strict';
const D = Math.PI / 180, at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const mobs = {
  /* an office stamp on one short leg. It knows one word */
  nayblock: { id: 'nayblock', name: 'Nayblock', kind: 'normal', r: 0.5, hp: 0.95, attack: 1.0, defence: 0.85, speed: 2.8, far: 0, material: 'wood', attacks: [
    at('Refuse', 1.0, 'circle', 1.5, 'turn'), at('Refuse Again', 1.2, 'line', 3.2, 'turn', { effect: 'slow' })] },
  /* three paper people out of one form. The white one has the ideas, the other two repeat them */
  triplicate: { id: 'triplicate', name: 'Triplicate', kind: 'normal', r: 0.45, hp: 0.7, attack: 0.8, defence: 0.6, speed: 3.4, far: 0, material: 'cloth', attacks: [
    at('Paper Cut', 0.9, 'arc', 1.4, 'turn')] },
  triplicate_pink: { id: 'triplicate_pink', name: 'Pink Copy', kind: 'normal', r: 0.42, hp: 0.4, attack: 0.6, defence: 0.5, speed: 3.6, far: 0, material: 'cloth', attacks: [
    at('Paper Cut', 0.6, 'arc', 1.4, 'turn', { phases: [9] })] },
  triplicate_yellow: { id: 'triplicate_yellow', name: 'Yellow Copy', kind: 'normal', r: 0.42, hp: 0.4, attack: 0.6, defence: 0.5, speed: 3.3, far: 0, material: 'cloth', attacks: [
    at('Paper Cut', 0.6, 'arc', 1.4, 'turn', { phases: [9] })] },
  /* a glass inkwell on three thin legs. Ink for three shots, then it must drink */
  wellspit: { id: 'wellspit', name: 'Wellspit', kind: 'normal', r: 0.6, hp: 0.8, attack: 0.95, defence: 0.65, speed: 2.4, far: 3.6, material: 'iron', attacks: [
    at('Blot', 1.0, 'line', 7, 'turn', { shot: 'bright' }), at('Long Pour', 1.2, 'line', 6.5, 'walk', { effect: 'weak' })] },
  /* a reel of red ribbon with one round eye. It ties everything with a perfect bow */
  red_tape: { id: 'red_tape', name: 'Red Tape', kind: 'normal', r: 0.52, hp: 0.8, attack: 0.8, defence: 0.8, speed: 3.3, far: 0, material: 'cloth', attacks: [
    at('Bind', 0.8, 'line', 7.5, 'walk', { effect: 'slow' }), at('Bow', 0.8, 'arc', 1.7, 'turn', { effect: 'stun' })] },
  /* five stone steps that lead nowhere. After it falls it is a stair again for a moment */
  half_landing: { id: 'half_landing', name: 'Half Landing', kind: 'normal', r: 1.0, hp: 2.0, attack: 1.3, defence: 1.15, speed: 1.4, far: 0, material: 'stone', attacks: [
    at('Lie Down', 1.6, 'line', 3.6, 'walk'), at('Heavy Step', 1.25, 'circle', 2, 'turn', { effect: 'cracked' })] },
  /* a coat out of the Queue that holds up a number (only in 6-9) */
  numbered_coat: { id: 'numbered_coat', name: 'A Coat With a Number', kind: 'normal', r: 0.5, hp: 1.1, attack: 1.0, defence: 0.8, speed: 2.4, far: 0, material: 'cloth', attacks: [
    at('Take a Number', 1.0, 'circle', 1.9, 'turn', { phases: [9] })] }
};
const mini = {
  '6-3': { id: 'window_nine', name: 'Window Nine', kind: 'mini', r: 1.25, hp: 0.9, attack: 0.95, defence: 1.15, speed: 1.7, far: 0, side: 'walk', material: 'wood', attacks: [
    at('Shutter', 1.3, 'arc', 2.4, 'turn'),
    at('Counter Push', 1.5, 'line', 5.5, 'walk'),
    at('Take a Seat', 0.7, 'circle', 1.2, 'walk', { phases: [9], effect: 'stun' })] },
  '6-6': { id: 'forty_first_step', name: 'The Forty-First Step', kind: 'mini', r: 0.95, hp: 0.9, attack: 0.95, defence: 1.0, speed: 3.6, far: 0, side: 'walk', material: 'stone', attacks: [
    at('Stumble', 0.9, 'circle', 1.6, 'turn', { phases: [9], effect: 'stun' }),
    at('Down the Stairs', 1.5, 'line', 8, 'walk', { phases: [9] }),
    at('All Those Feet', 1.2, 'ring', 4.5, 'turn'),
    at('Double Step', 1.1, 'circle', 1.8, 'turn')] }
};
const boss = {
  '6': { id: 'the_queue', name: 'The Queue', kind: 'boss', r: 0.75, hp: 0.95, attack: 0.95, defence: 0.95, speed: 1.7, far: 0, side: 'walk', material: 'cloth', attacks: [
    at('Move Up', 1.3, 'line', 6, 'turn', { phases: [9] }),
    at('Elbows', 1.35, 'arc', 2.4, 'turn', { phases: [9] }),
    at('No Pushing In', 1.7, 'circle', 2.6, 'walk', { phases: [9], effect: 'stun' }),
    at('Take a Number', 1.1, 'circle', 1.8, 'turn', { phases: [9] }),
    at('Closing Time', 1.6, 'line', 20, 'walk', { phases: [9] }),
    at('Turn Around', 1.6, 'ring', 6, 'walk', { phases: [9], effect: 'slow' })] }
};
const look = { nayblock: '~nayblock', triplicate: '~triplicate', triplicate_pink: '~triplicate_pink', triplicate_yellow: '~triplicate_yellow', wellspit: '~wellspit', red_tape: '~red_tape', half_landing: '~half_landing', numbered_coat: '~numbered_coat', window_nine: '~window_nine', forty_first_step: '~forty_first_step', the_queue: '~the_queue' };
const api = { mobs, mini, boss, look };
const F = root.HZFOES; if (F) { Object.assign(F.mobs, mobs); Object.assign(F.mini, mini); F.boss['6'] = boss['6']; }
root.HZFOES6 = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
