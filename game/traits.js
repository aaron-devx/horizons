/* The own passive of every hero who is not in the first group (those 14 live in engine.js, table B.passive).
 * Loaded after engine.js and gear.js. The entries stand in traits_1.js to traits_4.js:
 *
 *   HZTRAITS.add('kester', { v: { each: 0.12, max: 4 },                         // v = all numbers, so that a test and the text can read them
 *     hit(T, h, x, v, e, n, src) { ... } });                                     // T = tools below, h = the hero who owns the passive, x = his own notebook { n, t, sec, on, w, k: [], ... }, v = the numbers
 *
 * OWN HOOKS (something that this hero does or gets)                               FRIEND HOOKS: the same names with "all" in front and the acting hero q (can be h himself) before the other values:
 *   start(T,h,x,v)                       the fight begins                          allDamage(T,h,x,v, q, e, n, src, crit) -> n     allHit(T,h,x,v, q, e, n, src, crit)
 *   group(T,h,x,v)                       a new group of enemies wakes              allHurt(T,h,x,v, q, e, n, how) -> n             allHurtDone(T,h,x,v, q, e, n, how)
 *   step(T,h,x,v, dt)                    each step (also when h lies down: ask h.down)     allSkill(T,h,x,v, q, slot, points)      allCast(T,h,x,v, q, c)
 *   cost(T,h,x,v, slot, c) -> c          price of a skill in points                allHeal(T,h,x,v, q, n, by) -> n   q gets n health from by        allUlt(T,h,x,v, q)      allGain(T,h,x,v, q, n) -> n
 *   skill(T,h,x,v, slot, c)              a skill is paid                           allEffect(T,h,x,v, q, e, name, sec) -> sec      allCost(T,h,x,v, q, slot, c) -> c      allFall(T,h,x,v, q)
 *   cast(T,h,x,v, c)                     the skill lands: change c.boost (strength), c.wide (size), c.k (never write into c.k itself: c.k = Object.assign({}, c.k, {...})); c.again = true when it is the second half of a double skill
 *   damage(T,h,x,v, e, n, src, crit) -> n        src: 'normal' | 'skill' | 'ult'
 *   hit(T,h,x,v, e, n, src, crit)        after a hit; not called for hits that a passive makes itself
 *   effect(T,h,x,v, e, name, sec) -> sec         he puts burn, slow, stun, weak, cracked on an enemy
 *   heals(T,h,x,v, q, n) -> n            he heals friend q (or himself)
 *   hurt(T,h,x,v, e, n, how) -> n        he gets a blow. how: 'small' | 'byRed' (red floor) | 'byStar' | 'byGuard' (he covers a friend)          hurtDone(T,h,x,v, e, n, how)
 *   gain(T,h,x,v, n) -> n                his ultimate gauge fills                  ult(T,h,x,v)  his ultimate lands          fall(T,h,x,v)  he falls
 *   die(T,h,x,v, e)                      any enemy falls                           event(T,h,x,v, ev)   every event of the engine (g.ev), for example { k: 'star' ...}, { k: 'turn' ... }, { k: 'shield', hero }
 *
 * T.g.tick is true while a fire burns an enemy (a hit with src 'skill' that is no real hit). h.steady = true: blows do not stop this hero, and nobody pulls him.
 * SPEEDS: h.haste (attacks), h.run (walking), h.quick (skills come back). They are 1 again before each step: a passive multiplies them in step().
 * The small sign on the screen: T.did(h) when the passive has worked (at most one sign in 0.6 s). A counter on the portrait: h.trait.max = 4; h.trait.n = 2.
 */
