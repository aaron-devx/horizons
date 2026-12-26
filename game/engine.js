/* Horizons: the party fight with tap and drag, seen from the side. Rules, enemies and time, no drawing.
 * The ground is a band (stage.len x stage.depth tiles). Fights happen in fight places; two ropes close a place until it is won.
 * Works in Node (module.exports) and in a page (window.HZ). No DOM, no Date, no Math.random.
 * All tuning values are in HZ.B (combat/balance_v4.json is written from it by test/write_balance.js).
 * One step is 1/60 s. Space is in tiles, angles in radians, 0 = right, positive = down.
 */
(function (root) {
'use strict';
const PI = Math.PI, TAU = PI * 2, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; };
const DT = 1 / 60;

/* ===================================================================== numbers */
const B = {
  version: 4,
  team: {
    speed: 4.4, behind: 1.25, turnSpeed: 10.5, turnSec: 0.36, homeSec: 1.3, wake: 5.6, stopBefore: 4.6,
    places: { bow: [1.95, 0], port: [0.55, -1.65], star: [-0.3, 1.65], stern: [-1.95, 0] },
    leash: { bow: 2, port: 3, star: 3, stern: 1.2 },
    reach: { guard: 1.5, striker: 1.8, binder: 3.0, caller: 5, healer: 5, shooter: 7 },
    order: {
      bow: ['guard'], stern: ['shooter', 'healer', 'caller'],
      port: ['striker', 'binder', 'caller', 'healer', 'shooter', 'guard'],
      star: ['striker', 'binder', 'caller', 'healer', 'shooter', 'guard']
    }
  },
  aim: { speed: 0.35, maxSec: 1.5, refillSec: 3 },
  star: { warn: 1.3, cone: 50, guard: 0.15, other: 0.45, splash: 1.5, bonus: 0.3, points: 1, ult: 8, stumble: { normal: 1.5, mini: 1.2, boss: 1.2 } },
  red: { warn: [1.7, 2.1], atOnce: 2, maxCircle: 2.6, maxArc: 5.5, maxLine: 9, lineWidth: 1.7, ringSafe: 1.3 },
  rhythm: { normal: [5, 7], mini: [4, 5.5], boss: [3.4, 4.8], first: 2.2 },
  band: { depth: 7.6, w: 20, edge: 1.55, side: 1.5, lane: 2.2, wakeAt: 5, first: 4.4, out: 16.6, enter: 4.6, next: 1, late: 24, atOnce: 6, hop: 0.62, slide: 1.15 },   // fight place: w tiles wide. edge, side: the middle of the team keeps this distance to the ropes and to the long edges. lane: the middle of a red line is never farther than this from a long edge, so that a way out stays. wakeAt: the fight starts when the team is so near to the middle of the place. first: the first group stands so far right of the middle. out: the second group comes from here, when only `next` enemies are left or after `late` seconds
  round: { mini: 0.6, boss: 0.8, angle: [55, 140], speed: 1.35, least: 2.0, still: 0.5, throws: 8 },   // a mini-boss or boss walks round the team after a warning, to hit from the side. still: one that cannot walk shows only this share of its star hits as a star, the others as a red floor, so that the team must move; it throws its small hits at any hero within so many tiles
  small: { factor: 0.35, every: [2.2, 3.2], windup: 0.4, reach: 0.75, gap: 0.6 },
  points: { max: 8, start: 4, everySec: 2.5, mult: [0, 3.3, 5.4, 7.5], others: 0.3 },
  ult: { max: 100, start: 30, hit: 0.9, perPoint: 7, taken: 2, share: 0.4, mult: 3.7, others: 0.25, eyesFirst: 1.2, eyes: 0.5, safeAfter: 0.35 },
  party: {
    fillSec: 60, start: 30, perEnemy: 3,
    sail: { sec: 8, run: 1.35, hit: 1.2 }, bell: { heal: 0.25, rise: 0.25 }, knot: { shield: 0.2, sec: 8 }, course: { points: 5 }
  },
  fall: { sec: 12, more: 0, health: 0.4, pause: 6 },     // pause: no new warning after a fall
  careful: { chance: 0.3, after: 0.35 },
  group: { heal: 0.15, fallenStandUp: 0.3, clearSec: 1.0 },
  stall: { quiet: 8, near: 8, after: { normal: 90, mini: 150, boss: 210 }, noHit: 45, every: 8, more: 0.15 },   // no enemy was hit for 8 s: far ones come close for 8 s. After so many seconds in one group, or 45 s without a hit on any enemy, enemies hit harder every 8 s (15%, 45%, 90%, 150% ...) and fallen heroes stay down: every fight ends
  lead: { striker: 0.06, guard: 0.06, healer: 0.08, shooter: 0.04, binder: 0.15, caller: 0.06 },
  /* the passives of the heroes who can come in chapter 1 (skills97.json, villains.json). The hero screen says "always on". Found by name */
  passive: {
    'Backstroke': { again: 0.5, after: 1 }, 'Early Round': { heal: 1.6 }, 'Nothing Sticks': { faster: 1.25, near: 3.2 }, 'Jumpy': { near: 2.4, rest: 3 }, 'Hollow Wood': { max: 5, wide: 0.08 },
    'Many Hands': { near: 2.6, each: 0.03 }, 'Return Post': { max: 4, skill: 0.5 }, 'Hollow Boom': { push: 1, near: 1.4, extra: 0.5 }, 'Good Manners': { every: 3, hit: 1.8 }, 'Greedy Flame': { each: 0.035 }
  },
  auto: { force: 0.85, everySec: 1.6, healOne: 0.4, healTwo: 0.55, keepFor: 0.5, keep: 2, boostFrom: 5, full: 7, closeCount: 3, close: 2.6 },
  effects: {
    slow: { move: 0.6, attack: 0.85 }, weak: { deals: 0.8 }, cracked: { takes: 1.15 }, burn: { perSec: 0.12 }, bossShare: 0.5,
    boost: { damage: 1.25, speed: 1.12, sec: 8 }, stopStagger: 0.8, shieldSec: 7
  },
  crit: { base: 0.05, mult: 1.5 }, spread: 0.05, oneHitCap: 0.9,
  formulas: {
    K: [40, 6], heroHp: [150, 20], heroAttack: [14, 2.2], heroDefence: [8, 1.2],
    weaponAttack: [6, 1.1], coatHp: [30, 5], coatDefence: [4, 0.6], charmCrit: [0.02, 0.0015],
    enemyHp: [270, 61], enemyAttack: [35, 6.6], enemyDefence: [10, 1.5],
    rank: [0.08, 4, 8], strength: { s: 1.0, sr: 1.05, ssr: 1.1 },
    gear: { S: { weapon: 1, hp: 1, defence: 1, crit: 0, trait: 1 }, SSR: { weapon: 1.35, hp: 1.22, defence: 1.15, crit: 0.03, trait: 1.08 } }
  },
  role: {
    guard: { hp: 1.3, attack: 0.75, defence: 1.35 }, striker: { hp: 1.0, attack: 1.0, defence: 1.0 }, binder: { hp: 1.0, attack: 0.9, defence: 1.0 },
    healer: { hp: 0.9, attack: 0.9, defence: 0.9 }, caller: { hp: 0.9, attack: 1.0, defence: 0.85 }, shooter: { hp: 0.85, attack: 1.1, defence: 0.8 }
  },
  few: { hp: [0, 0.35, 0.55, 0.8, 1], attack: [0, 0.42, 0.62, 0.85, 1], count: [0, 0.55, 0.7, 0.85, 1] },   // a party of 1, 2, 3 or 4 heroes: health and attack of all enemies, and how many come. stage.team = for so many heroes the lists of a stage are made (nothing = 4)
  lostHelp: 0.15,   // options.lost = how often this stage was lost in a row: each time all enemies hit 15% weaker, 45% at most; stage.lostHelp = its own number
  road: { count: [3, 6], strength: 4.3, hp: 0.8 },   // a group on the way: strength / root(health x attack) enemies of the weakest kind of the next wave
  enemy: {   // star, red: force of warned hits. small, every: force and waiting time of small hits
    normal: { hp: 2.8, attack: 1.07, defence: 1.0, star: 1.2, red: 0.55, small: 1.05, every: 1 }, mini: { hp: 32, attack: 2.0, defence: 1.1, star: 1.5, red: 0.35, small: 1.25, every: 0.45 },
    boss: { hp: 71, attack: 1.91, defence: 1.15, star: 0.66, red: 0.45, small: 1.04, every: 0.6, gates: [0.65, 0.3] } }
};

/* ===================================================================== heroes. combo: [factor, seconds, moment of the hit] */
const COMBO = {
  guard:   [[0.8, 0.50, 0.20], [0.8, 0.50, 0.20], [1.1, 0.58, 0.24], [1.8, 0.82, 0.34]],
  striker: [[0.8, 0.38, 0.14], [0.8, 0.38, 0.14], [1.0, 0.44, 0.18], [1.7, 0.64, 0.26]],
  binder:  [[0.8, 0.44, 0.18], [0.8, 0.44, 0.18], [1.0, 0.50, 0.20], [1.5, 0.70, 0.30]],
  caller:  [[0.65, 0.42, 0.18], [0.65, 0.42, 0.18], [0.9, 0.48, 0.20], [1.5, 0.70, 0.30]],
  healer:  [[0.65, 0.42, 0.18], [0.65, 0.42, 0.18], [0.9, 0.48, 0.20], [1.5, 0.70, 0.30]],
  shooter: [[0.7, 0.42, 0.18], [0.7, 0.42, 0.18], [0.7, 0.42, 0.18], [1.6, 0.74, 0.36]]
};
const SHOT = { caller: 'square', healer: 'square', shooter: 'arrow', binder: 'arrow' };
const D = PI / 180;
/* A skill: shape arc|line|circle|ring|shot|heal|pool|party|self, size in tiles, factor before the points, status, pull ... */
const HEROES = {
  otta: {
    id: 'otta', name: 'Otta Barrowe', role: 'guard', tier: 'ssr', hp: 1.3, attack: 0.75, defence: 1.35, reach: 1.5, combo: COMBO.guard, trait: { name: 'Heat', max: 2 },
    skills: [
      { name: 'Lid Slam', kind: 'stop', points: 1, wait: 7, shape: 'arc', size: 2.4, ang: 110 * D, factor: 1.8, status: 'stun', dur: 1.6, icon: 'stop' },
      { name: 'Hot Broth', kind: 'heal', points: 3, wait: 14, shape: 'pool', size: 2.4, heal: 26, over: 6, factor: 0, icon: 'heal', zone: 'broth' }],
    ult: { name: 'Forty Bowls', shape: 'line', size: 9, w: 3, factor: 5, hits: [0.2, 0.3, 0.5], status: 'burn', dur: 4, throw: 2, heal: 30, shield: 15 }
  },
  brisa: {
    id: 'brisa', name: 'Brisa Vantar', role: 'striker', tier: 'ssr', hp: 1.0, attack: 1.0, defence: 1.0, reach: 1.9, combo: COMBO.striker, wide: 120 * D, trait: { name: 'Wind', max: 3 },
    skills: [
      { name: 'Keel Cut', kind: 'hit', points: 1, wait: 5, shape: 'arc', size: 2.7, ang: 130 * D, factor: 2.2, icon: 'hit' },
      { name: 'Undertow', kind: 'stop', points: 2, wait: 11, shape: 'circle', size: 3.2, factor: 0.9, pull: 0.5, status: 'slow', dur: 1.5, icon: 'stop', zone: 'pull' }],
    ult: { name: 'Landfall', shape: 'circle', size: 4, factor: 10, hits: [0.2, 0.2, 0.6] }
  },
  teo: {
    id: 'teo', name: 'Teo Ramos', role: 'caller', tier: 'ssr', hp: 0.9, attack: 1.0, defence: 0.85, reach: 5, combo: COMBO.caller, trait: { name: 'Charge', max: 14 },
    skills: [
      { name: 'Screen Crack', kind: 'hit', points: 2, wait: 8, shape: 'line', size: 8, w: 1.4, factor: 2.8, status: 'cracked', dur: 6, crack: 1.25, firstOnly: true, icon: 'hit' },
      { name: 'Patch', kind: 'heal', points: 2, wait: 10, shape: 'heal', size: 9, heal: 24, factor: 0, icon: 'heal' }],
    ult: { name: 'Factory Reset', shape: 'ring', size: 8, factor: 5, hits: [1], reset: true, points: 3 }
  },
  ilo: {
    id: 'ilo', name: 'Ilo Fenn', role: 'shooter', tier: 'ssr', hp: 0.85, attack: 1.1, defence: 0.8, reach: 7, combo: COMBO.shooter, trait: { name: 'Kite', max: 1 }, kite: 1.6,
    skills: [
      { name: 'Express', kind: 'hit', points: 1, wait: 5, shape: 'shot', size: 9, factor: 2.4, icon: 'hit' },
      { name: 'Bulk Mail', kind: 'hit', points: 3, wait: 11, shape: 'circle', size: 2.6, range: 8, factor: 1.7, hits: [0.25, 0.25, 0.25, 0.25], over: 1, icon: 'hit', zone: 'rain' }],
    ult: { name: 'Every Last Letter', shape: 'all', size: 14, factor: 8, hits: [0.5, 0.5], status: 'stun', dur: 1 }
  }
};
/* makes a hero of skills97.json into a hero for the fight. pair: names of the two skills, or nothing for the default pair */
function makeHero(j, pair) {
  const role = j.role.toLowerCase(), R = B.role[role], tier = j.tier.toLowerCase(), names = pair || j.default;
  const melee = role === 'guard' || role === 'striker' || role === 'binder';
  const skills = names.map(n => {
    const s = j.skills.find(x => x.name === n), k = { name: s.name, kind: s.kind, points: s.points, wait: s.wait, factor: s.factor, icon: s.kind, status: s.status === 'none' ? null : s.status, dur: s.dur, heal: s.heal, shield: s.shield };
    const fr = s.kind === 'heal' || s.kind === 'shield' || s.kind === 'boost';
    switch (s.shape) {
      case 'arc': k.shape = 'arc'; k.size = 2.6; k.ang = 120 * D; break;
      case 'circle': k.shape = 'circle'; k.size = 2.6; k.range = melee ? 3 : 7; break;
      case 'zone': k.shape = 'circle'; k.size = 2.6; k.range = melee ? 3 : 7; k.over = 1.5; k.hits = [0.34, 0.33, 0.33]; k.zone = 'rain'; break;
      case 'shot': k.shape = 'shot'; k.size = 8; break;
      case 'line': k.shape = 'line'; k.size = 7; k.w = 1.5; break;
      case 'dash': k.shape = 'line'; k.size = 4; k.w = 1.6; k.dash = true; break;
      case 'ring': k.shape = 'ring'; k.size = 3.8; break;
      case 'summon': k.shape = 'circle'; k.size = 2.2; k.range = 6; k.over = 4; k.hits = [0.25, 0.25, 0.25, 0.25]; break;
      default: k.shape = 'circle'; k.size = 2.8; k.range = 3;
    }
    if (fr) {
      if (s.heal) { if (s.shape === 'zone' || s.shape === 'circle') { k.fshape = 'pool'; k.over = 6; k.fsize = 2.6; } else k.fshape = s.shape === 'party' ? 'party' : 'heal'; }
      else if (s.shield || s.kind === 'shield') { k.fshape = s.shape === 'ally' || s.shape === 'self' ? 'heal' : 'party'; if (!s.shield) k.shield = 8; }
      else { k.fshape = s.shape === 'ally' || s.shape === 'self' ? 'heal' : 'party'; k.boost = 1; }
      if (!s.factor && !k.status) { k.shape = k.fshape; k.size = k.fsize || 9; k.fshape = null; }
    }
    if (s.kind === 'stop' && !k.status) k.stagger = B.effects.stopStagger;
    if (s.x) Object.assign(k, s.x); if (k.ang > 7) k.ang *= D; if (s.x && k.shape === 'ring') k.hop = true;   /* OWN: degrees are allowed; before a ring he steps up to the enemy, so that it lands */                                              // exact numbers of one skill (core/own_changes_*.json): size, range, w, ang, hits, over, pull, stagger, status, dur, dash, zone, fshape, fsize, boost ...
    return k;
  });
  const h = { id: j.id, name: j.name, force: j.force || null, role, tier, hp: R.hp, attack: R.attack, defence: R.defence, reach: B.team.reach[role], combo: COMBO[role], trait: { name: j.trait.name, max: 0 }, skills };
  if (role === 'striker') h.wide = 100 * D;
  if (j.ultimate) h.ult = { name: j.ultimate.name, shape: 'circle', size: 4.2, factor: j.ultimate.factor || 6, hits: [0.3, 0.7], heal: role === 'healer' ? 22 : role === 'caller' ? 10 : 0, shield: role === 'guard' ? 14 : role === 'binder' ? 7 : 0, status: role === 'binder' ? 'stun' : null, dur: 1.2 };
  if (j.ultimate && j.ultimate.x) Object.assign(h.ult, j.ultimate.x); if (h.ult && h.ult.ang > 7) h.ult.ang *= D;   // OWN
  return h;
}

/* ===================================================================== enemies. Data of world1 to world5, made shorter by makeEnemy */
const SIZE = { tiny: 0.4, small: 0.5, medium: 0.62, large: 0.85, huge: 1.4 };
function makeEnemy(j, kind) {
  const k = kind || 'normal', shooter = /Shooter|throws/.test(j.role || '') && k === 'normal';
  const e = { id: j.id, name: j.name, kind: k, r: k === 'normal' ? SIZE[j.size] : max(0.6, SIZE[j.size]), hp: j.stats.hp, attack: j.stats.attack, defence: j.stats.defence, speed: j.stats.speed, far: shooter ? 4.2 : 0, attacks: [] };
  if (j.side) e.side = j.side; if (j.thing) e.thing = 1;
  for (const a of j.attacks) {
    const o = { name: a.name, factor: a.factor, shape: a.shape, size: a.size, answer: a.answer, effect: a.effect === 'none' ? null : a.effect, phases: a.phases || null };
    if (a.factor < 0.35 && a.answer !== 'walk') o.help = true;
    if (a.shape === 'cone' || a.shape === 'arc') { o.red = 'arc'; o.ang = (a.shape === 'cone' ? 70 : 110) * D; }
    else o.red = a.shape === 'zone' || a.shape === 'shot' ? 'circle' : a.shape;
    if (a.shape === 'shot') o.shot = 'bright';
    e.attacks.push(o);
  }
  return e;
}
const at = (name, factor, shape, size, answer, x) => Object.assign({ name, factor, shape, size, answer, effect: null, phases: null, red: shape }, x || {});
const MOBS = {
  snagling: { id: 'snagling', name: 'Snagling', kind: 'normal', r: 0.5, hp: 1, attack: 1, defence: 0.8, speed: 2.8, far: 0, attacks: [at('Lash', 1.0, 'arc', 1.5, 'turn'), at('Lunge', 1.3, 'line', 3, 'turn')] },
  rivet_crab: { id: 'rivet_crab', name: 'Rivet Crab', kind: 'normal', r: 0.65, hp: 1.7, attack: 1.15, defence: 1.3, speed: 1.6, far: 0, attacks: [at('Clamp', 1.4, 'arc', 1.6, 'turn'), at('Shell Spin', 1.6, 'line', 5, 'walk')] },
  hookgull: { id: 'hookgull', name: 'Hookgull', kind: 'normal', r: 0.5, hp: 0.65, attack: 0.9, defence: 0.6, speed: 4.6, far: 0, fly: 0.7, attacks: [at('Swoop', 1.1, 'line', 5, 'turn'), at('Snatch', 0.6, 'arc', 1.4, 'turn')] },
  winchhand: { id: 'winchhand', name: 'Winchhand', kind: 'normal', r: 0.85, hp: 2, attack: 1.3, defence: 1.1, speed: 1.3, far: 0, attacks: [at('Block Swing', 1.7, 'arc', 2.2, 'turn'), at('Block Throw', 1.2, 'line', 6, 'walk', { shot: 'block' })] },
  winch_king: {
    id: 'winch_king', name: 'The Winch King', kind: 'boss', r: 1.5, hp: 0.85, attack: 0.96, defence: 1.04, speed: 1.2, far: 0, attacks: [
      at('Hook Throw', 1.3, 'line', 7, 'turn', { shot: 'hook' }),
      at('Drum Slam', 1.7, 'circle', 2.2, 'turn'),
      at('Chain Sweep', 1.8, 'arc', 5, 'walk', { phases: [2, 3], ang: 150 * D }),
      at('Reel In', 2.2, 'line', 9, 'walk', { phases: [2, 3], pull: true, shot: 'hook' }),
      at('Crew Call', 0, 'ring', 3, 'call', { phases: [2], call: ['snagling', 3], once: true }),
      at('Snapback', 1.6, 'ring', 6, 'walk', { phases: [3] })]
  }
};

/* ===================================================================== places */
const px = (x, y) => [x / 32, y / (32 * 0.66)];
const TEST_POLY = [[110, 195], [128, 150], [205, 118], [290, 82], [420, 86], [470, 100], [560, 122], [640, 140], [735, 172], [782, 198], [755, 250], [790, 275], [765, 312], [700, 362], [640, 396], [505, 415], [470, 388], [392, 366], [335, 326], [285, 304], [255, 282], [190, 250], [120, 232]].map(p => px(p[0], p[1]));
const spot = (x, y) => { const p = px(x, y); return { x: p[0], y: p[1] }; };
const STAGES = {
  test: {
    id: 'test', name: 'Ropewalk Field', level: 3, poly: TEST_POLY, start: Object.assign(spot(185, 190), { dir: 0 }),
    groups: [
      Object.assign(spot(395, 165), { list: [['snagling', 4]], hp: 1.6, attack: 0.8 }),
      Object.assign(spot(640, 235), { list: [['snagling', 2], ['rivet_crab', 1], ['hookgull', 1]], first: 'rivet_crab', hp: 2.0 }),
      Object.assign(spot(480, 325), { list: [['winchhand', 2], ['snagling', 3], ['hookgull', 1]], first: 'winchhand', hp: 1.6, attack: 0.95 }),
      Object.assign(spot(650, 260), { list: [['winch_king', 1]], hp: 1.35, attack: 0.98 })]
  }
};

/* ===================================================================== polygon */
function Ground(poly) {
  let area = 0; const n = poly.length;
  for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const s = area > 0 ? 1 : -1;
  this.n = n; this.p = poly; this.e = [];
  for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; this.e.push({ ax: a[0], ay: a[1], ux, uy, l, nx: -uy * s, ny: ux * s }); }
  this.corner = [];                                   // corners that stick into the ground: a way may bend there
  for (let i = 0; i < n; i++) { const a = this.e[(i + n - 1) % n], b = this.e[i], c = (a.ux * b.uy - a.uy * b.ux) * s; if (c < -0.05) { const nx = a.nx + b.nx, ny = a.ny + b.ny, l = hyp(nx, ny) || 1; this.corner.push({ x: b.ax + nx / l * 0.9, y: b.ay + ny / l * 0.9 }); } }
}
Ground.prototype.inside = function (x, y) {
  let c = false; const p = this.p, n = this.n;
  for (let i = 0, j = n - 1; i < n; j = i++) { const a = p[i], b = p[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }
  return c;
};
/* moves the point o {x,y} to a place at least m inside the edge */
Ground.prototype.keep = function (o, m) {
  if (o._kd !== undefined) { const kx = o.x - o._kx, ky = o.y - o._ky, kd = o._kd - m; if (kd > 0 && kx * kx + ky * ky < kd * kd) return o; }
  for (let k = 0; k < 3; k++) {
    const ins = this.inside(o.x, o.y); let bd = 1e9, bx = 0, by = 0, be = null;
    for (let i = 0; i < this.n; i++) { const e = this.e[i], t = clamp((o.x - e.ax) * e.ux + (o.y - e.ay) * e.uy, 0, e.l), qx = e.ax + e.ux * t, qy = e.ay + e.uy * t, d = hyp(o.x - qx, o.y - qy); if (d < bd) { bd = d; bx = qx; by = qy; be = e; } }
    if (ins && bd >= m - 1e-6) { if (o._kd !== undefined) { o._kx = o.x; o._ky = o.y; o._kd = bd; } return o; }
    if (ins && bd > 1e-4) { const f = m / bd; o.x = bx + (o.x - bx) * f; o.y = by + (o.y - by) * f; }
    else { o.x = bx + be.nx * m; o.y = by + be.ny * m; }
  }
  if (!this.inside(o.x, o.y)) { let bd = 1e9, bx = o.x, by = o.y; for (let i = 0; i < this.n; i++) { const e = this.e[i], t = clamp((o.x - e.ax) * e.ux + (o.y - e.ay) * e.uy, 0.2, max(0.2, e.l - 0.2)), qx = e.ax + e.ux * t + e.nx * 0.12, qy = e.ay + e.uy * t + e.ny * 0.12, d = hyp(o.x - qx, o.y - qy); if (d < bd && this.inside(qx, qy)) { bd = d; bx = qx; by = qy; } } o.x = bx; o.y = by; }
  return o;
};
Ground.prototype.sees = function (ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  for (let i = 0; i < this.n; i++) { const e = this.e[i], c = dx * e.uy - dy * e.ux; if (abs(c) < 1e-9) continue; const t = ((e.ax - ax) * e.uy - (e.ay - ay) * e.ux) / c, u = ((e.ax - ax) * dy - (e.ay - ay) * dx) / c; if (t > 1e-6 && t < 1 - 1e-6 && u >= 0 && u <= e.l) return false; }
  return true;
};
/* the way from a to b: a list of points, the last one is b */
Ground.prototype.way = function (ax, ay, bx, by) {
  if (this.corner.length === 0 || this.sees(ax, ay, bx, by)) return [{ x: bx, y: by }];
  const N = [{ x: ax, y: ay }].concat(this.corner, [{ x: bx, y: by }]), n = N.length, d = N.map(() => 1e9), from = N.map(() => -1), done = N.map(() => false); d[0] = 0;
  for (let k = 0; k < n; k++) {
    let u = -1; for (let i = 0; i < n; i++) if (!done[i] && d[i] < 1e9 && (u < 0 || d[i] < d[u])) u = i;
    if (u < 0 || u === n - 1) break; done[u] = true;
    for (let i = 0; i < n; i++) if (!done[i]) { const l = hyp(N[i].x - N[u].x, N[i].y - N[u].y); if (d[u] + l < d[i] && this.sees(N[u].x, N[u].y, N[i].x, N[i].y)) { d[i] = d[u] + l; from[i] = u; } }
  }
  if (from[n - 1] < 0) return [{ x: bx, y: by }];
  const w = []; for (let i = n - 1; i > 0; i = from[i]) w.unshift({ x: N[i].x, y: N[i].y }); return w;
};

/* the ground of a side view stage: a straight band. The ropes are x0 and x1 */
function Band(len, depth) { this.x0 = 0; this.x1 = len; this.y0 = 0; this.y1 = depth; this.len = len; this.corner = []; this.band = true; }
Band.prototype.inside = function (x, y) { return x > this.x0 && x < this.x1 && y > this.y0 && y < this.y1; };
Band.prototype.keep = function (o, m) { if (o.enter) return o; o.x = clamp(o.x, this.x0 + m, this.x1 - m); o.y = clamp(o.y, this.y0 + m, this.y1 - m); return o; };
Band.prototype.keepTeam = function (o) { o.x = clamp(o.x, this.x0 + B.band.edge, this.x1 - B.band.edge); o.y = clamp(o.y, this.y0 + B.band.side, this.y1 - B.band.side); return o; };
Band.prototype.sees = () => true;
Band.prototype.way = (ax, ay, bx, by) => [{ x: bx, y: by }];
Ground.prototype.keepTeam = function (o) { return this.keep(o, 0.9); };

/* ===================================================================== the fight */
const curve = (c, L) => c[0] + c[1] * (L - 1);
const FX = () => ({ slow: 0, weak: 0, cracked: 0, burn: 0, stun: 0, boost: 0 });
const EVMAX = 400;

function Fight(opt) {
  const o = opt || {}, st = typeof o.stage === 'object' && o.stage ? o.stage : STAGES[o.stage || 'test'];
  this.stage = st; this.level = o.level || st.level || 1; this.heroLevel = o.heroLevel || this.level; this.gear = o.gear || 'S';
  let s = (o.seed === undefined ? 1 : o.seed) >>> 0; s = (s ^ 0x9E3779B9) >>> 0; this._s = s || 1; for (let i = 0; i < 8; i++) this.rnd();
  this.ground = st.len ? new Band(st.len, st.depth || B.band.depth) : st._ground || (st._ground = new Ground(st.poly)); this.band = !!st.len; this.hold = 0; this.place = null; this._second = null;
  this.t = 0; this.steps = 0; this.phase = 'walk'; this.wave = 0; this.waves = st.groups.length; this.nextAt = null;
  this.auto = !!o.auto; this.careful = !!o.careful; this.lead = o.lead || null; this.help = 1 - (st.lostHelp || B.lostHelp) * min(3, max(0, o.lost || 0));
  this.sp = B.points.start; this.spMax = B.points.max; this.spPart = 0;
  this.party = { id: o.partySkill || 'bell', charge: B.party.start, sail: 0 };
  this.events = []; this.reds = []; this.zones = []; this.shots = []; this.enemies = []; this.cut = null; this.result = null;
  this._later = []; this._id = 1; this._autoT = 0; this._safe = 0; this._ultBusy = 0; this._warnT = B.rhythm.first; this._brace = 0; this._smallT = 0; this._awake = false; this._clearT = 0; this._quiet = 0; this._groupT = 0; this._since = 0; this._limit = B.stall.after.boss; this._seen = {};
  this._aim = false; this._aimLeft = B.aim.maxSec; this._queue = [];
  const start = st.start || { x: 3.4, y: (st.depth || B.band.depth) / 2, dir: 0 };
  this.team = { x: start.x, y: start.y, dir: start.dir || 0, moving: false, focus: null, mode: 'stand', approach: false };
  this._way = []; this._wt = 0; this._farT = 0; this._turnFrom = this.team.dir; this._turnT = 1; this._slow = 1;
  this.stat = { normal: 0, skill: 0, ult: 0, byHero: [0, 0, 0, 0], taken: 0, healed: 0, stars: 0, blocked: 0, turned: 0, reds: 0, redHits: 0, starHits: 0, points: 0, pointsMade: 0, ults: 0, skills: 0, kills: 0, falls: 0, hits: 0, best: 0, orders: 0, realSteps: 0, small: 0, byStar: 0, byRed: 0, byGuard: 0, pulled: 0 };
  const list = (o.party || ['otta', 'brisa', 'teo', 'ilo']).map(h => typeof h === 'string' ? HEROES[h] : h);
  const F = B.formulas, L = this.heroLevel, it = o.itemLevel || L, G = F.gear[this.gear], leadDef = list.find(h => h.id === this.lead) || list.find(h => h.role === 'striker') || list[0];
  this.lead = leadDef.id; const lb = leadDef.role, LV = B.lead[lb] || 0;
  this._bonus = { attack: lb === 'striker' ? 1 + LV : 1, defence: lb === 'guard' ? 1 + LV : 1, heal: lb === 'healer' ? 1 + LV : 1, crit: lb === 'shooter' ? LV : 0, effect: lb === 'binder' ? 1 + LV : 1, points: lb === 'caller' ? 1 + LV : 1 };
  this._rank = 1 + F.rank[0] * min(F.rank[1], L / F.rank[2]);
  this._crit = B.crit.base + F.charmCrit[0] + F.charmCrit[1] * (it - 1) + G.crit + this._bonus.crit;
  this.heroes = list.map((d, i) => {
    const m = F.strength[d.tier] || 1, hp = Math.round(curve(F.heroHp, L) * d.hp * m + curve(F.coatHp, it) * G.hp);
    return {
      i, id: d.id, name: d.name, role: d.role, place: 'bow', x: 0, y: 0, z: 0, face: 1, r: 0.5, hp, hpMax: hp, shield: 0, shieldT: 0, ult: d.ult ? B.ult.start : 0, ready: false, queue: 0, down: false, downLeft: 0, falls: 0,
      atk: (curve(F.heroAttack, L) * d.attack * m + curve(F.weaponAttack, it) * G.weapon) * G.trait * this._bonus.attack, def: (curve(F.heroDefence, L) * d.defence * m + curve(F.coatDefence, it) * G.defence) * this._bonus.defence,
      move: 'idle', mt: 0, swing: 0, skills: d.skills.map(k => ({ name: k.name, icon: k.icon, kind: k.kind, points: k.points, wait: k.wait, cd: 0 })), fx: FX(), trait: { name: d.trait.name, n: 0, max: d.trait.max || (B.passive[d.trait.name] || {}).max || 0 }, pas: B.passive[d.trait.name] || null, pasT: 0, early: 0, oiled: 1, haste: 1, run: 1, quick: 1,
      hasUlt: !!d.ult, d, vx: 0, vy: 0, side: 1, stall: 0, settle: 0, home: true, target: null, retarget: 0, sx: 0, sy: 0, st: 0, atkT: -1, atkI: 0, atkHit: false, lock: 0, cast: null, hurtT: 0, firstUlt: true, blockT: 0, _kx: 0, _ky: 0, _kd: 0, dashSpeed: 0, gx: 0, gy: 0, hits4: 0, homeT: 0, pin: 0, pull: 0, pullE: null, pvx: 0, pvy: 0, jx: 0, jy: 0, moving: false, away: false, burnBy: null, burnT: 0, stx: 0, sty: 0
    };
  });
  this.G = o.items && o.book ? o.book.attach(this, o.items) : null;   // GEAR
  this.T = null; { const T = typeof HZTRAITS !== 'undefined' ? HZTRAITS : null; if (T && !o.noOwn) this.T = T.attach(this); }   // OWN: the passives of traits.js
  this._hands = 1; this._pas = this.heroes.some(h => h.pas && (h.trait.name === 'Many Hands' || h.trait.name === 'Nothing Sticks'));
  if (o.places) this.heroes.forEach((h, i) => { h.wish = B.team.places[o.places[i]] ? o.places[i] : null; });   // the places that the player has chosen in the party screen
  this.things = []; this.rhythm = 1; this.noRed = false; this.R = null;   // RULE: the small rule of a stage
  this._places();
  for (const h of this.heroes) { const p = this._slot(h, this.team.x, this.team.y, this.team.dir); h.x = p.x; h.y = p.y; this.ground.keep(h, h.r); h.face = Math.cos(this.team.dir) >= 0 ? 1 : -1; }
  if (o.rule) this.R = o.rule.attach(this);   // RULE
  this._spawn();
}
const P = Fight.prototype;
/* asks the rule of the stage. A rule is an object with any of: spawn wake more hold clear step die damage hurt skill star turned red end, and
 * wait(dt) while the fight is held, walk(e, dt, gap) → true = the rule moved this enemy itself, kill(e) → true = it does not die */
P._rule = function (k, a, b, c, d) { const R = this.R; return R && R[k] ? R[k](a, b, c, d) : undefined; };
P.rnd = function () { let t = this._s = (this._s + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
P.range = function (r) { return r[0] + (r[1] - r[0]) * this.rnd(); };
P.ev = function (e) { if (this.events.length >= EVMAX) this.events.splice(0, 100); this.events.push(e); if (this.T) this.T.event(e); };   // OWN
const tmp = { x: 0, y: 0 };
P._slot = function (h, x, y, dir) { const p = B.team.places[h.place], c = Math.cos(dir), s = Math.sin(dir); return { x: x + c * p[0] - s * p[1], y: y + s * p[0] + c * p[1] }; };

/* who stands where. The player's choice (options.places) wins. A fallen bow hero gives the bow to the strongest one who stands, a Guard first */
P._places = function () {
  const up = this.heroes.filter(h => !h.down), rest = this.heroes.slice(), O = B.team.order, take = (pl, h) => { h.place = pl; rest.splice(rest.indexOf(h), 1); };
  const pool = up.length ? up : this.heroes;
  let bow = pool.find(h => h.wish === 'bow') || pool.find(h => h.role === 'guard') || pool.reduce((a, b) => b.hpMax > a.hpMax ? b : a); take('bow', bow); const free = { stern: 1, port: 1, star: 1 };
  for (const h of rest.slice()) if (free[h.wish]) { free[h.wish] = 0; take(h.wish, h); }
  const pick = (roles, any) => { for (const r of roles) { const h = rest.find(q => q.role === r && !q.down) || rest.find(q => q.role === r); if (h) return h; } return any ? rest[0] : null; };
  for (const pl of ['stern', 'port', 'star']) if (free[pl] && rest.length) take(pl, pick(O[pl], true));
};
P._move = function (o, m) { if (o.move !== m) { o.move = m; o.mt = 0; } };
P._up = function () { let n = 0; for (const h of this.heroes) if (!h.down) n++; return n; };
{ const f = P._up; P._up = function () { return f.call(this) || (this.G ? this.G.climbing() : 0); }; }   // GEAR
P._enemy = function (id) { for (const e of this.enemies) if (e.id === id && !e.dead) return e; return null; };

/* ---------- groups */
/* data of an enemy: the own list of the stage wins */
P._def = function (id) { return typeof id === 'string' ? (this.stage.mobs && this.stage.mobs[id]) || MOBS[id] : id; };
P._few = function (k) { if (this.stage.few === 0) return 1; const n = min(4, this.heroes.length), m = this.stage.few && this.stage.few[k]; return m ? m[n] : B.few[k][n]; };      // stage.few = 0: the stage was already made for the size of its party. stage.few = { hp: [...], attack: [...] }: its own numbers
/* the list of a group for this party: a small party meets fewer enemies. The biggest number goes down first, a boss or a thing always stays */
P._cut = function (list) {
  const L = list.map(q => [q[0], q[1]]), share = this.stage.few === 0 ? 1 : min(1, this._few('count') / B.few.count[this.stage.team || 4]), can = L.filter(q => { const d = this._def(q[0]); return d.kind === 'normal' && !d.thing; }); let n = 0; for (const q of can) n += q[1];
  let less = n - max(1, Math.round(n * share)); while (less-- > 0) { let b = can[0]; for (const q of can) if (q[1] > b[1]) b = q; if (b[1] > 0) b[1]--; } return L.filter(q => q[1] > 0);
};
P._add = function (id, x, y, g, sleeping) {
  const d = this._def(id), F = B.formulas, C = B.enemy[d.kind], L = this.level, gg = g || {};
  const hp = Math.round(curve(F.enemyHp, L) * C.hp * d.hp * (gg.hp || 1) * this._few('hp'));
  const e = {
    id: this._id++, kind: d.id, name: d.name, boss: d.kind !== 'normal', cls: d.kind, x, y, z: d.fly || 0, r: d.r, face: -1, hp, hpMax: hp, atk: curve(F.enemyAttack, L) * C.attack * d.attack * (gg.attack || 1) * this._few('attack') * this.help, def: curve(F.enemyDefence, L) * C.defence * d.defence,
    move: 'idle', attack: null, mt: 0, star: null, stumble: 0, fx: FX(), crack: 1, phase: 1, d, awake: !sleeping, dead: false, deadT: 0, ang: null, vx: 0, vy: 0, ox: x, oy: y, smallOn: null, side: 1, stall: 0, settle: 0, small: this.range(B.small.every) * 0.6, smallT: -1, wind: null, rest: 0, dir: PI, last: 0, gx: x, gy: y, think: 0, lunge: 0, lx: 0, ly: 0, hurtT: 0, shove: 0, sxv: 0, syv: 0, pin: 0, lone: 0, direct: 0, used: {}, _kx: 0, _ky: 0, _kd: 0
  };
  if (!gg.enter) this.ground.keep(e, min(e.r, 1.2)); this.enemies.push(e); return e;
};
/* the first group of a place stands in one or two rows and waits */
P._spawnBand = function (g) {
  const L = [], Q = B.band, D0 = this.ground.y1, mid = D0 / 2; this.ground.x0 = this.place ? this.place.x - (this.place.w || Q.w) / 2 : 0; this.ground.x1 = g.x + (g.w || Q.w) / 2; this.goal = g; for (const l of this._cut(g.list)) for (let k = 0; k < l[1]; k++) L.push(l[0]);
  const def = id => this._def(id); L.sort((a, b) => def(a).far - def(b).far);
  const rows = L.length <= 3 ? L.length : Math.ceil(L.length / 2), w = (g.w || Q.w) / 2;
  L.forEach((id, i) => { const c = Math.floor(i / rows), n = c ? L.length - rows : rows, r = i - c * rows, d = def(id); this._add(id, min(g.x + (g.first === undefined || typeof g.first === 'string' ? Q.first : g.first) + c * 2.1 + (r % 2 ? 0.55 : 0), g.x + w - d.r - 0.4), mid + (r - (n - 1) / 2) * min(2.3, 5 / max(1, n - 1)) + (this.rnd() - 0.5) * 0.4, g, true); });
  this._awake = false; this.nextAt = { x: g.x, y: mid }; this._first = typeof g.first === 'string' ? g.first : null; this._second = null; this._rule('spawn', g, this.wave);   // RULE
};
/* a group with enter: true comes to the place where the team already is. from: right, left or both */
P._spawnIn = function (g) {
  this.goal = this.place = g; this._awake = false; this._second = null; this._first = typeof g.first === 'string' ? g.first : null; let i = 0;
  for (const l of this._cut(g.list)) for (let k = 0; k < l[1]; k++) { const side = g.from === 'left' ? -1 : g.from === 'both' ? (i % 2 ? -1 : 1) : 1; this._enter(l[0], side, { hp: g.hp, attack: g.attack }, (g.from === 'both' ? i >> 1 : i) * 1.15); i++; }
  this._rule('spawn', g, this.wave); this._wake();   // RULE
};
/* one enemy walks in from outside the picture. side: 1 from the right, -1 from the left */
P._enter = function (id, side, g, back) {
  const p = this.place, w = (p.w || B.band.w) / 2, e = this._add(id, p.x + side * (B.band.out + (back || 0)), 0.9 + this.rnd() * (this.ground.y1 - 1.8), Object.assign({ enter: true }, g), false);
  e.enter = side; e.gx = p.x + side * (w - e.r - 1.2); e.gy = e.y; e.rest = 0.4; e.face = -side; return e;
};
P._enterStep = function (e, dt) {
  const v = max(e.d.speed * 1.5, B.band.enter), dx = e.gx - e.x; if (abs(dx) <= v * dt) { e.enter = 0; e.x = e.gx; e.ang = null; return; }
  e.x += Math.sign(dx) * v * dt; e.face = dx > 0 ? 1 : -1; this._move(e, 'walk');
};
/* the second group of a place comes when nearly nobody of the first one is left */
P._more = function () {
  const S = this._second; if (!S || this.phase !== 'fight') return; let n = 0; for (const e of this.enemies) if (!e.dead) n++;
  if (!S.list.length) { this._second = null; return; } if (n > B.band.next && this._groupT < B.band.late) return; let i = 0, room = B.band.atOnce - n; const from = S.from || 'right';
  while (S.list.length && room-- > 0) { const id = S.list.shift(), side = from === 'left' ? -1 : from === 'both' ? (S.k++ % 2 ? -1 : 1) : 1; this._enter(id, side, S.g, i++ * 1.15); }
  if (!S.list.length) this._second = null; this._warnT = max(this._warnT, 2.4); this._groupT = min(this._groupT, B.band.late * 0.5); this.ev({ k: 'more', from }); this._quiet = this._since = 0; this._rule('more', this.wave - 1);   // RULE
};
P._spawn = function () {
  const g = this.stage.groups[this.wave]; if (!g) return; if (this.band) { if (g.enter) this._spawnIn(g); else this._spawnBand(g); return; } let n = 0; for (const l of g.list) n += l[1];
  let i = 0, x0 = g.x, y0 = g.y; const T = this.team, far = B.team.wake + 2.2;
  if (hyp(x0 - T.x, y0 - T.y) < far) { let bd = 1e9; for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, x = T.x + Math.cos(a) * far, y = T.y + Math.sin(a) * far; tmp.x = x; tmp.y = y; if (!this.ground.inside(x, y)) continue; this.ground.keep(tmp, 1.6); const d = hyp(tmp.x - g.x, tmp.y - g.y) + max(0, far - hyp(tmp.x - T.x, tmp.y - T.y)) * 3; if (d < bd) { bd = d; x0 = tmp.x; y0 = tmp.y; } } }   // never on top of the team
  for (const l of g.list) for (let k = 0; k < l[1]; k++) { const a = i / n * TAU + 0.6, r = n === 1 ? 0 : n > 4 ? 1.9 : 1.4; this._add(l[0], x0 + Math.cos(a) * r, y0 + Math.sin(a) * r * 0.9, g, true); i++; }
  this._awake = false; this.nextAt = { x: x0, y: y0 }; this._first = g.first || null;
};
P._wake = function () { if (this._awake) return; this._awake = true; this.phase = 'fight'; this.nextAt = null;
  if (this.band) { const g = this.place = this.goal, w = (g.w || B.band.w) / 2; this.ground.x0 = g.x - w; this.ground.x1 = g.x + w; if (g.second) { const l = []; for (const q of this._cut(g.second)) for (let k = 0; k < q[1]; k++) l.push(q[0]); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } if (l.length) this._second = { list: l, from: g.from, g: { hp: g.hp, attack: g.attack }, k: this.rnd() < 0.5 ? 0 : 1 }; } }
  for (const e of this.enemies) e.awake = true; this.wave++; this._quiet = this._groupT = this._since = 0; this._limit = B.stall.after[this.enemies.some(e => e.cls === 'boss') ? 'boss' : this.enemies.some(e => e.cls === 'mini') ? 'mini' : 'normal']; this._warnT = B.rhythm.first; this.ev({ k: 'wave', n: this.wave }); for (const h of this.heroes) if (h.pas && h.trait.name === 'Early Round') { h.early = 1; for (const s of h.skills) s.cd = 0; } this._rule('wake', this.stage.groups[this.wave - 1], this.wave - 1); };   // RULE

/* ---------- orders */
P.order = function (o) {
  if (this.result || !o) return { ok: false, why: 'down' };
  if ((o.type === 'go' && !(isFinite(o.x) && isFinite(o.y))) || (o.type === 'hull' && [o.x, o.y, o.dir].some(v => v !== undefined && !isFinite(v)))) return { ok: false, why: 'wait' };
  const T = this.team; this.stat.orders++;
  switch (o.type) {
    case 'go': { if (this.R && this.R.tap && this.R.tap(o)) return { ok: true, tap: true };   // RULE: a tap on somebody who listens (Ilo and his lamp)
      this._aimOff(); T.approach = false; this._walk(o.x, o.y, 'go'); this.ev({ k: 'order', type: 'go', x: this._way[this._way.length - 1].x, y: this._way[this._way.length - 1].y }); return { ok: true }; }
    case 'next': {
      this._aimOff(); if (!this.nextAt) return { ok: false, why: 'wait' };
      if (this.nextAt.exact) { T.approach = false; this._walk(this.nextAt.x, this.nextAt.y, 'go'); this.ev({ k: 'order', type: 'next', x: this.nextAt.x, y: this.nextAt.y }); return { ok: true }; }   // RULE: a goal that is no fight place
      if (this.band) { T.approach = false; this._walk(this.nextAt.x - B.band.wakeAt + 0.8, T.y * 0.4 + this.nextAt.y * 0.6, 'go'); this.ev({ k: 'order', type: 'next', x: this._way[0].x, y: this._way[0].y }); return { ok: true }; }
      const dx = T.x - this.nextAt.x, dy = T.y - this.nextAt.y, d = hyp(dx, dy) || 1, k = min(d, B.team.stopBefore + 0.4) / d; T.approach = false;
      this._walk(this.nextAt.x + dx * k, this.nextAt.y + dy * k, 'go'); T.dir = Math.atan2(this.nextAt.y - T.y, this.nextAt.x - T.x); this.ev({ k: 'order', type: 'next', x: this.nextAt.x, y: this.nextAt.y }); return { ok: true };
    }
    case 'focus': {
      this._aimOff(); const e = this._enemy(o.id); if (!e) return { ok: false, why: 'down' };
      T.focus = e.id; T.approach = true; this._farT = 0; for (const h of this.heroes) { h.retarget = 0; h.target = null; }
      this._turn(Math.atan2(e.y - T.y, e.x - T.x)); this._approach(e, true); this.ev({ k: 'order', type: 'focus', x: e.x, y: e.y }); return { ok: true };
    }
    case 'aim': { if (o.on) { this._aim = true; } else this._aimOff(); return { ok: true }; }
    case 'hull': {
      this._aimOff(); T.approach = false; const d = o.dir === undefined ? T.dir : o.dir, x = o.x === undefined ? T.x : o.x, y = o.y === undefined ? T.y : o.y;
      let hx = x, hy = y; for (const e of this.enemies) if (e.star && !e.dead && this._inCone(e, x, y, d)) { const l = hyp(e.x - x, e.y - y) || 1, need = B.team.places.bow[0] + e.r + 0.5; if (l < need) { hx = e.x - (e.x - x) / l * need; hy = e.y - (e.y - y) / l * need; } }   // room for the bow in front of a near enemy
      this._turn(wrap(d)); this._walk(hx, hy, 'hull', d);
      const q = this._way[this._way.length - 1];
      for (const e of this.enemies) if (e.star && !e.dead && this._inCone(e, q.x, q.y, T.dir)) e.star.turned = true;
      this.ev({ k: 'order', type: 'hull', x: q.x, y: q.y }); return { ok: true };
    }
    case 'skill': return this._skill(this.heroes[o.hero], o.slot, false);
    case 'ult': return this._ult(this.heroes[o.hero]);
    case 'party': return this._partySkill();
    case 'auto': this.auto = !!o.on; return { ok: true };
    case 'careful': this.careful = !!o.on; return { ok: true };
  }
  return { ok: false, why: 'wait' };
};
P._no = function (why) { this.ev({ k: 'no', why }); return { ok: false, why }; };
P._aimOff = function () { this._aim = false; };
P._turn = function (dir) { this._turnFrom = this._dirNow(); this.team.dir = wrap(dir); this._turnT = 0; };
P._dirNow = function () { const T = this.team; if (this._turnT >= 1) return T.dir; return this._turnFrom + wrap(T.dir - this._turnFrom) * this._turnT; };
P._walk = function (x, y, mode, dir) {
  const T = this.team; tmp.x = x; tmp.y = y; this.ground.keepTeam(tmp); const tx = tmp.x, ty = tmp.y, d = hyp(tx - T.x, ty - T.y);
  this._way = this.ground.way(T.x, T.y, tx, ty); this._wt = 0; T.mode = mode; T.moving = d > 0.05;
  if (mode === 'go') { if (d > 0.3) { T.dir = Math.atan2(this._way[0].y - T.y, this._way[0].x - T.x); } this._turnT = 1; }
  this._walkT = 0; this._short = d < 3.2;
  for (const h of this.heroes) { h.home = true; h.homeT = 0; h.stall = 0; h.settle = 0; h.dashSpeed = 0; this._stop(h); }
  if (mode === 'hull') this._brace = max(this._brace, 0.45);
};
P._stop = function (h) { h.atkT = -1; h.target = null; h.retarget = 0; if (h.move === 'attack') this._move(h, 'idle'); if (h.lock > 0.14) h.lock = 0.14; };
P._approach = function (e, now) {
  const T = this.team, D0 = B.team.places.bow[0] + e.r + 1.1, dx = T.x - e.x, dy = T.y - e.y, d = hyp(dx, dy) || 1;
  if (d <= D0 + 0.7 && d >= e.r + 1.7) { if (now) { this._way.length = 0; T.moving = false; } return; }
  tmp.x = e.x + dx / d * D0; tmp.y = e.y + dy / d * D0; this.ground.keepTeam(tmp);
  this._way = this.ground.way(T.x, T.y, tmp.x, tmp.y); T.mode = 'focus'; T.moving = true; this._walkT = 0;
  if (now) for (const h of this.heroes) { h.home = false; if (h.atkT >= 0 || h.move === 'attack') this._stop(h); }
};
P._inCone = function (e, x, y, dir) { return abs(wrap(Math.atan2(e.y - y, e.x - x) - dir)) <= B.star.cone * D + 1e-6; };

/* ---------- skills */
P._cost = function (h, s) { const k = h.skills[s]; return max(0, k.points - (h.trait.name === 'Charge' && h.trait.max && h.trait.n >= h.trait.max ? 1 : 0)); };
{ const f = P._cost; P._cost = function (h, s) { const c = f.call(this, h, s); return this.G ? this.G.cost(h, s, c) : c; }; }   // GEAR
{ const f = P._cost; P._cost = function (h, s) { const c = f.call(this, h, s); return this.T ? max(0, this.T.cost(h, s, c)) : c; }; }   // OWN
P._edge = function (a, e) { return hyp(a.x - e.x, a.y - e.y) - e.r; };
/* the best enemy for a skill: the ring first, else the one with the most others near it */
P._best = function (h, reach, area) {
  let b = null, bv = -1e9; const f = this.team.focus;
  for (const e of this.enemies) {
    if (e.dead || !e.awake) continue; const d = this._edge(h, e); if (d > reach) continue;
    let v = -d * 0.12 + (e.id === f ? 2.5 : 0) + (e.boss ? 0.8 : 0) + (e.star ? 0.6 : 0) - (e.d.thing ? 2 : 0);
    if (area) for (const q of this.enemies) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) - q.r < area) v += 1;
    if (v > bv) { bv = v; b = e; }
  }
  return b;
};
P._skill = function (h, slot, byAuto) {
  if (!h) return { ok: false, why: 'down' }; const s = h.skills[slot], k = h.d.skills[slot]; if (!s || s.hidden) return { ok: false, why: 'down' };
  if (h.down) return byAuto ? { ok: false, why: 'down' } : this._no('down');
  if (h.fx.stun > 0 || h.lock > 0.2) return byAuto ? { ok: false, why: 'wait' } : this._no('wait');
  if (s.cd > 0) return byAuto ? { ok: false, why: 'wait' } : this._no('wait');
  if (s.blank) return byAuto ? { ok: false, why: 'blank' } : this._no('blank');   // RULE: a moth has eaten the word (chapter 7)
  const c = this._cost(h, slot); if (this.sp < c) return byAuto ? { ok: false, why: 'points' } : this._no('points');
  let e = null;
  if (k.factor > 0 || k.status || k.pull || k.stagger || k.lure) {   // OWN lure
    const reach = k.shape === 'arc' ? k.size + 3 : k.shape === 'circle' ? (k.range || 3.2) : k.shape === 'ring' ? k.size + 1.5 : k.size;
    e = k.aim && this._aimed(h, reach, k.aim) || this._best(h, reach, k.shape === 'circle' ? k.size : k.shape === 'arc' || k.shape === 'ring' ? 2 : 0);   // OWN aim
    if (!e && !k.fshape) return byAuto ? { ok: false, why: 'far' } : this._no('far');
  }
  this.sp -= c; this.stat.points += c; this.stat.skills++; s.cd = s.wait;
  if (this.G) this.G.skill(h, slot, c);   // GEAR
  if (this.T) this.T.skill(h, slot, c);   // OWN
  this._rule('skill', h, slot, c);   // RULE
  let boost = 1, wide = 1;
  if (h.trait.max && h.trait.n > 0) {
    if (h.trait.name === 'Wind') { boost += 0.15 * h.trait.n; wide += 0.1 * h.trait.n; h.trait.n = 0; }
    else if (h.trait.name === 'Heat') { boost += 0.25 * h.trait.n; h.trait.n = 0; }
    else if (h.trait.name === 'Charge' && h.trait.n >= h.trait.max) h.trait.n = 0;
    else if (h.trait.name === 'Hollow Wood' && s.kind === 'stop') { wide += h.pas.wide * h.trait.n; h.trait.n = 0; }
    else if (h.trait.name === 'Return Post' && h.trait.n >= h.trait.max && k.factor > 0) { boost += h.pas.skill; h.trait.n = 0; }
  }
  if (k.name === 'Everything You Have' && this.sp > 0) { boost += 0.8 * this.sp; this.stat.points += this.sp; this.sp = 0; }      // Leander: the lamp eats all other points of the team, and each one makes the fire bigger
  this._gain(h, B.ult.perPoint * s.points);
  h.atkT = -1; if (byAuto) boost *= B.auto.force; h.cast = { k, slot, e: e ? e.id : 0, boost, wide, t: 0.16, m: B.points.mult[s.points] }; h.lock = h.home || this._brace > 0 ? 0.18 : 0.42; h.stall = 0;
  this._move(h, 'skill'); h.mt = 0; if (e) this._look(h, e.x);
  if (e && (k.shape === 'arc' || k.dash || k.hop)) {   // OWN hop           // a short jump to the enemy, so that the hit lands
    const gap = this._edge(h, e) - h.r - (k.dash ? 0 : max(0.6, k.size - 1.3)); if (gap > 0) { const l = hyp(e.x - h.x, e.y - h.y) || 1; h.jx = (e.x - h.x) / l * min(gap, 3.2) / 0.16; h.jy = (e.y - h.y) / l * min(gap, 3.2) / 0.16; } else h.jx = h.jy = 0;
  } else h.jx = h.jy = 0;
  this.ev({ k: 'skill', hero: h.i, slot, name: s.name, x: e ? e.x : h.x, y: e ? e.y : h.y, dir: e ? Math.atan2(e.y - h.y, e.x - h.x) : this.team.dir, r: (k.size || 1) * wide });
  return { ok: true };
};
P._look = function (o, x) { const d = x - o.x; if (abs(d) > 0.3) o.face = d > 0 ? 1 : -1; };
/* a hero looks at his target while he steps to it, and where he runs on a longer way */
P._gaze = function (h, why, left, vx) { const e = h.target ? this._enemy(h.target) : null; if (e && (why === 3 || why === 5 && left < 1.6) && this._edge(h, e) < 3.5) this._look(h, e.x); else if (abs(vx) > 1.2) h.face = vx > 0 ? 1 : -1; };
P._cast = function (h, c) {
  if (this.G) this.G.cast(h, c);   // GEAR
  if (this.T) this.T.cast(h, c);   // OWN
  if (h.early && c.k.heal) { h.early = 0; c.boost *= h.pas.heal; }
  if (h.trait.name === 'Backstroke' && h.pas && !c.gearAgain) this._later.push({ t: h.pas.after, h, back: { k: c.back || Object.assign({}, c.k, { status: null, stagger: 0, pull: 0, boost: 0 }), slot: c.slot, e: c.e, boost: c.boost * h.pas.again, wide: c.wide, t: 0, m: c.m, gearAgain: true } });
  const k = c.k, e0 = c.e ? this._enemy(c.e) : null, m = c.m * c.boost;
  const friendly = k.fshape || k.shape;
  if (k.heal || k.shield || k.boost) {
    const H = (k.heal || 0) / 100 * c.boost * this._bonus.heal, S = (k.shield || 0) / 100 * c.boost;
    if (friendly === 'pool') this.zones.push({ kind: k.zone || 'broth', x: this.team.x, y: this.team.y, r: (k.fsize || k.size) * c.wide, t: 0, dur: k.over || 6, heal: H / ((k.over || 6) * 2), tick: 0.5, own: h.i });
    else if (friendly === 'party') { for (const q of this.heroes) if (!q.down) { if (H) this._heal(q, H * q.hpMax, h); if (S) this._shield(q, S * q.hpMax); if (k.boost) q.fx.boost = max(q.fx.boost, B.effects.boost.sec * this._bonus.effect); } }
    else { const q = c.to = k.to ? this._friend(h, k.to) : k.boost ? this._strongest() : this._weakest(); if (q) {   // OWN to
       if (H) this._heal(q, H * q.hpMax, h); if (S) this._shield(q, S * q.hpMax * 1.3); if (k.boost) { q.fx.boost = max(q.fx.boost, B.effects.boost.sec * 1.25 * this._bonus.effect); } } }
  }
  if (k.sooner || k.clean || k.gives || k.gauge || k.sail) this._gifts(k, friendly === 'party' || friendly === 'pool' ? this.heroes : [c.to || (k.to ? this._friend(h, k.to) : h)]);   // OWN
  if (!(k.factor > 0 || k.status || k.pull || k.stagger || k.lure) || !e0 && k.shape !== 'arc' && k.shape !== 'ring') return;   // OWN lure
  const dir = e0 ? Math.atan2(e0.y - h.y, e0.x - h.x) : this.team.dir, hits = k.hits || [1];
  const area = { k, m, wide: c.wide, dir, x: h.x, y: h.y, e: c.e };
  if (k.shape === 'circle') { area.x = e0.x; area.y = e0.y; if (k.zone) this.zones.push({ kind: k.zone, x: e0.x, y: e0.y, r: k.size * c.wide, t: 0, dur: k.pull || k.over || 1, heal: 0, tick: 0, own: h.i }); }
  if (k.shape === 'shot') { if (k.split) this._split(h, e0, k, k.factor * m, area); else this._shoot(h, e0, 'bright', k.factor * m, k, area); return; }   // OWN split
  if (hits.length === 1) this._strike(h, area, k.factor * m, true, 'skill');
  else for (let i = 0; i < hits.length; i++) this._later.push({ t: (i + 0.5) * (k.over || 1) / hits.length, h, area, f: k.factor * m * hits[i], first: i === 0, src: 'skill' });
};
/* Backstroke: the skill acts once more. When its enemy is gone, it takes the next one */
P._again = function (h, c) {
  if (h.down || h.fx.stun > 0) return; const k = c.k; if (k.factor > 0 && !this._enemy(c.e)) { const e = this._best(h, k.shape === 'circle' ? (k.range || 3.2) + 1 : (k.size || 3) + 1, 0); if (!e && !k.heal && !k.shield) return; c.e = e ? e.id : 0; } this._cast(h, c);
};
/* all enemies in the area get the hit */
P._strike = function (h, A, f, first, src, big) {
  const k = A.k; let n = 0, got = null, gd = 1e9, main = A.e; const less = src === 'ult' ? B.ult.others : B.points.others;
  if (f > 0 && !(main && this._enemy(main))) { let d0 = 1e9; main = 0; for (const e of this.enemies) if (!e.dead && e.awake) { const d = hyp(e.x - A.x, e.y - A.y) - (e.boss ? 9 : 0); if (d < d0) { d0 = d; main = e.id; } } }
  for (const e of this.enemies) {
    if (e.dead || !e.awake) continue; const dx = e.x - A.x, dy = e.y - A.y, d = hyp(dx, dy); let ok = false;
    if (k.shape === 'all') ok = d < k.size;
    else if (k.shape === 'circle' || k.shape === 'ring') ok = d - e.r <= k.size * A.wide;
    else if (k.shape === 'arc') ok = d - e.r <= k.size * A.wide && (d < e.r + 0.7 || abs(wrap(Math.atan2(dy, dx) - A.dir)) <= k.ang / 2 + Math.asin(min(1, e.r / d)));
    else if (k.shape === 'line') { const a = dx * Math.cos(A.dir) + dy * Math.sin(A.dir), b = abs(-dx * Math.sin(A.dir) + dy * Math.cos(A.dir)); ok = a > -0.6 && a - e.r < k.size && b - e.r < k.w / 2 * A.wide; if (ok && a < gd) { gd = a; got = e; } }
    if (!ok || k.one && e.id !== main) continue; n++;   // OWN one
    if (f > 0) this._hurtEnemy(h, e, e.id === main ? f : f * less, src, big);
    if (first && f > 0 && src === 'skill' && !e.dead && !e.boss && !e.d.thing && h.trait.name === 'Hollow Boom' && h.pas) this._boom(h, e, f);
    if (first && !e.dead) {
      if (k.status && !(k.firstOnly)) this._effect(e, k.status, k.dur, h, k.crack);
      if (k.stagger && !e.boss) this._effect(e, 'stun', k.stagger, h);
      if (k.pull && !e.boss) { const l = max(d, 0.01), w = max(0, d - 0.7); e.shove = k.pull; e.sxv = -dx / l * w / k.pull; e.syv = -dy / l * w / k.pull; this._breakStar(e); }
      if (k.also || k.push || k.lure) this._more2(h, A, e);   // OWN
      if (k.throw && !e.boss) { const s = -dx * Math.sin(A.dir) + dy * Math.cos(A.dir) >= 0 ? 1 : -1; e.shove = 0.25; e.sxv = -Math.sin(A.dir) * s * k.throw * 4; e.syv = Math.cos(A.dir) * s * k.throw * 4; this._breakStar(e); }
    } else if (k.each && k.status && !e.dead) this._effect(e, k.status, k.dur, h, k.crack);   // OWN each
  }
  if (first && k.firstOnly && got && !got.dead) this._effect(got, k.status, k.dur, h, k.crack);
  return n;
};
/* OWN: the fields of a skill that came with the later heroes (x in core/own_changes_*.json). List: game/traits_wishes.md */
P._aimed = function (h, reach, how) { let b = null, bv = -1e9; for (const e of this.enemies) { if (e.dead || !e.awake || e.d.thing) continue; const d = this._edge(h, e); if (d > reach) continue; const v = how === 'far' ? d : how === 'near' ? -d : how === 'low' ? -e.hp / e.hpMax : how === 'big' ? e.hp : e.fx[how] > 0 ? 100 - d + (e.id === this.team.focus ? 5 : 0) : -1e9; if (v > bv) { bv = v; b = e; } } return b; };
P._friend = function (h, how) { if (how === 'self') return h; if (how === 'strong') return this._strongest(); if (how !== 'far') return this._weakest(); let b = h, bd = -1; for (const q of this.heroes) if (!q.down && q !== h) { const d = hyp(q.x - h.x, q.y - h.y); if (d > bd) { bd = d; b = q; } } return b; };
P._gifts = function (k, L) {
  if (k.gives) this._points(k.gives); if (k.sail) this.party.sail = max(this.party.sail, k.sail);
  for (const q of L) if (q && !q.down) { if (k.sooner) for (const s of q.skills) if (s.name !== k.name) s.cd = max(0, s.cd - k.sooner); if (k.clean) for (const f of ['slow', 'weak', 'cracked', 'burn', 'stun']) q.fx[f] = 0; if (k.gauge) this._gain(q, k.gauge); }
};
P._more2 = function (h, A, e) {
  const k = A.k; if (k.also) this._effect(e, k.also, k.alsoDur || k.dur || 3, h, k.crack); if (k.lure) { e.lure = k.lure * (e.boss ? 0.5 : 1); e.lureBy = h; e.direct = e.lure; }
  if (k.push && !e.boss && !e.d.thing) { let dx = e.x - h.x, dy = e.y - h.y; if (k.shape === 'line') { dx = Math.cos(A.dir); dy = Math.sin(A.dir); } else if ((k.shape === 'circle' || k.shape === 'ring') && hyp(e.x - A.x, e.y - A.y) > 0.3) { dx = e.x - A.x; dy = e.y - A.y; } const l = hyp(dx, dy) || 1; e.shove = 0.2; e.sxv = dx / l * k.push / 0.2; e.syv = dy / l * k.push / 0.2; if (k.kind === 'stop') this._breakStar(e); }
};
P._split = function (h, e0, k, f, area) {      // some shots, one after the other, at the nearest enemies
  const L = this.enemies.filter(e => !e.dead && e.awake && !e.d.thing && this._edge(h, e) <= k.size + 1).sort((a, b) => this._edge(h, a) - this._edge(h, b)); if (!L.length) L.push(e0); const n = k.split, one = f * (k.splitF || 1 / n);
  for (let i = 0; i < n; i++) { const id = L[i % L.length].id; this._later.push({ t: 0.02 + i * 0.12, run: () => { const e = this._enemy(id) || this._best(h, k.size + 1, 0); if (e && !h.down) this._shoot(h, e, 'bright', one, k, area); } }); }
};
P._chain = function (s, e) {      // the shot jumps on to the next enemy
  const k = s.k, had = (s.had || []).concat(e.id); if (had.length > k.chain) return; let b = null, bd = k.chainR || 5; for (const q of this.enemies) if (!q.dead && q.awake && had.indexOf(q.id) < 0 && !q.d.thing) { const d = hyp(q.x - e.x, q.y - e.y) - q.r; if (d < bd) { bd = d; b = q; } } if (!b) return;
  const t = max(0.08, hyp(b.x - e.x, b.y - e.y) / 15); this.shots.push({ kind: s.kind, x: e.x, y: e.y, z: 0.8, dx: (b.x - e.x) / t, dy: (b.y - e.y) / t, left: t, h: s.h, e: b.id, f: s.f * (k.chainF === undefined ? 0.6 : k.chainF), k, area: s.area, foe: false, had }); this.ev({ k: 'shot', kind: s.kind, hero: s.h.i, x: e.x, y: e.y });
};
/* Hollow Boom: the enemy flies back. When it meets another enemy or the rope, it takes extra damage */
P._boom = function (h, e, f) {
  const Q = h.pas, dx = e.x - h.x, dy = e.y - h.y, l = hyp(dx, dy) || 1, G = this.ground; let wall = this.band && (dx > 0 ? G.x1 - e.x : e.x - G.x0) - e.r < Q.near && abs(dx) > abs(dy) * 0.5;
  if (!wall) for (const q of this.enemies) if (q !== e && !q.dead && q.awake && ((q.x - e.x) * dx + (q.y - e.y) * dy) / l > -0.2 && hyp(q.x - e.x, q.y - e.y) - q.r - e.r < Q.near) { wall = true; break; }
  e.shove = 0.18; e.sxv = dx / l * Q.push / 0.18; e.syv = dy / l * Q.push / 0.18; if (wall) this._hurtEnemy(h, e, f * Q.extra, 'skill', true);
};
P._shoot = function (h, e, kind, f, k, area) {
  const d = hyp(e.x - h.x, e.y - h.y), t = max(0.06, d / 17); if (this.shots.length > 40) this.shots.shift();
  this.shots.push({ kind, x: h.x, y: h.y, z: 0.8, dx: (e.x - h.x) / t, dy: (e.y - h.y) / t, left: t, h, e: e.id, f, k: k || null, area: area || null, foe: false });
  this.ev({ k: 'shot', kind, hero: h.i, x: h.x, y: h.y });
};
P._breakStar = function (e) { if (e.wind) { e.wind = null; e.star = null; e.attack = null; this._move(e, 'hurt'); e.rest = 0.5; } };
P._effect = function (e, s, dur, h, crack) {
  let d = (dur || 1) * this._bonus.effect; if (e.boss) { if (s === 'stun') { s = 'slow'; } else if (s !== 'burn' && s !== 'cracked') d *= B.effects.bossShare; }
  if (this.G) d = this.G.effect(e, s, d, h, crack);   // GEAR
  if (this.T) d = this.T.effect(e, s, d, h);   // OWN
  if (s === 'stun') { this._breakStar(e); e.smallT = -1; this._move(e, 'stun'); }
  if (s === 'cracked') e.crack = max(e.fx.cracked > 0 ? e.crack : 1, crack || B.effects.cracked.takes);
  if (s === 'burn') { e.burnBy = h; if (!(e.fx.burn > 0 && h && typeof HZTRAITS !== 'undefined' && HZTRAITS.list[h.id])) e.burnT = 1; }   // OWN: a new fire of a later hero on an old one does not stop its clock
  if (e.fx[s] < d) e.fx[s] = d;
};
P._gain = function (h, n) {
  if (this.G) n = this.G.gain(h, n);   // GEAR
  if (this.T) n = this.T.gain(h, n);   // OWN
  if (h.hasUlt) { if (!h.down && h.ult < B.ult.max) { h.ult = min(B.ult.max, h.ult + n); if (h.ult >= B.ult.max && !h.ready) { h.ready = true; this.ev({ k: 'ready', hero: h.i }); } } }
  else { let c = 0; for (const q of this.heroes) if (q.hasUlt && !q.down) c++; if (c) for (const q of this.heroes) if (q.hasUlt && !q.down) this._gain(q, n * B.ult.share / c); }
};
P._weakest = function () { let b = null, v = 9; for (const h of this.heroes) if (!h.down && (h.hp + h.shield * 0.5) / h.hpMax < v) { v = (h.hp + h.shield * 0.5) / h.hpMax; b = h; } return b; };
P._strongest = function () { let b = null, v = -1; for (const h of this.heroes) if (!h.down && h.atk > v) { v = h.atk; b = h; } return b; };
P._heal = function (q, n, by) { if (q.down || n <= 0) return; const a = min(n, q.hpMax - q.hp); q.hp += a; this.stat.healed += a; if (a >= 1) this.ev({ k: 'heal', hero: q.i, n: Math.round(a), x: q.x, y: q.y }); };
{ const f = P._heal; P._heal = function (q, n, by) { f.call(this, q, this.G ? this.G.heal(q, n, by) : n, by); }; }   // GEAR
{ const f = P._heal; P._heal = function (q, n, by) { f.call(this, q, this.T ? this.T.heal(q, n, by) : n, by); }; }   // OWN
P._shield = function (q, n) { q.shield = max(q.shield, n); q.shieldT = B.effects.shieldSec; this.ev({ k: 'shield', hero: q.i }); };

