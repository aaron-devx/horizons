/* Horizons: stages for the fight, seen from the side. No drawing.
 * A stage: { id, name, place, level, kind, len, look, pieces, groups:[{ x, w, list, second, from, hp, attack }], mobs, rule }
 * x = middle of a fight place in tiles. list = who waits there, second = who walks in when one enemy is left. */
(function (root) {
'use strict';
const PLACES = [16, 42, 68];

/* any stage of the 25 chapters from its waves (chapters.json). M = all normal enemies by id, big = the mini-boss or boss */
function build(ch, st, level, M, big, B) {
  const W = (st.waves || []).filter(w => Object.keys(w).length).slice(0, 3), groups = [], cap = 5;
  const flat = w => { const l = []; for (const k in w) for (let i = 0; i < w[k]; i++) l.push(k); return l; }, pack = l => { const m = new Map(); for (const k of l) m.set(k, (m.get(k) || 0) + 1); return [...m]; };
  const weak = w => Object.keys(w).sort((a, b) => M[a].hp - M[b].hp)[0], road = k => { const R = B.road, m = M[k]; return [[k, Math.max(3, Math.min(5, Math.round(R.strength / Math.sqrt(m.hp * m.attack))))]]; };
  const from = i => i ? 'both' : 'right';
  if (big) {
    if (W.length) groups.push({ x: PLACES[0], list: road(weak(W[0])), second: pack(flat(W[0]).slice(0, cap)), from: 'both' });
    if (big.kind === 'boss' && !W.length) return { id: ch + '-' + st.n, name: st.name, kind: 'boss', level, len: 48, mobs: M, groups: [{ x: 24, w: 22, first: 4.6, list: [[big, 1]] }] };
    groups.push({ x: groups.length ? PLACES[1] : PLACES[0], list: [[big, 1]] });
    return { id: ch + '-' + st.n, name: st.name, kind: big.kind, level, len: groups.length > 1 ? 64 : 48, mobs: M, groups };
  }
  const V = W.length === 3 ? W : W.length === 2 ? [W[0], W[1], null] : [W[0], null, null];
  V.forEach((w, i) => {
    if (w) groups.push({ x: PLACES[i], list: road(weak(w)).map(q => [q[0], q[1] > 4 ? 4 : q[1]]), second: pack(flat(w).slice(0, 6)), from: from(i) });
    else { const all = W.length > 1 ? flat(W[0]).concat(flat(W[1])) : flat(W[0]); all.sort((a, b) => M[b].hp - M[a].hp); const half = all.filter((q, k) => k % 2 === 0).slice(0, 4), rest = all.filter((q, k) => k % 2).slice(0, 5); groups.push({ x: PLACES[i], list: pack(half), second: pack(rest.length ? rest : half), from: 'both' }); }
  });
  return { id: ch + '-' + st.n, name: st.name, kind: 'normal', level, len: 80, mobs: M, groups };
}
/* ===================================================================== chapter 1, made by hand (RULES_CH1.md)
 * More fields than above: team = for so many heroes the lists are made, first = where the first group stands (tiles right of the middle) or who gives the first warning,
 * few = own numbers for a small party (few in engine.js), enter: true = the group walks in to the place where the team already is, teach = new controls of this stage, need = pictures that come through the rule. */
const calm = o => Object.assign({}, o, { attacks: [] }), at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {}), D = Math.PI / 180;
const SNAG = { id: 'snagling', name: 'Snagling', kind: 'normal', r: 0.5, hp: 1, attack: 1, defence: 0.8, speed: 2.8, far: 0, attacks: [at('Lash', 1.0, 'arc', 1.5, 'turn'), at('Lunge', 1.3, 'line', 3, 'turn')] };
const GULL = { id: 'hookgull', name: 'Hookgull', kind: 'normal', r: 0.5, hp: 0.65, attack: 0.9, defence: 0.6, speed: 4.6, far: 0, fly: 0.7, attacks: [at('Swoop', 1.1, 'line', 5, 'turn')] };      // until 1-6 a hookgull only uses Swoop
const HATS = { id: 'eleven_hats', name: 'Eleven Hats', kind: 'mini', r: 0.85, hp: 0.85, attack: 0.9, defence: 0.85, speed: 2.6, far: 0, side: 'jump', attacks: [at('Good Morning', 1.4, 'arc', 2.6, 'turn', { ang: 110 * D }), at('Rake Step', 1.2, 'line', 4, 'turn'), at('Hat Rain', 1.0, 'circle', 1.6, 'walk', { effect: 'weak' })] };
const MERRIGO = { id: 'merrigo', name: 'Merrigo', kind: 'mini', r: 1.4, hp: 1.1, attack: 0.95, defence: 1.1, speed: 2.2, far: 0, side: 'walk', attacks: [at('Around', 1.4, 'ring', 5, 'either'), at('Change of Way', 1.2, 'ring', 5, 'turn'), at('Heavy Foot', 1.6, 'circle', 2.4, 'walk')] };
/* Leander Gloam (villains.json): three attacks from his own skills, the fourth is his ultimate. He is drawn with his hero figure */
const LEANDER = { id: 'leander', name: 'Leander Gloam', kind: 'mini', r: 0.6, hp: 0.68, attack: 0.9, defence: 0.85, speed: 2.4, far: 0, side: 'walk', gives: 1, attacks: [
  at('Come and See', 1.2, 'circle', 2.4, 'walk', { effect: 'slow', call: null }),
  at('Moth to It', 1.2, 'line', 7, 'turn', { effect: 'burn', shot: 'blue' }),
  at('Lights Out', 1.1, 'ring', 3.4, 'turn', { effect: 'weak', phases: [2, 3] }),
  at('A Harbour That Is Not There', 2.0, 'circle', 2.3, 'walk', { effect: 'burn', phases: [3] })] };
const FEEDLINE = { id: 'feedline', name: 'Feed line', kind: 'normal', r: 0.7, hp: 1.6, attack: 0, defence: 1.2, speed: 0, far: 0, thing: 1, attacks: [] };

/* one hero alone against a mini-boss: no friend heals, and the first fall is the end. Health and attack of the enemies for 1, 2, 3, 4 heroes */
const ALONE = { hp: [0, 0.29, 0.55, 0.8, 1], attack: [0, 0.3, 0.62, 0.85, 1] };
function chapter1() {
  const L = [
    { id: '1-1', name: 'Night Watch', place: 'quay', level: 1, kind: 'normal', len: 80, pieces: [0, 1, 2, 4, 3], team: 1, mobs: { snagling: calm(SNAG) }, teach: ['tap', 'attack', 'skill'],
      groups: [{ x: 16, list: [['snagling', 3]], hp: 1.25 }, { x: 42, list: [['snagling', 2]], second: [['snagling', 2]], from: 'left' }, { x: 68, list: [['snagling', 2]], second: [['snagling', 4]], from: 'both', hp: 1.5, attack: 0.9 }] },
    // one place, no walking: the stranger lies in the middle of it, and three waves come to him
    { id: '1-2', name: 'He Landed on Fish', place: 'quay', level: 1, kind: 'normal', len: 48, pieces: [2, 0, 3], team: 1, mobs: { snagling: SNAG, slow_snagling: Object.assign({}, SNAG, { speed: 1.5, hp: 1.2 }) }, teach: ['star'],
      groups: [{ x: 21, w: 20, first: 5, list: [['slow_snagling', 1]], second: [['snagling', 2]], from: 'right' }, { x: 21, w: 20, enter: true, list: [['snagling', 3]], from: 'both', hp: 1.15 }, { x: 21, w: 20, enter: true, list: [['snagling', 2]], second: [['snagling', 3]], from: 'left', hp: 1.35, attack: 0.95 }] },
    { id: '1-3', name: 'The Hat Collector', place: 'field', look: 'morning', level: 1, kind: 'mini', len: 64, pieces: [3, 0, 2, 4], team: 2, few: ALONE, lostHelp: 0.22, mobs: { hookgull: GULL, eleven_hats: HATS, snagling: SNAG }, teach: ['red'],
      groups: [{ x: 16, list: [['hookgull', 2]], second: [['hookgull', 2]], from: 'left', hp: 1.2 }, { x: 44, first: 4.6, list: [['eleven_hats', 1]], hp: 2.1, attack: 0.62 }] },
    { id: '1-4', name: 'The Clean Edge', place: 'field', look: 'day', level: 1, kind: 'normal', len: 80, pieces: [1, 3, 0, 1, 2], team: 3, mobs: { hookgull: GULL, snagling: SNAG }, teach: ['guard'],
      groups: [{ x: 16, list: [['snagling', 2]], second: [['hookgull', 3]], from: 'right', attack: 1.4 }, { x: 42, list: [['snagling', 2], ['hookgull', 1]], second: [['snagling', 2], ['hookgull', 1]], from: 'both', attack: 1.5 }, { x: 68, list: [['snagling', 3]], second: [['hookgull', 2], ['snagling', 1]], from: 'left', attack: 1.6 }] },
    { id: '1-5', name: 'The Field Tears', place: 'field', look: 'day', level: 2, kind: 'normal', len: 80, pieces: [0, 4, 0, 3, 0], team: 4, mobs: { hookgull: GULL, snagling: SNAG }, teach: ['party'],
      groups: [{ x: 17, list: [['rivet_crab', 1], ['snagling', 2]], second: [['snagling', 3]], from: 'right', first: 'rivet_crab' }, { x: 43, list: [['rivet_crab', 2]], second: [['hookgull', 3], ['snagling', 1]], from: 'both', attack: 1.25 }] },
    { id: '1-6', name: 'She Goes Round', place: 'field', look: 'gold', level: 2, kind: 'mini', len: 64, pieces: [2, 3, 4, 0], team: 4, few: ALONE, mobs: { merrigo: MERRIGO }, teach: ['ult'],
      groups: [{ x: 16, list: [['snagling', 3]], second: [['rivet_crab', 1], ['snagling', 1]], from: 'left' }, { x: 44, w: 20, first: 4.6, list: [['merrigo', 1]], hp: 1.45, attack: 1.15 }] },
    { id: '1-7', name: 'The Order Plate', place: 'cave', level: 2, kind: 'normal', len: 80, pieces: [2, 3, 1, 0, 2], team: 4, mobs: {}, teach: ['auto'],
      groups: [{ x: 16, list: [['hookgull', 2], ['snagling', 2]], second: [['snagling', 2]], from: 'left', attack: 1.7 }, { x: 42, first: 'winchhand', list: [['winchhand', 1], ['snagling', 2]], second: [['snagling', 2], ['hookgull', 1]], from: 'both', attack: 2.05, hp: 1.1 }, { x: 68, list: [['winchhand', 1], ['hookgull', 2]], attack: 2 }] },
    { id: '1-8', name: 'Gear Hall', place: 'cave', level: 2, kind: 'normal', len: 64, pieces: [2, 3, 1, 3], team: 4, mobs: { feedline: FEEDLINE, leander: LEANDER }, teach: ['two'], need: ['leander'],
      groups: [{ x: 16, list: [['rivet_crab', 2]], second: [['winchhand', 1]], from: 'right', attack: 1.55 }, { x: 42, first: 'winchhand', list: [['winchhand', 1], ['snagling', 2]], second: [['hookgull', 3]], from: 'both', attack: 1.6 }, { x: 42, enter: true, list: [['leander', 1]], from: 'right', attack: 1.6 }] },
    { id: '1-9', falls: 3, name: 'The Winch King', place: 'cave', level: 3, kind: 'boss', len: 48, bossGround: true, lostHelp: 0.32, pieces: null, team: 4, few: { hp: [0, 0.22, 0.5, 0.83, 1], attack: [0, 0.14, 0.43, 0.9, 1] }, mobs: {}, teach: [],
      groups: [{ x: 24, w: 22, first: 4.6, list: [['winch_king', 1]], hp: 1.7, attack: 2.12 }] }];
  const out = {}; for (const s of L) out[s.id] = s; return out;
}
let made = null;
const all = () => made || (made = chapter1());
const api = { build, PLACES, all, get list() { return all(); } };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HZSTAGES = api;
if (typeof window !== 'undefined') window.HZSTAGES = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
