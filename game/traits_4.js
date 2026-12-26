/* Own passives of the heroes, part 4 (Iron and Storm). How to write an entry: see the head of traits.js.
 * This file also gives three things to skills of its heroes. They stand in x of a skill (core/own_changes_4.json), beside the fields of engine.js:
 *   spark: [1, 0.6]  the first hit jumps on to 1 more enemy near by, with 60% of its force (for cuts; shots have chain)
 *   stored: 0.1      each blow that the hero took since the last time makes the skill 10% stronger, five blows at most
 *   tie: 7           for 7 seconds the friend who gets it passes 30% of each blow to the hero. The hero feels half of that */
(function (root) {
'use strict';
const T_ = root.HZTRAITS || (typeof require !== 'undefined' ? require('./traits.js') : null), min = Math.min, max = Math.max;
const TIE = { share: 0.3, feel: 0.5 };

/* ---------- small helpers */
/* the sign of a passive that works all the time: not more often than every `gap` seconds */
const mark = (T, h, x, gap) => { if (x.last === undefined || T.g.t - x.last >= gap) { x.last = T.g.t; T.did(h); } };
/* a second round of the same skill, `sec` later, with `s` of its force */
const twice = (T, h, c, s, sec) => T.after(sec, () => {
  const g = T.g, k = Object.assign({}, c.k, { boost: 0 }); if (h.down || h.fx.stun > 0 || g.result) return; let e = c.e && g._enemy(c.e);
  if (!e && k.factor > 0) e = g._best(h, k.shape === 'circle' ? (k.range || 3.2) + 1 : (k.size || 3) + 1, 0); if (!e && !k.heal && !k.shield) return;
  g._cast(h, { k, slot: c.slot, e: e ? e.id : 0, boost: c.boost * s, wide: c.wide, t: 0, m: c.m, gearAgain: true });
});
/* part of a blow on friend q jumps to h, who feels only `feel` of it. He never falls because of it */
const take = (T, h, n, share, feel) => {
  const g = T.g, m = Math.round(n * share * feel); if (m > 0) { const s = min(h.shield, m), d = min(h.hp - 1, m - s); h.shield -= s; if (d > 0) { h.hp -= d; g.stat.taken += d; } g.ev({ k: 'hurt', hero: h.i, n: m, x: h.x, y: h.y }); }
  return n * (1 - share);
};
const nearest = (T, e, r, not) => { let b = null, bd = r; for (const q of T.foes(e, r)) if (q !== e && !(not && not.indexOf(q.id) >= 0)) { const d = T.dist(q, e); if (d < bd + q.r) { bd = d; b = q; } } return b; };
const still = e => !e.walking || !!e.wind || e.fx.stun > 0 || e.stumble > 0;

/* small pictures on the ground (core/own_view_marks_4.js). They do nothing in the fight */
const show = (T, m) => { (T.g.marks || (T.g.marks = [])).push(m); return m; }, hide = (T, m) => { const i = m && T.g.marks ? T.g.marks.indexOf(m) : -1; if (i >= 0) T.g.marks.splice(i, 1); };

/* ---------- the extra things of the skills (see the head) */
const X = {
  cast(T, h, x, c) {
    const k = c.k, g = T.g; x.k0 = k; x.k0t = g.t; x.jump = !!k.spark;
    if (k.stored) { c.boost *= 1 + k.stored * min(5, x.blows || 0); x.blows = 0; }
    if (k.tie) { const q = g._weakest(); if (q && q !== h) x.tie = { q, t: g.t + k.tie }; }
  },
  hit(T, h, x, e, n) {
    if (!x.jump || T.g.t - x.k0t > 2) return; x.jump = false; let f = n, a = e; const [m, part] = x.k0.spark, done = [e.id];
    for (let i = 0; i < m; i++) T.after(0.2 * (i + 1), () => { const b = a && nearest(T, a, 4, done); a = b; if (b) { f *= part; done.push(b.id); T.raw(h, b, f); } });
  },
  allHurt(T, h, x, q, n) { const t = x.tie; return t && t.q === q && T.g.t < t.t ? take(T, h, n, TIE.share, TIE.feel) : n; }
};
function add(id, d) {
  const c0 = d.cast, h0 = d.hit, a0 = d.allHurt, u0 = d.hurtDone;
  d.cast = (T, h, x, v, c) => { X.cast(T, h, x, c); if (c0) c0.call(d, T, h, x, v, c); };
  d.hit = (T, h, x, v, e, n, src, crit) => { if (T.g.tick) return; if (src === 'skill') X.hit(T, h, x, e, n); if (h0) h0.call(d, T, h, x, v, e, n, src, crit); };
  d.allHurt = (T, h, x, v, q, e, n, how) => { n = X.allHurt(T, h, x, q, n); return a0 ? a0.call(d, T, h, x, v, q, e, n, how) : n; };
  d.hurtDone = (T, h, x, v, e, n, how) => { x.blows = (x.blows || 0) + 1; if (u0) u0.call(d, T, h, x, v, e, n, how); };
  T_.add(id, d);
}

/* ===================================================================== Iron */
/* Less to Carry: three links on the belt, each skill drops one. Each lost link makes her faster and harder. A new group: the belt is full again */
add('isaura', { v: { links: 3, hit: 0.17, fast: 0.1 },
  start(T, h, x, v) { x.n = h.trait.n = h.trait.max = v.links; },
  group(T, h, x, v) { x.n = h.trait.n = v.links; },
  skill(T, h, x) { if (x.n > 0) { h.trait.n = --x.n; T.did(h); } },
  step(T, h, x, v) { const a = 1 + v.fast * (v.links - x.n); h.haste *= a; h.run *= a; },
  damage(T, h, x, v, e, n) { return n * (1 + v.hit * (v.links - x.n)); }
});
/* No Back Half: the ship's bow covers his front. A friend behind him closes the back */
add('rafferty', { v: { less: 0.3, more: 0.15, near: 2.6 },
  hurt(T, h, x, v, e, n, how) {
    const dx = e.x - h.x, front = how === 'byGuard' || Math.abs(dx) < 0.4 || (dx > 0) === (h.face > 0);
    if (front || T.friends(h, v.near).some(q => (q.x - h.x) * h.face < 0.3)) { mark(T, h, x, 5); return n * (1 - v.less); } return n * (1 + v.more);
  }
});
/* To the Gram: every blow on the team is written down and paid back with her next hit on the same enemy */
add('rhoda', { v: { share: 2.5 },
  start(T, h, x) { x.m = {}; },
  allHurtDone(T, h, x, v, q, e, n) { x.m[e.id] = (x.m[e.id] || 0) + n; },
  damage(T, h, x, v, e, n) { const d = x.m[e.id]; if (!d) return n; x.m[e.id] = 0; mark(T, h, x, 3); return n + d * v.share; }
});
/* Rubbing Brake: enemies near her are slow, and their blows are lighter */
add('gritta', { v: { near: 3, less: 0.14 },
  start(T, h, x) { x.m = {}; },
  step(T, h, x, v, dt) { if (h.down) return; x.t -= dt; if (x.t > 0) return; x.t = 0.2; for (const e of T.foes(h, v.near)) { if (e.fx.slow < 0.35) e.fx.slow = 0.35; if (!x.m[e.id]) { x.m[e.id] = 1; mark(T, h, x, 5); } } },
  allHurt(T, h, x, v, q, e, n) { return T.dist(e, h) - e.r <= v.near ? n * (1 - v.less) : n; }
});
/* Return Trip: the cart rolls home after each skill */
add('dessa', { v: { home: 1.5, sooner: 3, less: 1, more: 0.4, step: 0.8 },
  start(T, h) { h.trait.max = 1; },
  cost(T, h, x, v, slot, c) { return x.n ? max(0, c - v.less) : c; },
  cast(T, h, x, v, c) { const a = h.x, b = h.y; if (x.n) { h.trait.n = x.n = 0; c.boost *= 1 + v.more; } T.after(v.home, () => { if (h.down) return; for (const s of [0, 1]) T.sooner(h, s, v.sooner); if (Math.hypot(h.x - a, h.y - b) <= v.step) h.trait.n = x.n = 1; T.did(h); }); }
});
/* Handle With Care: whom his crane has moved is easy to hurt. Two that lie on each other are both hurt */
add('derrick', { v: { more: 0.2, sec: 5, near: 1.3, fall: 0.5 },
  start(T, h, x) { x.m = {}; },
  hit(T, h, x, v, e, n, src) {
    if (src === 'normal') return; const g = T.g; x.m[e.id] = g.t + v.sec; if (x.wait) return; x.wait = 1; T.did(h);
    T.after(0.45, () => { x.wait = 0; const L = g.enemies.filter(q => !q.dead && x.m[q.id] > g.t + v.sec - 0.6); for (const q of L) if (L.some(p => p !== q && T.dist(p, q) - p.r - q.r < v.near)) T.extra(h, q, v.fall); });
  },
  allDamage(T, h, x, v, q, e, n) { return x.m[e.id] > T.g.t ? n * (1 + v.more) : n; }
});
/* One Link a Day: each hit on the same enemy is harder than the last one */
add('dilys', { v: { each: 0.06, max: 6 },
  start(T, h, x, v) { h.trait.max = v.max; },
  step(T, h, x) { if (h.target && h.target !== x.id) { x.id = h.target; h.trait.n = x.n = 0; } },
  damage(T, h, x, v, e, n) { return e.id === x.id ? n * (1 + v.each * x.n) : n; },
  hit(T, h, x, v, e, n, src) { if (e.id !== x.id || src === 'ult' || x.n >= v.max) return; h.trait.n = ++x.n; if (x.n === v.max) T.did(h); }
});
/* Wound Up: each swing makes her a little faster. Six swings, then the next skill goes round twice */
add('ruska', { v: { max: 6, again: 1, after: 0.45, fast: 0.02 },
  start(T, h, x, v) { h.trait.max = v.max; },
  step(T, h, x, v) { h.haste *= 1 + v.fast * x.n; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || x.w === T.g.t) return; x.w = T.g.t; h.trait.n = x.n = min(v.max, x.n + 1); },
  cast(T, h, x, v, c) { if (x.n < v.max || !(c.k.factor > 0)) return; h.trait.n = x.n = 0; T.did(h); twice(T, h, c, v.again, v.after); }
});
/* Every One Counted: the animals lie where they landed until somebody of the team walks past */
add('desmond', { v: { each: 0.7, max: 3, near: 1.8, after: 1 },
  start(T, h, x, v) { h.trait.max = v.max; },
  look: { 'The Frog': 'frog', 'The Hedgehog': 'hedgehog', 'The Whale': 'whale' },
  cast(T, h, x, v, c) {
    const e = c.e && T.g._enemy(c.e); if (x.n) { c.boost *= 1 + v.each * x.n; h.trait.n = x.n = 0; T.did(h); } if (!e) return;
    x.k.push(show(T, { kind: 'animal', own: h.i, look: this.look[c.k.name] || 'frog', x: e.x, y: e.y, flip: h.face < 0, t: 0 })); if (x.k.length > v.max) hide(T, x.k.shift());
  },
  step(T, h, x, v, dt) { for (let i = x.k.length - 1; i >= 0; i--) { const a = x.k[i]; a.t += dt; if (a.t >= v.after && T.g.heroes.some(q => !q.down && T.dist(q, a) <= v.near)) { x.k.splice(i, 1); hide(T, a); h.trait.n = x.n = min(v.max, x.n + 1); } } }
});
/* Full Lift: friends behind the gate hold it */
add('rennie', { v: { each: 0.05 },
  start(T, h, x) { h.trait.max = 3; },
  behind(h, q) { return q !== h && !q.down && (q.x - h.x) * h.face < 0.5; },
  step(T, h, x) { let n = 0; if (!h.down) for (const q of T.g.heroes) if (this.behind(h, q)) n++; if (n === 3 && x.n < 3 && T.g.phase === 'fight') mark(T, h, x, 6); h.trait.n = x.n = n; },
  allHurt(T, h, x, v, q, e, n) { return q === h || this.behind(h, q) ? n * (1 - v.each * x.n) : n; }
});
/* Not Moved: he stands, and everybody near him is safer */
add('duffin', { v: { sec: 0.8, near: 3, less: 0.15 },
  step(T, h, x, v, dt) { if (h.down || h.moving) { x.t = 0; x.on = 0; return; } x.t += dt; if (!x.on && x.t >= v.sec) { x.on = 1; if (T.g.phase === 'fight') mark(T, h, x, 5); } },
  allHurt(T, h, x, v, q, e, n) { return x.on && (q === h || T.dist(q, h) <= v.near) ? n * (1 - v.less) : n; }
});
/* Second Cup: each cup and each sip that the same friend drinks heals more than the last one. A puddle is one cup as long as the friend stands in it */
add('gosta', { v: { sip: 0.006, each: 0.05, max: 10, gap: 1.2 },
  start(T, h, x) { x.m = {}; },
  cup(x, q) { return x.m[q.i] || (x.m[q.i] = { n: 0, t: -9, now: 0 }); },
  drink(T, x, v, q) { const c = this.cup(x, q), t = T.g.t; if (t - c.t > v.gap) c.now = min(v.max, c.n++); c.t = t; return 1 + v.each * c.now; },
  heals(T, h, x, v, q, n) { return n * this.drink(T, x, v, q); },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || h.swing !== 3) return; const q = T.g._weakest(); if (!q || q.hp >= q.hpMax) return; const c = this.cup(x, q); T.heal1(h, q, v.sip * (1 + v.each * min(v.max, c.n))); c.n++; mark(T, h, x, 4); }
});
/* She Remembers: locks hang on enemies and hit when they open */
const LOCK = { Click: 1, 'Same Boat': 1 };
add('rima', { v: { base: 1, each: 0.5, max: 8 },
  start(T, h, x) { x.m = {}; h.trait.max = 6; },
  lock(T, h, x, e) { if (!x.m[e.id]) { x.m[e.id] = T.g.t; e.lock = 1; h.trait.n = min(6, ++x.n); } },
  open(T, h, x, v, id) { const e = T.g._enemy(id), t = min(v.max, T.g.t - x.m[id]); delete x.m[id]; h.trait.n = min(6, max(0, --x.n)); if (e) { e.lock = 0; T.did(h); T.extra(h, e, v.base + v.each * t); } },
  hit(T, h, x, v, e, n, src) { if (src === 'skill' ? x.k0 && LOCK[x.k0.name] && T.g.t - x.k0t < 2 : h.swing === 3) if (!e.dead && e.hp > 0) this.lock(T, h, x, e); },
  cast(T, h, x, v, c) { if (c.k.name === 'Promise Kept') T.after(0.15, () => { for (const id in x.m) this.open(T, h, x, v, +id); }); },
  step(T, h, x, v) { for (const id in x.m) if (T.g.t - x.m[id] >= v.max) this.open(T, h, x, v, +id); else if (!T.g._enemy(+id)) { delete x.m[id]; h.trait.n = min(6, max(0, --x.n)); } }
});