/* ---------- damage */
/* passives that change a hit of their hero */
P._own = function (h, e, src) {
  const N = h.trait.name, Q = h.pas; if (N === 'Greedy Flame') return 1 + Q.each * (this.spMax - this.sp);
  if (N === 'Good Manners' && src !== 'ult') { e.knocks = (e.knocks || 0) + 1; return e.knocks % Q.every ? 1 : Q.hit; } return 1;
};
/* passives that wait for friends who stand near: Many Hands (all hits), Nothing Sticks (waiting time of skills) */
P._friends = function () {
  this._hands = 1; for (const h of this.heroes) h.oiled = 1;
  for (const h of this.heroes) if (h.pas && !h.down) { const N = h.trait.name, Q = h.pas; if (N === 'Many Hands') { let n = 0; for (const q of this.heroes) if (q !== h && !q.down && hyp(q.x - h.x, q.y - h.y) <= Q.near) n++; this._hands = 1 + Q.each * n; } else if (N === 'Nothing Sticks') for (const q of this.heroes) if (!q.down && hyp(q.x - h.x, q.y - h.y) <= Q.near) q.oiled = Q.faster; }
};
P._hurtEnemy = function (h, e, f, src, big) {
  if (this.G) this.G.aim(h);   // GEAR
  if (e.dead) return 0; const F = B.formulas, K = curve(F.K, this.heroLevel), crit = this.rnd() < this._crit;
  let n = h.atk * f * (src === 'normal' ? 1 : this._rank) * K / (K + e.def) * (crit ? B.crit.mult : 1) * (1 - B.spread + 2 * B.spread * this.rnd());
  if (h.pas) n *= this._own(h, e, src); if (this._hands > 1) n *= this._hands;
  if (this.G) n = this.G.damage(h, e, n, src, crit);   // GEAR
  if (this.T) n = this.T.damage(h, e, n, src, crit);   // OWN
  if (this.R && this.R.damage) n = this.R.damage(h, e, n, src, crit);   // RULE
  if (h.fx.boost > 0) n *= B.effects.boost.damage; if (h.fx.weak > 0) n *= B.effects.weak.deals; if (e.fx.cracked > 0) n *= e.crack; if (e.stumble > 0) n *= 1 + B.star.bonus;
  n = max(1, Math.round(n)); const real = min(n, e.hp); e.hp -= n; this.stat[src] += real; this.stat.byHero[h.i] += real; this.stat.hits++; if (n > this.stat.best) this.stat.best = n;
  if (!e.awake) this._wake(); this._since = 0; if (this._quiet < B.stall.quiet) this._quiet = 0;
  this.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit, hero: h.i, enemy: e.id, big: !!big || src !== 'normal' });
  if (this.G) this.G.hit(h, e, n, src, crit);   // GEAR
  if (this.T) this.T.hit(h, e, n, src, crit);   // OWN
  if (e.dead) return n;
  if (e.hp <= 0) { this._kill(e); return n; }
  if (e.boss && B.enemy[e.cls].gates) { const g = B.enemy[e.cls].gates, want = 1 + g.filter(q => e.hp / e.hpMax <= q).length; if (want > e.phase) { e.phase = want; e.rest = max(e.rest, 1); this._warnT = max(this._warnT, 1.4); this.ev({ k: 'phase', enemy: e.id, n: want }); } }
  if (!e.wind && e.move !== 'stun' && e.move !== 'hit') { if (!e.boss || src !== 'normal') { if (e.smallT < 0) { this._move(e, 'hurt'); e.mt = 0; e.hurtT = 0.16; } } }
  return n;
};
P._kill = function (e) { if (this.R && this.R.kill && this.R.kill(e)) return; e.hp = 0; e.dead = true; e.deadT = 0; this.stat.kills++; e.keep = !!e.boss; /* a beaten boss stays on the ground for his last words */ e.star = null; e.wind = null; e.stumble = 0; this._move(e, 'die'); if (this.T) this.T.die(e); this.ev({ k: 'die', enemy: e.id, x: e.x, y: e.y }); this._rule('die', e); this.party.charge = min(100, this.party.charge + B.party.perEnemy); if (this.team.focus === e.id) { this.team.focus = null; this.team.approach = false; } if (e.boss) { this._second = null; for (const q of this.enemies) if (!q.dead && q !== e) this._kill(q); } };
/* a fight that goes nowhere: 1, then more and more */
P._late = function () { return max(this._groupT - this._limit, this._since - B.stall.noHit); };
P._patience = function () { const l = this._late(); if (l <= 0) return 1; const k = Math.ceil(l / B.stall.every); return 1 + B.stall.more * k * (k + 1) / 2; };
P._hurtHero = function (h, e, f, how) {
  if (h.down || this._safe > 0 || this.result) return 0; const F = B.formulas, K = curve(F.K, this.level);
  let n = e.atk * f * this._patience() * K / (K + h.def) * (1 - B.spread + 2 * B.spread * this.rnd()); if (e.fx.weak > 0) n *= B.effects.weak.deals; n *= how === 'small' ? B.enemy[e.cls].small : how === 'byRed' ? B.enemy[e.cls].red : B.enemy[e.cls].star; n = min(n, h.hpMax * B.oneHitCap); n = max(1, Math.round(n));
  if (this.G) n = this.G.hurt(h, e, n, how);   // GEAR
  if (this.T) n = this.T.hurt(h, e, n, how);   // OWN
  if (this.R && this.R.hurt) { n = this.R.hurt(h, e, n, how); if (!(n > 0)) return 0; }   // RULE
  const s = min(h.shield, n); h.shield -= s; const d = n - s; h.hp -= d; this.stat.taken += d; this.stat[how] += d; this._gain(h, B.ult.taken); this.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y });
  if (h.trait.name === 'Hollow Wood' && h.pas) h.trait.n = min(h.trait.max, h.trait.n + 1);
  if (this.G) this.G.hurtDone(h, e, n, how);   // GEAR
  if (this.T) this.T.hurtDone(h, e, n, how);   // OWN
  if (h.hp <= 0) this._fall(h); else if (how !== 'small' && h.lock <= 0 && how !== 'byGuard' && !h.steady /* OWN */) { h.atkT = -1; h.hurtT = 0.3; this._move(h, 'hurt'); h.mt = 0; }
  return n;
};
P._fall = function (h) {
  if (this.G) this.G.fall(h);   // GEAR
  if (this.T) this.T.fall(h);   // OWN
  h.hp = 0; h.down = true; h.falls++; this.stat.falls++; h.downLeft = B.fall.sec + B.fall.more * (h.falls - 1); h.shield = 0; h.atkT = -1; h.cast = null; h.lock = 0; h.target = null; for (const k in h.fx) h.fx[k] = 0; this._move(h, 'down'); h.queue = 0; this._queue = this._queue.filter(q => q !== h.i); this._numq();
  this.ev({ k: 'fall', hero: h.i }); this._warnT = max(this._warnT, B.fall.pause); if (this._up() === 0) this._end(false); else this._places();
};
/* an enemy goes away without a fight: it counts as beaten */
P._leave = function (e) { e.left = true; e.hp = 0; e.dead = true; e.deadT = 0; e.star = null; e.wind = null; e.stumble = 0; this.ev({ k: 'leave', enemy: e.id, x: e.x, y: e.y }); if (this.team.focus === e.id) { this.team.focus = null; this.team.approach = false; } };
/* a moment for the story: the page shows a line or a scene. name: 'wave 2', 'mini 50%' ... */
P.say = function (name, x) { this.ev(Object.assign({ k: 'say', name }, x || {})); };
P._rise = function (h, share) { h.down = false; h.downLeft = 0; h.hp = Math.round(h.hpMax * share); h.home = true; h.homeT = 0; this._move(h, 'idle'); this._places(); this.ev({ k: 'rise', hero: h.i }); };
P._end = function (won) {
  this.phase = won ? 'won' : 'lost'; this.ev({ k: this.phase }); const s = this.stat;
  this.result = { won, sec: Math.round(this.stat.realSteps / 6) / 10, stars: { clear: won, nobodyFell: won && s.falls <= (this.stage.falls || 0), turned: won && s.turned >= min(3, max(1, Math.ceil(s.stars * 0.4))) }, turned: s.turned, blocked: s.blocked, hits: s.hits, skills: s.skills, ults: s.ults, best: s.best, falls: s.falls, stat: { redHits: s.redHits, starHits: s.starHits, stars: s.stars, turned: s.turned, blocked: s.blocked, falls: s.falls, small: s.small, kills: s.kills, skills: s.skills, ults: s.ults } };
  { const q = this._rule('end', won), t = this.result.stars; this.result.list = q || [t.clear, t.nobodyFell, t.turned].map(v => v ? 1 : 0); }   // RULE: the three stars of this stage, [1,0,1]
  this.reds.length = 0; for (const e of this.enemies) { e.star = null; e.wind = null; }
};

