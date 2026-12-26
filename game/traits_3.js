/* Own passives of the heroes, part 3 (ink and wind). How to write an entry: see the head of traits.js.
 * v holds every number that the text of the passive names (core/own_changes_3.json). Test: core/own_test_3.js */
(function (root) {
'use strict';
const T_ = root.HZTRAITS || (typeof require !== 'undefined' ? require('./traits.js') : null), add = T_.add, min = Math.min, max = Math.max, abs = Math.abs;
const nearest = (T, o) => { let b = null, bd = 1e9; for (const e of T.foes(o)) { const d = T.dist(e, o) - e.r; if (d < bd) { bd = d; b = e; } } return b; };
const gap = (T, h, e) => T.dist(h, e) - e.r;

/* ===================================================================== ink */
/* prints lie on foes (x.k = ids). Each print strikes its own foe; when that foe is gone, the nearest one */
add('tirza', { v: { max: 3, more: 0.15, blow: 6 },
  start(T, h, x, v) { h.trait.max = v.max; x.felt = 0; },
  print(h, x, v, e) { if (x.k.length < v.max) x.k.push(e.id); h.trait.n = x.k.length; },
  hit(T, h, x, v, e, n, src) { if (src === 'normal' && h.swing === 3 && e.id === h.target) this.print(h, x, v, e); },
  hurtDone(T, h, x, v, e) { if (e && T.g.t < x.felt && h.shield > 0) this.print(h, x, v, e); },                       // Thirsty Felt: each blow on the shield leaves a print
  soak(T, h, x, v) { const L = x.k, n = L.length; if (!n) return 0; x.k = []; h.trait.n = 0; T.did(h); L.forEach((id, i) => T.after(0.18 + i * 0.13, () => { if (!h.down) T.extra(h, T.g._enemy(id) || nearest(T, h), v.blow); })); return n; },
  ult(T, h, x, v) { this.soak(T, h, x, v); },
  cast(T, h, x, v, c) { c.boost *= 1 + v.more * this.soak(T, h, x, v); if (c.k.name === 'Thirsty Felt') x.felt = T.g.t + 7; } });

/* e.m4 = the sides that are printed on this foe (bits), e.m4t = until when */
add('jovita', { v: { two: 0.08, four: 0.16, sec: 10 },
  start(T, h) { h.trait.max = 4; },
  count(e, t) { if (!e || !e.m4 || t > e.m4t) return 0; let n = 0; for (let i = 0; i < 4; i++) if (e.m4 >> i & 1) n++; return n; },
  hit(T, h, x, v, e, n, src) {
    const t = T.g.t, a = this.count(e, t); if (!a) e.m4 = 0; let b = src === 'normal' ? h.swing : 0; if (src !== 'normal') while (b < 3 && e.m4 >> b & 1) b++;
    e.m4 |= 1 << b; e.m4t = t + v.sec; const c = this.count(e, t); if (c !== a && (c === 2 || c === 4)) T.did(h);
  },
  allDamage(T, h, x, v, q, e, n) { const c = this.count(e, T.g.t); return c >= 4 ? n * (1 + v.four) : c >= 2 ? n * (1 + v.two) : n; },
  step(T, h) { h.trait.n = this.count(h.target ? T.g._enemy(h.target) : null, T.g.t); } });

/* the thin ink ring: g.marks = [{ kind: 'ring', own: number of the hero, r, r2 }] */
add('jessamy', { v: { near: 2, far: 5, more: 0.6 },
  start(T, h, x, v) { h.trait.max = 1; (T.g.marks = T.g.marks || []).push({ kind: 'ring', own: h.i, r: v.near, r2: v.far }); },
  on(T, h, v, e) { const d = gap(T, h, e); return d >= v.near && d <= v.far; },
  damage(T, h, x, v, e, n) { if (!this.on(T, h, v, e)) return n; if (++x.n % 6 === 1) T.did(h); return n * (1 + v.more); },
  step(T, h, x, v) { const e = h.target ? T.g._enemy(h.target) : null; h.trait.n = e && this.on(T, h, v, e) ? 1 : 0; } });

add('prosper', { v: { sec: 2, boss: 1 },
  hurtDone(T, h, x, v, e, n, how) { if (!e || e.dead) return; const s = e.boss ? v.boss : v.sec; e.small = max(e.small, 0) + s; if (how !== 'small') e.rest = max(e.rest, s); T.did(h); } });

add('tekla', { v: { hits: 4, wide: 0.35, more: 0.6, sec: 2, less: 1 },
  start(T, h, x, v) { h.trait.max = v.hits; },
  hit(T, h, x, v, e, n, src) { if (src === 'normal') h.trait.n = min(v.hits, h.trait.n + 1); },
  cost(T, h, x, v, slot, c) { return h.trait.n >= v.hits ? max(0, c - v.less) : c; },
  cast(T, h, x, v, c) { if (h.trait.n < v.hits) return; h.trait.n = 0; c.wide *= 1 + v.wide; c.boost *= 1 + v.more; if (c.k.dur) c.k = Object.assign({}, c.k, { dur: c.k.dur + v.sec }); T.did(h); } });

add('torben', { v: { sec: 4, max: 3, more: 0.2 },
  start(T, h, x, v) { h.trait.max = v.max; },
  allSkill(T, h, x, v, q) { if (q === h) return; h.trait.n = min(v.max, h.trait.n + 1); q.fx.boost = max(q.fx.boost, v.sec); T.did(h); },
  cast(T, h, x, v, c) {
    const n = h.trait.n; if (!n) return; h.trait.n = 0; c.boost *= 1 + v.more * n;
    if (c.k.boost) T.after(0, () => { const q = c.to; if (q && !q.down) q.fx.boost *= 1 + v.more * n; });              // a poster has no force of its own: it holds longer
  } });

/* e.coat = { s: slot that painted it, t: until when } */
add('piran', { v: { sec: 12, wet: 0.3, more: 0.75 },
  cast(T, h, x, v, c) { x.s = c.slot; },
  damage(T, h, x, v, e, n, src) { const c = e.coat; if (!c || T.g.t > c.t) return n; if (src === 'skill' && c.s !== x.s) { T.did(h); return n * (1 + v.more); } return n * (1 + v.wet); },
  hit(T, h, x, v, e, n, src) { if (src === 'skill') e.coat = { s: x.s, t: T.g.t + v.sec }; } });

/* e.grain = until when the foe has the grain against it */
add('jarrah', { v: { sec: 2, more: 0.4, speed: 0.5 },
  step(T, h, x, v, dt) { for (const e of T.g.enemies) { if (e.dead || !e.awake) continue; if (e.grx !== undefined) { const dx = h.x - e.x, dy = h.y - e.y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (((e.x - e.grx) * dx + (e.y - e.gry) * dy) / d > v.speed * dt) e.grain = T.g.t + v.sec; } e.grx = e.x; e.gry = e.y; } },
  damage(T, h, x, v, e, n) { if (!(e.grain > T.g.t)) return n; if (++x.n % 4 === 1) T.did(h); return n * (1 + v.more); } });

add('tova', { v: { near: 3, cut: 0.35 },
  allHurt(T, h, x, v, q, e, n) { if (!(h.shield > 0) || q !== h && T.dist(q, h) > v.near) return n; T.did(h); return n * (1 - v.cut); } });

/* x.k[i] = 1: friend i has the mark. It stays on until he falls. A full combo marks the weakest friend who has none */
add('jubal', { v: { cut: 0.1 },
  start(T, h) { h.trait.max = T.g.heroes.length; },
  mark(T, h, x, q) { if (q && !x.k[q.i]) { x.k[q.i] = 1; T.did(h); } },
  allHeal(T, h, x, v, q, n, by) { if (by === h) this.mark(T, h, x, q); return n; },
  hit(T, h, x, v, e, n, src) { if (src === 'normal' && h.swing === 3) this.mark(T, h, x, T.rest(T.g.heroes.filter(q => !q.down && !x.k[q.i]))); },
  allHurt(T, h, x, v, q, e, n) { return x.k[q.i] ? n * (1 - v.cut) : n; },
  allFall(T, h, x, v, q) { x.k[q.i] = 0; },
  step(T, h, x) { let n = 0; for (const q of T.g.heroes) if (x.k[q.i]) n++; h.trait.n = n; } });

/* e.wax = { s: effect, t: since when } */
add('jennet', { v: { near: 2.5, hit: 4 },
  effect(T, h, x, v, e, name, sec) { if (name !== 'cracked') e.wax = { s: name, t: T.g.t }; return sec; },
  burst(T, h, v, e) { e.wax = null; T.did(h); for (const q of T.foes(e, v.near)) if (q === e) T.extra(h, q, v.hit); else T.fly(h, e, q, v.hit); },
  step(T, h, x, v) { for (const e of T.g.enemies) if (e.wax && !e.dead && T.g.t > e.wax.t + 0.05 && !(e.fx[e.wax.s] > 0)) this.burst(T, h, v, e); },
  die(T, h, x, v, e) { if (e.wax) this.burst(T, h, v, e); } });

add('thimble', { v: { fill: 18 },
  allUlt(T, h, x, v, q) { let n = 0; for (const o of T.g.heroes) if (o !== q && !o.down && o.hasUlt) { T.gauge(o, v.fill); n++; } if (n) T.did(h); } });

/* ===================================================================== wind */
add('alda', { v: { from: 0.4, to: 2, more: 0.5 },
  damage(T, h, x, v, e, n) { const s = min(1, max(0, (gap(T, h, e) - v.from) / (v.to - v.from))); if (s > 0.6 && ++x.n % 3 === 1) T.did(h); return n * (1 + v.more * s); } });

add('yola', { v: { max: 4, sec: 1, more: 0.4 },
  start(T, h, x, v) { h.trait.max = v.max; },
  step(T, h, x, v, dt) { if (h.down) { x.t = h.trait.n = 0; return; } if (h.moving) { x.t = 0; return; } x.t += dt; if (x.t >= v.sec) { x.t -= v.sec; h.trait.n = min(v.max, h.trait.n + 1); } },
  cast(T, h, x, v, c) { if (!h.trait.n || !(c.k.factor > 0)) return; c.boost *= 1 + v.more * h.trait.n; h.trait.n = 0; T.did(h); } });

add('florin', { v: { more: 0.4 },
  heals(T, h, x, v, q, n) { for (const o of T.g.heroes) if (o !== q && !o.down && o.hp / o.hpMax < q.hp / q.hpMax) return n; if (q.hp >= q.hpMax) return n; T.did(h); return n * (1 + v.more); } });

/* the light on the portrait: the next skill in the lane gives a point */
add('yetta', { v: { lane: 1.5, sooner: 0.35, points: 1, rest: 4, fill: 8 },
  start(T, h) { h.trait.max = 1; },
  step(T, h, x, v) { h.trait.n = T.g.t >= x.t ? 1 : 0; },
  allSkill(T, h, x, v, q, slot) { if (q === h || abs(q.y - h.y) > v.lane) return; T.did(h); T.sooner(q, slot, q.skills[slot].wait * v.sooner); T.gauge(q, v.fill); if (T.g.t >= x.t) { x.t = T.g.t + v.rest; T.g._points(v.points); } } });

add('winslow', { v: { each: 0.5 },
  allHit(T, h, x, v, q, e, n, src) { if (src === 'ult' || T.g.tick || e.id !== (T.g.team.focus || h.target)) return; T.gauge(q, v.each); if (++x.n % 10 === 0) T.did(h); } });

add('arvid', { v: { each: 0.08, max: 6, cold: 2 },
  start(T, h, x, v) { h.trait.max = v.max; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || e.id !== h.target) return; x.t = 0; if (h.trait.n < v.max && ++h.trait.n === v.max) T.did(h); },
  step(T, h, x, v, dt) { if (h.down) { h.trait.n = 0; return; } x.t = h.moving || h.atkT >= 0 ? 0 : x.t + dt; if (x.t >= v.cold) h.trait.n = 0; h.haste *= 1 + v.each * h.trait.n; } });

/* x.k = the pinwheels on the floor. They also stand in g.marks = [{ kind: 'pinwheel', x, y, r, t, dur }], so that the picture can show them */
add('wilfred', { v: { max: 3, near: 1.5, more: 0.35, sec: 25 },
  start(T, h, x, v) { h.trait.max = v.max; },
  away(T, x, z) { x.k.splice(x.k.indexOf(z), 1); const L = T.g.marks, i = L.indexOf(z); if (i >= 0) L.splice(i, 1); },
  cast(T, h, x, v, c) { const e = c.e && T.g._enemy(c.e); if (!e) return; const z = { kind: 'pinwheel', x: e.x, y: e.y, r: v.near, t: 0, dur: v.sec, own: h.i }; (T.g.marks = T.g.marks || []).push(z); x.k.push(z); if (x.k.length > v.max) this.away(T, x, x.k[0]); h.trait.n = x.k.length; },
  step(T, h, x, v, dt) { for (const z of x.k.slice()) if ((z.t += dt) >= z.dur) this.away(T, x, z); h.trait.n = x.k.length; },
  allDamage(T, h, x, v, q, e, n, src) {
    if (!x.k.length || src === 'ult' || T.g.tick || !T.g._ranged(q)) return n; const dx = e.x - q.x, dy = e.y - q.y, l = dx * dx + dy * dy || 1;
    for (const z of x.k) { const t = min(1, max(0, ((z.x - q.x) * dx + (z.y - q.y) * dy) / l)), a = q.x + dx * t - z.x, b = q.y + dy * t - z.y; if (a * a + b * b <= v.near * v.near) { if (++x.n % 3 === 1) T.did(h); return n * (1 + v.more); } } return n;
  } });

add('fava', { v: { heal: 0.01 },
  hit(T, h, x, v, e, n, src) { if (src !== 'skill' && !(src === 'normal' && h.swing === 3) || !T.swing(h)) return; const q = T.g._weakest(); if (!q || q.hp >= q.hpMax) return; if (T.g.shots.length < 40) { const t = max(0.12, T.dist(e, q) / 13); T.g.shots.push({ kind: 'square', x: e.x, y: e.y, z: 0.8, dx: (q.x - e.x) / t, dy: (q.y - e.y) / t, left: t, h, e: 0, f: 0, k: null, area: null, foe: false }); T.after(t, () => T.heal1(h, q, v.heal)); } T.did(h); } });

add('amaro', { v: { fill: 3 },
  hurtDone(T, h, x, v, e) { if (!e) return; let n = 0; for (const q of T.friends(h)) if ((q.x - h.x) * (e.x - h.x) + (q.y - h.y) * (e.y - h.y) <= 0) { T.gauge(q, v.fill); n++; } if (n) T.did(h); } });

/* x.k[i] = 1: friend i has a blanket, x.w2[i] = the next one is ready */
add('yorgen', { v: { cut: 0.5, sec: 4 },
  start(T, h, x) { h.trait.max = T.g.heroes.length; x.next = []; },
  allHeal(T, h, x, v, q, n, by) { if (by === h && !x.k[q.i] && !(x.next[q.i] > T.g.t)) x.k[q.i] = 1; return n; },
  allHurt(T, h, x, v, q, e, n) { if (!x.k[q.i]) return n; x.k[q.i] = 0; x.next[q.i] = T.g.t + v.sec; T.did(h); return n * (1 - v.cut); },
  step(T, h, x) { let n = 0; for (const q of T.g.heroes) { if (q.down) x.k[q.i] = 0; if (x.k[q.i]) n++; } h.trait.n = n; } });

/* e.wrap = until when she has him wrapped, e.wrapS = 1: this push has already counted */
add('finola', { v: { sec: 10, more: 4, cut: 0.25 },
  effect(T, h, x, v, e, name, sec) { if (name === 'slow' || name === 'stun') { e.wrap = max(e.wrap || 0, T.g.t + v.sec); T.did(h); } return sec; },
  step(T, h, x, v) { for (const e of T.g.enemies) { if (e.dead || !(e.wrap > T.g.t)) continue; if (!(e.shove > 0)) e.wrapS = 0; else if (!e.wrapS) { e.wrapS = 1; e.wrap += v.more; T.did(h); } } },
  allHurt(T, h, x, v, q, e, n) { return e && e.wrap > T.g.t ? n * (1 - v.cut) : n; } });

add('wenna', { v: { max: 3, more: 0.2, sec: 8 },
  start(T, h, x, v) { h.trait.max = v.max; },
  knot(T, h, x, v) { if (++h.trait.n < v.max) return; h.trait.n = 0; x.sec = T.g.t + v.sec; T.did(h); },
  cast(T, h, x, v) { this.knot(T, h, x, v); }, allUlt(T, h, x, v, q) { if (q !== h) this.knot(T, h, x, v); },
  allDamage(T, h, x, v, q, e, n) { return T.g.t < x.sec ? n * (1 + v.more) : n; } });

})(typeof window !== 'undefined' ? window : globalThis);