(function (root) {
'use strict';
const L = {}, min = Math.min, max = Math.max, hyp = (a, b) => Math.sqrt(a * a + b * b);
function Own(g, on) {
  this.g = g; this.B = root.HZ && root.HZ.B; this.on = on; this.busy = 0; this.n = {}; this.wave = 0; this.later = []; this._s = (g._s ^ 0x2C1B3C6D) >>> 0 || 5;
  for (const h of on) { const f = L[h.id]; h.own = { f, x: { n: 0, t: 0, sec: 0, on: 0, w: 0, k: [], sign: -9, did: 0 }, v: f.v || {} }; }
  this.each('start');
}
const P = Own.prototype;
/* ---------- tools for the passives */
P.rnd = function () { let t = this._s = (this._s + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };      // always the same for the same fight
P.did = function (h) { const x = h.own.x; x.did++; this.n[h.id] = (this.n[h.id] || 0) + 1; if (this.g.t - x.sign > 0.6) { x.sign = this.g.t; this.g.ev({ k: 'trait', hero: h.i, name: h.trait.name }); } };
P.dist = function (a, b) { return hyp(a.x - b.x, a.y - b.y); };
P.friends = function (h, r) { return this.g.heroes.filter(q => q !== h && !q.down && (r === undefined || this.dist(q, h) <= r)); };                         // without himself
P.foes = function (o, r) { return this.g.enemies.filter(e => !e.dead && e.awake && !(e.d && e.d.thing) && (r === undefined || this.dist(e, o) - e.r <= r)); };      // around any point {x, y}
P.after = function (sec, run) { this.later.push({ t: sec, run }); };
P.extra = function (h, e, f) { if (!e || e.dead) return 0; this.busy++; const n = this.g._hurtEnemy(h, e, f / this.g._rank, 'skill', false); this.busy--; return n; };          // one more hit with f times his attack
P.raw = function (h, e, n) { if (!e || e.dead || n < 1) return; this.busy++; n = Math.round(n); const g = this.g, real = min(n, e.hp); e.hp -= n; g.stat.skill += real; g.stat.byHero[h.i] += real; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: h.i, enemy: e.id, big: false }); if (e.hp <= 0) g._kill(e); this.busy--; };      // damage that is already calculated
P.effect1 = function (h, e, name, sec) { if (!e || e.dead) return; this.busy++; this.g._effect(e, name, sec, h); this.busy--; };
P.heal1 = function (h, q, share) { if (q.down) return; this.busy++; this.g._heal(q, share * q.hpMax, h); this.busy--; };                                     // share of the friend's own health
P.shield1 = function (q, share, sec) { if (q.down) return; const g = this.g, t = q.shield >= share * q.hpMax ? max(q.shieldT, 0) : 0; g._shield(q, share * q.hpMax); q.shieldT = max(t, sec || 0); };
P.push = function (h, e, tiles) { if (!e || e.dead || e.boss || !tiles) return; const dx = e.x - h.x, dy = e.y - h.y, l = hyp(dx, dy) || 1; if (tiles < 0) tiles = -min(-tiles, max(0, l - e.r - h.r - 0.2)); if (!tiles) return; e.shove = 0.18; e.sxv = dx / l * tiles / 0.18; e.syv = dy / l * tiles / 0.18; };      // below 0 = pull. A boss does not move
P.fly = function (h, o, e, f, kind) { if (!e || e.dead) return; const g = this.g, t = max(0.08, this.dist(o, e) / 15); if (g.shots.length < 40) g.shots.push({ kind: kind || 'square', x: o.x, y: o.y, z: 0.8, dx: (e.x - o.x) / t, dy: (e.y - o.y) / t, left: t, h, e: 0, f: 0, k: null, area: null, foe: false }); this.after(t, () => { if (!h.down) this.extra(h, e, f); }); };      // the same as extra, but a small shot flies from o (a hero, an enemy, a point) to the enemy first
P.swing = function (h) { const x = h.own.x; if (x._at === this.g.t) return false; x._at = this.g.t; return true; };      // a wide cut hits many enemies in one moment: true only for the first one. Call it once in a hook that counts hits
P.rest = function (list) { let b = null, v = 9; for (const q of list) { const s = q.hp / q.hpMax; if (s < v) { v = s; b = q; } } return b; };      // the one with the least health of a list of friends or enemies
P.sooner = function (h, slot, sec) { const s = h.skills[slot]; if (s && s.cd > 0) s.cd = max(0, s.cd - sec); };                                               // a skill comes back sooner
P.points = function (n) { const g = this.g; g.sp = min(g.spMax, g.sp + n); };
P.gauge = function (q, n) { this.busy++; this.g._gain(q, n); this.busy--; };
/* ---------- called by the engine */
const LYING = { start: 1, step: 1, group: 1, fall: 1, allFall: 1 };      // these also reach a hero who lies on the ground
P.each = function (f, a, b, c, d, e) { for (const h of this.on) { const o = h.own; if (o.f[f] && (!h.down || LYING[f])) o.f[f](this, h, o.x, o.v, a, b, c, d, e); } };
P.mine = function (h, f, a, b, c, d) { const o = h && h.own; if (o && o.f[f]) o.f[f](this, h, o.x, o.v, a, b, c, d); };
P.pass = function (h, f, all, n, pre, post) { const o = h && h.own; if (o && o.f[f]) n = o.f[f](this, h, o.x, o.v, ...pre, n, ...post); if (h) for (const w of this.on) if (w.own.f[all] && !w.down) n = w.own.f[all](this, w, w.own.x, w.own.v, h, ...pre, n, ...post); return n; };
P.cost = function (h, s, c) { return this.pass(h, 'cost', 'allCost', c, [s], []); };
P.skill = function (h, slot, c) { this.mine(h, 'skill', slot, c); this.each('allSkill', h, slot, c); };
P.cast = function (h, c) { if (c.gearAgain) return; this.mine(h, 'cast', c); this.each('allCast', h, c); };
P.effect = function (e, s, d, h) { return this.busy || !h ? d : this.pass(h, 'effect', 'allEffect', d, [e, s], []); };
P.gain = function (h, n) { return this.busy ? n : this.pass(h, 'gain', 'allGain', n, [], []); };
P.heal = function (q, n, by) {
  if (this.busy || q.down || !(n > 0)) return n; const o = by && by.own; if (o && o.f.heals) n = o.f.heals(this, by, o.x, o.v, q, n);
  for (const w of this.on) if (w.own.f.allHeal && !w.down) n = w.own.f.allHeal(this, w, w.own.x, w.own.v, q, n, by || null); return n;
};
P.damage = function (h, e, n, src, crit) { return this.busy ? n : this.pass(h, 'damage', 'allDamage', n, [e], [src, crit]); };
P.hit = function (h, e, n, src, crit) { if (this.busy) return; this.busy++; this.mine(h, 'hit', e, n, src, crit); for (const w of this.on) if (w.own.f.allHit && !w.down) w.own.f.allHit(this, w, w.own.x, w.own.v, h, e, n, src, crit); this.busy--; };
P.hurt = function (h, e, n, how) { return max(1, Math.round(this.pass(h, 'hurt', 'allHurt', n, [e], [how]))); };
P.hurtDone = function (h, e, n, how) { this.mine(h, 'hurtDone', e, n, how); this.each('allHurtDone', h, e, n, how); };
P.fall = function (h) { this.mine(h, 'fall'); this.each('allFall', h); };
P.ult = function (h) { this.mine(h, 'ult'); this.each('allUlt', h); };
P.die = function (e) { this.each('die', e); };
P.event = function (ev) { if (ev.k === 'trait' || this._ev) return; this._ev = true; this.each('event', ev); this._ev = false; };
P.step = function (dt) {
  const g = this.g; for (const h of g.heroes) h.haste = h.run = h.quick = 1; if (g.wave !== this.wave) { this.wave = g.wave; this.each('group'); }
  for (let i = this.later.length - 1; i >= 0; i--) { const l = this.later[i]; l.t -= dt; if (l.t <= 0) { this.later.splice(i, 1); l.run(); } }
  this.each('step', dt);
};
const HZTRAITS = { list: L, add(id, d) { L[id] = d; }, attach(g) { const on = g.heroes.filter(h => L[h.id]); return on.length ? new Own(g, on) : null; } };
root.HZTRAITS = HZTRAITS; if (typeof module !== 'undefined' && module.exports) module.exports = HZTRAITS;
})(typeof window !== 'undefined' ? window : globalThis);