/* ---------- ultimate, party skill */
P._numq = function () { for (const h of this.heroes) h.queue = 0; this._queue.forEach((i, n) => { this.heroes[i].queue = n + 1; }); };
P._ult = function (h) {
  if (!h || h.down || !h.hasUlt) return this._no('down'); if (!h.ready) return this._no('charge');
  const p = this._queue.indexOf(h.i); if (p >= 0) return { ok: true };
  let any = false; for (const e of this.enemies) if (!e.dead && e.awake) any = true; if (!any) return this._no('far');
  this._queue.push(h.i); this._numq(); this._nextUlt(); return { ok: true };
};
P._nextUlt = function () {
  if (this.cut || this._ultBusy > 0 || !this._queue.length || this.result) return; let any = false; for (const e of this.enemies) if (!e.dead && e.awake) any = true; if (!any) { this._queue.length = 0; this._numq(); return; }
  const h = this.heroes[this._queue.shift()]; this._numq(); h.ult = 0; h.ready = false; h.atkT = -1; h.cast = null; this._aim = false;
  this.cut = { hero: h.i, name: h.d.ult.name, t: 0, dur: h.firstUlt ? B.ult.eyesFirst : B.ult.eyes }; h.firstUlt = false; this._move(h, 'ult'); h.mt = 0; this.stat.ults++;
};
P._landUlt = function () {
  if (this.G) this.G.ult(this.heroes[this.cut.hero]);   // GEAR
  if (this.T) this.T.ult(this.heroes[this.cut.hero]);   // OWN
  const h = this.heroes[this.cut.hero], u = h.d.ult; this.cut = null; const n = u.hits.length, last = 0.12 + (n - 1) * 0.28; this._ultBusy = last + 0.3; this._safe = last + B.ult.safeAfter; h.lock = last + 0.2;
  const area = { k: u, m: 1, wide: 1, dir: this.team.dir, x: h.x, y: h.y, e: 0 }, e = this._best(h, 14, u.shape === 'line' ? 1.6 : u.size) || null;
  if (e) {
    if (u.shape === 'circle') { let sx = e.x, sy = e.y, c = 1; if (!e.boss) for (const q of this.enemies) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) < u.size) { sx += q.x; sy += q.y; c++; } area.x = sx / c; area.y = sy / c; }
    else if (u.shape === 'line') { area.dir = Math.atan2(e.y - h.y, e.x - h.x); area.x = e.x - Math.cos(area.dir) * u.size / 2; area.y = e.y - Math.sin(area.dir) * u.size / 2; area.long = true; }
    this._look(h, e.x);
  }
  for (let i = 0; i < n; i++) this._later.push({ t: 0.12 + i * 0.28, h, area, f: u.factor * B.ult.mult * u.hits[i], first: i === n - 1, src: 'ult' });
  if (u.heal || u.shield) for (const q of this.heroes) if (!q.down) { if (u.heal) this._heal(q, u.heal / 100 * q.hpMax * this._bonus.heal, h); if (u.shield) this._shield(q, u.shield / 100 * q.hpMax); }
  if (u.reset) { for (const q of this.enemies) this._breakStar(q); this.reds.length = 0; for (const q of this.heroes) for (const s of q.skills) s.cd = 0; this._warnT = max(this._warnT, 2.5); }
  if (u.points) this._points(u.points);
  if (u.boost) for (const q of this.heroes) if (!q.down) q.fx.boost = max(q.fx.boost, u.boost * this._bonus.effect);   // OWN: seconds
  if (u.sooner || u.clean || u.gives || u.gauge || u.sail) this._gifts(u, this.heroes);   // OWN
  this.ev({ k: 'ult', hero: h.i, name: u.name, x: u.shape === 'ring' || u.shape === 'all' ? h.x : u.shape === 'line' ? area.x + Math.cos(area.dir) * u.size / 2 : area.x, y: u.shape === 'ring' || u.shape === 'all' ? h.y : u.shape === 'line' ? area.y + Math.sin(area.dir) * u.size / 2 : area.y, r: u.size, dir: area.dir });
};
P._points = function (n) { const a = min(n, this.spMax - this.sp); this.sp += a; if (n >= 1) this.ev({ k: 'point', n: a }); };
P._partySkill = function () {
  const p = this.party; if (p.charge < 100) return this._no('charge'); p.charge = 0; const Q = B.party;
  if (p.id === 'sail') p.sail = Q.sail.sec;
  else if (p.id === 'bell') { for (const h of this.heroes) { if (h.down) this._rise(h, Q.bell.rise); else this._heal(h, Q.bell.heal * h.hpMax, h); } }
  else if (p.id === 'knot') { for (const h of this.heroes) if (!h.down) { this._shield(h, Q.knot.shield * h.hpMax); h.shieldT = Q.knot.sec; } }
  else this._points(Q.course.points);
  this.ev({ k: 'party', id: p.id }); return { ok: true };
};

