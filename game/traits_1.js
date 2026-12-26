/* Own passives of the heroes, part 1 (echo and ember). How to write an entry: see the head of traits.js.
 * The words of each passive, with the same numbers: core/own_changes_1.json. Test: core/own_test_1.js */
(function (root) {
'use strict';
const T_ = root.HZTRAITS || (typeof require !== 'undefined' ? require('./traits.js') : null), add = T_.add, min = Math.min, max = Math.max;

/* ================================================================ echo */
/* Full Horn: enemy attacks near her fill the horn, the next skill that hits or the ultimate empties it */
add('ondra', { v: { max: 4, each: 0.25, near: 7 },
  ult(T, h, x, v) { x.w = v.each * h.trait.n; if (x.w) T.did(h); h.trait.n = 0; },
  damage(T, h, x, v, e, n, src) { return src === 'ult' ? n * (1 + x.w) : n; },
  start(T, h, x, v) { h.trait.max = v.max; },
  fill(T, h, v) { if (h.trait.n < v.max) h.trait.n++; },
  event(T, h, x, v, ev) { if (ev.k === 'foe' && Math.hypot(ev.x - h.x, ev.y - h.y) <= v.near) { L.ondra.fill(T, h, v); L.ondra.fill(T, h, v); } },                 // a white star or a red floor counts twice
  allHurtDone(T, h, x, v, q, e, n, how) { if (how === 'small' && T.dist(q, h) <= v.near) L.ondra.fill(T, h, v); },
  cast(T, h, x, v, c) { if (c.k.factor > 0 && h.trait.n) { c.boost *= 1 + v.each * h.trait.n; if (h.trait.n > 1) T.did(h); h.trait.n = 0; } }
});
/* Through Rock: healing grows with the distance. Every 3 seconds she knocks by herself */
add('magda', { v: { each: 0.12, max: 0.6, every: 3, knock: 0.01, most: 0.05 },
  step(T, h, x, v, dt) { if (h.down || T.g.phase !== 'fight') return; if ((x.t += dt) < v.every) return; const q = T.rest(T.friends(h)); if (!q || q.hp >= q.hpMax) return; x.t = 0; T.heal1(h, q, min(v.most, v.knock * T.dist(q, h))); T.did(h); },
  heals(T, h, x, v, q, n) { const m = q === h ? 0 : min(v.max, v.each * T.dist(q, h)); return n * (1 + m); }
});
/* Good Neighbours: each skill leaves a stack of stones, the stacks help the whole party */
add('minnow', { v: { all: [0, 0.05, 0.11, 0.18], sec: 30, tidy: 0.2 },
  start(T, h) { h.trait.max = 3; },
  build(T, h, x, v) {      // g.marks: small pictures on the ground (core/own_view_marks_1.js), they do nothing in the fight
    if (x.k.length > 2) L.minnow.gone(T, x, 0); const i = x.w = (x.w + 1) % 3, G = T.g.ground, y1 = G.y1 || 7.6, o = { kind: 'cairn', own: h.i, x: h.x - 1 + i, y: max(0.5, min(y1 - 0.4, h.y + [1.1, -1, 0.5][i])), t: 0, dur: v.sec };
    (T.g.marks || (T.g.marks = [])).push(o); x.k.push(o); h.trait.n = x.k.length; T.did(h); },
  gone(T, x, i) { const o = x.k.splice(i, 1)[0], j = T.g.marks.indexOf(o); if (j >= 0) T.g.marks.splice(j, 1); },
  step(T, h, x, v, dt) { for (let i = x.k.length - 1; i >= 0; i--) if ((x.k[i].t += dt) >= v.sec) L.minnow.gone(T, x, i); h.trait.n = x.k.length; },
  cast(T, h, x, v, c) { if (c.k.name === 'Tidy Up') { c.boost *= 1 + v.tidy * x.k.length; while (x.k.length) L.minnow.gone(T, x, 0); h.trait.n = 0; T.did(h); } else L.minnow.build(T, h, x, v); },
  ult(T, h, x, v) { for (let i = 0; i < 3; i++) L.minnow.build(T, h, x, v); },
  allDamage(T, h, x, v, q, e, n) { return n * (1 + v.all[x.k.length]); }
});
/* Commission: her hits put a tag on enemies. A tagged one falls (a big one loses a tenth of its health): the party hits harder */
add('lucinda', { v: { more: 0.15, sec: 8, price: 0.05, top: 10 },
  start(T, h) { h.trait.max = 1; },
  pay(T, h, x, v) { x.t = v.sec; h.trait.n = 1; T.did(h); },
  step(T, h, x, v, dt) { if (x.t > 0 && (x.t -= dt) <= 0) h.trait.n = 0; },
  hit(T, h, x, v, e, n, src) { if (!e.tag) { e.tag = 1; e.price = 0; e.tenth = Math.floor(10 * e.hp / e.hpMax); } },
  allHit(T, h, x, v, q, e) { if (!e.tag) return; if (!T.g.tick) e.price = min(v.top, e.price + 1); if (e.boss && !e.dead) { const t = Math.floor(10 * max(0, e.hp) / e.hpMax); if (t < e.tenth) { e.tenth = t; L.lucinda.pay(T, h, x, v); } } },
  die(T, h, x, v, e) { if (e.tag) L.lucinda.pay(T, h, x, v); },
  cast(T, h, x, v, c) { if (c.k.name !== 'Sold') return; const e = T.g._enemy(c.e); if (e && e.price) { c.boost *= 1 + v.price * e.price; e.price = 0; } },
  allDamage(T, h, x, v, q, e, n) { return x.t > 0 ? n * (1 + v.more) : n; }
});
/* Here They Come: a skill, and he runs */
add('lennart', { v: { fast: 1.4, sec: 6 },
  start(T, h) { h.trait.max = 1; },
  skill(T, h, x, v) { x.t = v.sec; h.trait.n = 1; T.did(h); },
  step(T, h, x, v, dt) { if (x.t > 0) { x.t -= dt; h.haste *= v.fast; h.run *= v.fast; } else h.trait.n = 0; }
});
/* More Cord: hits without a break give more reach and more force */
add('matti', { v: { hits: 3, max: 5, reach: 0.4, each: 0.06, pause: 2.5 },
  start(T, h, x, v) { h.d = Object.assign({}, h.d); x.reach = h.d.reach; h.trait.max = v.max; },
  step(T, h, x, v) { if (h.trait.n && (T.g.t - x.t > v.pause || h.down)) { h.trait.n = 0; x.n = 0; h.d.reach = x.reach; } },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal') return; x.t = T.g.t; if (++x.n >= v.hits) { x.n = 0; if (h.trait.n < v.max) { h.trait.n++; h.d.reach = x.reach + v.reach * h.trait.n; T.did(h); } } },
  damage(T, h, x, v, e, n) { return n * (1 + v.each * h.trait.n); }
});
/* A Little Early: enemies below half health are tired */
add('loden', { v: { below: 0.5, longer: 1.6, more: 0.15 },
  effect(T, h, x, v, e, name, sec) { if (e.hp < e.hpMax * v.below && (name === 'slow' || name === 'stun' || name === 'weak')) { T.did(h); return sec * v.longer; } return sec; },
  allDamage(T, h, x, v, q, e, n) { return e.hp < e.hpMax * v.below ? n * (1 + v.more) : n; }
});
/* Follow the Goat: the fourth hit and the goat skills mark an enemy for the friends */
add('oddly', { v: { more: 0.1, sec: 4, hits: 4 },
  start(T, h, x, v) { h.trait.max = v.hits; },
  hit(T, h, x, v, e, n, src) { if (T.g.tick) return; if (src === 'normal') { if (h.trait.n >= v.hits) h.trait.n = 0; if (++h.trait.n < v.hits) return; } e.goat = T.g.t + v.sec; T.did(h); },
  allDamage(T, h, x, v, q, e, n) { return q !== h && e.goat > T.g.t ? n * (1 + v.more) : n; }
});

/* ================================================================ ember */
/* Colour of Heat: a white blade cuts harder, a dark blade breaks harder. trait.n = how far it has cooled */
add('eldrid', { v: { white: 0.7, cool: 0.1, dark: 0.15, max: 5, cuts: 2 },
  start(T, h, x, v) { h.trait.max = v.max; },
  damage(T, h, x, v, e, n, src) { return src === 'normal' ? n * (1 + v.white - v.cool * (x._at === T.g.t ? x.w : h.trait.n)) : src === 'ult' ? n * (1 + x.on) : n; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || x._at === T.g.t) return; x.w = h.trait.n; T.swing(h); if (++x.n >= v.cuts) { x.n = 0; if (h.trait.n < v.max) h.trait.n++; } },
  cast(T, h, x, v, c) { if (!(c.k.factor > 0)) return; if (h.trait.n) { c.boost *= 1 + v.dark * h.trait.n; T.did(h); } h.trait.n = x.n = 0; },
  ult(T, h, x, v) { x.on = v.dark * h.trait.n; if (x.on) T.did(h); h.trait.n = x.n = 0; }
});
/* Warm Track: each skill leaves a hot place on the ground */
add('clement', { v: { r: 3.4, sec: 12, more: 0.5, run: 1.25 },
  start(T, h) { h.trait.max = 1; },
  cast(T, h, x, v) { const z = { kind: 'track', x: h.x, y: h.y, r: v.r, t: 0, dur: v.sec, heal: 0, tick: 0, own: h.i }; T.g.zones.push(z); x.k.push(z); if (x.k.length > 3) x.k.shift(); },
  step(T, h, x, v) { let on = false; for (let i = x.k.length - 1; i >= 0; i--) { const z = x.k[i]; if (z.t >= z.dur) x.k.splice(i, 1); else if (T.dist(z, h) <= z.r) on = true; } if (on) { h.run *= v.run; if (!h.trait.n) T.did(h); } h.trait.n = on ? 1 : 0; },
  damage(T, h, x, v, e, n) { return T.g.tick || !h.trait.n ? n : n * (1 + v.more); }
});
/* Short, Short, Long: her combo goes like the lamp of a ship */
add('elba', { v: { long: 1.25, burn: 3, through: 1, wide: 1.4, more: 1 },
  start(T, h) { h.trait.max = 2; },
  damage(T, h, x, v, e, n, src) { return src === 'normal' && h.trait.n === 2 ? n * (1 + v.long) : n; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal') return; if (h.trait.n < 2) { h.trait.n++; return; } h.trait.n = 0; T.effect1(h, e, 'burn', v.burn); T.did(h);
    const dx = e.x - h.x, dy = e.y - h.y, l = Math.hypot(dx, dy) || 1; for (const q of T.foes(e, 5)) if (q !== e) { const a = ((q.x - h.x) * dx + (q.y - h.y) * dy) / l, b = Math.abs((q.y - h.y) * dx - (q.x - h.x) * dy) / l; if (a > 0 && b < q.r + 0.6) T.extra(h, q, v.through); } },      // the long flash goes through everybody
  cast(T, h, x, v, c) { if (c.k.name === 'Long Flash' && h.trait.n === 2) { c.wide *= v.wide; c.boost *= 1 + v.more; h.trait.n = 0; T.did(h); } }
});
/* Small Hammer, Big Hammer: hits of friends make his next blow stronger. Tap and Answer counts them double */
add('henning', { v: { each: 0.14, max: 4 },
  start(T, h, x, v) { h.trait.max = v.max; },
  allHit(T, h, x, v, q) { if (q !== h && !T.g.tick && h.trait.n < v.max) h.trait.n++; },
  cast(T, h, x, v, c) { x.two = c.k.name === 'Tap and Answer' ? T.g.t : -1; },
  damage(T, h, x, v, e, n) {
    if (T.g.tick) return n; if (x.t !== T.g.t) { x.t = T.g.t; x.w = h.trait.n; h.trait.n = 0; if (x.w === v.max) T.did(h); }      // one blow, all enemies in it
    return n * (1 + v.each * x.w * (x.two === T.g.t ? 2 : 1)); }
});
/* Steady Head: blows do not stop him. While he stands still, his heals are stronger and his smoke heals the friends near him */
add('hollis', { v: { more: 0.5, still: 1, every: 2, smoke: 0.01, near: 4 },
  start(T, h) { h.trait.max = 1; h.steady = true; },
  step(T, h, x, v, dt) { x.t = h.moving || h.down ? 0 : x.t + dt; h.trait.n = x.t >= v.still ? 1 : 0; if (!h.trait.n || T.g.phase !== 'fight' || (x.w += dt) < v.every) return; x.w = 0; for (const q of T.friends(h, v.near).concat(h)) if (q.hp < q.hpMax) { T.heal1(h, q, v.smoke); T.did(h); } },
  heals(T, h, x, v, q, n) { if (!h.trait.n) return n; T.did(h); return n * (1 + v.more); }
});
/* Not the Hat: the candle lights enemies, his skills put the fire out. trait.n = strong hits that are left */
add('ellery', { v: { every: 5, burn: 3, more: 0.6, hits: 5, perSec: 0.72 },
  start(T, h, x, v) { h.trait.max = v.hits; },
  damage(T, h, x, v, e, n, src) { return src === 'normal' && (h.trait.n || x._at === T.g.t && x.on) ? n * (1 + v.more) : n; },
  hit(T, h, x, v, e, n, src) {
    if (T.g.tick) return;
    if (src === 'normal') { if (!T.swing(h)) return; x.on = h.trait.n > 0; if (x.on) h.trait.n--; if (++x.n >= v.every) { x.n = 0; T.effect1(h, e, 'burn', v.burn); } return; }
    if (e.fx.burn > 0) { const left = e.fx.burn; e.fx.burn = 0; h.trait.n = v.hits; T.extra(h, e, left * v.perSec); T.did(h); } }
});
/* Never Out: her fires do not go out while she stands near. When a burning enemy falls, the fire goes to the next one */
add('comfrey', { v: { near: 3, hot: 1.2, angry: 0.5, jump: 5, burn: 4 },
  die(T, h, x, v, e) { if (!(e.fx.burn > 0) || e.burnBy !== h) return; let b = null, bd = 99; for (const q of T.foes(e, v.jump)) { const d = T.dist(q, e) + (q.fx.burn > 0 ? 9 : 0); if (q !== e && d < bd) { bd = d; b = q; } } if (b) { T.effect1(h, b, 'burn', v.burn); T.did(h); } },
  step(T, h, x, v) { if (h.down) return; for (const e of T.foes(h, v.near)) if (e.fx.burn > 0 && e.fx.burn < 1.2 && e.burnBy === h) { e.fx.burn = 1.2; if (T.g.t - x.t > 5) { x.t = T.g.t; T.did(h); } } },
  hurtDone(T, h, x, v, e) { e.foul = 1; },
  damage(T, h, x, v, e, n) { return T.g.tick ? n * (1 + v.hot) : n; },
  cast(T, h, x, v, c) { const e = c.k.name === 'And Another Thing' && T.g._enemy(c.e); if (e && e.foul) c.boost *= 1 + v.angry; }
});
/* Wait for It: time makes the next skill hotter, and every fourth hit leaves a chestnut that bursts later */
add('hepsie', { v: { every: 2, max: 5, each: 0.2, hits: 4, wait: 2, burst: 1, r: 1.3 },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || ++x.n < v.hits) return; x.n = 0; const o = { x: e.x, y: e.y }; T.g.zones.push({ kind: 'nut', x: o.x, y: o.y, r: 0.7, t: 0, dur: v.wait, heal: 0, tick: 0, own: h.i }); T.after(v.wait, () => { for (const q of T.foes(o, v.r)) T.extra(h, q, v.burst); T.did(h); }); },
  start(T, h, x, v) { h.trait.max = v.max; },
  step(T, h, x, v, dt) { if (T.g.phase !== 'fight' || h.down) return; x.t = min(x.t + dt, v.every * v.max); h.trait.n = Math.floor(x.t / v.every + 1e-6); },
  cast(T, h, x, v, c) { if (h.trait.n) { c.boost *= 1 + v.each * h.trait.n; if (h.trait.n > 1) T.did(h); } x.t = 0; h.trait.n = 0; }
});
/* Good Arm: farther is harder */
add('corrie', { v: { each: 0.06, max: 0.36 },
  damage(T, h, x, v, e, n, src) { if (T.g.tick) return n; const m = min(v.max, v.each * T.dist(e, h)); if (m >= 0.3 && src !== 'normal') T.did(h); return n * (1 + m); }
});
/* Well Baked: the oven gets harder with every blow, for the whole fight */
add('conrad', { v: { each: 0.05, max: 6 },
  start(T, h, x, v) { h.trait.max = v.max; },
  hurt(T, h, x, v, e, n) { return n * (1 - v.each * h.trait.n); },
  hurtDone(T, h, x, v) { if (h.trait.n < v.max) { h.trait.n++; T.did(h); } }
});
/* Four Feet: every fourth hit heals */
add('clancy', { v: { hits: 4, heal: 0.025 },
  start(T, h, x, v) { h.trait.max = v.hits; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal') return; if (h.trait.n >= v.hits) h.trait.n = 0; if (++h.trait.n < v.hits) return; const q = T.g._weakest(); if (q && q.hp < q.hpMax) { T.heal1(h, q, v.heal); T.did(h); } }
});
/* Hiccup: one more bubble */
add('emlyn', { v: { chance: 0.25, force: 1.8, near: 6 },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || T.rnd() >= v.chance) return; const L1 = T.foes(e, v.near).filter(q => q !== e), q = L1.length ? L1[Math.floor(T.rnd() * L1.length)] : e; T.fly(h, h, q, v.force); T.did(h); }
});
const L = T_.list;
})(typeof window !== 'undefined' ? window : globalThis);