/* ===================================================================== Storm */
/* Clouds: a small cloud floats to the weakest friend and rains on him */
add('anselm', { v: { heal: 0.009, more: 2, sec: 6, speed: 3.5, r: 1.1 },
  step(T, h, x, v, dt) {
    const g = T.g; if (h.down) { hide(T, x.c); x.c = null; return; } const w = g._weakest(); if (!w) return; const c = x.c || (x.c = show(T, { kind: 'cloud', own: h.i, x: h.x, y: h.y })), dx = w.x - c.x, dy = w.y - c.y, d = Math.hypot(dx, dy), s = min(d, v.speed * dt); if (d > 0.01) { c.x += dx / d * s; c.y += dy / d * s; }
    c.hard = g.t < x.on; x.t += dt; if (x.t < 1) return; x.t -= 1; const a = v.heal * (c.hard ? v.more : 1); for (const q of g.heroes) if (!q.down && q.hp < q.hpMax && T.dist(q, c) <= v.r) { T.heal1(h, q, a); mark(T, h, x, 5); }
  },
  cast(T, h, x, v) { x.on = T.g.t + v.sec; }
});
/* Cork Soles: each swing leaves a charge, the next skill lets all of them out as sparks */
add('kerris', { v: { max: 6, spark: 1.8, near: 4, wide: 0.06 },
  start(T, h, x, v) { h.trait.max = v.max; },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal' || x.w === T.g.t) return; x.w = T.g.t; h.trait.n = x.n = min(v.max, x.n + 1); },
  cast(T, h, x, v, c) {
    const n = x.n; if (!n) return; h.trait.n = x.n = 0; T.did(h); if (c.k.name === 'Heel Down') c.wide *= 1 + v.wide * n;
    for (let i = 0; i < n; i++) T.after(0.15 + 0.08 * i, () => { const L = h.down ? [] : T.foes(h, v.near); if (L.length) T.extra(h, L[Math.floor(T.rnd() * L.length)], v.spark); });
  }
});
/* Measured Twice: copper rods stay in enemies. Three rods and one more: lightning */
const ROD = { 'Set a Rod': 1, 'Row of Roofs': 1 };
add('sefton', { v: { max: 3, rod: 1.2, called: 1.6 },
  start(T, h, x, v) { x.m = {}; h.trait.max = v.max; },
  bolt(T, h, x, e, f) { const n = x.m[e.id]; if (!n) return; x.m[e.id] = e.rods = 0; T.did(h); T.extra(h, e, f * n); },
  hit(T, h, x, v, e, n, src) {
    if (!(src === 'skill' ? x.k0 && ROD[x.k0.name] && T.g.t - x.k0t < 2 : src === 'normal' && h.swing === 3) || e.dead || e.hp <= 0) return;
    const k = still(e) ? 2 : 1, a = x.m[e.id] || 0; x.m[e.id] = e.rods = min(v.max, a + k); h.trait.n = e.rods; if (a + k > v.max) { this.bolt(T, h, x, e, v.rod); h.trait.n = 0; }
  },
  all(T, h, x, v) { for (const e of T.g.enemies.slice()) if (!e.dead) this.bolt(T, h, x, e, v.called); h.trait.n = 0; },
  cast(T, h, x, v, c) { if (c.k.name === 'Called Down') T.after(0.25, () => this.all(T, h, x, v)); },
  ult(T, h, x, v) { for (const e of T.foes(h, 14)) x.m[e.id] = e.rods = v.max; T.after(1, () => this.all(T, h, x, v)); }
});
/* Walk the Line: each skill leaves a post. Near a post the blows are lighter */
add('signe', { v: { max: 3, near: 2.6, less: 0.22, sec: 18 },
  start(T, h, x, v) { h.trait.max = v.max; },
  cast(T, h, x, v, c) {
    const g = T.g, e = c.e && g._enemy(c.e), o = g.team; let px = o.x, py = o.y; if (e) { const l = T.dist(e, o) || 1, d = min(1.2, l * 0.5); px += (e.x - o.x) / l * d; py += (e.y - o.y) / l * d; }
    if (x.k.some(z => Math.hypot(z.x - px, z.y - py) < 1.6)) px += (x.k.length & 1 ? 2 : -2);      // not two posts in one hole
    const G = g.ground, z = show(T, { kind: 'post', own: h.i, x: max(G.x0 + 0.6, min(G.x1 - 0.6, px)), y: py, r: v.near, t: 0, dur: v.sec }); x.k.push(z); if (x.k.length > v.max) hide(T, x.k.shift()); T.did(h);
    g.zones.push({ kind: 'post', x: z.x, y: z.y, r: v.near, t: 0, dur: 1.2, heal: 0, tick: 0, own: h.i });      // the ring of light when it lands
  },
  step(T, h, x, v, dt) { for (let i = x.k.length - 1; i >= 0; i--) if ((x.k[i].t += dt) >= x.k[i].dur) hide(T, x.k.splice(i, 1)[0]); h.trait.n = x.k.length; },
  allHurt(T, h, x, v, q, e, n) { return x.k.some(z => T.dist(z, q) <= v.near) ? n * (1 - v.less) : n; }
});
/* Lightning Likes Her: part of each blow on a friend near her jumps to her */
add('sunnifer', { v: { near: 3.5, share: 0.35, feel: 0.4 },
  allHurt(T, h, x, v, q, e, n) { if (q === h || T.dist(q, h) > v.near || h.hp < 2) return n; mark(T, h, x, 5); return take(T, h, n, v.share, v.feel); }
});
/* Forty Years of Steps: whoever slides away makes his next stroke stronger */
add('kester', { v: { each: 0.15, max: 5, push: 0.5 },
  start(T, h, x, v) { h.trait.max = v.max; },
  cast(T, h, x, v, c) { x.s = {}; if (!x.n || !(c.k.factor > 0)) return; c.boost *= 1 + v.each * x.n; h.trait.n = x.n = 0; T.did(h); },
  hit(T, h, x, v, e, n, src) {
    if (src === 'normal') { if (h.atkI !== 3) return; T.push(h, e, v.push); }
    else { const k = x.k0; if (!k || x.s[e.id]) return; x.s[e.id] = 1; if (!k.push && !k.over) T.push(h, e, v.push); }      // whoever slips in the puddle counts as well
    h.trait.n = x.n = min(v.max, x.n + 1);
  }
});
/* Hair Report: steps make her hair stand up. At full height the next blow hits a second time, and harder */
add('kelda', { v: { way: 2, max: 4, again: 2 },
  start(T, h, x, v) { h.trait.max = v.max; x.px = h.x; x.py = h.y; x.f = -9; },
  step(T, h, x, v) { const l = Math.hypot(h.x - x.px, h.y - x.py); x.px = h.x; x.py = h.y; if (l < 0.6) x.w = min(v.way, x.w + l); h.trait.n = Math.floor(x.w / v.way * v.max + 1e-6); },
  hit(T, h, x, v, e, n, src) { if (src !== 'normal') return; if (x.w >= v.way) { x.w = 0; x.f = T.g.t; T.did(h); } if (x.f === T.g.t) T.raw(h, e, n * v.again); }
});
/* Shelf Order: after every third jar the small one is ready at once and costs nothing */
add('zelah', { v: { every: 3, more: 1 },
  start(T, h, x, v) { h.trait.max = v.every; x.s = h.d.skills.findIndex(k => k.name === 'Small Onion'); if (x.s < 0) x.s = h.d.skills.reduce((b, k, i) => k.points < h.d.skills[b].points ? i : b, 0); },
  cost(T, h, x, v, slot, c) { return x.free && slot === x.s ? 0 : c; },
  skill(T, h, x, v, slot) { if (x.free && slot === x.s) { x.free = 0; x.on = 1; h.trait.n = x.n = 0; return; } x.n++; if (x.n >= v.every) { x.n = v.every; if (!x.free) T.did(h); x.free = 1; T.sooner(h, x.s, 99); } h.trait.n = x.n; },
  cast(T, h, x, v, c) { if (x.on) { x.on = 0; c.boost *= 1 + v.more; } }
});
/* Water Fight: whoever stands near his water attacks faster */
add('zoran', { v: { fast: 0.3, sec: 8, near: 3.5 },
  start(T, h, x) { x.m = [0, 0, 0, 0]; },
  cast(T, h, x, v, c) { const e = c.e && T.g._enemy(c.e); for (const q of T.g.heroes) if (!q.down && (T.dist(q, h) <= v.near || e && T.dist(q, e) - e.r <= v.near)) x.m[q.i] = T.g.t + v.sec; T.did(h); },
  step(T, h, x, v) { for (const q of T.g.heroes) if (x.m[q.i] > T.g.t) q.haste *= 1 + v.fast; }
});
/* Full House: everybody under his roof is safer, the more the better */
add('sidney', { v: { each: 0.05, near: 3.2 },
  start(T, h) { h.trait.max = 3; },
  step(T, h, x, v) { const n = h.down ? 0 : T.friends(h, v.near).length; if (n === 3 && x.n < 3 && T.g.phase === 'fight') mark(T, h, x, 6); h.trait.n = x.n = n; },
  allHurt(T, h, x, v, q, e, n) { return q === h || T.dist(q, h) <= v.near ? n * (1 - v.each * x.n) : n; }
});
/* Loose Shoulders: he rubs the shoulders of all friends before a fight. Whom he heals attacks faster as well */
add('ketil', { v: { fast: 0.35, sec: 8 },
  start(T, h, x) { x.m = [0, 0, 0, 0]; },
  group(T, h, x, v) { if (h.down) return; for (const q of T.friends(h)) x.m[q.i] = T.g.t + v.sec; T.did(h); },
  heals(T, h, x, v, q, n) { if (x.m[q.i] < T.g.t) T.did(h); x.m[q.i] = T.g.t + v.sec; return n; },
  step(T, h, x, v) { for (const q of T.g.heroes) if (x.m[q.i] > T.g.t) q.haste *= 1 + v.fast; }
});
/* Every Drop Counts: the sail fills, three times faster while she does not attack. Full: the next skill is wider and harder */
add('soraya', { v: { sec: 10, fast: 3, wide: 0.4, more: 0.7, max: 4 },
  start(T, h, x, v) { h.trait.max = v.max; },
  step(T, h, x, v, dt) { if (h.down) return; x.t = min(v.sec, x.t + dt * (h.atkT >= 0 ? 1 : v.fast)); h.trait.n = Math.floor(x.t / v.sec * v.max + 1e-6); },
  cast(T, h, x, v, c) { if (x.t < v.sec) return; x.t = 0; c.wide *= 1 + v.wide; c.boost *= 1 + v.more; T.did(h); }
});
/* Right After the Flash: thunder after the ultimate of a friend, and a small one after every third skill of the team */
add('zanny', { v: { after: 0.9, hit: 5, near: 4, every: 3, small: 2 },
  start(T, h, x, v) { h.trait.max = v.every; },
  boom(T, h, o, r, f) { T.after(this.v.after, () => { if (h.down) return; const L = T.foes(o, r); if (!L.length) return; T.did(h); for (const e of L) T.extra(h, e, f); }); },
  event(T, h, x, v, ev) { if (ev.k === 'ult') this.boom(T, h, { x: ev.x, y: ev.y }, v.near, v.hit); },
  allCast(T, h, x, v, q, c) { const e = q !== h && c.e && T.g._enemy(c.e); if (!e) return; h.trait.n = ++x.n; if (x.n < v.every) return; h.trait.n = x.n = 0; this.boom(T, h, e, v.near * 0.6, v.small); }
});
})(typeof window !== 'undefined' ? window : globalThis);