/* ---------- Auto skills: the first true line wins, one skill each 1.6 s at most. A skill that Auto uses has 85% of its force (auto.force): a finger is a small step better */
P._autoSkills = function () {
  const A = B.auto, H = this.heroes; let low1 = 0, low2 = 0, low3 = 0, sh = false, boss = false, near = 0, star = false, awake = 0; const T = this.team;
  for (const h of H) if (!h.down) { const q = h.hp / h.hpMax; if (q < A.healOne) low1++; if (q < A.healTwo) low2++; if (q < A.keepFor) low3++; if (h.shield > 0) sh = true; }
  for (const e of this.enemies) if (!e.dead && e.awake) { awake++; if (e.boss) boss = true; if (e.star) star = true; const d = hyp(e.x - T.x, e.y - T.y) - e.r; if (d < A.close + 1.4) near++; }
  let healer = false; for (const h of H) if (!h.down) for (const s of h.skills) if (s.kind === 'heal') healer = true;
  const use = kind => { let best = null, bs = 0, bv = -1; for (const h of H) if (!h.down && h.fx.stun <= 0 && h.lock <= 0.2) for (let s = 0; s < h.skills.length; s++) { const k = h.skills[s]; if (k.kind !== kind || k.cd > 0 || k.hidden || k.blank) continue; const c = this._cost(h, s); if (this.sp < c) continue; if (kind !== 'heal' && healer && low3 > 0 && this.sp - c < A.keep) continue; const v = k.points; if (v > bv) { bv = v; best = h; bs = s; } } return best ? this._skill(best, bs, true).ok : false; };
  if ((low1 > 0 || low2 > 1) && use('heal')) return true;
  if (!awake) return low2 > 0 && this.sp >= A.keep && use('heal');      // on the way to the next group: only heal
  if ((star || this.reds.length) && !sh && use('shield')) return true;
  if ((near >= A.closeCount || star) && use('stop')) return true;
  if (this.sp >= A.boostFrom && use('boost')) return true;
  if (near >= 2 || boss || awake === 1) { if (use('hit')) return true; if (boss && this.sp >= A.boostFrom && use('stop')) return true; }
  if (this.sp >= A.full && (use('hit') || use('stop') || use('shield'))) return true;   // no point is lost
  return false;
};

