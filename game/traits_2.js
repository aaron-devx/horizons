/* Own passives of the heroes, part 2. How to write an entry: see the head of traits.js.
 *
 *   own(id, passive, skills)     passive = what the text of the trait says     skills = what single skills of this hero do besides the engine
 * The second part reads small marks in the skill (field x of core/own_changes_2.json, makeHero copies them into k):
 *   carry: tiles   the skill takes small enemies along (a line: to its end, all others: away)      drag: tiles   the enemy that a shot met comes to him
 *   fling: share   the enemy that a shot met flies into the others
 *   refund: points when the enemy falls                                                            and one mark for each special skill: pane hush ahead sign turnback bottle glass once late candle weight chase pay zero deeper borrow
 * T_.skills2[id] = only the second part (the test uses it to measure the passive alone). */
(function (root) {
'use strict';
const T_ = root.HZTRAITS || (typeof require !== 'undefined' ? require('./traits.js') : null), add = T_.add, min = Math.min, max = Math.max, hyp = (a, b) => Math.sqrt(a * a + b * b);

/* ---------- small tools */
const PLACE = { cost: 5, damage: 5, hurt: 5, effect: 6, heals: 5, gain: 4, allDamage: 6, allHurt: 6, allHeal: 5, allCost: 6, allEffect: 7, allGain: 5 };      // where the number stands that goes through the hook
const chain = (k, f, g) => k in PLACE ? function () { const a = Array.prototype.slice.call(arguments); a[PLACE[k]] = f.apply(this, a); return g.apply(this, a); } : function () { f.apply(this, arguments); g.apply(this, arguments); };
const join = (a, b) => { const o = Object.assign({}, a); for (const k in b) o[k] = typeof b[k] === 'function' && o[k] ? chain(k, o[k], b[k]) : b[k]; return o; };
T_.skills2 = {};
const own = (id, passive, skills) => { const s = skills ? join(SHOT, skills) : SHOT; T_.skills2[id] = s; add(id, join(passive, s)); };
const extra = (T, h, e, f) => e && !e.dead && e.hp > 0 ? T.extra(h, e, f) : 0, raw = (T, h, e, n) => { if (e && !e.dead && e.hp > 0) T.raw(h, e, n); };
const near = (T, o, r, n, not) => T.foes(o, r).filter(e => e !== not && e.hp > 0).sort((a, b) => T.dist(a, o) - T.dist(b, o)).slice(0, n);
const shove = (e, dx, dy, tiles, sec) => { if (e.dead || e.boss || e.d.thing || !(tiles > 0.05)) return; const l = hyp(dx, dy) || 1; e.shove = sec || 0.2; e.sxv = dx / l * tiles / e.shove; e.syv = dy / l * tiles / e.shove; };
const heap = (T, o, r) => { for (const e of T.foes(o, r)) if (e !== o) shove(e, o.x - e.x, o.y - e.y, T.dist(e, o) - (o.r || 0) - e.r * 0.9, 0.3); };          // all small ones round o come to o
const crowd = (T, h, r) => { let b = null, bv = -99; for (const e of T.foes(h, 9)) { const v = T.foes(e, r).length + (e.boss ? 1.5 : 0) + (e.id === T.g.team.focus ? 0.5 : 0) - T.dist(e, h) * 0.05; if (v > bv) { bv = v; b = e; } } return b; };
const count = (h, m, n) => { h.trait.max = m; h.trait.n = n; };
const lose = (h, share) => { h.hp = max(1, h.hp - share * h.hpMax); };                                                                                 // the price of a skill. It never makes a hero fall
const target = (T, c) => c.e ? T.g._enemy(c.e) : null;

/* ---------- marks that several heroes use */
const SHOT = {
  cast(T, h, x, v, c) {
    const k = c.k, g = T.g, e0 = target(T, c); x.sk = null;
    if (k.fling || k.drag || k.refund || k.bottle) x.sk = { k, e: k.shape === 'shot' ? c.e : 0, till: g.t + 1.3 };
    if (k.carry) {
      const a = e0 ? Math.atan2(e0.y - h.y, e0.x - h.x) : g.team.dir, X = h.x, Y = h.y, far = k.carry * (x.far || 1), cs = Math.cos(a), sn = Math.sin(a), size = k.size * c.wide;
      T.after(0.03, () => { for (const e of T.foes({ x: X, y: Y }, size)) { const dx = e.x - X, dy = e.y - Y, l = dx * cs + dy * sn, b = Math.abs(-dx * sn + dy * cs);
        if (k.shape === 'line') { if (l > -0.6 && b - e.r < k.w / 2 * c.wide) shove(e, cs, sn, min(far, max(0.8, size - l)), 0.25); } else if (k.shape === 'ring' || l > -0.4) shove(e, dx, dy, far, 0.22); } });
    }
  },
  hit(T, h, x, v, e, n, src) {
    const s = x.sk; if (!s || src !== 'skill' || T.g.t > s.till || s.e && e.id !== s.e) return; const k = s.k;
    if (k.refund) { if (e.hp <= 0) { x.sk = null; T.g._points(k.refund); } return; }
    x.sk = null;
    if (k.drag) T.push(h, e, -k.drag);
    if (k.fling) { shove(e, e.x - h.x, e.y - h.y, 2.5, 0.2); T.after(0.2, () => { for (const q of T.foes(e, 2.4)) if (q !== e) raw(T, h, q, n * k.fling); }); }
    if (k.bottle) T.after(k.dur || 1.5, () => { if (e.dead) return; const q = near(T, e, 5, 1, e)[0]; if (q) shove(e, q.x - e.x, q.y - e.y, T.dist(q, e) - q.r, 0.15); T.after(0.16, () => { for (const o of T.foes(e, 1.6)) raw(T, h, o, n * k.bottle); }); });
  }
};

/* =================================================================== Frost */
own('ursel', {
  v: { loads: 5, every: 4, hit: 8, reach: 4.5, slow: 3 },
  start(T, h, x, v) { count(h, v.loads, 0); },
  hit(T, h, x, v, e, n, src) { if (src === 'normal' && ++x.w % v.every === 0) this.load(T, h, x, v); },
  cast(T, h, x, v, c) { if (!c.again) this.load(T, h, x, v); },
  load(T, h, x, v) {
    if (++x.n < v.loads) { h.trait.n = x.n; return; } x.n = 0; h.trait.n = v.loads;
    T.after(0.5, () => { h.trait.n = 0; const o = crowd(T, h, v.reach); if (!o) return; T.did(h); heap(T, o, v.reach); for (const e of T.foes(o, v.reach)) { T.effect1(h, e, 'slow', v.slow); extra(T, h, e, v.hit); } });
  }
});
own('nevin', {
  v: { each: 0.12, max: 5, burst: 1, reach: 2.2 },
  start(T, h, x, v) { count(h, v.max, 0); },
  damage(T, h, x, v, e, n) { return n * (1 + v.each * min(x.n, v.max)); },
  hit(T, h, x, v, e, n, src) {
    if (src === 'ult' || T.g.tick || !T.swing(h)) return;
    if (++x.n > v.max) { x.n = 0; T.did(h); for (const q of T.foes(e, v.reach)) extra(T, h, q, v.burst); } h.trait.n = x.n;
  },
  ult(T, h, x) { T.after(0.95, () => { x.n = 0; h.trait.n = 0; }); }
}, {
  cast(T, h, x, v, c) { if (c.k.pane) { x.pane = T.g.t + c.k.pane; } if (c.k.factor > 0) x.ray = 1; },
  hit(T, h, x, v, e, n, src) { if (!(x.pane > T.g.t) || src === 'ult' || T.g.tick || src === 'skill' && !x.ray) return; x.ray = 0; const L = near(T, e, 5, 2, e); while (L.length < 2) L.push(e); for (const q of L) raw(T, h, q, n * 0.4); }
});
own('una', {
  v: { more: 0.4, near: 2.5 },
  start(T, h, x, v) { count(h, 1, 0); },
  damage(T, h, x, v, e, n) {
    let yes = false; for (const q of T.friends(h)) if (T.dist(q, e) - e.r <= v.near) yes = true;
    h.trait.n = yes ? 1 : 0; if (!yes) return n; x.n++; if (x.n % 4 === 1) T.did(h); return n * (1 + v.more);
  }
});
own('norbert', {
  v: { coats: 11, through: 0.4, fast: 0.045, coat: 5, sec: 6 },
  start(T, h, x, v) { count(h, 6, 6); },
  hurt(T, h, x, v, e, n, how) { if (how === 'small' || x.n >= v.coats) return n; x.n++; h.trait.n = Math.ceil((v.coats - x.n) * 6 / v.coats); T.did(h); T.after(0.1, () => { T.effect1(h, e, 'weak', v.sec); extra(T, h, e, v.coat); }); return n * v.through; },
  step(T, h, x, v) { const f = 1 + v.fast * x.n; h.haste *= f; h.run *= f; }
});
own('valda', {
  v: { more: 0.25, sec: 8 },
  effect(T, h, x, v, e, name, sec) { if (name === 'slow') { e._ice = T.g.t + v.sec; T.did(h); } return sec; },
  allDamage(T, h, x, v, q, e, n) { return e._ice > T.g.t ? n * (1 + v.more) : n; }
});
own('nestor', {
  v: { more: 0.25, sec: 10 },
  heals(T, h, x, v, q, n) { if (!(x.k[q.i] > T.g.t)) T.did(h); x.k[q.i] = T.g.t + v.sec; return n; },
  step(T, h, x) { for (const q of T.g.heroes) if (x.k[q.i] > T.g.t) q.fx.slow = 0; },
  allDamage(T, h, x, v, q, e, n) { return x.k[q.i] > T.g.t ? n * (1 + v.more) : n; }
});
own('noemi', {
  v: { more: 2, sec: 6 },
  start(T, h, x) { x.t = 99; count(h, 5, 0); },
  step(T, h, x, v, dt) { x.t += dt; h.trait.n = max(0, Math.ceil(5 * (1 - x.t / v.sec))); },
  skill(T, h, x, v) { x.b = v.more * max(0, 1 - x.t / v.sec); if (x.b > 0.3) T.did(h); },
  allSkill(T, h, x) { x.t = 0; },
  cast(T, h, x, v, c) { if (c.again || !x.b) return; c.boost *= 1 + x.b; x.b = 0; }
});
own('udo', {
  v: { sec: 6, fast: 0.3, bite: 0.6 },
  start(T, h) { count(h, 1, 0); },
  hurtDone(T, h, x, v) { if (!(x.on > 0)) T.did(h); x.on = v.sec; },
  step(T, h, x, v, dt) { if (x.on > 0) { x.on -= dt; h.haste *= 1 + v.fast; } h.trait.n = x.on > 0 ? 1 : 0; },
  hit(T, h, x, v, e, n, src) { if (x.on > 0 && src === 'normal') extra(T, h, e, v.bite); }
});
own('verity', {
  v: { more: 0.4 },
  hit(T, h, x, v, e) { e._tip = 1; },
  allDamage(T, h, x, v, q, e, n) { if (q === h || !e._tip) return n; e._tip = 0; if (x.n++ % 5 === 0) T.did(h); return n * (1 + v.more); }
});
own('nolly', {
  v: { sec: 6, near: 4, more: 1, less: 0.2 },
  start(T, h) { count(h, 1, 0); },
  allHurtDone(T, h, x, v, q) { if (q === h || T.dist(q, h) > v.near) return; if (!(x.on > 0)) T.did(h); x.on = v.sec; },
  step(T, h, x, v, dt) { if (x.on > 0) x.on -= dt; h.trait.n = x.on > 0 && !h.down ? 1 : 0; },
  damage(T, h, x, v, e, n) { return x.on > 0 ? n * (1 + v.more) : n; },
  allHurt(T, h, x, v, q, e, n) { return x.on > 0 && T.dist(q, h) <= v.near ? n * (1 - v.less) : n; }
});
own('uli', {
  v: { every: 8, heal: 0.03, sec: 4, near: 2.6 },
  start(T, h) { count(h, 4, 0); },
  hit(T, h, x, v, e, n, src) {
    if (src !== 'normal') return; x.n++; h.trait.n = Math.floor(x.n * 4 / v.every); if (x.n < v.every) return; x.n = 0; h.trait.n = 0; T.did(h); const q = T.g._weakest(); if (q) T.heal1(h, q, v.heal); for (const o of T.foes(e, v.near)) if (o.hp > 0) T.effect1(h, o, 'weak', v.sec);
  }
});
own('vernon', {
  v: { sec: 15, near: 3.2, quick: 1.3, less: 1 },
  start(T, h) { count(h, 3, 0); },
  sign(T, x, q, v) { for (const s of x.k) if (s.left && T.dist(s, q) <= v.near) return s; return null; },
  cast(T, h, x, v, c) { if (c.again) return; const t = T.g.team, z = { kind: 'sign', x: t.x, y: t.y + 0.8, r: 1, t: 0, dur: v.sec, heal: 0, tick: 0, own: h.i, left: 1 }; x.k.push(z); if (x.k.length > 3) x.k.shift().t = 99; T.g.zones.push(z); },
  step(T, h, x, v) { x.k = x.k.filter(s => s.t < s.dur); h.trait.n = x.k.length; for (const q of T.g.heroes) if (x.k.some(s => T.dist(s, q) <= v.near)) q.quick *= v.quick; },
  allCost(T, h, x, v, q, slot, c) { return c > 0 && this.sign(T, x, q, v) ? c - v.less : c; },
  allSkill(T, h, x, v, q) { const s = this.sign(T, x, q, v); if (s) { s.left = 0; T.did(h); } }
});
own('vonny', {
  v: { each: 0.5, sec: 1.2, max: 5, leave: 1 },
  start(T, h, x, v) { count(h, v.max, 0); },
  step(T, h, x, v, dt) { if (x.x === undefined || hyp(h.x - x.x, h.y - x.y) > v.leave) { x.x = h.x; x.y = h.y; x.t = 0; } x.t += dt; h.trait.n = min(v.max, Math.floor(x.t / v.sec)); },
  cast(T, h, x, v, c) { if (c.again) return; const n = h.trait.n; c.boost *= 1 + v.each * n; x.t = 0; h.trait.n = 0; if (n > 1) T.did(h); }
});
own('vikka', {
  v: { every: 4, gauge: 5 },
  start(T, h, x, v) { count(h, v.every, 0); },
  allHit(T, h, x, v, q, e, n, src) { if (src !== 'normal') return; if (++x.n >= v.every) { x.n = 0; T.gauge(q, v.gauge); if (x.w++ % 4 === 0) T.did(h); } h.trait.n = x.n; }
});

/* =================================================================== the villains */
/* Eulalia: she keeps the last cry of everybody. A full choir takes the voice of all enemies */
own('eulalia', {
  v: { each: 0.4, max: 3, cry: 3.2, hush: 3, boss: 1.5, near: 6 },
  start(T, h, x, v) { count(h, v.max, 0); },
  keep(h, v) { h.trait.n = min(v.max, h.trait.n + 1); },
  event(T, h, x, v, ev) { if (ev.k === 'block' && ev.inTime) this.keep(h, v); },
  die(T, h, x, v) { this.keep(h, v); },
  cast(T, h, x, v, c) {
    const n = h.trait.n; if (c.again || !n) return; c.boost *= 1 + v.each * n; h.trait.n = 0; T.did(h);
    T.after(0.25, () => { for (const e of T.foes(h, v.near)) { extra(T, h, e, v.cry * n); if (n >= v.max) e.rest = max(e.rest, e.boss ? v.boss : v.hush); } });
  }
}, { cast(T, h, x, v, c) { const e = c.k.hush && target(T, c); if (e && e.star) { T.g._breakStar(e); h.trait.n = min(3, h.trait.n + 1); } } });
/* Honoria: she reads an enemy, and then he is open. The health that is gone does not ask for armour */
own('honoria', {
  v: { share: 0.1, boss: 0.015, again: 12 },
  hit(T, h, x, v, e) { const t = T.g.t; if (e.hp <= 0 || e.d.thing || e._read !== undefined && t - e._read < v.again) return; e._read = t; T.did(h); raw(T, h, e, e.hpMax * (e.boss ? v.boss : v.share)); }
}, {
  cast(T, h, x, v, c) { if (c.k.ahead) { x.ahead = T.g.t + c.k.ahead; x.am = c.m * c.boost; } },
  allHurt(T, h, x, v, q, e, n, how) { if (!(x.ahead > T.g.t) || how === 'small') return n; x.ahead = 0; T.after(0.05, () => { h.face = e.x > h.x ? 1 : -1; extra(T, h, e, 1.8 * x.am * T.g._rank); }); return n * 0.5; }
});
/* Ambrose: six pens copy the whole page */
own('ambrose', {
  v: { page: 6, line: 1.8, points: 1 },
  start(T, h, x, v) { count(h, v.page, 0); },
  allSkill(T, h, x, v) {
    h.trait.n = ++x.n; if (x.n < v.page) return; x.n = 0; T.did(h); T.g._points(v.points);
    for (let i = 0; i < 6; i++) T.after(0.35 + i * 0.12, () => { h.trait.n = 0; const L = near(T, h, 10, 6); if (L.length) extra(T, h, L[i % L.length], v.line); });
  }
}, {
  start(T, h, x) { x.free = {}; },
  cast(T, h, x, v, c) {
    const k = c.k, g = T.g; if (k.sign) { const q = g._strongest(); if (q) { x.signed = { i: q.i, till: g.t + 10 }; T.after(10, () => { if (!q.down) lose(q, k.sign); }); } }
    if (k.turnback) x.over = { till: g.t + 8, f: k.turnback * c.m * c.boost * g._rank };
  },
  step(T, h, x) {
    const o = x.over, g = T.g; if (!o) return; if (g.t > o.till) { x.over = null; return; } const q = g.reds.find(r => r.t > 0.5); if (!q) return; x.over = null; g.reds.splice(g.reds.indexOf(q), 1); const w = q.e; if (w.wind && w.wind.red === q.id) { w.wind = null; g._move(w, 'idle'); w.rest = max(w.rest, 0.8); }
    g.ev({ k: 'redhit', id: q.id, shape: q.shape, x: q.x, y: q.y, r: q.r }); const has = root.HZ && root.HZ.redHas; for (const e of T.foes(q, 12)) if (e === w || has && has(q, e.x, e.y, e.r)) extra(T, h, e, o.f);
  },
  allDamage(T, h, x, v, q, e, n) { const s = x.signed; return s && s.i === q.i && s.till > T.g.t ? n * 1.25 : n; },
  allCost(T, h, x, v, q, slot, c) { return x.free[q.i] ? 0 : c; },
  allSkill(T, h, x, v, q) { x.free[q.i] = 0; },
  ult(T, h, x) { for (const q of T.g.heroes) x.free[q.i] = 1; }
});
/* Erasmus: the drum. Two soft beats, two loud ones. Who acts on a loud beat, acts with eight oars */
own('erasmus', {
  v: { beats: 4, soft: 2, sec: 0.7, more: 0.3, oar: 3, near: 3.6, far: 1.6 },
  start(T, h, x, v) { count(h, v.beats, 1); },
  step(T, h, x, v, dt) { if (T.g.phase !== 'fight' || h.down) return; x.t += dt; h.trait.n = 1 + Math.floor(x.t / v.sec) % v.beats; },
  allSkill(T, h, x, v, q) { x.k[q.i] = h.trait.n > v.soft; },
  allCast(T, h, x, v, q, c) { x.far = 1; if (!x.k[q.i] || c.again) return; x.k[q.i] = false; c.boost *= 1 + v.more; T.did(h); if (q === h) { x.far = v.far; c.wide *= 1.25; } const e = target(T, c); if (e) T.after(0.1, () => { if (!e.dead && !c.k.carry) heap(T, e, v.near); for (const o of T.foes(e, v.near)) extra(T, h, o, v.oar); }); }
}, { start(T, h, x) { x.far = 1; } });
/* Evren: every blow is kept, and a full bottle is opened */
own('evren', {
  v: { keep: 0.12, full: 0.06, storm: 9, near: 4 },
  start(T, h, x, v) { count(h, 5, 0); },
  allHurt(T, h, x, v, q, e, n) { const k = n * v.keep; x.w = min(v.full * h.hpMax, x.w + k); h.trait.n = Math.floor(5 * x.w / (v.full * h.hpMax) + 0.001); return n - k; },
  cast(T, h, x, v, c) { if (c.again || h.trait.n < 5 || !(c.k.factor > 0)) return; x.w = 0; h.trait.n = 0; T.did(h); const e = target(T, c) || h; T.after(0.3, () => { for (const q of T.foes(e, v.near)) extra(T, h, q, v.storm); }); }
}, {
  cast(T, h, x, v, c) { if (c.k.glass) { const q = T.g._weakest(); if (q) x.glass = { i: q.i, till: T.g.t + c.k.glass }; } },
  allHurt(T, h, x, v, q, e, n) { return x.glass && x.glass.i === q.i && x.glass.till > T.g.t ? 0 : n; }
});
/* Sixten: he winds his clock with every threat. When it is wound, only the team moves */
own('sixten', {
  v: { wind: 3, stop: 2.5, sooner: 1, more: 0.6 },
  start(T, h, x, v) { count(h, v.wind, 0); },
  event(T, h, x, v, ev) {
    if (ev.k !== 'star' && ev.k !== 'red' || x.on > 0) return; for (const q of T.g.heroes) { T.sooner(q, 0, v.sooner); T.sooner(q, 1, v.sooner); }
    if (++h.trait.n >= v.wind) { x.on = v.stop; T.did(h); }
  },
  allDamage(T, h, x, v, q, e, n) { return x.on > 0 ? n * (1 + v.more) : n; },
  step(T, h, x, v, dt) {
    if (!(x.on > 0)) return; x.on -= dt; const g = T.g; for (const q of g.reds) q.t -= dt; for (const e of T.foes(h, 40)) e.fx.stun = max(e.fx.stun, dt * 2.5);
    if (x.on <= 0) { h.trait.n = 0; for (const e of g.enemies) if (!e.dead && e.wind) { e.fx.stun = 0; g._move(e, 'windup'); } }
  }
}, {
  cast(T, h, x, v, c) {
    const g = T.g, k = c.k; if (k.once && x.last) { const l = x.last, q = l.q; T.after(0.3, () => {
      if (q.down) return; const K = l.k, e = K.factor > 0 || K.status ? g._best(q, 9, K.shape === 'circle' ? K.size : 0) : null; if (!e && !K.heal && !K.shield && !K.boost) return;
      g._cast(q, { k: K, slot: l.slot, e: e ? e.id : 0, boost: min(1.6, l.boost), wide: l.wide, t: 0, m: l.m, gearAgain: true }); g._move(q, 'skill'); q.mt = 0; g.ev({ k: 'skill', hero: q.i, slot: l.slot, name: K.name, x: e ? e.x : q.x, y: e ? e.y : q.y, dir: e ? Math.atan2(e.y - q.y, e.x - q.x) : g.team.dir, r: (K.size || 1) * l.wide }); }); }
    if (k.late) { const o = target(T, c); if (o) for (const e of T.foes(o, k.size * c.wide)) if (e.wind) { e.wind.dur += k.late; if (e.star) e.star.dur += k.late; for (const r of g.reds) if (r.id === e.wind.red) r.dur += k.late; } }
  },
  allCast(T, h, x, v, q, c) { if (q !== h) x.last = { q, k: c.k, slot: c.slot, boost: c.boost, wide: c.wide, m: c.m }; },
  allHit(T, h, x, v, q, e, n) { const t = T.g.t; e._mon = (e._mon || 0) * max(0, 1 - (t - (e._monT || 0)) / 6) + n; e._monT = t; },
  ult(T, h, x) { const g = T.g, share = h.d.ult.monday; if (share) T.after(0.7, () => { for (const e of T.foes(h, 14)) raw(T, h, e, share * (e._mon || 0) * max(0, 1 - (g.t - (e._monT || 0)) / 6)); }); }
});
/* Roswitha: her warmth always comes from somebody. Who gives, burns */
own('roswitha', {
  v: { give: 0.06, more: 0.45, sec: 10, least: 0.4 },
  start(T, h) { count(h, 4, 0); },
  cast(T, h, x, v, c) {
    if (c.again || !c.k.heal && !c.k.candle) return; const w = T.g._weakest(); let q = null; for (const o of T.g.heroes) if (!o.down && o !== w && (!q || o.hp / o.hpMax > q.hp / q.hpMax)) q = o;
    if (!q || q.hp < q.hpMax * v.least) return; lose(q, v.give); x.k[q.i] = T.g.t + v.sec; T.did(h);
  },
  ult(T, h, x, v) { for (const q of T.g.heroes) if (!q.down) x.k[q.i] = T.g.t + v.sec; T.did(h); },
  step(T, h, x) { let n = 0; for (const q of T.g.heroes) if (x.k[q.i] > T.g.t && !q.down) n++; h.trait.n = n; },
  allDamage(T, h, x, v, q, e, n) { return x.k[q.i] > T.g.t ? n * (1 + v.more) : n; }
}, {
  start(T, h, x) { x.c = {}; },
  cast(T, h, x, v, c) { if (c.k.candle) for (const q of T.g.heroes) if (!q.down) x.c[q.i] = { t: 0, n: 8, share: c.k.candle / 800 * c.boost }; },
  step(T, h, x, v, dt) { for (const i in x.c) { const z = x.c[i]; if (!z) continue; z.t += dt; if (z.t >= 1) { z.t -= 1; T.heal1(h, T.g.heroes[i], z.share); if (--z.n <= 0) x.c[i] = null; } } },
  allHurt(T, h, x, v, q, e, n, how) { if (how === 'small' || !x.c[q.i]) return n; x.c[q.i] = null; return n * 0.3; }
});
/* Dagny: each star that she stops makes the anchor heavier, and then it falls */
own('dagny', {
  v: { max: 6, base: 3, each: 1.5, firm: 0.04, near: 3.4 },
  hurt(T, h, x, v, e, n) { return n * (1 - v.firm * h.trait.n); },
  start(T, h, x, v) { count(h, v.max, 0); },
  step(T, h) { h.pull = 0; },
  event(T, h, x, v, ev) { if (ev.k !== 'block' || ev.hero !== h.i) return; h.trait.n = min(v.max, h.trait.n + 1); T.did(h); const f = v.base + v.each * h.trait.n; T.after(0.12, () => { for (const e of T.foes(h, v.near)) extra(T, h, e, f); }); }
}, {
  cast(T, h, x, v, c) { if (c.k.heavy) x.far = 1 + 0.25 * h.trait.n; if (c.k.weight) { x.till = T.g.t + c.k.weight; } },
  allHurt(T, h, x, v, q, e, n) { if (q === h || h.down || !(x.till > T.g.t)) return n; const p = n * 0.33; h.hp = max(1, h.hp - p * 0.5); return n - p; }
});
/* Jarmila: she cannot stop. At full speed the lightning runs with her */
own('jarmila', {
  v: { max: 6, sec: 1.5, fast: 0.07, rest: 4, bolt: 0.6, near: 3.5 },
  start(T, h, x, v) { count(h, v.max, 0); x.t = 9; },
  step(T, h, x, v, dt) { x.t += dt; if (x.t > v.rest || h.down) x.sec = 0; else x.sec += dt; const n = min(v.max, Math.floor(x.sec / v.sec)); if (n === v.max && h.trait.n < n) T.did(h); h.trait.n = n; h.haste *= 1 + v.fast * n; h.run *= 1 + v.fast * n; },
  hit(T, h, x, v, e, n, src) { x.t = 0; if (h.trait.n >= v.max && src === 'normal') { const q = near(T, e, v.near, 1, e)[0] || e; extra(T, h, q, v.bolt); } }
}, {
  skill(T, h, x, v, slot) { if (h.d.skills[slot].chase) x.chase = 1; },
  step(T, h, x) {
    if (!x.chase || !h.cast) return; x.chase = 0; let b = null; for (const e of T.foes(h, 9)) if (!e.d.thing && (!b || e.hp < b.hp)) b = e; if (!b) return; const c = h.cast, l = T.dist(b, h) || 1, way = max(0, l - b.r - h.r - 0.4); c.e = b.id; h.jx = (b.x - h.x) / l * way / 0.16; h.jy = (b.y - h.y) / l * way / 0.16;
  },
  cast(T, h, x, v, c) { if (c.k.pay) { if (T.g.reds.length) c.boost *= 1.35; lose(h, c.k.pay); } }
});
/* Lucasta: she puts the pain off. As long as she owes it, she is cold and strong */
own('lucasta', {
  v: { later: 0.7, sec: 6, more: 0.5, back: 5, near: 4 },
  start(T, h) { count(h, 5, 0); },
  owe(h, x) { let n = 0; for (const p of x.k) n += p.n; h.trait.n = min(5, Math.ceil(5 * n / (0.5 * h.hpMax))); return n; },
  hurt(T, h, x, v, e, n) { const p = Math.round(n * v.later); if (p < 1) return n; x.k.push({ n: p, t: v.sec }); this.owe(h, x); return n - p; },
  damage(T, h, x, v, e, n) { return x.k.length ? n * (1 + v.more) : n; },
  die(T, h, x, v) { if (!x.k.length) return; x.k = []; h.trait.n = 0; T.did(h); T.after(0.1, () => { for (const e of T.foes(h, v.near)) extra(T, h, e, v.back); }); },
  fall(T, h, x) { x.k = []; h.trait.n = 0; },
  step(T, h, x, v, dt) {
    if (h.down || !x.k.length || T.g._safe > 0) return; let n = 0; x.k = x.k.filter(p => { p.t -= dt; if (p.t > 0) return true; n += p.n; return false; }); if (!n) return; this.owe(h, x);
    const g = T.g, s = min(h.shield, n); h.shield -= s; h.hp -= n - s; g.stat.taken += n - s; g.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y }); if (h.hp <= 0) g._fall(h);
  }
}, {
  cast(T, h, x, v, c) {
    const k = c.k, g = T.g, e0 = target(T, c); if (k.zero && e0) for (const e of T.foes(e0, k.size * c.wide)) if (e.wind) { e.wind.t = 0; if (e.star) e.star.t = 0; for (const r of g.reds) if (r.id === e.wind.red) r.t = 0; }
    if (k.deeper && e0 && (e0.fx.slow > 0 || e0.fx.stun > 0)) c.boost *= 1 + k.deeper;
    if (k.borrow) { x.bor = g.t + k.borrow; T.after(k.borrow, () => { if (!h.down) h.fx.weak = 4; }); }
  },
  damage(T, h, x, v, e, n) { return x.bor > T.g.t ? n * 1.25 : n; }
});
})(typeof window !== 'undefined' ? window : globalThis);
