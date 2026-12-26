/* Horizons: weapons, armour and accessories that work. No drawing, no DOM, no Date, no Math.random.
 * Works in Node (module.exports) and in a page (window.HZGear). Data: gear.json and gear_rules.json. Fight: engine.js with the lines of HOOKS.md.
 *
 *   const book = HZGear.book(HZ, items, rules);            // once
 *   book.hero(heroDef, heroLevel, set)                      // real numbers for a menu, no fight
 *   HZ.fight({ ..., book, items: [set, set, null, set] })   // one set for each hero of the party. null = the plain S numbers of the engine
 *
 *   set = { weapon: piece, armour: piece, accessory: [piece, piece] }      piece = 'last_rung' or { id, level, temper }
 *
 * Without `items` the engine never calls this file, and a fight is the same to the last number.
 * Gear has its own dice (G.rnd), so it never moves the dice of the fight.
 */
(function (root) {
'use strict';
const min = Math.min, max = Math.max, abs = Math.abs, PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b);
const wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const STATS = ['attack', 'health', 'defence', 'crit_chance', 'crit_damage', 'skill_power', 'gauge_gain', 'healing', 'effect_damage', 'floor_cut', 'damage_cut', 'stumble_damage'];
const BAD = { slow: 1, weak: 1, cracked: 1, stun: 1, burn: 1 };
const ill = e => { const f = e.fx; return f.slow > 0 || f.weak > 0 || f.cracked > 0 || f.stun > 0 || f.burn > 0; };
const LEVELS = 59;

/* ===================================================================== traits
 * One entry for each trait name. x = the state of this trait on this hero, v = its values (at the last temper step with maxValues).
 * bonus: more damage as a share (all bonuses together stop at rules.traits.damageBonusLimit). The other functions are called at the moment that their name says. */
const T = {
  'Fourth Step': {                                              // every fourth attack: a wave to the front, and a pull
    attack(G, h, x, v, e, n) {
      if (++x.n % v.everyAttack) return; G.did(h, x); const g = G.g, a = Math.atan2(e.y - h.y, e.x - h.x), far = v.reachTiles || h.d.reach + 0.35, half = (v.degrees || 120) / 2 * PI / 180;
      for (const q of g.enemies.slice()) {
        if (q.dead || !q.awake) continue; const d = hyp(q.x - h.x, q.y - h.y) - q.r; if (d > far || q !== e && abs(wrap(Math.atan2(q.y - h.y, q.x - h.x) - a)) > half) continue;
        const wide = h.d.wide && d <= h.d.reach + 0.35 && abs(wrap(Math.atan2(q.y - h.y, q.x - h.x) - a)) < h.d.wide / 2;       // a Striker's own cut has hit this one already
        if (v.strength) G.extra(h, q, v.strength); else if (q !== e && !wide) G.raw(h, q, n);
        G.push(h, q, -v.pullTiles);
      }
    }
  },
  'Dropped Anchor': {
    step(G, h, x, v, dt) { if (h.moving) x.t = 0; else x.t += dt; if (x.t >= v.stillSec) { x.sec += dt; h.fx.stun = 0; h.fx.slow = 0; } },
    bonus(G, h, x, v, e, src) { return x.t >= v.stillSec && (src === 'normal' || v.skills) ? v.damage : 0; },
    firm(G, h, x, v) { return x.t >= v.stillSec; }
  },
  'Still Tuesday': {
    cost(G, h, x, v, c) { return x.n % v.everySkill === v.everySkill - 1 ? max(0, c - v.less) : c; },
    skill(G, h, x, v) { x.free = x.n % v.everySkill === v.everySkill - 1; if (x.free) G.did(h, x); x.n++; },
    power(G, h, x, v) { return x.free ? v.skill : 0; }
  },
  'Come and Eat': { healed(G, h, x, v, q, n) { G.did(h, x); G.later.push({ t: 0, h, run() { const w = G.g._weakest(); if (w) G.heal2(w, n * v.again); } }); } },      // one moment later: then the weakest one is known
  'Opens Outward': {
    soften(G, h, x, v, n) { x.open = ++x.n % v.everyHit === 0; return x.open ? n * v.through : n; },
    hurt(G, h, x, v) {
      if (!x.open) return; x.open = false; G.did(h, x);
      for (const q of G.g.enemies) if (!q.dead && q.awake && hyp(q.x - h.x, q.y - h.y) - q.r <= v.radiusTiles) { G.push(h, q, v.pushTiles); G.g._effect(q, 'stun', v.stunSec, h); }
    }
  },
  'Once More': {
    cast(G, h, x, v, c) {
      if (c.gearAgain) return; const k = c.k; if (!(k.factor > 0) && !k.heal && !k.shield) return; G.did(h, x);
      const k2 = x.k[c.slot] || (x.k[c.slot] = Object.assign({}, k, { status: null, stagger: 0, pull: 0, boost: 0, throw: 0, firstOnly: false }));      // force, healing and shield come again, bad effects do not
      G.later.push({ t: v.delaySec, h, run() { const g = G.g; if (h.down || h.fx.stun > 0) return; let e = c.e && g._enemy(c.e); if (!e && k2.factor > 0) e = g._best(h, k2.shape === 'circle' ? (k2.range || 3.2) + 1 : (k2.size || 3) + 1, 0); if (!e && !k2.heal && !k2.shield) return; g._cast(h, { k: k2, slot: c.slot, e: e ? e.id : 0, boost: c.boost * v.strength, wide: c.wide, t: 0, m: c.m, gearAgain: true }); } });
    }
  },
  'Ten Steps': {
    step(G, h, x, v, dt) { const l = x.x === undefined ? 0 : hyp(h.x - x.x, h.y - x.y); x.x = h.x; x.y = h.y; if (l < 0.5) x.w += l / (v.stepTiles || 1); },
    cast(G, h, x, v, c) { if (c.gearAgain) return; if (x.w >= v.steps) { x.w = 0; x.on = G.g.t + 1.5; G.did(h, x); c.boost *= 1 + v.skill; } },
    hitSkill(G, h, x, v, e) { if (x.on > G.g.t) G.push(h, e, v.pushTiles); }
  },
  'Tied Together': {
    hit(G, h, x, v, e, n) {
      const L = x.tied; let at = L.indexOf(e.id); if (at < 0) { L.push(e.id); if (L.length > v.tied) L.shift(); } let done = false;
      for (const id of L) if (id !== e.id) { const q = G.g._enemy(id); if (q) { G.raw(h, q, n * v.share); done = true; } }
      if (!done) { G.raw(h, e, n * v.alone); done = true; }                                                                         // an enemy that stands alone is tied to itself
      if (done) G.did(h, x);
    }
  },
  'No Name, No Fine': {
    group(G, h, x) { x.n = 0; },
    soften(G, h, x, v, n) { if (n < v.heavyFromShare * h.hpMax) return n; x.n++; if (x.n <= v.perGroup) { G.did(h, x); return 1; } return x.n === v.perGroup + 1 ? n * v.secondHit : n; }
  },
  'Save Some for Later': {
    got(G, h, x, v, n, over) { const cap = v.shieldMax * h.hpMax; if (h.shield >= cap) return; h.shield = min(cap, h.shield + over + (n - over) * v.share); x.keep = true; G.did(h, x); },
    step(G, h, x, v) { if (x.keep) { if (h.shield <= 0) x.keep = false; else if (h.shieldT < 0.1) { h.shield = min(h.shield, v.shieldMax * h.hpMax); h.shieldT = 0.5; } } }      // it stays until it is used
  },
  'Never Goes Out': { step(G, h, x, v, dt) { const top = h.hpMax * v.below; if (h.hp < top && G.g.phase === 'fight') { x.sec += dt; const a = min(v.healPerSec * h.hpMax * dt, top - h.hp); h.hp += a; G.g.stat.healed += a; } } },
  'Back for the Hat': {
    fall(G, h, x, v) { if (x.n >= v.perStage) return; x.n++; G.did(h, x); if (!(x.climb > 0)) G.up++; x.climb = v.afterSec; },
    step(G, h, x, v, dt) { if (x.climb > 0) { x.climb -= dt; if (x.climb <= 0 || !h.down) { x.climb = 0; G.up--; if (h.down) G.g._rise(h, v.health); } } }      // a friend was faster: the climb is over
  },
  'Head Start': {
    group(G, h, x, v) { if (G.once('Head Start')) this.give(G, h, x, G.g.enemies.some(e => e.boss) ? v.bossPoints : v.points); },
    phase(G, h, x, v) { if (G.once('Head Start, phase ' + G.phase)) this.give(G, h, x, v.bossPoints); },
    give(G, h, x, n) { G.did(h, x); for (const q of G.g.heroes) if (q.hasUlt && !q.down) G.g._gain(q, n); }
  },
  'Got It': {
    crit(G, h, x, v) { if (x.ready > G.g.t) return; x.ready = G.g.t + v.waitSec; G.did(h, x); G.g.spPart += v.point; }
  },
  'Found a Mistake': { bonus(G, h, x, v, e) { return ill(e) ? v.damage : 0; } },
  'It Spreads': {
    effect(G, h, x, v, e, s, d, crack) {
      let b = null, bd = 1e9; for (const q of G.g.enemies) if (q !== e && !q.dead && q.awake) { const l = hyp(q.x - e.x, q.y - e.y) - q.r; if (l <= v.radiusTiles && l < bd) { bd = l; b = q; } }
      if (b) { G.did(h, x); G.g._effect(b, s, d * v.copyTime / (G.g._bonus.effect || 1), h, crack); } else if (v.aloneTime) { G.did(h, x); d *= 1 + v.aloneTime; } return d;
    }
  },
  'Still Dry': { bonus(G, h, x, v) { return h.hp > v.above * h.hpMax ? v.damage : 0; } },
  'Here, Take It': {
    friend(G, h, x, v, q) { if (q === h || q.down || q.hp <= 0 || q.hp >= v.below * q.hpMax || x.ready > G.g.t) return; x.ready = G.g.t + v.waitSec; G.did(h, x); G.shield(q, v.shield, v.shieldSec); }
  },
  'Join In': {
    skill(G, h, x, v) { if (++x.n % v.everySkill) return; G.did(h, x); G.song = max(G.song, v.sec); G.songBy = v.damage; },
    step(G, h, x, v, dt) { if (G.song > 0) x.sec += dt; }
  },
  'One Door': {
    step(G, h, x, v, dt) { if (h.target && h.target !== x.id) { x.id = h.target; x.t *= v.keep; } if (G.g.phase === 'fight' && G.g._enemy(x.id)) x.t = min(v.limit / v.perSec, x.t + dt); },
    bonus(G, h, x, v, e) { return e.id === x.id ? min(v.limit, x.t * v.perSec) : 0; }
  }
};

/* ===================================================================== the book: every item, its rules and its numbers */
function Book(HZ, items, rules) { this.HZ = HZ; this.rules = rules; this.items = items; this.by = {}; for (const i of items) this.by[i.id] = i; }
const K = Book.prototype;
const piece = p => !p ? null : typeof p === 'string' ? { id: p, level: 1, temper: 0 } : { id: p.id, level: p.level || 1, temper: p.temper || 0, plain: !!p.plain };
/* one number of one item. part: 'main' or 'second' */
K.number = function (id, part, level, temper) {
  const d = this.by[id], s = d[part], R = this.rules.temper, t = temper || 0;
  return (s.lv1 + (s.lv60 - s.lv1) * (min(60, max(1, level)) - 1) / LEVELS) * (1 + t * R.perStep[d.tier]) * (part === 'second' && d.tier === 'S' && t >= R.steps ? R.sLastStep.second : 1);
};
/* what the screen shows: always rounded down */
K.show = function (id, part, level, temper) { const v = this.number(id, part, level, temper), s = this.by[id][part].stat; return s === 'attack' || s === 'health' || s === 'defence' ? Math.floor(v + 1e-6) : Math.floor(v * 10 + 1e-5) / 10; };
K.trait = function (id, temper) { const d = this.by[id]; return d.trait ? { name: d.trait.name, v: Object.assign({}, d.trait.values, (temper || 0) >= this.rules.temper.steps ? d.trait.maxValues : null) } : null; };
K.effect = function (id, temper) {
  const d = this.by[id], e = d.effect, R = this.rules; if (!e) return null; const last = d.tier === 'SR' && (temper || 0) >= R.temper.steps, r = Object.assign({}, e);
  if (last && r.chance < 100) r.chance += R.temper.srLastStep.effectChance; else if (last && r.amount) r.amount *= 1 + R.temper.srLastStep.effectAmountShare; return r;
};
/* is the set allowed? An empty list means yes */
K.check = function (set, family) {
  const w = piece(set.weapon), a = piece(set.armour), x = (set.accessory || []).map(piece).filter(Boolean), bad = [], is = (p, slot) => { if (p && (!this.by[p.id] || this.by[p.id].slot !== slot)) bad.push(p.id + ' is no ' + slot); };
  is(w, 'weapon'); is(a, 'armour'); for (const p of x) is(p, 'accessory'); if (w && family && this.by[w.id] && this.by[w.id].family !== family) bad.push(w.id + ' is not for ' + family);
  if (x.length > 2) bad.push('more than two accessories'); if (x.length === 2 && x[0].id === x[1].id) bad.push('the two accessories must be different items'); return bad;
};
/* all numbers of a set together, traits and effects. Percent values stop at rules.stats[..].limit */
K.sum = function (set) {
  const s = {}, traits = [], effects = [], L = this.rules.stats || {}; for (const k of STATS) s[k] = 0;
  for (const p0 of [set.weapon, set.armour].concat(set.accessory || [])) {
    const p = piece(p0); if (!p) continue; const d = this.by[p.id]; if (!d) throw new Error('no item ' + p.id);
    for (const part of ['main', 'second']) s[d[part].stat] = (s[d[part].stat] || 0) + this.number(p.id, part, p.level, p.temper);
    if (p.plain) continue; const t = this.trait(p.id, p.temper), e = this.effect(p.id, p.temper); if (t) traits.push(t); if (e) effects.push(e);
  }
  const over = {}; for (const k in s) if (L[k] && L[k].limit && s[k] > L[k].limit) { over[k] = s[k]; s[k] = L[k].limit; } return { stats: s, over, traits, effects };
};
/* the real numbers of a hero with a set. def: hero of the engine (HZ.HEROES or HZ.makeHero). bonus: g._bonus or nothing */
K.hero = function (def, level, set, bonus) {
  const F = this.HZ.B.formulas, c = q => q[0] + q[1] * (level - 1), m = F.strength[def.tier] || 1, z = this.sum(set), s = z.stats, b = bonus || { attack: 1, defence: 1, crit: 0 };
  return { health: Math.round(c(F.heroHp) * def.hp * m + s.health), attack: (c(F.heroAttack) * def.attack * m + s.attack) * b.attack, defence: (c(F.heroDefence) * def.defence * m + s.defence) * b.defence, crit: min(this.HZ.B.crit.base + s.crit_chance / 100 + b.crit, 1), critMult: this.HZ.B.crit.mult + s.crit_damage / 100, sum: z };
};
K.attach = function (g, sets) { return new Gear(this, g, sets); };

/* ===================================================================== gear inside one fight */
function Gear(book, g, sets) {
  this.book = book; this.g = g; this.B = book.HZ.B; this.R = book.rules; this.crit0 = g._crit; this.later = []; this.song = 0; this.songBy = 0; this.up = 0; this.wave = 0; this.phase = 1; this.seen = {}; this.busy = 0; this.limit = book.rules.traits.damageBonusLimit;
  this._s = (g._s ^ 0x5BD1E995) >>> 0 || 7; this.n = {};                                              // n: how often each trait and effect worked, for the tests
  g.heroes.forEach((h, i) => {
    const set = sets[i]; h.gear = null; if (!set) return; const q = book.hero(h.d, g.heroLevel, set, g._bonus), s = q.sum.stats;
    h.hp = h.hpMax = q.health; h.atk = q.attack; h.def = q.defence;
    const X = { crit: q.crit, critMore: s.crit_damage / 100, stat: s, traits: [], effects: q.sum.effects.map(e => ({ e, rest: 0 })), rolled: -1, token: false, power: 0, share: 0 };
    for (const t of q.sum.traits) if (!T[t.name]) throw new Error('gear.js does not know the trait ' + t.name);
    X.traits = q.sum.traits.map(t => ({ name: t.name, v: t.v, f: T[t.name], x: { n: 0, t: 0, sec: 0, w: 0, on: 0, ready: 0, did: 0, k: [], tied: [], id: 0, climb: 0 } })); h.gear = X;
  });
  this.on = g.heroes.filter(h => h.gear);
}
const P = Gear.prototype;
P.rnd = function () { let t = this._s = (this._s + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
P.call = function (h, f, a, b, c, d) { for (const t of h.gear.traits) if (t.f[f]) t.f[f](this, h, t.x, t.v, a, b, c, d); };
P.did = function (h, x) { x.did++; const t = h.gear.traits.find(q => q.x === x); if (t) { this.n[t.name] = (this.n[t.name] || 0) + 1; this.g.ev({ k: 'trait', hero: h.i, name: t.name }); } };
P.once = function (name) { if (this.seen[name] === this.wave) return false; this.seen[name] = this.wave; return true; };
/* damage that is already calculated: no dice, no critical, no second effect */
P.raw = function (h, e, n) {
  if (e.dead || n < 1) return; n = Math.round(n); const g = this.g, real = min(n, e.hp); e.hp -= n; g.stat.skill += real; g.stat.byHero[h.i] += real; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: h.i, enemy: e.id, big: false }); if (e.hp <= 0) g._kill(e);
};
/* one more hit of the hero with so much of his attack */
P.extra = function (h, e, f) { if (e.dead) return; this.busy++; this.g._hurtEnemy(h, e, f / this.g._rank, 'skill', false); this.busy--; };
/* pushes an enemy away from the hero, or pulls it with a number below 0. A boss does not move */
P.push = function (h, e, tiles) {
  if (e.dead || e.boss || !tiles) return; const dx = e.x - h.x, dy = e.y - h.y, l = hyp(dx, dy) || 1; if (tiles < 0) tiles = -min(-tiles, max(0, l - e.r - h.r - 0.2)); if (!tiles) return; e.shove = 0.18; e.sxv = dx / l * tiles / 0.18; e.syv = dy / l * tiles / 0.18;
};
P.shield = function (q, share, sec) { const g = this.g; if (q.down) return; const t = q.shield >= share * q.hpMax ? max(q.shieldT, 0) : 0; g._shield(q, share * q.hpMax); q.shieldT = max(t, sec); };
P.heal2 = function (q, n) { this.busy++; this.g._heal(q, n); this.busy--; };

/* ---------- called by the engine */
P.climbing = function () { return this.up; };
P.cost = function (h, s, c) { if (h.gear) for (const t of h.gear.traits) if (t.f.cost) c = t.f.cost(this, h, t.x, t.v, c); return c; };
P.skill = function (h, slot, c) { const X = h.gear; if (!X) return; this.call(h, 'skill', slot, c); X.token = true; };
P.cast = function (h, c) {
  const X = h.gear; if (!X) return; let more = X.stat.skill_power / 100;
  if (!c.gearAgain) for (const t of X.traits) if (t.f.power) more += t.f.power(this, h, t.x, t.v);
  if (!c.gearAgain) c.boost *= 1 + more;
  this.call(h, 'cast', c); if (c.gearAgain) return;
  for (const E of X.effects) if (E.e.when === 'skill' && this.rnd() * 100 < E.e.chance) { const q = this.g._weakest(); if (q) this.good(h, E, q); }
};
P.good = function (h, E, q) { const e = E.e; this.mark(h, e); if (e.name === 'heal') this.g._heal(q, e.amount / 100 * q.hpMax, h); else this.shield(q, e.amount / 100, e.seconds); };
P.mark = function (h, e) { const k = 'effect ' + e.name; this.n[k] = (this.n[k] || 0) + 1; };
P.effect = function (e, s, d, h, crack) {
  const X = h && h.gear; if (!X || !BAD[s] || this.busy) return d;
  for (const t of X.traits) if (t.f.effect) { this.busy++; d = t.f.effect(this, h, t.x, t.v, e, s, d, crack); this.busy--; } return d;
};
P.gain = function (h, n) { return h.gear ? n * (1 + h.gear.stat.gauge_gain / 100) : n; };
P.heal = function (q, n, by) {
  if (this.g.party.charge === 0 && by === q && abs(n - this.B.party.bell.heal * q.hpMax) < 1e-6) by = null;      // the Evening Bell is no healing of the hero
  if (n > 0 && !q.down) { if (q.gear) n *= 1 + q.gear.stat.healing / 100; if (by && by.gear) { if (by !== q) n *= 1 + by.gear.stat.healing / 100; if (!this.busy) this.call(by, 'healed', q, n); } }      // heals that a hero gives or gets
  if (q.gear && !q.down && n > 0) this.call(q, 'got', n, max(0, n - (q.hpMax - q.hp))); return n;
};
P.aim = function (h) { this.g._crit = h.gear ? h.gear.crit : this.crit0; };
P.damage = function (h, e, n, src, crit) {
  const X = h.gear, C = this.B.crit.mult; if (this.song > 0) { if (!X) n *= 1 + this.songBy; } if (!X) return n; if (crit) n *= (C + X.critMore) / C;
  if (e.stumble > 0) n *= (1 + this.B.star.bonus + X.stat.stumble_damage / 100) / (1 + this.B.star.bonus); if (X.stat.effect_damage && ill(e)) n *= 1 + X.stat.effect_damage / 100;
  let b = this.song > 0 ? this.songBy : 0; for (const t of X.traits) if (t.f.bonus) { const v = t.f.bonus(this, h, t.x, t.v, e, src); if (v > 0) { b += v; t.x.did++; } }
  X.hits = (X.hits || 0) + 1; X.share += b; return n * (1 + min(b, this.limit));
};
P.hit = function (h, e, n, src, crit) {
  const X = h.gear; if (!X || this.busy) return; const g = this.g; this.busy++;
  if (src === 'normal' && X.rolled !== g.steps) { this.call(h, 'attack', e, n); }
  this.call(h, 'hit', e, n, src); if (src === 'skill') this.call(h, 'hitSkill', e); if (crit) this.call(h, 'crit'); this.busy--;
  // one roll for each attack or skill, on the enemy that it hits first
  if (src === 'normal' ? X.rolled === g.steps : src !== 'skill' || !X.token) return; if (src === 'normal') X.rolled = g.steps; else X.token = false;
  if (e.hp > 0) for (const E of X.effects) if (E.e.when === 'hit') this.roll(h, E, e);
};
P.roll = function (h, E, e) { if (E.rest > this.g.t || this.rnd() * 100 >= E.e.chance) return; E.rest = this.g.t + (E.e.rest === undefined ? this.R.effects.rest[E.e.name] : E.e.rest); this.mark(h, E.e); this.g._effect(e, E.e.name, E.e.seconds, h); };
P.hurt = function (h, e, n, how) {
  const X = h.gear; if (!X) return n; n *= 1 - X.stat.damage_cut / 100; if (how === 'byRed') n *= 1 - X.stat.floor_cut / 100; for (const t of X.traits) if (t.f.soften) n = t.f.soften(this, h, t.x, t.v, n); return max(1, Math.round(n));
};
P.hurtDone = function (h, e, n) {
  const g = this.g; if (h.hp <= 0) return; for (const q of this.on) if (!q.down) this.call(q, 'friend', h);
  const X = h.gear; if (!X) return; this.call(h, 'hurt', e, n); for (const t of X.traits) if (t.f.firm && t.f.firm(this, h, t.x, t.v) && h.lock <= 0) h.lock = 1e-4;      // nothing stops him: the engine asks for lock before it breaks an attack
  for (const E of X.effects) {
    const w = E.e.when; if (w === 'hurt') { if (E.e.name === 'heal') { if (this.rnd() * 100 < E.e.chance) this.good(h, E, h); } else if (!e.dead) this.roll(h, E, e); }
    else if (w === 'low' && h.hp < 0.5 * h.hpMax && E.rest <= g.t) { E.rest = g.t + this.R.effects.rest.low; this.good(h, E, h); }
  }
};
P.fall = function (h) { if (h.gear) this.call(h, 'fall'); };
P.ult = function (h) { for (const q of this.on) if (q !== h && !q.down) for (const E of q.gear.effects) if (E.e.when === 'friend_ultimate') this.good(q, E, q); };
/* a new group comes, or a boss changes */
P.fresh = function (h) { if (!h.down) for (const E of h.gear.effects) if (E.e.when === 'group') { if (E.e.name === 'heal') { this.mark(h, E.e); for (const q of this.g.heroes) if (!q.down) this.g._heal(q, E.e.amount / 100 * q.hpMax, h); } else this.good(h, E, h); } };
P.step = function (dt) {
  const g = this.g; if (g.wave !== this.wave) { this.wave = g.wave; for (const h of this.on) { this.call(h, 'group'); this.fresh(h); } }
  for (const e of g.enemies) if (e.boss && !e.dead && e.phase > this.phase) { this.phase = e.phase; for (const h of this.on) { this.call(h, 'phase'); this.fresh(h); } }
  if (this.song > 0) this.song -= dt; for (const h of this.on) for (const t of h.gear.traits) if (t.f.step && (!h.down || t.x.climb > 0)) t.f.step(this, h, t.x, t.v, dt);
  for (let i = this.later.length - 1; i >= 0; i--) { const l = this.later[i]; l.t -= dt; if (l.t <= 0) { this.later.splice(i, 1); l.run(); } }
};

const HZGear = { STATS, TRAITS: T, Book, Gear, book: (HZ, items, rules) => new Book(HZ, items, rules) };
if (typeof module !== 'undefined' && module.exports) module.exports = HZGear; else root.HZGear = HZGear;
if (typeof window !== 'undefined') window.HZGear = HZGear;
})(typeof globalThis !== 'undefined' ? globalThis : this);