/* ===================================================================== moving */
/* walks o to (gx,gy) round all others. Gives back the distance that is left */
P._go = function (o, gx, gy, speed, dt, arrive, shove) {
  let dx = gx - o.x, dy = gy - o.y, d = hyp(dx, dy);
  if (d <= arrive || speed <= 0) { o.vx *= 0.5; o.vy *= 0.5; o.stall = 0; return d; }
  let ux = dx / d, uy = dy / d;
  if (d > 1.2 && !this.ground.sees(o.x, o.y, gx, gy)) { const w = this.ground.way(o.x, o.y, gx, gy); ux = w[0].x - o.x; uy = w[0].y - o.y; const l = hyp(ux, uy) || 1; ux /= l; uy /= l; }
  let nx = ux, ny = uy; const look = min(1.9, d + 0.3);
  const see = b => {
    if (b === o || b.dead || b.down || b.hop || b.enter) return; const rx = b.x - o.x, ry = b.y - o.y, rr = o.r + b.r + 0.12, q = hyp(rx, ry); if (q > look + rr || q < 1e-4) return; const al = rx * ux + ry * uy; if (al <= 0) return;
    if (al > d + b.r) return; const la = ux * ry - uy * rx; if (abs(la) >= rr) return; let k = 1 - clamp((q - rr) / look, 0, 1);
    if (shove && b.awake !== undefined && !b.boss) k *= 0.35;
    if (abs(la) > 0.15) o.side = la > 0 ? -1 : 1; const w = k * 1.7 * o.side; nx += -uy * w; ny += ux * w;
  };
  for (const h of this.heroes) see(h); for (const e of this.enemies) see(e);
  const l = hyp(nx, ny) || 1, v = min(speed, d / dt * 0.6), a = 1 - Math.exp(-dt * 22); o.vx += (nx / l * v - o.vx) * a; o.vy += (ny / l * v - o.vy) * a;
  const ox = o.x, oy = o.y; o.x += o.vx * dt; o.y += o.vy * dt; o._want = v * dt; o._ox = ox; o._oy = oy; return d;
};
/* nobody stands in anybody. The figures are wider than their feet: side by side they keep WIDE_ times the distance, so that each one can be seen */
const WIDE_ = 1.4;
P._apart = function (dt) {
  const L = this._bodies || (this._bodies = []); L.length = 0; for (const h of this.heroes) if (!h.down) L.push(h); for (const e of this.enemies) if (!e.dead && !e.hop && !e.enter) L.push(e);
  for (let it = 0; it < 2; it++) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j]; let dx = (b.x - a.x) / WIDE_, dy = b.y - a.y; const rr = a.r + b.r; if (abs(dx) > rr || abs(dy) > rr) continue; let d = hyp(dx, dy); if (d >= rr) continue; if (d < 1e-4) { dx = 1; dy = 0.3; d = 1; }
    const ae = a.awake !== undefined, be = b.awake !== undefined; let wa = ae ? (a.boss ? 0.02 : 0.6) : 0.5, wb = be ? (b.boss ? 0.02 : 0.6) : 0.5;
    if (!ae && be && !b.boss) { wa = a.moving ? 0.25 : 0.12; wb = 1; } if (ae && !a.wind === false) wa *= 0.3; if (be && !b.wind === false) wb *= 0.3; if (ae && a.d.speed <= 0 && (a.boss || a.d.thing)) wa = 0; if (be && b.d.speed <= 0 && (b.boss || b.d.thing)) wb = 0;
    if (a.boss && b.pin > 0) { wa = 1; wb = 0.1; } if (b.boss && a.pin > 0) { wb = 1; wa = 0.1; }      // a hero at the edge is not pressed through it: the big one steps back
    if (!ae && !be) { wa = a.moving ? 1 : 0.35; wb = b.moving ? 1 : 0.35; }
    const s = wa + wb || 1, p = min(rr - d, 9 * dt) * (it ? 0.5 : 0.8), qx = dx / d * p * WIDE_, qy = dy / d * p; a.x -= qx * wa / s; a.y -= qy * wa / s; b.x += qx * wb / s; b.y += qy * wb / s;
  }
  for (const a of L) { const x = a.x, y = a.y; this.ground.keep(a, min(a.r, 1.2)); if (a.pin > 0) a.pin -= dt; if (abs(a.x - x) + abs(a.y - y) > 1e-5) a.pin = 0.2; }
  for (const h of this.heroes) if (h.down) this.ground.keep(h, h.r);
};
P._inRed = function (x, y, r) { for (const q of this.reds) if (redHas(q, x, y, r)) return true; return false; };
function redHas(q, x, y, r) {
  const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy);
  if (q.shape === 'circle') return d < q.r + r; if (q.shape === 'ring') return d < q.r + r && d > q.r2 - r;
  if (q.shape === 'arc') return d < q.r + r && (d < 0.4 || abs(wrap(Math.atan2(dy, dx) - q.dir)) < q.ang / 2 + (r > 0 ? Math.asin(min(1, r / d)) : 0));
  const a = dx * Math.cos(q.dir) + dy * Math.sin(q.dir), b = abs(-dx * Math.sin(q.dir) + dy * Math.cos(q.dir)); return a > -0.3 - r && a < q.len + r && b < q.w / 2 + r;
}

