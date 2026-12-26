/* Horizons: the small rules of the nine stages of chapter 5 "Leave the Post" (CH5.md). No drawing, no DOM. Loaded after rules4.js, takes its helpers (HZR4) and adds '5-1' to '5-9' to HZRULES.
 * air() = what flies is the same in all stages of the chapter: a sandbagger has four bags. A bag falls on a red circle and hits everybody who stands there, friend and enemy. After the fourth he is too light and floats away. A hookgull steals a little of the ultimate.
 * Things (g.things) that are new: bag5 {x,y,sx,sy,z0,dur}, heap5 {r,left}, post5 {state whole|cracked|broken|shade, sx,sy}, bell5 {n,set}, wind5 {i,set}, saw5 {x0..,n}, trunk5 {dir,len,dur}, chainpost5 {cut}, light5 {r,follow}, pip5 {dir,hits,blocks,near},
 *   gate5, ring6 {r,i,last}, swing5 {side}, harp5 {n,cut}, lamp5 {n,k}, nb5 {who,n,home}, mpost5, line9 {pull,left,x0,y0,z0}, hold9 {p,held}.
 * Events that are new: bag {how:'drops'|'lands'|'post'|'foe'|'floats',x,y,n}, steal {x,y,hero}, back {hero}, bell5 {n,ok,x,y}, gust {n,x,y}, supper {x,y}, sawstuck {n,x,y}, sawcut {n,x,y}, timber {x,y}, sing {x,y}, seen5 {x,y}, passes {x,y}, surprise {n},
 *   pip {how:'blocks'|'hit'|'up',n,x,y}, toll {n}, ringok {i,x,y}, ringbad {why,x,y}, heard {n,x,y}, swing {how:'warn'|'tips',side}, falls5 {x,y,enemy}, harpcut {n,x,y}, lamp5 {n,x,y}, nb {who,x,y,e}, takeoff, lowpass {x,y,dir}, stuck9 {x,y}, caught {n,x,y}, linecut {x,y}, knot9 {x,y}, hold9 {n}, held9. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules4.js') : root.HZRULES, K4 = root.HZR4;
const { add, put, look, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, stage, quiet, comes } = K4;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const move = (e, m) => m === 'idle' || m === 'walk';

/* ===================================================================== everything that flies */
const BAG = { n: 4, first: [1.8, 3], every: [3.1, 4.4], warn: 1.4, r: 1.7, heap: 8, foe: 0.16, daze: 2.8, boss: 0.035 };
function air(g, S, o) {
  o = o || {}; const T = g.team, A = { posts: [], heaps: [], floated: 0, foes: 0, saved: 0 };
  /* it falls on the grass and lies there */
  A.fall = (e, sec) => { letgo(e); calm(g, e); e.light = 0; e.down = sec; dizzy(g, e, sec); };
  A.heap = (x, y) => { const h = add(g, { kind: 'heap5', flat: 1, x, y, r: 1.2, left: BAG.heap, state: 'lies' }); A.heaps.push(h); if (A.heaps.length > 4) A.heaps[0].left = 0; return h; };
  A.drop = e => {
    const G = g.ground, a = g._def('sandbagger').attacks[0], H = g.heroes.filter(h => !h.down), h = H[Math.floor(g.rnd() * H.length)] || T, k = g.rnd() < 0.6 ? 0.1 : 0.7, x = clamp(T.x + (h.x - T.x) * k, G.x0 + 1, G.x1 - 1), y = clamp(T.y + (h.y - T.y) * k, 0.8, 6.9);
    calm(g, e); e.bags--; e.bagT = g.range(BAG.every); e.attack = 'Bag Drop'; g._look(e, x); g._move(e, 'windup'); e.mt = 0; const q = red(g, e, a, { shape: 'circle', x, y, r: BAG.r, dur: BAG.warn }); e.wind = { a, t: 0, dur: BAG.warn, red: q.id };
    q.bag = add(g, { kind: 'bag5', x, y, sx: e.x, sy: e.y, z0: e.z + 0.5, dur: BAG.warn, state: 'falls' }); g.ev({ k: 'bag', how: 'drops', x: e.x, y: e.y, n: BAG.n - e.bags }); S.say('first bag');
  };
  A.step = dt => {
    let star = false, busy = 0; for (const e of g.enemies) if (e.star && !e.dead) star = true;
    for (let i = g.reds.length - 1; i >= 0; i--) {
      const q = g.reds[i]; if (!q.bag) continue; busy++; if (q.t < q.dur - 0.08) continue; const p = A.posts.find(p => (p.state === 'whole' || p.state === 'cracked') && hyp(p.x - q.x, p.y - q.y) < q.r + 0.5); if (!p) continue;
      g.reds.splice(i, 1); put(q.bag, 'lands'); q.bag.gone = true; if (q.e.wind && q.e.wind.red === q.id) { q.e.wind = null; g._move(q.e, 'hit'); q.e.mt = 0; q.e.rest = 0.5; } put(p, p.state === 'whole' ? 'cracked' : 'broken'); if (p.state === 'broken') p.tap = 0; A.saved++; g.ev({ k: 'bag', how: 'post', x: p.x, y: p.y, n: A.saved }); S.say('post takes it');
    }
    for (let i = A.heaps.length - 1; i >= 0; i--) { const h = A.heaps[i]; h.left -= dt; if (h.left <= 0) { h.gone = true; A.heaps.splice(i, 1); continue; } for (const p of g.heroes) if (!p.down && hyp(p.x - h.x, p.y - h.y) < h.r) p.fx.slow = max(p.fx.slow, 0.12); for (const e of g.enemies) if (!e.dead && !e.boss && e.z < 0.6 && hyp(e.x - h.x, e.y - h.y) < h.r) e.fx.slow = max(e.fx.slow, 0.12); }
    for (const e of g.enemies) {
      const fly = e.d.fly; if (!fly) continue; if (e.dead) { if (e.rises) { e.z += 3.4 * dt; g._move(e, 'light'); if (e.deadT > 1.7) e.keep = false; } continue; }
      if (e.down > 0) { e.down -= dt; e.z -= e.z * min(1, dt * 10); if (e.down <= 0) { e.down = 0; e.up = 1; } continue; } if (e.up) { e.z += (fly - e.z) * min(1, dt * 4); if (fly - e.z < 0.05) { e.z = fly; e.up = 0; } }
      if (e.kind !== 'sandbagger' || !e.awake) continue; if (e.bags === undefined) { e.bags = BAG.n; e.bagT = g.range(BAG.first); }
      if (e.light > 0) { e.light += dt; e.z = fly + (e.light - 1) * 0.55; g._move(e, 'light'); if (e.light > 4.2) A.floats(e); continue; } if (!e.up && !e.hop) e.z = fly + Math.sin(g.t * 2.1 + e.id * 2) * 0.12;
      if (e.enter || g.phase !== 'fight') continue; e.bagT -= dt; if (!e.bags) { if (!e.wind && !(e.stumble > 0) && e.bagT < 3.4) { calm(g, e); e.light = 1; hold(e); g._move(e, 'light'); S.say('too light'); } continue; }
      if (e.bagT <= 0 && free(e) && !star && busy < 1) { busy++; A.drop(e); }
    }
  };
  A.floats = e => { A.floated++; letgo(e); g.ev({ k: 'bag', how: 'floats', x: e.x, y: e.y, n: A.floated }); S.say('floats away'); g._leave(e); e.rises = 1; e.keep = true; };
  A.red = q => {
    if (!q.bag) return; put(q.bag, 'lands'); q.bag.gone = true; g.ev({ k: 'bag', how: 'lands', x: q.x, y: q.y, n: 0 }); let n = 0;
    for (const f of g.enemies.slice()) if (!f.dead && f.awake && f !== q.e && !f.d.thing && f.z < 0.9 && hyp(f.x - q.x, f.y - q.y) < q.r + f.r * 0.6) { n++; A.foes++; letgo(f); if (f.boss) { if (!f.awake) continue; dizzy(g, f, o.boss || 1.6); knock(g, f, f.hpMax * BAG.boss); } else { dizzy(g, f, BAG.daze); knock(g, f, f.hpMax * BAG.foe); } g.ev({ k: 'bag', how: 'foe', x: f.x, y: f.y, n: A.foes, enemy: f.id }); }
    if (n) { S.say('bag on a friend'); g._points(1); } A.heap(q.x, q.y);
  };
  A.damage = (h, e, n) => e.down > 0 ? n * 1.4 : e.light > 0 ? n * 5 : n;
  A.hurt = (h, e, how) => { if (e && e.kind === 'hookgull' && how === 'byStar' && e.attack === 'Snatch' && !e.loot && h.ult > 14) { h.ult -= 12; e.loot = 12; e.of = h.i; g.ev({ k: 'steal', hero: h.i, x: e.x, y: e.y }); S.say('thief'); } };
  A.die = e => { if (e.loot) { const h = g.heroes[e.of]; if (h && !h.down) g._gain(h, e.loot); g.ev({ k: 'back', hero: e.of, x: e.x, y: e.y }); e.loot = 0; } };
  return A;
}
/* puts the parts together: the helpers of chapter 4, everything that flies, and the own hooks of the stage */
function sky(g, make, force, o) {
  return stage(g, S => {
    const A = S.A = air(g, S, o), R = make(S), q = Object.assign({}, R);
    R.step = dt => { A.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { A.red(r); if (q.red) q.red(r, any); }; R.die = e => { A.die(e); if (q.die) q.die(e); };
    R.damage = (h, e, n, src, crit) => { n = A.damage(h, e, n); return q.damage ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { A.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force);
}
const near = (T, x, y) => hyp(T.x - x, T.y - y), still = (g, S) => !g._way.length && S.walk.v < 0.6;
const facing = (T, x, y, a) => abs(wrap(Math.atan2(y - T.y, x - T.x) - T.dir)) < (a || 0.7);

const RULES = {
  /* =================================================================== 5-1 Sandbag Weather: sand does not ask who stands there */
  '5-1': {
    teach: ['bags'],
    attach: g => sky(g, S => {
      const A = S.A; [[12.5, 2], [20, 5.4], [38, 2], [46, 5.4], [64, 2], [72, 5.4]].forEach(([x, y], n) => A.posts.push(add(g, { kind: 'post5', x, y, n, state: 'whole', tap: 1 }))); quiet(g, S, { x: 29, what: 'roofs', gift: { ult: 12, points: 1 } });
      const R = { goal: null, step() { R.goal = { kind: 'floats', n: min(1, A.floated), max: 1 }; }, end: won => [won ? 1 : 0, nobodyFell(g), A.floated > 0 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-2 Low, Middle, High: three bells call the wind */
  '5-2': {
    teach: ['bells'],
    attach: g => sky(g, S => {
      const T = g.team, A = S.A, C = [16, 48], ORD = [[1, 0, 2], [2, 0, 1]], B5 = C.map((c, s) => ORD[s].map((n, i) => add(g, { kind: 'bell5', set: s, n, x: c + (i - 1) * 4, y: 1.3, state: 'hangs', tap: 0 }))), W = add(g, { kind: 'wind5', flat: 1, state: 'off', i: 0, set: 0, dir: 1 });
      let best = 0, gulls = 0, orders = -1, slow = 0; quiet(g, S, { x: 32, what: 'hook', gift: { points: 2, rope: 15 } });
      const gust = () => {
        put(W, 'blows'); let n = 0, m = 0, c = 0; const L = living(g); for (const e of L) { m += e.x; c++; } W.dir = c && m / c < T.x ? -1 : 1; for (const e of L) if (e.d.fly) { e.enter = 0; A.fall(e, 5.5); n++; } else if (!e.boss) { e.enter = 0; letgo(e); calm(g, e); e.blown = 0.9; }
        best = max(best, n); g._points(2); g.ev({ k: 'gust', n, x: T.x, y: T.y }); S.say(n ? 'gust' : 'gust for nothing'); if (n > 2) S.say('three down');
      };
      const ring = c => {
        const ok = c.n === W.i; put(c, ok ? 'right' : 'wrong'); slow = 0; g.ev({ k: 'bell5', n: c.n, ok: ok ? 1 : 0, x: c.x, y: c.y });
        if (ok) { W.i++; if (W.i > 2) { put(W, 'bends'); S.say('the grass bends'); } return; } W.i = c.n === 0 ? 1 : 0; if (c.n === 0) put(c, 'right');
        if (gulls < 3 && living(g).length < 7) { gulls++; const e = g._enter('hookgull', g.rnd() < 0.5 ? -1 : 1, { hp: 0.9, attack: 1.6 }, 0); g.ev({ k: 'supper', x: e.x, y: e.y }); S.say('supper'); }
      };
      const R = { goal: null,
        wake(q, i) { W.set = i; W.i = 0; W.x = C[i]; put(W, 'counts'); orders = g.stat.orders; }, clear() { put(W, 'off'); },
        step(dt) {
          R.goal = { kind: 'gust', n: min(3, best), max: 3 }; const on = W.state === 'counts' && g.phase === 'fight'; for (const s of B5) for (const c of s) { c.tap = on && c.set === W.set && !(c.state === 'right' && c.n < W.i) ? 1 : 0; if (c.state === 'wrong' && c.t > 0.8 || c.state === 'right' && W.state === 'rests') put(c, 'hangs'); }
          for (const e of g.enemies) if (e.blown > 0 && !e.dead) { e.blown -= dt; e.x = clamp(e.x + W.dir * 4 * dt, g.ground.x0 + e.r + 0.3, g.ground.x1 - e.r - 0.3); e.vx = e.vy = 0; if (e.blown <= 0) dizzy(g, e, 1.5); }
          if (W.state === 'bends') { if (W.t > 0.7) gust(); } else if (W.state === 'blows') { if (W.t > 1.5) put(W, 'rests'); } else if (W.state === 'rests') { if (W.t > 7) { W.i = 0; put(W, 'counts'); orders = g.stat.orders; } } if (!on) return;
          slow += dt; if (slow > 12 && W.i) { W.i = 0; slow = 0; for (const c of B5[W.set]) if (c.state === 'right') put(c, 'hangs'); }
          if (!g._way.length && g.stat.orders !== orders && !T.approach) { let b = null, bd = 1.45; for (const c of B5[W.set]) { const d = hyp(c.x - T.x, (c.y + 0.5 - T.y) * 0.8); if (d < bd && c.tap) { bd = d; b = c; } } orders = g.stat.orders; if (b) ring(b); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), best > 2 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-3 Nearly Through: two people, one saw. First him, then her */
  '5-3': {
    teach: ['saw'],
    attach: g => sky(g, S => {
      const T = g.team, Q = add(g, { kind: 'saw5', state: 'off', x: 0, y: 0, n: 0 }), PO = add(g, { kind: 'chainpost5', x: 43, y: 0.9, state: 'stands', cut: 0 }), SEC = { 1: [1.45, 1.35], 2: [1.15, 1.0, 1.0, 1.0] }; let G1 = null, D1 = null, side = 1, run = null, cool = 2.6, cyc = 0, stuck = 0, n = 0, fall = null; quiet(g, S, { x: 28, what: 'picnic', gift: { health: 0.15 } });
      const begin = () => { const e = run.list[run.i], d = SEC[G1.phase][run.i]; calm(g, e); e.stumble = 0; e.rest = 0; g._warn(e, e.d.attacks[0], true); run.e = e; if (e.star) { e.star.dur = e.wind.dur = d; e.star.bar = run.list.length; } g.ev({ k: 'pullpush', n: run.i, him: e === G1 ? 1 : 0, x: e.x, y: e.y }); };
      const R = { goal: null,
        spawn(q) { if (q.list[0][0] !== 'the_crosscuts') return; G1 = g.enemies.find(e => e.kind === 'the_crosscuts'); if (!G1) return; D1 = g._add('crosscut_dot', G1.x + 3.2, G1.y + 0.3, { hp: 1, attack: q.attack }, true); D1.pair = G1.id; put(Q, 'saws'); Q.a = G1; Q.b = D1; },
        walk(e, dt) {
          if (!G1 || e !== G1 && e !== D1) return false; const G = g.ground, s = (e === G1 ? -1 : 1) * side, wrong = (e.x - T.x) * s < 1.4, tx = clamp(T.x + s * 3.1, G.x0 + 1, G.x1 - 1), ty = clamp(T.y + (wrong ? (e === G1 ? -2.1 : 2.1) : 0), 0.9, 6.7), v = (wrong ? 5.4 : 3.3) * (e.fx.slow > 0 ? 0.7 : 1), dx = tx - e.x, dy = ty - e.y, d = hyp(dx, dy);
          if (d > (e.walking ? 0.15 : 0.6)) { const m = min(d, v * dt) / d; e.x += dx * m; e.y += dy * m; e.walking = true; if (e.hurtT <= 0) g._move(e, 'walk'); } else { e.walking = false; if (e.hurtT <= 0) g._move(e, 'idle'); } e.face = T.x > e.x ? 1 : -1; return true;
        },
        turned(e) { if (run && run.e === e) run.ok++; },
        damage: (h, e, d) => e === G1 || e === D1 ? stuck > 0 ? d * 1.35 : d * 0.9 : d,
        red(q) { if (q.a && q.a.name === 'Timber') { letgo(G1); letgo(D1); cool = 1.3; if (fall) put(fall, 'lies'); } },
        step(dt) {
          if (fall && fall.state === 'lies' && fall.t > 1.6) { fall.gone = true; fall = null; } if (!G1) return; if (G1.dead) { if (Q.state !== 'off') put(Q, 'off'); return; }
          const d = D1.hpMax - D1.hp; if (d > 0) { D1.hp = D1.hpMax; G1.hp -= d; if (G1.hp <= 0) { g._kill(G1); return; } } if (!G1.awake) return; R.goal = { kind: 'stuck', n: min(3, n), max: 3 }; G1.hopT = 0; Q.x = T.x; Q.y = T.y - 0.5;
          if (G1.phase < 2 && G1.hp <= G1.hpMax * 0.5) { G1.phase = 2; g.ev({ k: 'phase', enemy: G1.id, n: 2 }); g.ev({ k: 'sing', x: G1.x, y: G1.y }); S.say('they sing'); if (Q.state === 'saws') put(Q, 'sings'); }
          if (stuck > 0) { stuck -= dt; if (stuck <= 0) { put(Q, G1.phase > 1 ? 'sings' : 'saws'); cool = 1.4; side = -side; } return; } for (const e of [G1, D1]) if (e.stumble > 0.3) e.stumble = 0.3;
          if (run) {
            const e = run.e; if (e.star || e.wind) return; if (e.fx.stun > 0) e.fx.stun = 0; run.i++; if (run.i < run.list.length) { const f = run.list[run.i]; f.stumble = 0; f.fx.stun = 0; begin(); return; } const need = G1.phase > 1 ? 3 : 2, ok = run.ok; run = null;
            if (ok >= need) { stuck = 5; n++; Q.n = n; put(Q, 'stuck'); letgo(G1); letgo(D1); dizzy(g, G1, 5); dizzy(g, D1, 5); g._points(2); g.ev({ k: 'sawstuck', n, x: T.x, y: T.y }); g.say('stuck ' + min(3, n), { n }); }
            else { cool = 2.3; if (!ok) { PO.cut = min(1, PO.cut + 0.2); g.ev({ k: 'sawcut', n: Math.round(PO.cut * 5), x: PO.x, y: PO.y }); S.say('nearly through'); } if (g.rnd() < 0.5) side = -side; } return;
          }
          cool -= dt; if (cool > 0 || g.reds.length || !free(G1) || !free(D1) || abs(G1.x - T.x) < 1.3 || abs(D1.x - T.x) < 1.3 || abs(G1.x - T.x) > 5) return; cyc++;
          if (cyc % 4 === 0) { const a = G1.d.attacks[1], y = clamp(T.y, 1, 6.6), dir = side > 0 ? 0 : PI, x = T.x - Math.cos(dir) * 5.2; hold(G1); hold(D1); for (const e of [G1, D1]) { g._move(e, 'windup'); e.mt = 0; } G1.attack = 'Timber'; red(g, G1, a, { shape: 'line', x, y, dir, len: 10.4, w: 2, dur: 1.6 }); fall = add(g, { kind: 'trunk5', x, y, dir, len: 10, dur: 1.6, state: 'falls' }); g.ev({ k: 'timber', x, y }); S.say('timber'); return; }
          const f = g.rnd() < 0.5, a = f ? G1 : D1, b = f ? D1 : G1; run = { list: G1.phase > 1 ? [a, b, a, b] : [a, b], i: 0, ok: 0, e: null }; begin(); S.say('pull');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), n >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.15 })
  },
  /* =================================================================== 5-4 Under the Lamps: who stands in the light is hit harder. On the way: do not be seen */
  '5-4': {
    teach: ['light'],
    attach: g => sky(g, S => {
      const T = g.team, A = S.A, LI = [], SH = [], SE = add(g, { kind: 'seen5', state: 'on', k: 0 }); let seen = 0, alarm = 0, found = 0, passed = 0, inT = 0, rest = 0, own1 = null; quiet(g, S, { x: 45, what: 'below', gift: { health: 0.12, points: 1 } });
      [[9.5, 2.6, 1.15, 0, 3.6, 2.4, 0.83], [15.5, 2.8, 0.95, 2, 4.2, 2.2, 1.1], [21.5, 2.6, 1.25, 4, 3.4, 2.5, 0.72], [51, 2.8, 1.2, 1, 3.8, 2.4, 0.9], [57, 2.6, 1.05, 3, 3.8, 2.5, 1.2], [63, 2.8, 1.35, 5, 3.6, 2.4, 0.8], [69, 2.4, 1.1, 0.5, 4, 2.4, 1.05]].forEach(([cx, ax, w, ph, cy, ay, v]) => LI.push(add(g, { kind: 'light5', flat: 1, cx, ax, w, ph, cy, ay, v, x: cx, y: cy, r: 1.65, state: 'on' })));
      [12.5, 18.5, 24, 48, 54, 60, 66].forEach((x, n) => SH.push(add(g, { kind: 'post5', x, y: 1.6, sx: x + 0.9, sy: 2.6, n, state: 'shade', tap: 1 }))); const F = add(g, { kind: 'light5', flat: 1, x: 36, y: 3.8, r: 2, follow: 1, state: 'off' });
      const lit = (x, y) => { for (const l of LI) if (l.state === 'on' && hyp(x - l.x, y - l.y) < l.r) return l; return F.state === 'on' && hyp(x - F.x, y - F.y) < F.r ? F : null; };
      const R = { goal: null,
        wake(q, i) { put(F, 'on'); F.x = clamp(T.x + 5, g.ground.x0 + 2, g.ground.x1 - 2); F.y = 2; const n = living(g).length; if (!alarm) { for (const e of g.enemies) if (!e.dead && e.awake) dizzy(g, e, 3.8); g._points(2); g.ev({ k: 'surprise', n, x: g.team.x + 3, y: 3.8 }); g.say(i ? 'not seen 2' : 'not seen'); } else g.say(i ? 'seen fight 2' : 'seen fight'); alarm = 0; seen = 0; },
        clear() { put(F, 'off'); },
        damage: (h, e, n) => lit(e.x, e.y) ? n * 1.25 : n, hurt: (h, e, n) => lit(h.x, h.y) ? n * 1.25 : n,
        step(dt) {
          R.goal = { kind: 'shade', n: passed ? 1 : 0, max: 1 }; for (const l of LI) { l.x = l.cx + l.ax * Math.sin(l.w * g.t + l.ph); l.y = l.cy + l.ay * Math.sin(l.v * g.t + l.ph * 1.7); }
          if (F.state === 'on') { const d = near(T, F.x, F.y); if (d > 0.3) { const m = min(d, 1.25 * dt) / d; F.x += (T.x - F.x) * m; F.y += (T.y - F.y) * m; } if (d < 0.8) S.say('the light finds us'); }
          if (own1) { if (own1.t >= own1.dur) { own1.gone = true; put(own1, 'lands'); g.ev({ k: 'bag', how: 'lands', x: own1.x, y: own1.y, n: 0 }); for (const h of g.heroes) if (!h.down && hyp(h.x - own1.x, h.y - own1.y) < 1.6) { bruise(g, h, 0.09); dazed(g, h, 0.6); } A.heap(own1.x, own1.y); own1 = null; } }
          if (g.phase === 'fight') { SE.k = 0; for (const p of SH) p.tap = 0; return; } for (const p of SH) p.tap = 1; if (rest > 0) { rest -= dt; SE.k = seen = 0; return; }
          const l = lit(T.x, T.y), sh = SH.some(p => hyp(T.x - p.sx, T.y - p.sy) < 1); SE.x = T.x; SE.y = T.y; if (l && !sh) { seen += dt / 0.55; inT = 0; } else seen = max(0, seen - dt / 0.9); if (l && sh) { inT += dt; if (inT > 0.35 && !passed) { passed = 1; g._points(2); g.ev({ k: 'passes', x: T.x, y: T.y }); g.say('passes'); for (const p of SH) p.shown = 1; } } SE.k = min(1, seen);
          if (seen >= 1) { seen = 0; rest = 3.2; alarm = 1; found++; g.ev({ k: 'seen5', x: T.x, y: T.y }); S.say('seen'); own1 = add(g, { kind: 'bag5', own: 1, x: T.x, y: T.y, sx: T.x + 2, sy: T.y - 1, z0: 7, r: 1.6, dur: 1.25, state: 'falls' }); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), passed] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-5 Nothing Happens at the Gate: when the front turns, Pip turns too */
  '5-5': {
    teach: ['pip'],
    attach: g => sky(g, S => {
      const T = g.team, P = add(g, { kind: 'pip5', x: 24, y: 2.8, state: 'stands', dir: 0, hits: 0, blocks: 0 }); add(g, { kind: 'gate5', x: 24, y: 0.7, state: 'shut' }); const MORE = [[['shearling', 3], ['sandbagger', 1], ['spoonbell', 1]], [['winchhand', 1], ['shearling', 3]]]; let w = 0, age = 0, run = null, next = 6, far = 0, big = 0;
      const send = () => { const L = MORE[w++]; age = 0; next = max(next, 4); let k = 0; for (const [id, n] of g._cut(L)) for (let i = 0; i < n; i++, k++) g._enter(id, k % 2 ? -1 : 1, { hp: 1.2, attack: 1.75 }, (k >> 1) * 1.2); g.ev({ k: 'more', from: 'both' }); g.say('wave ' + (w + 1)); };
      const off = () => { if (run) { const e = run.e; e.job = 0; if (e.star) e.star = null; letgo(e); run = null; } next = g.range([4.6, 6.6]); };
      const R = { goal: null,
        hold() { if (w < MORE.length) { send(); return true; } return false; },
        walk(e, dt) {
          if (!run || run.e !== e || run.st !== 'runs') return false; const s = e.x < P.x ? -1 : 1, tx = P.x + s * (1.2 + e.r), ty = P.y + 0.25, dx = tx - e.x, dy = ty - e.y, d = hyp(dx, dy), v = run.big ? 2.7 : 4.6; if (d > 0.15) { const m = min(d, v * dt) / d; e.x += dx * m; e.y += dy * m; e.face = -s; g._move(e, 'walk'); return true; }
          run.st = 'star'; run.t = 0; run.dur = run.big ? 1.6 : 1.3; hold(e, e.d.attacks[0]); e.star = { t: 0, dur: run.dur, turned: false, pip: 1 }; e.attack = e.d.attacks[0].name; e.face = -s; g._move(e, 'windup'); e.mt = 0; g.ev({ k: 'star', enemy: e.id }); S.say('for pip'); return true;
        },
        hurt: (h, e, n) => P.near ? n * 0.7 : n,
        step(dt) {
          R.goal = { kind: 'pip', n: P.hits, max: 1 }; if (g.phase !== 'fight') return; age += dt; P.dir = T.dir; if (abs(Math.cos(T.dir)) > 0.2) P.face = Math.cos(T.dir) > 0 ? 1 : -1; const d = near(T, P.x, P.y); P.near = d < 2.7 && P.state !== 'falls' ? 1 : 0; if (P.near) S.say('side by side'); far = d > 7 ? far + dt : 0; if (far > 2) S.say('captain');
          if (P.state === 'blocks' && P.t > 0.7) put(P, 'stands'); if (P.state === 'falls' && P.t > 2.4) { put(P, 'stands'); g.ev({ k: 'pip', how: 'up', n: P.hits, x: P.x, y: P.y }); S.say('pip up'); }
          if (w < MORE.length && (age > 24 || age > 6 && living(g).length <= 1)) send();
          if (run) {
            const e = run.e; run.t += dt; if (e.dead || e.stumble > 0 || e.fx.stun > 0 || run.st === 'runs' && run.t > 8) { off(); return; } if (run.st !== 'star' || run.t < run.dur) return;
            const ok = P.state !== 'falls' && abs(wrap(Math.atan2(e.y - P.y, e.x - P.x) - T.dir)) < 0.9; if (e.star) e.star = null; letgo(e); g._move(e, 'hit'); e.mt = 0;
            if (ok) { P.blocks++; put(P, 'blocks'); g._points(1); dizzy(g, e, run.big ? 4.5 : 3); g.ev({ k: 'pip', how: 'blocks', n: P.blocks, x: P.x, y: P.y, face: e.x > P.x ? 1 : -1 }); if (run.big) S.say('pip stands'); else S.say('pip blocks'); } else { P.hits++; put(P, 'falls'); e.rest = 1; g.ev({ k: 'pip', how: 'hit', n: P.hits, x: P.x, y: P.y }); S.say('pip hit'); } off(); return;
          }
          next -= dt * (far > 2 ? 1.7 : 1); if (next > 0 || P.state !== 'stands' || g.enemies.some(e => e.star && !e.dead)) return; const L = living(g).filter(e => free(e) && (e.kind === 'shearling' || e.kind === 'winchhand' && !big)); if (!L.length) { next = 1.5; return; }
          const e = L.find(q => q.kind === 'winchhand') || L[Math.floor(g.rnd() * L.length)]; run = { e, st: 'runs', t: 0, big: e.kind === 'winchhand' }; if (run.big) big = 1; e.job = 1; calm(g, e);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), P.hits <= 1 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-6 The Bell That Rings Wrong: turn to her, stand still, three rings */
  '5-6': {
    teach: ['toll'],
    attach: g => sky(g, S => {
      const T = g.team, V = 5.4, FAR = 11; let K = null, base = null, RI = [], st = '', stT = 0, n = 0, ok = 0, tollT = 5, heard = 0, best = 0, quietT = 0, roll = null, turn = 0; quiet(g, S, { x: 29, what: 'nettles', gift: { health: 0.12, points: 1 } });
      const sound = (i, one) => { RI.push(add(g, { kind: 'ring6', flat: 1, x: K.x, y: K.y, r: K.r * 0.7, i, one: one ? 1 : 0, state: 'runs' })); g.ev({ k: 'toll', n: i, x: K.x, y: K.y }); };
      const judge = q => {
        const d = near(T, q.x, q.y), f = facing(T, q.x, q.y, 0.7), good = f && quietT > 0.18, by = d < K.r + 2.1; q.good = good ? 1 : 0; if (good) { if (!q.one) ok++; g.ev({ k: 'ringok', i: q.i, x: T.x, y: T.y }); if (q.i === 0) S.say('one'); return; }
        g.ev({ k: 'ringbad', why: f ? 'walk' : 'front', x: T.x, y: T.y }); S.say(f ? 'stand still' : 'turn to her'); for (const h of g.heroes) if (!h.down) { bruise(g, h, (0.045 + 0.01 * min(9, d)) * (by ? 0.35 : 1)); h.fx.weak = max(h.fx.weak, 2); } if (by) S.say('near is quiet');
      };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'sour_dora'); base = comes(g, K, () => K.phase > 1 ? 2.1 : 1.6, 3); },
        damage: (h, e, d) => e !== K ? d : K.stumble > 0 ? d * 1.3 : d * 0.85,
        red(q) { if (q.e === K && q.a.name === 'Rolling Alarm') { hold(K); K.attack = 'Rolling Alarm'; g._move(K, 'roll'); const G = g.ground, x1 = clamp(K.x + Math.cos(q.dir) * 8.4, G.x0 + 1.8, G.x1 - 1.8), y1 = clamp(K.y + Math.sin(q.dir) * 8.4, 1.6, 6); roll = { x0: K.x, y0: K.y, x1, y1, t: 0, dur: max(0.5, hyp(x1 - K.x, y1 - K.y) / 9) }; g.ev({ k: 'roll5', x: K.x, y: K.y }); } },
        step(dt) {
          if (!K) return; quietT = still(g, S) ? quietT + dt : 0; R.goal = { kind: 'heard', n: min(3, heard), max: 3 };
          for (let i = RI.length - 1; i >= 0; i--) { const q = RI[i], r0 = q.r; q.r += V * dt; const d = near(T, q.x, q.y); if (!q.hit && r0 <= d && q.r > d) { q.hit = 1; put(q, 'runs'); judge(q); } if (q.r > FAR) { q.gone = true; RI.splice(i, 1); } }
          if (K.dead) { for (const q of RI) q.gone = true; RI.length = 0; return; } if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); S.say('she rolls'); turn = 1; tollT = min(tollT, 2.5); }
          if (roll) { roll.t += dt; const k = min(1, roll.t / roll.dur); K.x = roll.x0 + (roll.x1 - roll.x0) * k; K.y = roll.y0 + (roll.y1 - roll.y0) * k; K.face = roll.x1 > roll.x0 ? 1 : -1; if (k >= 1) { roll = null; letgo(K); K.rest = 0.7; g._move(K, 'idle'); sound(0, 1); tollT = max(tollT, 2.6); } return; }
          if (st) {
            stT += dt; g._warnT = max(g._warnT, 1); if (K.stumble > 0 || K.fx.stun > 0) { K.stumble = 0; K.fx.stun = 0; } if (!K.wind) hold(K); g._look(K, T.x);
            if (st === 'lifts') { if (stT > 1.15) { st = 'rings'; stT = 9; n = 0; } return; } if (st === 'rings') { const gap = K.phase > 1 ? [0, 0.6, 1.05][n] : 0.72; if (n < 3) { if (stT >= gap || !n) { sound(n); g._move(K, 'toll'); K.mt = 0; n++; stT = 0; } return; } if (RI.some(q => !q.hit) && stT < 3) return;
              st = ''; letgo(K); if (ok >= 3) { heard++; best = 1; dizzy(g, K, 5.5); g._points(2); g.ev({ k: 'heard', n: heard, x: K.x, y: K.y }); g.say('heard ' + min(3, heard), { n: heard }); tollT = 6.5; } else { K.rest = 0.7; tollT = K.phase > 1 ? 5.5 : 7; g._move(K, 'idle'); } } return;
          }
          if (K.stumble > 0) return; base(dt); tollT -= dt; if (tollT > 0 || !free(K) || g.reds.length || K.hop || K.hopT > 0) return;
          if (K.phase > 1 && turn++ % 3 !== 0) { const a = K.d.attacks[3], G = g.ground, dx = T.x - K.x, dy = clamp(T.y - K.y, -2, 2), dir = Math.atan2(dy, dx || 0.1); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup_roll'); K.mt = 0; const q = red(g, K, a, { shape: 'line', x: K.x, y: K.y, dir, len: 9.6, w: 2.7, dur: 1.45 }); K.wind = { a, t: 0, dur: 1.45, red: q.id }; tollT = 3; return; }
          calm(g, K); hold(K); K.attack = 'Toll'; g._move(K, 'windup'); K.mt = 0; st = 'lifts'; stT = 0; ok = 0; S.say('three rings'); g.ev({ k: 'lift5', enemy: K.id, x: K.x, y: K.y });
        },
        end: won => [won ? 1 : 0, nobodyFell(g), best] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-7 Harpoons in the Links: the chain swings, the low side is red */
  '5-7': {
    teach: ['lines', 'swing'],
    attach: g => sky(g, S => {
      const T = g.team, A = S.A, Q = add(g, { kind: 'swing5', flat: 1, state: 'calm', side: g.rnd() < 0.5 ? 1 : -1, x0: 0, x1: 0 }), H = [10.5, 16, 21.5, 42.5, 48, 53.5].map((x, n) => add(g, { kind: 'harp5', x, y: n % 2 ? 6.3 : 1.3, n, state: 'stuck', tap: 1, cut: 0 })); let wait = 6, cut = 0, fell = 0; quiet(g, S, { x: 32, what: 'rope', gift: { health: 0.12, rope: 20 } });
      const low = (y, m) => Q.side > 0 ? y > 4.7 - (m || 0) : y < 2.9 + (m || 0);
      const R = { goal: null,
        wake() { wait = 5; put(Q, 'calm'); }, clear() { put(Q, 'calm'); },
        step(dt) {
          R.goal = { kind: 'lines', n: cut, max: 6 }; Q.x0 = g.ground.x0; Q.x1 = g.ground.x1;
          for (const q of H) { if (q.state !== 'stuck') continue; const d = near(T, q.x, q.y); if (d < 1.35 && still(g, S)) { q.cut += dt / 0.8; if (q.cut >= 1) { put(q, 'cut'); q.tap = 0; cut++; g.ev({ k: 'harpcut', n: cut, x: q.x, y: q.y }); g.say('line ' + cut); const f = living(g).find(e => e.d.fly && !(e.down > 0) && !e.enter); if (f) A.fall(f, 5); else g._points(1); } } else q.cut = max(0, q.cut - dt * 0.7); }
          for (const e of g.enemies) if (e.hang > 0) { if (e.dead) { e.hang = 0; e.z = 0; continue; } e.hang -= dt; const k = 1 - e.hang / 2.2; e.y += ((Q.fy || 3.8) - e.y) * min(1, dt * (k > 0.7 ? 6 : 0)); e.z = k < 0.7 ? -1.3 * min(1, k * 5) : -1.3 * (1 - k) / 0.3; if (e.hang <= 0) { e.hang = 0; e.z = 0; letgo(e); dizzy(g, e, 1.8); } }
          if (g.phase !== 'fight') return; if (Q.state === 'calm') { wait -= dt; if (wait <= 0 && !g.enemies.some(e => e.star && !e.dead)) { put(Q, 'warn'); g._warnT = max(g._warnT, 1.8); g.ev({ k: 'swing', how: 'warn', side: Q.side, x: T.x, y: Q.side > 0 ? 6 : 1.6 }); S.say('it swings'); } return; }
          if (Q.state === 'warn') {
            if (Q.t < 1.7) return; put(Q, 'tips'); g.ev({ k: 'swing', how: 'tips', side: Q.side, x: T.x, y: Q.side > 0 ? 6 : 1.6 }); let hit = 0; for (const h of g.heroes) if (!h.down && low(h.y)) { hit++; bruise(g, h, 0.1); dazed(g, h, 0.6); } Q.fy = Q.side > 0 ? 3.2 : 4.4; if (hit) { S.say('hold on'); g._walk(T.x, Q.fy, 'go'); T.approach = false; }
            for (const e of g.enemies.slice()) if (!e.dead && e.awake && !e.enter && !e.boss && !e.hop && e.z < 0.6 && !e.d.thing && low(e.y)) { fell++; letgo(e); calm(g, e); e.stumble = 0; hold(e); e.hang = 2.2; g._move(e, 'hurt'); g.ev({ k: 'falls5', enemy: e.id, x: e.x, y: e.y }); knock(g, e, e.hpMax * 0.3); S.say('they fall'); }
            return;
          }
          if (Q.t > 1.3) { Q.side = -Q.side; put(Q, 'calm'); wait = g.range([4.6, 6.4]); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), cut >= 6 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-8 Lamps from the Far End: seven lamps, seven neighbours */
  '5-8': {
    teach: ['seven'],
    attach: g => sky(g, S => {
      const T = g.team, X = [9, 22, 36, 50, 64, 78, 91], WHO = ['tibb', 'barnaby', 'cassia', 'constance', 'bronagh', 'jory', 'edda'], EVERY = [6.5, 8, 6, 7, 6.5, 7.5, 9], LA = X.map((x, n) => add(g, { kind: 'lamp5', x, y: 1.2, n, state: 'out', tap: 1, k: 0 })), NB = []; let lit = 0, last = 0, dark = 1;
      const act = (b, G) => {
        const L = living(g).filter(e => !e.enter), nearest = () => L.slice().sort((p, q) => abs(p.x - b.x) - abs(q.x - b.x))[0], e = nearest(), H = g.heroes.filter(h => !h.down); let ok = true;
        if (b.who === 'barnaby') { const h = H.slice().sort((p, q) => p.hp / p.hpMax - q.hp / q.hpMax)[0]; if (!h || h.hp > h.hpMax * 0.9) ok = false; else g._heal(h, h.hpMax * 0.1, h); }
        else if (b.who === 'constance') g._points(1); else if (b.who === 'edda') { for (const h of H) g._gain(h, 6); }
        else if (!e) ok = false; else if (b.who === 'tibb') { calm(g, e); dizzy(g, e, e.boss ? 1 : 3); } else if (b.who === 'cassia') { knock(g, e, e.hpMax * 0.07); if (!e.dead) dizzy(g, e, 1.8); } else if (b.who === 'bronagh') { const f = L.find(q => q.d.fly && !(q.down > 0)); if (f) S.A.fall(f, 4); else knock(g, e, e.hpMax * 0.1); } else { knock(g, e, e.hpMax * 0.13); if (!e.dead) dizzy(g, e, 1.5); }
        if (!ok) { b.act = 1.2; return; } b.act = EVERY[b.n] * (0.9 + g.rnd() * 0.3); put(b, 'helps'); b.tx = e ? e.x : T.x; g.ev({ k: 'nb', who: b.who, x: b.x, y: b.y, e: e ? e.id : 0, tx: b.tx, ty: e ? e.y : T.y });
      };
      const R = { goal: null,
        hold() { if (g.wave < g.waves || LA[6].state === 'lit') return false; if (!last) { last = 1; S.say('to the door'); } open(g, X[6] - 0.4, 2.2); return true; },
        damage: (h, e, n) => dark ? n * 0.72 : n, hurt: (h, e, n) => dark ? n * 1.12 : n,
        step(dt) {
          R.goal = { kind: 'lamps7', n: lit, max: 7 }; const G = g.ground, fight = g.phase === 'fight';
          for (const q of LA) { if (q.state !== 'out') continue; if (near(T, q.x, q.y + 0.8) < 1.5 && still(g, S)) { q.k += dt / 0.5; if (q.k >= 1) { put(q, 'lit'); q.tap = 0; lit++; g.ev({ k: 'lamp5', n: lit, x: q.x, y: q.y }); g.say('nb ' + q.n, { who: WHO[q.n] }); NB.push(add(g, { kind: 'nb5', who: WHO[q.n], n: q.n, x: q.x + 1.5, y: 1.1, home: q.x + 1.5, state: 'comes', act: 2.2 })); } } else q.k = max(0, q.k - dt); }
          dark = !LA.some(q => q.state === 'lit' && q.x > G.x0 - 1 && q.x < G.x1 + 1); if (fight && dark) S.say('too dark');
          for (const b of NB) { if (b.state === 'comes') { b.y = min(1.9, b.y + dt * 1.2); if (b.t > 1.2) put(b, 'guards'); } if (b.state === 'helps' && b.t > 0.9) put(b, 'guards'); if (fight && b.state === 'guards' && b.home > G.x0 - 7 && b.home < G.x1 + 3) { b.act -= dt; const x = clamp(b.home, G.x0 + 1.5, G.x1 - 1.5); if (abs(b.x - x) > 0.1) { b.x += Math.sign(x - b.x) * min(abs(x - b.x), 5 * dt); b.go = 1; } else b.go = 0; if (b.act <= 0) act(b, G); } else b.go = 0; }
          if (last && g.phase !== 'fight' && LA[6].state === 'lit' && LA[6].t > 1.4) { last = 0; g.phase = 'fight'; g.nextAt = null; g._clear(); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), lit >= 7 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 5-9 Captain Keech: the front catches the harpoon, the whole team holds the line */
  '5-9': {
    teach: ['harpoon', 'rope9'],
    attach: g => sky(g, S => {
      const T = g.team, A = S.A, P0 = add(g, { kind: 'mpost5', x: 24, y: 1.8, state: 'stands' }), L = add(g, { kind: 'line9', state: 'off', x: 24, y: 2.6, tap: 0, pull: 0, left: 0 }), F = add(g, { kind: 'hold9', x: 37, y: 3.8, state: 'off', p: 0, held: 0, n: 0 }); let K = null, st = 'waits', t = 0, caught = 0, flag = 0, shots = 0, ph = 1, air1 = 0, harpT = 9, knotT = 3, pass = null, a0 = 0, sd = 1, low1 = null, fin = 0, scouts = 0;
      const AT = n => K.d.attacks.find(a => a.name === n), go = s => { st = s; t = 0; };
      const harpoon = () => { calm(g, K); K.awake = true; K.rest = 0; K.stumble = 0; flag = 0; shots++; g._warn(K, AT('Harpoon'), true); if (K.star) K.star.dur = K.wind.dur = ph > 2 ? 1.2 : 1.4; S.say('harpoon'); go('aims'); };
      const takeoff = () => { calm(g, K); letgo(K); K.awake = false; K.stumble = 0; a0 = Math.atan2(K.y - 3.8, K.x - T.x); sd = g.rnd() < 0.5 ? 1 : -1; go('circles'); g.ev({ k: 'takeoff', x: K.x, y: K.y }); };
      const lowpass = () => { const s = K.x > T.x ? 1 : -1, G = g.ground, x0 = s > 0 ? G.x1 + 1 : G.x0 - 1, y = clamp(T.y, 1.2, 6.4); K.awake = false; pass = { s, x0, x1: clamp(T.x - s * 5.5, G.x0 + 1.5, G.x1 - 1.5), y, fx: K.x, fy: K.y, fz: K.z }; low1 = red(g, K, AT('Come In Low'), { shape: 'line', x: x0, y, dir: s > 0 ? PI : 0, len: G.x1 - G.x0 + 2, w: 2.1, dur: 1.75 }); K.attack = 'Come In Low'; g.ev({ k: 'lowpass', x: x0, y, dir: -s }); S.say('come in low'); go('swoops'); };
      const knot = () => { const G = g.ground, x = clamp(T.x, G.x0 + 4, G.x1 - 4), y = clamp(T.y, 2.6, 5); calm(g, K); K.awake = false; pass = { fx: K.x, fy: K.y, x, y }; low1 = red(g, K, AT('Double Knot'), { shape: 'circle', x, y, r: 3.3, dur: 1.9 }); K.attack = 'Double Knot'; g.ev({ k: 'knot9', x, y }); S.say('double knot'); go('knots'); };
      const down = sec => { K.awake = true; K.z = 0; g.ground.keep(K, 1); dizzy(g, K, sec); go('down'); };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'sorrel_keech'); takeoff(); K.z = 0.5; },
        turned(e, a) { if (e === K && a.name === 'Harpoon') flag = 1; },
        damage: (h, e, n) => e !== K ? n : K.stumble > 0 ? n * 1.25 : n * 0.8,
        kill(e) {
          if (e !== K || fin > 1) return false; if (!fin) { fin = 1; K.hp = 1; g.reds.length = 0; calm(g, K); letgo(K); K.stumble = 0; K.awake = false; put(L, 'off'); L.tap = 0; for (const q of living(g)) if (q !== K) { g._leave(q); q.fled = q.x > T.x ? 1 : -1; q.keep = true; } g._second = null; g.zones.length = 0; put(F, 'falls'); g.say('glider breaks'); g.ev({ k: 'hold9', n: 0, x: 37, y: 3.8 }); g.ground.x1 = 40; g._walk(34.5, 3.8, 'go'); T.approach = false; T.focus = null; go('falls'); } return true;
        },
        red(q) {
          if (q !== low1) return; low1 = null; if (st === 'swoops') { go('flies'); } else if (st === 'knots') { K.x = pass.x; K.y = pass.y; g.ev({ k: 'landed', enemy: K.id, x: K.x, y: K.y }); down(ph > 2 ? 4.6 : 4); g.say('knot holds'); knotT = 9; }
        },
        step(dt) {
          if (!K) return; t += dt; R.goal = { kind: 'caught', n: min(3, caught), max: 3 }; g._warnT = ph === 2 && st === 'ground' ? g._warnT : max(g._warnT, 0.5); K.hopT = ph === 2 ? K.hopT : 0; const G = g.ground;
          if (fin) {      // she hangs over the edge. As long as the finger holds, the hands hold
            if (K.dead) return; const E = F.x + 2.1; g._warnT = 9; if (F.state === 'falls') { const k = min(1, t / 0.9); K.x += (E - K.x) * min(1, dt * 5); K.y += (3.9 - K.y) * min(1, dt * 5); K.z = k < 0.5 ? K.z + dt * 3 : -1.6 * (k - 0.5) * 2; g._move(K, 'hurt'); K.face = -1; if (t > 1.1 && T.x > 32.5) { put(F, 'holds'); S.say('hold'); g.ev({ k: 'hold9', n: 1, x: F.x, y: F.y }); } if (t > 6) { put(F, 'holds'); } return; }
            if (F.state === 'holds') { F.held = g.finger ? 1 : 0; const q0 = Math.floor(F.p * 4); if (F.held) { F.p = min(1, F.p + dt / (g.replay ? 2.6 : 5.6)); F.idle = 0; } else { F.p = max(q0 / 4, F.p - dt * 0.06); F.idle = (F.idle || 0) + dt; } const q1 = Math.floor(F.p * 4); if (q1 > q0 && q1 < 4) { F.n = q1; g.ev({ k: 'hold9', n: q1 + 1, x: F.x, y: F.y }); g.say('hold ' + q1); } K.x = E - 0.15 * F.p; K.y = 3.9; K.z = -1.6 + F.p * 0.5; g._move(K, 'hangs'); K.face = -1; if (F.p >= 1) { put(F, 'up'); g.ev({ k: 'held9', x: F.x, y: F.y }); go('up'); } return; }
            const k = min(1, t / 1.1); K.x = E - 0.15 + (F.x - 1.1 - E + 0.15) * k; K.z = -1.1 * (1 - k) + Math.sin(k * PI) * 0.7; if (k >= 1) { K.z = 0; fin = 2; g.ground.keep(K, 0.5); g._kill(K); } return;
          }
          const want = K.phase; if (want > ph && st === 'down' && !(K.stumble > 0)) {
            ph = want; g.say('phase' + ph); if (ph === 2) { own(K, { speed: 3.6 }); K.awake = true; harpT = 9; go('ground'); if (!scouts) { scouts = 1; for (const [id, s, b] of [['shearling', 1, 0], ['shearling', -1, 0], ['sandbagger', 1, 1.5]]) g._enter(id, s, { hp: 1, attack: 1.7 }, b); g.ev({ k: 'more', from: 'both' }); } }
            else { for (const q of living(g)) if (q !== K) { g._leave(q); q.fled = q.x > T.x ? 1 : -1; q.rises = q.d.fly ? 1 : 0; q.keep = true; } knotT = 1.4; takeoff(); }
          }
          if (L.state === 'tight') { L.x0 = K.x; L.y0 = K.y; L.z0 = K.z; }
          if (st === 'circles') { a0 += dt * 0.85 * sd; const x = clamp(T.x + Math.cos(a0) * 7.6, G.x0 + 0.5, G.x1 - 0.5), y = clamp(3.4 + Math.sin(a0) * 2.6, 0.6, 6.6), m = min(1, dt * 3.4); K.face = x > K.x ? 1 : -1; K.x += (x - K.x) * m; K.y += (y - K.y) * m; K.z += (2.4 - K.z) * m; g._move(K, 'fly'); if (t < (ph > 2 ? 1.6 : 2.3)) return; if (abs(K.x - T.x) < 4.2) { if (t < 5) return; } if (ph > 2 && knotT <= 0) knot(); else if (shots && shots % 2 === 0 && !air1) { air1 = 1; lowpass(); } else { air1 = 0; harpoon(); } knotT -= 3; return; }
          if (st === 'aims') { if (K.star) { if (ph !== 2) K.z += (1.5 - K.z) * min(1, dt * 4); return; } if (K.stumble > 0) K.stumble = 0; if (flag) { flag = 0; put(L, 'tight'); L.tap = 1; L.pull = 0; L.left = 6; L.x = clamp((T.x + P0.x) / 2, G.x0 + 2, G.x1 - 2); L.y = clamp(T.y - 0.6, 2.4, 5.4); hold(K); if (ph !== 2) K.awake = false; g.ev({ k: 'stuck9', x: L.x, y: L.y }); S.say('in the post'); go('stuck'); } else if (ph === 2) { K.rest = 1; go('ground'); harpT = 7; } else takeoff(); return; }
          if (st === 'stuck') {
            g._move(K, ph === 2 ? 'windup' : 'fly'); if (ph !== 2) K.z = 1.7 + Math.sin(t * 9) * 0.12; g._look(K, T.x); L.left -= dt; if (near(T, L.x, L.y) < 1.5 && still(g, S)) { L.tap = 0; L.pull += dt / 1.3; if (L.pull >= 1) { put(L, 'off'); caught++; letgo(K); K.x = clamp(T.x + (K.x > T.x ? 2.7 : -2.7), G.x0 + 1, G.x1 - 1); K.y = clamp(T.y, 1.5, 6); g._points(2); g.ev({ k: 'caught', n: caught, x: K.x, y: K.y }); g.say('caught ' + min(3, caught), { n: caught }); down(6.5); harpT = 9; return; } } else L.pull = max(0, L.pull - dt * 0.6);
            if (L.left <= 0 && !(L.pull > 0.4)) { put(L, 'cut'); L.tap = 0; letgo(K); g.ev({ k: 'linecut', x: L.x, y: L.y }); S.say('line cut'); if (ph === 2) { K.awake = true; harpT = 7; go('ground'); } else takeoff(); } return;
          }
          if (L.state === 'cut' && L.t > 0.6) put(L, 'off');
          if (st === 'swoops') { const k = min(1, t / 1.5), q = pass; K.x = q.fx + (q.x0 + q.s * 1.2 - q.fx) * k; K.y = q.fy + (q.y - q.fy) * k; K.z = q.fz + (1.1 - q.fz) * k; K.face = -q.s; g._move(K, 'fly'); return; }
          if (st === 'flies') { const q = pass, k = min(1, t / 0.7); K.x = q.x0 + (q.x1 - q.x0) * k; K.y = q.y; K.z = 0.8 * (1 - k); K.face = -q.s; g._move(K, 'swoop'); if (k >= 1) { K.awake = true; g.ev({ k: 'landed', enemy: K.id, x: K.x, y: K.y }); down(3.4); } return; }
          if (st === 'knots') { const k = min(1, t / 1.9), q = pass; K.x = q.fx + (q.x - q.fx) * Math.min(1, k * 1.3); K.y = q.fy + (q.y - q.fy) * Math.min(1, k * 1.3); K.z = Math.sin(min(1, k * 1.05) * PI) * 4.4 + 0.3; g._move(K, 'fly'); return; }
          if (st === 'down') { if (K.stumble > 0) return; if (K.fx.stun > 0) return; if (ph === 2) { go('ground'); return; } takeoff(); return; }
          if (st === 'ground') { K.z = 0; harpT -= dt; if (harpT <= 0 && free(K) && !g.reds.length && !g.enemies.some(e => e.star && !e.dead)) { harpT = 10; harpoon(); } else if (K.stumble > 1.5) go('down'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), caught >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 }, { boss: 2.6 })
  }
};
if (OLD) for (const k in RULES) OLD[k] = RULES[k];
root.HZRULES5 = RULES; if (node) module.exports = OLD || RULES;
})(typeof window !== 'undefined' ? window : globalThis);