/* ---------- the team walks */
P._teamStep = function (dt) {
  const T = this.team, run = B.team.speed * (this.party.sail > 0 ? B.party.sail.run : 1);
  if (this._turnT < 1) { const a = abs(wrap(T.dir - this._turnFrom)); this._turnT = min(1, this._turnT + dt / (B.team.turnSec * max(0.35, a / (PI / 2)) * 0.62)); }
  if (this._way.length) {
    const q = this._way[0], dx = q.x - T.x, dy = q.y - T.y, d = hyp(dx, dy); this._walkT += dt; let lag = 0; for (const h of this.heroes) if (!h.down) { const s = this._slot(h, T.x, T.y, T.dir); lag = max(lag, hyp(s.x - h.x, s.y - h.y)); }
    let v = T.mode === 'hull' && this._short ? B.team.turnSpeed : run; if (T.mode !== 'hull' && lag > 2.4) v *= 0.55;
    if (d <= v * dt + 1e-3) { T.x = q.x; T.y = q.y; this._way.shift(); if (this._way.length && T.mode !== 'hull') { T.dir = Math.atan2(this._way[0].y - T.y, this._way[0].x - T.x); this._turnT = 1; } }
    else { T.x += dx / d * v * dt; T.y += dy / d * v * dt; }
    if (T.mode === 'focus') { const e = this._enemy(T.focus); if (e) T.dir = Math.atan2(e.y - T.y, e.x - T.x); }
    T.moving = this._way.length > 0 || T.mode !== 'focus';
  } else if (T.moving) { let far = false; for (const h of this.heroes) if (!h.down && h.home) far = true; if (!far) T.moving = false; }
  if (T.focus && T.approach) {                         // the ring moved away: walk up again
    const e = this._enemy(T.focus); if (!e) { T.focus = null; T.approach = false; }
    else { const d = hyp(e.x - T.x, e.y - T.y), D0 = B.team.places.bow[0] + e.r + 1.1; if (d > D0 + 1.5) { this._farT += dt; if (this._farT > 0.25 && (!this._way.length || this._walkT > 0.4)) { this._approach(e, false); this._farT = 0.1; } } else this._farT = 0; }
  }
  if (!this._awake) { if (this.band && this.goal && T.x > this.goal.x - B.band.wakeAt) this._wake(); else for (const e of this.enemies) if (!e.dead && hyp(e.x - T.x, e.y - T.y) - e.r < B.team.wake) { this._wake(); break; } }
};
P._leash = function (h) { const L = B.team.leash; return h.place === 'stern' && !this._ranged(h) ? L.port : L[h.place]; };      // a sword at the stern still runs forward to hit
P._range = function (h) { return h.d.reach; };
P._ranged = function (h) { return h.role === 'shooter' || h.role === 'caller' || h.role === 'healer' || h.role === 'binder'; };
P._target = function (h) {
  const T = this.team, sl = this._slot(h, T.x, T.y, T.dir), rg = this._ranged(h), lim = (rg && h.role !== 'binder' ? 0.4 : this._leash(h)) + h.d.reach, f = T.focus; let b = null, bv = -1e9;
  for (const e of this.enemies) {
    if (e.dead || !e.awake) continue; const p = hyp(e.x - sl.x, e.y - sl.y) - e.r; if (p > lim) continue; if (e.id === f) return e;
    let v = -this._edge(h, e) - p * 0.25; if (e === h.target) v += 1.4; if (e.star) v += 0.4; if (e.d.thing) v -= 4; v += (1 - e.hp / e.hpMax) * 0.8; if (v > bv) { bv = v; b = e; }
  }
  return b;
};
/* a free place beside the enemy */
P._stand = function (h, e) {
  const T = this.team, sl = this._slot(h, T.x, T.y, T.dir), R = e.r + min(h.d.reach * 0.72, 1.6) + 0.05, a0 = Math.atan2(h.y - e.y, h.x - e.x), le = this._leash(h); let best = null, bv = 1e9; const inRed = this._inRed(h.x, h.y, 0.2);
  for (let i = 0; i < 11; i++) {
    const k = (i + 1 >> 1) * (i & 1 ? 1 : -1), a = a0 + k * 0.5; tmp.x = e.x + Math.cos(a) * R; tmp.y = e.y + Math.sin(a) * R; this.ground.keep(tmp, h.r); let v = abs(k) * 0.5; const l = hyp(tmp.x - sl.x, tmp.y - sl.y); if (l > le) v += (l - le) * 4;
    for (const q of this.heroes) if (q !== h && !q.down) { const d = min(hyp(q.x - tmp.x, q.y - tmp.y), q.st > 0 ? hyp(q.sx - tmp.x, q.sy - tmp.y) : 9); if (d < 1.1) v += (1.1 - d) * 6; }
    for (const q of this.enemies) if (q !== e && !q.dead) { const d = hyp(q.x - tmp.x, q.y - tmp.y) - q.r - h.r; if (d < 0) v += 2 - d * 4; }
    for (const q of this.heroes) if (q !== h && !q.down) { const X = q.st > 0 ? q.sx : q.x, Y = q.st > 0 ? q.sy : q.y, dx = abs(X - tmp.x) / 1.35, dy = abs(Y - tmp.y) / 1.5; if (dx < 1 && dy < 1) v += (1 - max(dx, dy)) * 3; }      // a place where the two pictures do not cover each other
    if (!inRed && this._inRed(tmp.x, tmp.y, 0.3)) v += 20; if (v < bv) { bv = v; best = { x: tmp.x, y: tmp.y }; }
  }
  if (bv >= 18) return false; const l = hyp(best.x - sl.x, best.y - sl.y); if (l > le + 0.3) { best.x = sl.x + (best.x - sl.x) * le / l; best.y = sl.y + (best.y - sl.y) * le / l; }
  h.sx = best.x; h.sy = best.y; h.st = 1; h.stx = e.x; h.sty = e.y; return true;
};

/* ---------- one hero */
P._heroStep = function (h, dt) {
  const T = this.team; h.mt += dt; for (const s of h.skills) if (s.cd > 0) s.cd = max(0, s.cd - dt * h.oiled * h.quick);
  if (h.down) { if (this._late() <= 0 || this.phase !== 'fight') h.downLeft -= dt; if (h.downLeft <= 0) this._rise(h, B.fall.health); return; }
  for (const k in h.fx) if (h.fx[k] > 0) h.fx[k] = max(0, h.fx[k] - dt); if (h.shieldT > 0) { h.shieldT -= dt; if (h.shieldT <= 0) h.shield = 0; }
  if (h.fx.burn > 0 && h.burnBy) { h.burnT -= dt; if (h.burnT <= 0) { h.burnT = 1; if (!h.burnBy.dead) this._hurtHero(h, h.burnBy, B.effects.burn.perSec * 0.6, 'small'); if (h.down) return; } }
  if (h.pull > 0) { h.pull -= dt; if (h.pullE && this._edge(h, h.pullE) > 0.95) { h.x += h.pvx * dt; h.y += h.pvy * dt; } else h.pull = 0; }
  h.moving = false; if (h.hurtT > 0) h.hurtT -= dt; if (h.blockT > 0) h.blockT -= dt; if (h.homeT !== undefined) h.homeT += dt;
  if (h.fx.stun > 0) { h.atkT = -1; h.cast = null; this._move(h, 'hurt'); return; }
  if (h.cast) { const c = h.cast; c.t -= dt; if (h.jx || h.jy) { h.x += h.jx * dt; h.y += h.jy * dt; } if (c.t <= 0) { h.cast = null; h.jx = h.jy = 0; this._cast(h, c); } }
  if (h.lock > 0) { h.lock -= dt; if (h.lock > 0) return; }
  if (h.blockT > 0) { this._move(h, 'block'); return; }
  // where to go: 1 guard against the star, 2 place in the shape, 3 a target
  const run = B.team.speed * (this.party.sail > 0 ? B.party.sail.run : 1) * (h.fx.slow > 0 ? B.effects.slow.move : 1) * h.run, dir = this._dirNow(); let gx, gy, sp = run, arr = 0.1, why = 0, star = null;
  if (h.place === 'bow') for (const e of this.enemies) if (e.star && !e.dead && this._inCone(e, T.x, T.y, T.dir)) star = e;
  if (star && (star.star.dur - star.star.t < 0.6 || h.home || star.star.turned)) {
    const a = Math.atan2(star.y - T.y, star.x - T.x), d = hyp(star.x - T.x, star.y - T.y), k = max(0.4, min(B.team.places.bow[0], d - star.r - h.r - 0.25)); gx = T.x + Math.cos(a) * k; gy = T.y + Math.sin(a) * k; why = 1; h.atkT = -1; const l = hyp(gx - h.x, gy - h.y), left = max(0.08, star.star.dur - star.star.t - 0.12); sp = clamp(l / left, 5.5, B.team.turnSpeed); this._look(h, star.x);
    if (l < 0.3) { this._move(h, 'block'); h.home = false; h.vx = h.vy = 0; return; }
  } else {
    if (this.careful && this.reds.some(q => q.t > q.dur * B.careful.after && q.flee.indexOf(h.i) >= 0 && redHas(q, h.x, h.y, 0.25))) { const p = this._out(h); if (p) { gx = p.x; gy = p.y; why = 4; h.atkT = -1; sp = run * B.team.behind; } }
    if (!why && h.home) {
      let ax = T.x, ay = T.y; if (this._way.length && T.mode !== 'hull') { const q = this._way[0], d = hyp(q.x - T.x, q.y - T.y), l = min(1.3, d); if (d > 0.01) { ax += (q.x - T.x) / d * l; ay += (q.y - T.y) / d * l; } }
      else if (this._way.length) { const q = this._way[this._way.length - 1]; if (this._short) { ax = q.x; ay = q.y; } }
      const p = this._slot(h, ax, ay, dir); tmp.x = p.x; tmp.y = p.y; this.ground.keep(tmp, h.r); gx = tmp.x; gy = tmp.y; why = 2; const l = hyp(gx - h.x, gy - h.y);
      if (T.mode === 'hull') { if (!h.dashSpeed) { const full = this._slot(h, ax, ay, T.dir); h.dashSpeed = clamp(hyp(full.x - h.x, full.y - h.y) * 1.25 / 0.28, 7, B.team.turnSpeed); } sp = this._short ? h.dashSpeed : run * B.team.behind; if (h.fx.slow > 0) sp *= B.effects.slow.move; }
      else { const p2 = this._slot(h, T.x, T.y, dir); sp = hyp(p2.x - h.x, p2.y - h.y) > 1.5 ? run * B.team.behind : run; }
      if (!this._way.length && (l < 0.22 || (h.homeT > B.team.homeSec && l < 1.2) || h.homeT > 4 + 0) && this._turnT >= 1) { h.home = false; h.dashSpeed = 0; h.settle = 0; }
    }
    if (!why) {
      // attack from the place, not farther than the leash
      if (h.retarget > 0) h.retarget -= dt; let e = h.target ? this._enemy(h.target) : null; const hold = this._brace > 0 && T.mode === 'hull';
      if ((!e || h.retarget <= 0) && h.atkT < 0 && !hold) { e = this._target(h); h.target = e ? e.id : null; h.retarget = 0.35; h.st = 0; }
      if (e && !hold) {
        const d = this._edge(h, e), R = h.d.reach;
        if (h.atkT >= 0) { this._swing(h, e, dt); h.vx = h.vy = 0; return; }
        if (d <= R) { h.atkT = 0; h.atkHit = false; h.stall = 0; this._look(h, e.x); this._move(h, 'attack'); h.mt = 0; if (h.pas && h.trait.name === 'Jumpy' && d < h.pas.near && this.t >= h.pasT) { h.pasT = this.t + h.pas.rest; h.atkI = 3; h.atkT = h.d.combo[3][2] - 0.05; } h.swing = h.atkI; h.vx = h.vy = 0; return; }
        if (!this._ranged(h) || h.role === 'binder') { if (!h.st || hyp(e.x - h.stx, e.y - h.sty) > 0.45) { if (!this._stand(h, e)) { h.target = null; e = null; } } if (e) { gx = h.sx; gy = h.sy; why = 3; sp = run * 1.1; arr = 0.12; if (hyp(gx - h.x, gy - h.y) < 0.14) { h.st = 0; h.retarget = 0; why = 0; } } }
      }
      if (h.atkT >= 0) { h.atkT = -1; }
      if (!why && !e || (!why && e)) { const p = this._slot(h, T.x, T.y, dir); tmp.x = p.x; tmp.y = p.y; this.ground.keep(tmp, h.r); const l = hyp(tmp.x - h.x, tmp.y - h.y); if (l > (h.away ? 0.15 : 0.55) && !(this._inRed(tmp.x, tmp.y, 0.3) && !this._inRed(h.x, h.y, 0.2)) && h.settle <= 0) { h.away = true; gx = tmp.x; gy = tmp.y; why = 5; } else h.away = false; }
      if (h.settle > 0) h.settle -= dt;
    }
  }
  if (why) {
    const x = h.x, y = h.y, d = this._go(h, gx, gy, sp, dt, arr, why <= 2), step = hyp(h.x - x, h.y - y); h.moving = step > 0.004;
    if (step < sp * dt * 0.2) { h.stall += dt; if (h.stall > 0.4) { h.stall = 0; h.side = -h.side; if (d < 1) { h.settle = 0.8; h.st = 0; if (why === 2 && !this._way.length) h.home = false; } } } else h.stall = 0;
    if (h.moving) { if (h.hurtT <= 0) { this._move(h, 'run'); if (why !== 1) this._gaze(h, why, d, (h.x - x) / dt); } } else if (h.hurtT <= 0) this._idle(h);
  } else { h.vx = h.vy = 0; if (h.hurtT <= 0) this._idle(h); }
};
P._idle = function (h) { this._move(h, 'idle'); let b = null, bd = 9; for (const e of this.enemies) if (!e.dead && e.awake) { const d = this._edge(h, e); if (d < bd) { bd = d; b = e; } } const f = this.team.focus && this._enemy(this.team.focus); if (f && f.awake) b = f; if (b) this._look(h, b.x); };
P._out = function (h) { let best = null, bd = 1e9; for (let i = 0; i < 16; i++) for (let r = 0.6; r < 5; r += 0.6) { const a = i / 16 * TAU; tmp.x = h.x + Math.cos(a) * r; tmp.y = h.y + Math.sin(a) * r; if (r < bd && this.ground.inside(tmp.x, tmp.y) && !this._inRed(tmp.x, tmp.y, 0.45)) { bd = r; best = { x: tmp.x, y: tmp.y }; } } return best; };
P._swing = function (h, e, dt) {
  const c = h.d.combo[h.atkI], sp = (h.fx.boost > 0 ? B.effects.boost.speed : 1) * (h.fx.slow > 0 ? B.effects.slow.attack : 1) * (this.party.sail > 0 ? B.party.sail.hit : 1) * h.haste; h.atkT += dt * sp;
  if (!h.atkHit && h.atkT >= c[2]) {
    h.atkHit = true; this._look(h, e.x); let n = 0;
    if (this._ranged(h)) { let f = c[0]; this._shoot(h, e, SHOT[h.role], f, null, null); n = 1; }
    else if (h.d.wide) { const a = Math.atan2(e.y - h.y, e.x - h.x); for (const q of this.enemies) { if (q.dead || !q.awake) continue; const d = this._edge(h, q); if (d <= h.d.reach + 0.35 && (q === e || abs(wrap(Math.atan2(q.y - h.y, q.x - h.x) - a)) < h.d.wide / 2)) { this._hurtEnemy(h, q, c[0], 'normal', h.atkI === 3); n++; } } }
    else if (this._edge(h, e) <= h.d.reach + 0.6) { this._hurtEnemy(h, e, c[0], 'normal', h.atkI === 3); n = 1; }
    if (n) this._landed(h, n);
  }
  if (h.atkT >= c[1]) { h.atkI = (h.atkI + 1) % h.d.combo.length; h.atkT = -1; h.retarget = min(h.retarget, 0); }
};
P._landed = function (h) { this._gain(h, B.ult.hit); const t = h.trait; if (!t.max) return; if (t.name === 'Wind') { h.hits4++; if (h.hits4 >= 4) { h.hits4 = 0; t.n = min(t.max, t.n + 1); } } else if (t.name === 'Charge' || t.name === 'Return Post') t.n = min(t.max, t.n + 1); };

/* ---------- shots, floors, zones */
P._shotStep = function (dt) {
  for (let i = this.shots.length - 1; i >= 0; i--) {
    const s = this.shots[i]; if (!s) continue; s.x += s.dx * dt; s.y += s.dy * dt; s.left -= dt; if (s.left > 0) continue; this.shots.splice(i, 1); if (s.foe) continue; const e = this._enemy(s.e), h = s.h; if (!e) continue; let f = s.f; if (h.d.kite && this._shadow && hyp(e.x - this._shadow.x, e.y - this._shadow.y) - e.r * 0.5 < h.d.kite) f *= 1.2;
    const k = s.k; this._hurtEnemy(h, e, f, k ? 'skill' : 'normal', !!k || h.swing === 3);
    if (k && k.chain) this._chain(s, e);   // OWN chain
    if (k && !e.dead && (k.also || k.push || k.lure)) this._more2(h, { k, dir: 0, x: h.x, y: h.y }, e);   // OWN
    if (k) { if (k.status && !e.dead) this._effect(e, k.status, k.dur, h, k.crack); if (k.stagger && !e.dead && !e.boss) this._effect(e, 'stun', k.stagger, h); if (h.d.kite && this._shadow && f > s.f) { let b = null, bd = 6; for (const q of this.enemies) if (q !== e && !q.dead && q.awake) { const d = hyp(q.x - e.x, q.y - e.y); if (d < bd) { bd = d; b = q; } } if (b) { this._hurtEnemy(h, b, s.f, 'skill', true); } } }
  }
};
P._zoneStep = function (dt) {
  for (let i = this.zones.length - 1; i >= 0; i--) {
    const z = this.zones[i]; if (z.kind === 'shadow') continue; z.t += dt; if (z.heal > 0) { z.tick -= dt; if (z.tick <= 0) { z.tick += 0.5; for (const h of this.heroes) if (!h.down && hyp(h.x - z.x, h.y - z.y) < z.r + 0.3) this._heal(h, z.heal * h.hpMax, this.heroes[z.own]); } } if (z.t >= z.dur) this.zones.splice(i, 1);   // GEAR
  }
  for (const h of this.heroes) if (h.d.kite) {
    let e = !h.down && this.phase === 'fight' ? (this.team.focus && this._enemy(this.team.focus)) || (h.target && this._enemy(h.target)) : null; let s = this._shadow;
    if (!e) { if (s) { this.zones.splice(this.zones.indexOf(s), 1); this._shadow = null; } h.trait.n = 0; } else { if (!s) { s = this._shadow = { kind: 'shadow', x: e.x, y: e.y, r: h.d.kite, t: 0, dur: 0 }; this.zones.push(s); } const a = 1 - Math.exp(-dt * 7); s.x += (e.x - s.x) * a; s.y += (e.y - s.y) * a; s.t += dt; h.trait.n = 1; }
  }
};
P._redStep = function (dt) {
  for (let i = this.reds.length - 1; i >= 0; i--) {
    const q = this.reds[i]; if (!q) continue; q.t += dt; if (q.t < q.dur) continue; this.reds.splice(i, 1); const e = q.e; let any = false;
    for (const h of this.heroes) if (!h.down && redHas(q, h.x, h.y, 0.05)) { const n = this._hurtHero(h, e, q.f, 'byRed'); if (n) { any = true; if (q.effect && !h.down) this._onHero(h, q.effect, e); if (q.pull && !h.down && !h.steady /* OWN */) { this.stat.pulled++; const l = hyp(e.x - h.x, e.y - h.y) || 1, w = clamp(l - e.r - 1.2, 0, 3.5) / 0.22; h.pull = 0.22; h.pullE = e; h.pvx = (e.x - h.x) / l * w; h.pvy = (e.y - h.y) / l * w; } } }
    this.stat.reds++; if (any) this.stat.redHits++; this.ev({ k: 'redhit', id: q.id, shape: q.shape, x: q.x, y: q.y, r: q.r });
    this._rule('red', q, any); this._foe(e, q.a, q); if (q.a && q.a.shot && q.shape === 'line') this._foeLine(e, q.a.shot, q); if (this.result) return;      // the last hero fell: _end() has emptied the list
    if (e.wind && e.wind.red === q.id) { this._round(e); e.wind = null; this._move(e, 'hit'); e.mt = 0; e.rest = e.boss ? 0.8 : 0.6; }
  }
};
P._onHero = function (h, s, e) { const d = { slow: 2, weak: 4, cracked: 0, stun: 0.8, burn: 4 }[s] || 0; if (!d) return; h.fx[s] = max(h.fx[s], d); if (s === 'burn') { h.burnBy = e; h.burnT = 1; } };

/* ===================================================================== enemies */
P._near = function (e) { if (e.lure > 0 && e.lureBy && !e.lureBy.down) return e.lureBy;   // OWN lure
  let b = null, bd = 1e9; for (const h of this.heroes) if (!h.down) { const d = hyp(h.x - e.x, h.y - e.y); if (d < bd) { bd = d; b = h; } } return b; };
/* chooses who gives the next warning, and which */
P._director = function (dt) {
  if (this.phase !== 'fight' || this.result) return; this._warnT -= dt; if (this._warnT > 0) return; let cls = 'normal', star = false; const C = [];
  for (const e of this.enemies) if (!e.dead) { if (e.cls === 'boss') cls = 'boss'; else if (e.cls === 'mini' && cls !== 'boss') cls = 'mini'; if (e.star) star = true; }
  for (const e of this.enemies) {
    if (e.dead || !e.awake || e.wind || e.enter || e.hop || e.hopT > 0 || e.stumble > 0 || e.fx.stun > 0 || e.rest > 0.3 || e.shove > 0) continue; const h = this._near(e); if (!h) continue; const gap = hyp(h.x - e.x, h.y - e.y) - e.r - h.r;
    for (const a of e.d.attacks) {
      if (a.phases && a.phases.indexOf(e.phase) < 0) continue; if (a.call) { if (e.used[a.name + e.phase] || this.enemies.length > 5) continue; }
      const canStar = (a.answer === 'turn' || a.answer === 'either') && !star && gap <= max(1.2, a.size) + 0.4, canRed = !(this.noRed && !e.boss) && (a.answer === 'walk' || a.factor > 0 && a.red && (a.answer === 'either' || e.boss && e.d.speed <= 0)) && this.reds.length < B.red.atOnce && gap <= a.size + 1;
      if (!canStar && !canRed && !a.call) continue; let w = (e.boss ? 3 : 1) * (e.d.attacks.length > 2 ? 1 : 1) + this.rnd(); if (this._first === e.kind) w += 6; if (e.last === a.name) w *= 0.25; if (a.help) w *= 0.6; if (a.call) w *= 2.5; C.push([w * this.rnd(), e, a, canStar && (!canRed || this.rnd() < (e.d.speed > 0 ? 0.5 : B.round.still))]);
    }
  }
  if (!C.length) { this._warnT = 0.25; return; } let b = C[0]; for (const c of C) if (c[0] > b[0]) b = c; this._warnT = this.range(B.rhythm[cls]) * this.rhythm; this._first = null; this._warn(b[1], b[2], b[3]);
};
P._warn = function (e, a, star) {
  const h = this._near(e); e.last = a.name; e.attack = a.name; e.smallT = -1; e.vx = e.vy = 0; const dir = Math.atan2(h.y - e.y, h.x - e.x); e.dir = dir; this._look(e, h.x); this._move(e, 'windup'); e.mt = 0;
  if (a.call) { e.used[a.name + e.phase] = 1; e.wind = { a, t: 0, dur: 1, call: true }; return; }
  if (star) { e.wind = { a, t: 0, dur: B.star.warn }; e.big = !!e.boss; e.star = { t: 0, dur: B.star.warn, turned: false }; this.stat.stars++; this.ev({ k: 'star', enemy: e.id }); this._rule('star', e, a); return; }
  const R = B.red, dur = clamp(R.warn[0] + a.size * 0.06, R.warn[0], R.warn[1]), T = this.team, q = { id: this._id++, shape: a.red, x: e.x, y: e.y, r: 0, r2: 0, dir, len: 0, w: 0, ang: 0, t: 0, dur, e, f: a.factor, effect: a.effect, pull: !!a.pull, flee: [], a };
  if (q.shape === 'circle') { let v = h; if (this.rnd() < 0.5) { const U = this.heroes.filter(p => !p.down && hyp(p.x - e.x, p.y - e.y) < a.size + e.r + 3); if (U.length) v = U[Math.floor(this.rnd() * U.length)]; } q.x = v.x * 0.7 + T.x * 0.3; q.y = v.y * 0.7 + T.y * 0.3; q.r = clamp(a.size, 1.4, R.maxCircle); }
  else if (q.shape === 'line') {
    if (this.band && abs(Math.cos(dir)) > 0.45) { const D0 = this.ground.y1, L0 = B.band.lane, ty = h.y > L0 && h.y < D0 - L0 ? (h.y < D0 / 2 ? L0 : D0 - L0) : h.y, dx = max(1.5, abs(h.x - e.x)) * (Math.cos(dir) > 0 ? 1 : -1); q.y = clamp(e.y, ty - 0.9, ty + 0.9); q.dir = Math.atan2(ty - q.y, dx); e.dir = q.dir; }
    q.len = min(a.size, R.maxLine) + e.r; q.w = a.size > 7 ? R.lineWidth + 0.4 : R.lineWidth; q.r = q.len; }
  else if (q.shape === 'ring') { q.r = min(a.size, R.maxArc) + e.r * 0.5; q.r2 = e.r + R.ringSafe; }
  else { q.shape = 'arc'; q.r = min(a.size, R.maxArc) + e.r * 0.5; q.ang = a.ang || 110 * D; }
  if (this.careful) for (const p of this.heroes) if (this.rnd() < B.careful.chance) q.flee.push(p.i);
  this.reds.push(q); e.wind = { a, t: 0, dur, red: q.id }; this.ev({ k: 'red', id: q.id });
};
/* the white star lands */
P._land = function (e) {
  const a = e.wind.a, s = e.star, T = this.team; this._round(e); e.wind = null; e.star = null; this._move(e, 'hit'); e.mt = 0; e.rest = e.boss ? 0.7 : 0.6; let bow = null; for (const h of this.heroes) if (h.place === 'bow' && !h.down) bow = h; const near = this._near(e); if (!near) return; this._foe(e, a, null, near);
  if (a.help) { if (!s.turned) { for (const q of this.enemies) if (!q.dead && q !== e) q.hp = min(q.hpMax, q.hp + q.hpMax * 0.12); } else this._stumble(e); return; }
  const cone = this._inCone(e, T.x, T.y, T.dir), gap = hyp(near.x - e.x, near.y - e.y) - e.r - near.r; if (a.shot) this._foeShot(e, a.shot, near);
  if (cone && bow && bow.fx.stun <= 0 && hyp(bow.x - T.x, bow.y - T.y) < 4) {
    if (hyp(bow.x - e.x, bow.y - e.y) - e.r - bow.r > max(1.2, a.size) + 2.2) return; this._hurtHero(bow, e, a.factor * (bow.role === 'guard' ? B.star.guard : B.star.other), 'byGuard'); this.stat.blocked++; if (!bow.down) { bow.blockT = 0.32; this._move(bow, 'block'); if (bow.trait.name === 'Heat' && bow.trait.max) bow.trait.n = min(bow.trait.max, bow.trait.n + 1); }
    this.ev({ k: 'block', hero: bow.i, enemy: e.id, inTime: !!s.turned, x: bow.x, y: bow.y });
    if (s.turned) { this.stat.turned++; this._rule('turned', e, a); this._stumble(e); this._points(B.star.points); this.stat.pointsMade += B.star.points; for (const h of this.heroes) this._gain(h, B.star.ult); } return;
  }
  if (gap > max(1.2, a.size) + 1) return; this.stat.starHits++;
  for (const h of this.heroes) if (!h.down && (h === near || hyp(h.x - near.x, h.y - near.y) <= B.star.splash)) { this._hurtHero(h, e, a.factor, 'byStar'); if (a.effect && !h.down) this._onHero(h, a.effect, e); }
};
/* an enemy that cannot walk throws at any hero in reach, not only at the nearest */
P._pickThrow = function (e) { let n = 0; e.smallOn = null; for (const h of this.heroes) if (!h.down && hyp(h.x - e.x, h.y - e.y) - e.r - h.r <= B.round.throws) { n++; if (this.rnd() * n < 1) e.smallOn = h; } };
/* on the band a boss does not walk round the team: he goes to the other side, with a jump over it or on the back edge behind it (d.side: 'jump' or 'walk') */
P._hopStart = function (e) {
  const T = this.team, s = e.x > T.x ? -1 : 1, far = 2.3 + e.r + this.rnd() * 0.9, x = T.x + s * far, m = min(e.r, 1.2) + 0.1; e.hopT = 0; if (x < this.ground.x0 + m || x > this.ground.x1 - m) return;
  const y = clamp(T.y + (this.rnd() - 0.5) * 2, this.ground.y0 + m, this.ground.y1 - m), walk = e.d.side === 'walk'; e.hop = { t: 0, dur: walk ? max(B.band.slide, abs(x - e.x) / (max(e.d.speed, 1.6) * 2.4)) : B.band.hop + abs(x - e.x) * 0.02, x0: e.x, y0: e.y, x1: x, y1: y, walk, edge: T.y > this.ground.y1 / 2 ? this.ground.y0 + 0.75 : this.ground.y0 + 0.55 };
  e.smallT = -1; e.vx = e.vy = 0; e.face = x > e.x ? 1 : -1; this._move(e, walk ? 'walk' : 'jump'); e.mt = 0; this.ev({ k: 'hop', enemy: e.id, walk, x: e.x, y: e.y });
};
P._hopStep = function (e, dt) {
  const q = e.hop; q.t += dt; const k = min(1, q.t / q.dur), w = Math.sin(PI * k); e.x = q.x0 + (q.x1 - q.x0) * k; e.y = q.y0 + (q.y1 - q.y0) * k; if (q.walk) e.y += (q.edge - e.y) * Math.sqrt(w); else e.z = (e.d.fly || 0) + w * 3.1;
  if (k >= 1) { e.hop = null; e.z = e.d.fly || 0; e.ang = null; e.rest = max(e.rest, 0.45); e.think = 0; this._move(e, 'idle'); const h = this._near(e); if (h) this._look(e, h.x); this.ev({ k: 'landed', enemy: e.id, walk: q.walk, x: e.x, y: e.y }); }
};
P._round = function (e) { if (!e.boss || e.d.speed <= 0 || e.ang === null || this.rnd() > B.round[e.cls]) return; if (this.band) { e.hopT = 0.75; return; } const T = this.team, a = wrap(Math.atan2(e.y - T.y, e.x - T.x) - T.dir), s = abs(a) > 0.5 ? (this.rnd() < 0.7 ? Math.sign(a) : -Math.sign(a)) : this.rnd() < 0.5 ? 1 : -1; e.turnTo = wrap(e.ang + s * this.range(B.round.angle) * D); };
/* tells the picture that an attack has landed: its name, shape, place and size. q = the red floor, or nothing for a white star */
P._foe = function (e, a, q, v) {
  if (!a) return; if (q) this.ev({ k: 'foe', enemy: e.id, name: a.name, star: false, shape: q.shape, x: q.x, y: q.y, dir: q.dir, r: q.r, len: q.len, w: q.w, ang: q.ang, shot: a.shot || null });
  else this.ev({ k: 'foe', enemy: e.id, name: a.name, star: true, help: !!a.help, shape: a.red || 'arc', x: a.red === 'circle' ? v.x : e.x, y: a.red === 'circle' ? v.y : e.y, dir: e.dir, r: max(1.4, min(a.size, B.red.maxArc)), len: min(a.size, B.red.maxLine) + e.r, w: 1.1, ang: a.ang || 110 * D, shot: a.shot || null });
};
P._foeLine = function (e, kind, q) { const t = clamp(q.len / 26, 0.12, 0.3), c = Math.cos(q.dir), s = Math.sin(q.dir); if (this.shots.length > 40) this.shots.shift(); this.shots.push({ kind, x: q.x + c * e.r * 0.6, y: q.y + s * e.r * 0.6, z: 0.9, dx: c * q.len / t, dy: s * q.len / t, left: t, foe: true, h: null, e: 0, f: 0, k: null }); };
P._foeShot = function (e, kind, h) { const d = hyp(h.x - e.x, h.y - e.y), t = max(0.05, min(0.25, d / 26)); if (this.shots.length > 40) this.shots.shift(); this.shots.push({ kind, x: e.x, y: e.y, z: 0.9, dx: (h.x - e.x) / t, dy: (h.y - e.y) / t, left: t, foe: true, h: null, e: 0, f: 0, k: null }); this.ev({ k: 'shot', kind, enemy: e.id, x: e.x, y: e.y }); };
P._stumble = function (e) { e.stumble = B.star.stumble[e.cls]; e.rest = 0; e.smallT = -1; this._move(e, 'stun'); this._warnT = max(this._warnT, e.stumble + 0.5); this.ev({ k: 'stumble', enemy: e.id }); };

P._enemyStep = function (e, dt) {
  e.mt += dt; if (e.dead) { e.deadT += dt; return; } for (const k in e.fx) if (e.fx[k] > 0) e.fx[k] = max(0, e.fx[k] - dt);
  if (e.fx.burn > 0 && e.burnBy) { e.burnT -= dt; if (e.burnT <= 0) { e.burnT = 1; const n = e.burnBy; this.tick = true; this._hurtEnemy(n, e, B.effects.burn.perSec * 6, 'skill'); this.tick = false; if (e.dead) return; } }   // OWN tick: this hit is a fire that burns
  if (e.shove > 0 && !e.d.thing) { e.shove -= dt; e.x += e.sxv * dt; e.y += e.syv * dt; }
  if (e.lure > 0) e.lure -= dt;   // OWN
  if (!e.awake) return; if (e.d.thing) { e.shove = 0; e.stumble = 0; e.fx.stun = 0; if (e.hurtT > 0) e.hurtT -= dt; this._move(e, 'idle'); return; }   // a thing with health stands still
  if (e.hurtT > 0) e.hurtT -= dt; if (e.rest > 0) e.rest -= dt; if (e.enter) { this._enterStep(e, dt); return; } if (e.hop) { this._hopStep(e, dt); return; }
  if (e.stumble > 0) { e.stumble -= dt; if (e.stumble <= 0) { e.stumble = 0; this._move(e, 'idle'); } return; } if (e.fx.stun > 0) { this._move(e, 'stun'); return; }
  const near = this._near(e); if (!near) { this._move(e, 'idle'); return; }
  if (e.wind) {
    const w = e.wind; w.t += dt; if (e.star) { e.star.t = w.t; }
    if (w.call) { if (w.t >= w.dur) { e.wind = null; for (let i = 0; i < w.a.call[1]; i++) { if (this.band) { this._enter(w.a.call[0], i % 2 ? -1 : 1, { hp: 0.6, attack: 0.8 }, i * 0.8); continue; } const a = e.dir + (i - 1) * 1.1 + 0.6; const q = this._add(w.a.call[0], e.x + Math.cos(a) * (e.r + 1.3), e.y + Math.sin(a) * (e.r + 1.3), { hp: 0.6, attack: 0.8 }, false); q.rest = 0.5; } this._move(e, 'hit'); e.mt = 0; e.rest = 0.6; } return; }
    if (e.star) {
      const T = this.team; let v = near, bow = null; for (const h of this.heroes) if (h.place === 'bow' && !h.down) bow = h; const cone = bow && this._inCone(e, T.x, T.y, T.dir); if (cone) v = bow; this._look(e, v.x); e.dir = Math.atan2(v.y - e.y, v.x - e.x);
      if (w.dur - w.t < 0.2 && !w.a.shot && !w.a.help && e.d.speed > 0) { const d = hyp(v.x - e.x, v.y - e.y), gap = d - e.r - v.r - 0.12; if (gap > 0.05 && gap < w.a.size + 1.5) { const m = min(gap, (e.boss ? 9 : 16) * dt); e.x += (v.x - e.x) / d * m; e.y += (v.y - e.y) / d * m; } }
      if (w.t >= w.dur) this._land(e);
    } return;                                         // a red floor ends in _redStep
  }
  if (e.move === 'hit' && e.mt < 0.35) return;
  if (e.hopT > 0) { e.hopT -= dt; if (e.hopT <= 0) { this._hopStart(e); if (e.hop) return; } }
  // small hits without a sign
  e.small -= dt * (e.fx.slow > 0 ? B.effects.slow.attack : 1); const d = hyp(near.x - e.x, near.y - e.y), gap = d - e.r - near.r, still = e.boss && e.d.speed <= 0, reach = still ? B.round.throws : e.d.far ? e.d.far + 2 : B.small.reach + (e.boss ? 0.5 : 0);
  if (e.smallT >= 0) { e.smallT += dt; if (e.smallT >= B.small.windup) { e.smallT = -1; e.small = this.range(B.small.every) * B.enemy[e.cls].every; this._move(e, 'hit'); e.mt = 0; const v = still && e.smallOn && !e.smallOn.down ? e.smallOn : near; if (e.d.far || still) this._foeShot(e, 'bright', v); if (hyp(v.x - e.x, v.y - e.y) - e.r - v.r <= reach + 0.6) this._hurtHero(v, e, B.small.factor, 'small'); } return; }
  if (e.small <= 0 && gap <= reach && e.rest <= 0 && (e.boss || this._smallT <= 0)) { e.smallT = 0; if (still) this._pickThrow(e); if (!e.boss) this._smallT = B.small.gap; e.attack = 'small'; this._look(e, near.x); this._move(e, 'windup'); e.mt = 0; e.vx = e.vy = 0; return; }
  if (this.R && this.R.walk && this.R.walk(e, dt, gap)) return;   // RULE: the stage moves this enemy
  // walk to a place in the circle round the team
  if (e.direct > 0) e.direct -= dt; e.think -= dt; if (e.think <= 0) { e.think = 0.22 + this.rnd() * 0.08; this._ringPlace(e, near); }
  const l = hyp(e.gx - e.x, e.gy - e.y); let sp = e.d.speed * (e.fx.slow > 0 ? (e.boss ? 0.8 : B.effects.slow.move) : 1) * (gap > 5 ? 1.35 : 1) * (e.rest > 0 ? 0.5 : 1);
  if (e.turnTo !== undefined && e.d.speed > 0) sp = max(sp, B.round.least) * B.round.speed;
  if (l > (e.walking ? 0.16 : gap <= reach && !e.boss ? 0.9 : 0.5) && e.settle <= 0 && sp > 0) {
    const x = e.x, y = e.y; e.walking = true; this._go(e, e.gx, e.gy, sp, dt, 0.12, false); const step = hyp(e.x - x, e.y - y), net = min(step, hyp(e.x - e.ox, e.y - e.oy)); e.ox = e.x; e.oy = e.y;      // net: what is left after other bodies pushed back
    if (net < sp * dt * 0.25) { e.stall += dt; if (e.stall > 0.45) { e.stall = 0; if (gap < 1.2) { e.side = -e.side; e.settle = 1; } else if (step >= sp * dt * 0.25) { e.direct = 1.5; e.think = 0; } else { e.side = -e.side; e.ang = wrap(e.ang + e.side * 0.7); } } } else e.stall = 0;
    if (e.hurtT <= 0) this._move(e, 'walk'); if (gap < 3) this._look(e, near.x); else if (abs(e.x - x) > 0.4 * dt) e.face = e.x > x ? 1 : -1;
  } else { e.walking = false; if (e.settle > 0) e.settle -= dt; if (gap > reach + 0.2 && e.d.speed > 0) { e.lone += dt; if (e.lone > 0.7) { e.lone = 0; e.direct = 1.5; e.settle = 0; } } else e.lone = 0; if (e.hurtT <= 0) this._move(e, 'idle'); this._look(e, near.x); }
};
/* the enemies stand round the team, not on one point */
P._ringPlace = function (e, near) {
  const T = this.team; let cx = 0, cy = 0, n = 0; for (const h of this.heroes) if (!h.down) { cx += h.x; cy += h.y; n++; } cx /= n; cy /= n; const now = Math.atan2(e.y - cy, e.x - cx); if (e.ang === null) e.ang = now; let k = 0, push = 0; for (const q of this.enemies) if (!q.dead && q.awake && !q.d.thing) k++;
  const want = min(2.0, TAU / max(1, k) * 0.92); for (const q of this.enemies) if (q !== e && !q.dead && q.awake && q.ang !== null && !q.d.thing) { const a = wrap(e.ang - q.ang); if (abs(a) < want) push += (a === 0 ? (e.id > q.id ? 1 : -1) : Math.sign(a)) * (want - abs(a)) * (q.boss ? 1 : 0.5); } e.ang = wrap(e.ang + clamp(push, -0.4, 0.4));
  if (e.boss && e.turnTo !== undefined) { const a = wrap(e.turnTo - e.ang); e.ang = wrap(e.ang + clamp(a, -0.35, 0.35)); if (abs(a) < 0.1) e.turnTo = undefined; }
  // go round the team, not through it
  let a = e.ang; if (this.band) { const c = Math.cos(a), sn = Math.sin(a); a = Math.atan2(sn * 0.8, c + (c >= 0 ? 0.32 : -0.32) * (0.35 + abs(sn))); } const da = wrap(a - now), dc = hyp(e.x - cx, e.y - cy); if (abs(da) > 0.9) a = now + Math.sign(da) * 0.9; const ux = Math.cos(a), uy = Math.sin(a); let h = null, hv = -1e9; for (const q of this.heroes) if (!q.down) { const v = (q.x - cx) * ux + (q.y - cy) * uy - abs(-(q.x - cx) * uy + (q.y - cy) * ux) * 0.7; if (v > hv) { hv = v; h = q; } }
  const c = (e.d.far && this._quiet < B.stall.quiet ? e.d.far : 0.32) + e.r + h.r; tmp.x = h.x + ux * c; tmp.y = h.y + uy * c; if (abs(da) > 0.9 && dc < 4) { tmp.x = cx + ux * max(dc, 2.4 + e.r); tmp.y = cy + uy * max(dc, 2.4 + e.r); }
  if (e.direct > 0) { const l = hyp(e.x - near.x, e.y - near.y) || 1; tmp.x = near.x + (e.x - near.x) / l * c; tmp.y = near.y + (e.y - near.y) / l * c; e.ang = now; }      // stood too far away: straight to the nearest hero
  const ox = tmp.x, oy = tmp.y; this.ground.keep(tmp, min(e.r, 1.2)); if (hyp(tmp.x - ox, tmp.y - oy) > 0.8) e.ang = wrap(e.ang + e.side * 0.5); e.gx = tmp.x; e.gy = tmp.y;
};

/* ===================================================================== one step */
P.step = function () {
  this.stat.realSteps++; this.steps++; if (this.result) { for (const h of this.heroes) h.mt += DT; for (const e of this.enemies) e.mt += DT; return; }
  if (this.hold > 0) { this.hold -= DT; for (const h of this.heroes) h.mt += DT; for (const e of this.enemies) e.mt += DT; this._rule('wait', DT); return; }      // the picture looks at something: time waits
  if (this.cut) { this.t += DT; this.cut.t += DT; this.heroes[this.cut.hero].mt += DT; if (this.cut.t >= this.cut.dur) this._landUlt(); return; }
  let dt = DT; if (this._aim) { if (this._aimLeft > 0) { dt = DT * B.aim.speed; this._aimLeft -= DT; } } else if (this._aimLeft < B.aim.maxSec) this._aimLeft = min(B.aim.maxSec, this._aimLeft + DT * B.aim.maxSec / B.aim.refillSec); this.slow = dt < DT;
  this.t += dt; if (this._safe > 0) this._safe -= dt; if (this._brace > 0) this._brace -= dt; if (this._smallT > 0) this._smallT -= dt; if (this.party.sail > 0) this.party.sail -= dt; if (this._ultBusy > 0) { this._ultBusy -= dt; }
  this.spPart += dt / B.points.everySec * this._bonus.points; if (this.sp >= this.spMax) this.spPart = 0; else if (this.spPart >= 1) { this.spPart -= 1; this.sp++; this.stat.pointsMade++; this.ev({ k: 'point', n: 1 }); }
  if (this.phase === 'fight') { this.party.charge = min(100, this.party.charge + 100 / B.party.fillSec * dt); this._groupT += dt; this._since += dt; this._quiet += dt; if (this._quiet > B.stall.quiet + B.stall.near) this._quiet = 0; }
  if (this.G) this.G.step(dt);   // GEAR
  if (this.T) this.T.step(dt);   // OWN
  if (this.R && this.R.step) { this.R.step(dt); if (this.result) return; }   // RULE
  this._teamStep(dt); if (this._pas) this._friends(); for (const h of this.heroes) this._heroStep(h, dt); this._director(dt);
  for (let i = 0; i < this.enemies.length; i++) this._enemyStep(this.enemies[i], dt); if (this.result) return;
  this._redStep(dt); this._shotStep(dt); this._zoneStep(dt); if (this.result) return;
  for (let i = this._later.length - 1; i >= 0; i--) { const l = this._later[i]; l.t -= dt; if (l.t <= 0) { this._later.splice(i, 1); if (l.run) { l.run(); continue; }   /* OWN */ if (l.back) { this._again(l.h, l.back); continue; } if (l.area.k.shape === 'circle' && l.src === 'skill' && l.area.e) { /* rain stays on its place */ } this._strike(l.h, l.area, l.f, l.first, l.src, true); } }
  this._apart(dt); for (let i = this.enemies.length - 1; i >= 0; i--) if (this.enemies[i].dead && this.enemies[i].deadT > 0.8 && !this.enemies[i].keep) this.enemies.splice(i, 1);
  if (this.auto) { this._autoT -= dt; if (this._autoT <= 0) { this._autoT = this._autoSkills() ? B.auto.everySec : 0.15; } }
  this._nextUlt();
  if (this.phase === 'fight') { let left = 0; for (const e of this.enemies) if (!e.dead) left++; if (this._second) this._more(); else if (!left && !this._rule('hold')) this._clear(); }   // RULE: hold() true = the place is not finished yet
  else if (this.phase === 'clear') { this._clearT += dt; if (this._clearT >= B.group.clearSec && !this.enemies.some(e => !e.dead)) this._spawn(); if (this.nextAt && this.team.moving) this.phase = 'walk'; }
};
P._clear = function () {
  this.reds.length = 0; this.team.focus = null; this.team.approach = false; this.ev({ k: 'clear' }); this._later.length = 0; this._rule('clear', this.wave - 1);   // RULE
  if (this.result) return; if (this.wave >= this.waves) { this._end(true); return; }
  this.phase = 'clear'; this._clearT = 0; for (const h of this.heroes) { if (h.down) this._rise(h, B.group.fallenStandUp); else this._heal(h, B.group.heal * h.hpMax); }
};

const HZ = { B, HEROES, MOBS, STAGES, COMBO, makeHero, makeEnemy, redHas, Ground, fight: o => new Fight(o), Fight };
if (typeof module !== 'undefined' && module.exports) module.exports = HZ; else root.HZ = HZ;
if (typeof window !== 'undefined') window.HZ = HZ;
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined' && module.exports && typeof window === 'undefined') try { globalThis.HZ = globalThis.HZ || module.exports; require('./traits.js'); for (const k of [1, 2, 3, 4]) require('./traits_' + k + '.js'); } catch (e) { console.error('traits', e.message); }      // OWN: in the page index.html loads them
