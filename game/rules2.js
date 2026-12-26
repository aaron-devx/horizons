/* Horizons: the small rules of the nine stages of chapter 2 (CH2.md). No drawing, no DOM. Same format as rules.js, loaded after it: it adds '2-1' to '2-9' to HZRULES.
 * All stages of the chapter share two parts: mobs() = the string of a cutstring and the nest of a broodstump, wind() = the grass bows, then everybody slides.
 * Things (g.things) that are new: gust {dir,n,sec,held}, string {ax,ay,x,y,e}, quiet {what}, goodkite {n,ax,ay}, kitepost {n}, reel {e,p}, hush {n,left}, wool {r}, oil {r}, bucket, pilot {rope}, eggshell, mast, lamplight {r}, nim, walker (2-5: she walks along the back edge).
 * Events that are new: gust {state,dir,n,sec}, blown {on:'team'}, held, slide {enemy}, string {enemy,x,y}, kite {how:'down'|'hung',n,of}, quiet {what,x,y}, reel {how:'taken'|'slips'|'down',n}, nest {how:'in'|'out'|'again',x,y},
 *   moss {x,y}, hush {state}, awake {n,x,y}, oil {x,y}, bucket {how:'falls'|'pressed'|'back',x,y}, pilot {how:'rope'|'boots'|'rises'|'lands',x,y}, shell {x,y}, crushed {enemy}, bread {x,y,n}, light {state,x,y}, floats {hero}, tired {enemy}, edge {hero,x}, keys {x,y,n} (one step of the walker). */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules.js') : root.HZRULES;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };

/* ===================================================================== small helpers (the first ones as in rules.js) */
const add = (g, o) => { const t = Object.assign({ kind: '', x: 0, y: 0, z: 0, state: '', t: 0, n: 0, gone: false }, o); g.things.push(t); return t; };
const put = (t, s) => { if (t.state !== s) { t.state = s; t.t = 0; } };
const look = (g, x, sec) => { g.ev({ k: 'look', x, sec }); const V = root.HZV; if (V && V.look && typeof document !== 'undefined') V.look(x, sec); };
const living = g => g.enemies.filter(e => !e.dead && e.awake && !e.d.thing);
const free = e => !e.dead && e.awake && !e.wind && !e.enter && !e.hop && !(e.stumble > 0) && !(e.fx.stun > 0) && !(e.shove > 0) && e.smallT < 0;
const warn = (g, e, name, star) => { const a = e.d.attacks.find(q => q.name === name); if (!a || !g._near(e)) return null; const n = g.reds.length; g._warn(e, a, !!star); g._first = null; return g.reds.length > n ? g.reds[g.reds.length - 1] : null; };
const longer = (q, sec) => { if (!q) return; q.dur = sec; if (q.e && q.e.wind) q.e.wind.dur = sec; };
const own = (e, x) => { e.d = Object.assign({}, e.d, x); };
const nobodyFell = g => g.stat.falls <= (g.stage && g.stage.falls || 0) ? 1 : 0;          // stage.falls = so many may fall (the big bosses)
const open = (g, x, y) => { g.phase = 'walk'; g.team.focus = null; g.team.approach = false; g.place = null; g.ground.x0 = 0; g.ground.x1 = g.stage.len; g.nextAt = { x, y, exact: true }; };
const melee = h => h.role === 'guard' || h.role === 'striker';
/* distance of a point from a piece of a line */
const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0; return hyp(px - ax - dx * t, py - ay - dy * t); };
const once = g => { const seen = {}; return (n, x) => { if (seen[n]) return false; seen[n] = 1; g.say(n, x); return true; }; };
/* damage that comes from a thing and not from a hero */
const knock = (g, e, n) => { if (e.dead) return; n = max(1, Math.round(n)); e.hp -= n; g._since = 0; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: 0, enemy: e.id, big: true }); if (e.hp <= 0) g._kill(e); };
const bruise = (g, h, share) => { if (h.down) return; const n = min(h.hp - 1, Math.round(h.hpMax * share)); if (n < 1) return; h.hp -= n; g.stat.taken += n; g.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y }); };
const shaken = (g, h, sec) => { if (h.down) return; h.atkT = -1; h.hurtT = max(h.hurtT, sec); g._move(h, 'hurt'); h.mt = 0; };
/* how fast the team really walks at this moment (a tap, no turn): {v, x, y}. Asked once in a step */
function walker(g) { const T = g.team, W = { v: 0, x: 0, y: 0, dist: 0, order: 0 }; let ox = T.x, oy = T.y; return { W, step(dt, moved) { const dx = T.x - ox - (moved || 0), dy = T.y - oy, d = hyp(dx, dy); ox = T.x; oy = T.y; W.v = dt > 0 && d < 1.5 ? d / dt : 0; if (d > 1e-4) { W.x = dx / d; W.y = dy / d; } W.go = W.v > 0.6 && T.mode === 'go'; W.d = W.go ? d : 0; if (W.order !== g.stat.orders) { W.order = g.stat.orders; W.kites = 0; } } }; }

/* ===================================================================== the wind: calm, the grass bows, it blows
 * o: first, every [a,b], bow, bow1 (the first time), sec, v (tiles/s), dir() → 1 | -1, when() → may it blow now, hold: false = nobody can stand against it, on(W, into) at the start of a gust, over(W) at its end */
function wind(g, S, o) {
  const W = add(g, { kind: 'gust', y: 3.8, flat: 1, state: 'calm', dir: 1, call: o.hold === false ? 1 : 0, sec: 0, k: 0 }), T = g.team; let wait = o.first, dizzy = {}, moved = 0; W.shift = 0;
  /* the front of the team points into the wind (60 degrees to each side), and somebody stands at the bow */
  W.into = () => o.hold !== false && g._up() > 0 && abs(wrap(T.dir - (W.dir > 0 ? PI : 0))) <= 1.06;
  W.start = dir => { W.dir = dir || o.dir(); W.n++; W.sec = W.n === 1 && o.bow1 || o.bow; put(W, 'bows'); W.t = 0; W.was = 0; W.held = 0; dizzy = {}; g.ev({ k: 'gust', state: 'bows', dir: W.dir, n: W.n, sec: W.sec }); if (o.bows) o.bows(W); };
  W.step = dt => {
    W.shift = 0; W.x = T.x; if (g.result) return;
    if (W.state === 'calm') { if (!o.when || o.when()) wait -= dt; if (wait <= 0 && o.every) W.start(); return; }
    if (W.state === 'bows') { W.k = min(1, W.t / W.sec); if (W.t < W.sec) return; put(W, 'blows'); W.t = 0; W.held = W.into() ? 1 : 0; W.was = 0; g.ev({ k: 'gust', state: 'blows', dir: W.dir, n: W.n, sec: o.sec }); if (o.on) o.on(W, W.held); if (o.first1 !== false && W.held) S.say('gust held'); if (!W.held) S.say('blown'); }
    const into = W.held = W.into() ? 1 : 0, v = o.v * clamp((o.sec - W.t) * 3 + 0.25, 0, 1) * W.dir, G = g.ground, step = v * dt;
    if (!into) {
      const x = T.x; T.x += step; g.ground.keepTeam(T); W.shift = T.x - x; W.was += abs(W.shift); W.rim = abs(W.shift) < abs(step) * 0.5;
      for (const h of g.heroes) { h.x = clamp(h.x + W.shift, G.x0 + h.r, G.x1 - h.r); if (!h.down && !h.gustT) { h.gustT = 1; shaken(g, h, 0.25); } }
      if (T.moving && g._way.length && T.mode === 'go' && (g._way[g._way.length - 1].x - T.x) * W.dir < 0 && W.t > 0.3) { /* he walks on when it is over */ }
    } else for (const h of g.heroes) h.gustT = 0;
    for (const e of g.enemies) {
      if (e.dead || !e.awake || e.d.thing || e.boss || e.enter || e.hop) continue; const f = e.d.feather || 1; if (!(e.slide > 0)) g.ev({ k: 'slide', enemy: e.id }); e.slide = 1.2; if (e.dizzyBy === W.n) continue;
      const x0 = e.x; e.x = clamp(e.x + step * f, G.x0 + min(e.r, 1.2), G.x1 - min(e.r, 1.2)); if (o.hold === false) continue;
      if (into && (T.x - x0) * W.dir > 0) for (const h of g.heroes) if (!h.down && hyp(h.x - e.x, h.y - e.y) < e.r + h.r + 0.35) { e.dizzyBy = W.n; e.wind = null; e.star = null; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === e) g.reds.splice(i, 1); g._stumble(e); W.caught = (W.caught || 0) + 1; break; }      // it flies into the front of the team
    }
    if (W.t >= o.sec) { put(W, 'calm'); W.held = 0; W.rim = false; wait = o.every ? g.range(o.every) : 1e9; for (const h of g.heroes) h.gustT = 0; if (o.over) o.over(W); }
  };
  return W;
}

/* ===================================================================== kites and nests, the same in all stages of the chapter */
const LOW = 2.5, NEST = { near: 7, rest: 6.5, room: 2, back: 0.5 };
function mobs(g, S, o) {
  const T = g.team, M = { downs: 0, two: 0, again: 0, twice: 0 };
  /* a kite comes down and lies open */
  M.down = (e, sec) => { if (e.dead || e.low > 0) return; e.low = sec || LOW; e.lowT = 0; e.wind = null; e.star = null; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === e) g.reds.splice(i, 1); e.hop = null; e.enter = 0; g._stumble(e); e.stumble = e.low + 0.2; M.downs++; S.say('first string'); g.ev({ k: 'string', enemy: e.id, x: e.x, y: e.y }); };
  M.string = (e) => { const s = add(g, { kind: 'string', flat: 1, e: e.id, ax: e.x, ay: e.y, x: e.x + 1.6, y: e.y + 0.8, state: 'drags', len: 2.7 }); return s; };
  /* the loose end follows its kite like a rope, and the wind plays with it */
  M.pull = (s, x, y, dt) => { s.ax = x; s.ay = y; const k = Math.sin(g.t * 1.3 + (s.seed || s.e || 0)); s.x += dt * (0.5 * k + 0.25); s.y += dt * 0.45 * Math.cos(g.t * 0.9 + (s.seed || s.e || 0)); const dx = s.x - x, dy = s.y - y, d = hyp(dx, dy) || 1; if (d > s.len) { s.x = x + dx / d * s.len; s.y = y + dy / d * s.len; } if (d < 1.6) { s.x = x + dx / d * min(1.6, d + dt); s.y = y + dy / d * min(1.6, d + dt); } s.y = clamp(s.y, 0.5, 6.4); s.x = clamp(s.x, 0.4, g.stage.len - 0.4); };
  M.over = s => S.walk.go && seg(T.x, T.y, s.ax, s.ay, s.x, s.y) < 0.85;
  M.count = () => { S.walk.kites = (S.walk.kites || 0) + 1; if (S.walk.kites > 1) M.two = 1; };
  const nestOf = e => { let b = null, bd = NEST.near; for (const q of g.enemies) if (q.kind === 'broodstump' && !q.dead && q.awake && !q.enter && (q.nest || (q.nest = [])).length < NEST.room) { const d = hyp(q.x - e.x, q.y - e.y); if (d < bd) { bd = d; b = q; } } return b; };
  const out = q => { q.final = 1; q.awake = true; q.enter = 0; q.inNest = 0; g._kill(q); };
  M.step = dt => {
    for (const e of g.enemies) {
      if (e.slide > 0) e.slide -= dt; if (e.dead) continue;
      if (e.kind === 'cutstring') {
        if (!e.awake) continue; if (!e.str) e.str = M.string(e); const s = e.str; if (e.low > 0) { e.lowT += dt; e.low -= dt; e.z = max(0, e.d.fly * (1 - e.lowT / 0.25)); if (e.low <= 0) e.low = 0; put(s, 'lies'); s.tap = 0; }
        else { if (!e.hop) e.z += clamp(e.d.fly + 0.12 * Math.sin(g.t * 2.1 + e.id) - e.z, -3 * dt, 3 * dt); put(s, 'drags'); s.tap = M.downs < 2 ? 1 : 0; }
        M.pull(s, e.x, e.y, dt); if (!(e.low > 0) && !e.enter && e.z > 0.9 && M.over(s)) { M.down(e); M.count(); }
      } else if (e.kind === 'broodstump' && e.awake && !e.enter) {
        const N = e.nest || (e.nest = []); for (let i = N.length - 1; i >= 0; i--) { const q = N[i]; if (q.dead) { N.splice(i, 1); continue; } q.x = e.x + (i ? 0.3 : -0.3); q.y = e.y + 0.02; q.z = 1.15; q.nestT += dt; q.rest01 = min(1, q.nestT / NEST.rest); if (q.nestT >= NEST.rest) { N.splice(i, 1); q.awake = true; q.enter = 0; q.inNest = 0; q.hp = Math.round(q.hpMax * NEST.back); q.back = (q.back || 0) + 1; q.rest = 0.5; q.think = 0; q.ang = null; M.again++; if (q.back > 1) M.twice = 1; S.say('gull again'); g.ev({ k: 'nest', how: 'again', x: q.x, y: q.y, enemy: q.id }); } }
        e.moss = (e.moss || 0) + (N.length ? 0 : dt); if (e.moss > 4 && !(e.stumble > 0) && !(e.fx.stun > 0)) { let b = null, v = 0.95; for (const q of g.enemies) if (q !== e && !q.dead && q.awake && !q.boss && !q.d.thing && !q.enter && hyp(q.x - e.x, q.y - e.y) < 5 && q.hp / q.hpMax < v) { v = q.hp / q.hpMax; b = q; } if (b) { e.moss = 0; b.hp = min(b.hpMax, b.hp + b.hpMax * 0.08); g.ev({ k: 'moss', x: b.x, y: b.y, enemy: b.id, from: e.id }); } }
      } else if (e.kind === 'hookgull' && !e.inNest && !e.enter && !e.hop && e.z < e.d.fly) e.z = min(e.d.fly, e.z + 1.5 * dt);
    }
    for (const t of g.things) if (t.kind === 'string' && t.e && !t.gone) { let on = false; for (const e of g.enemies) if (e.id === t.e && !e.dead) on = true; if (!on) { t.gone = true; t.tap = 0; } }
  };
  M.damage = (h, e, n, src) => {
    if (e.kind === 'cutstring' && e.z > 0.9 && src !== 'ult' && melee(h)) n *= 0.5; if (e.slide > 0) n *= 1.5;
    if (e.kind === 'broodstump' && src !== 'normal' && e.nest && e.nest.length) { const L = e.nest.splice(0); for (const q of L) { g.ev({ k: 'nest', how: 'out', x: q.x, y: q.y, enemy: q.id }); out(q); } } return n;
  };
  /* a beaten gull falls into the nearest nest. true = it does not die */
  M.kill = e => {
    if (e.slide > 0) M.slid = 1; if (e.kind !== 'hookgull' || e.final || e.bread || (e.back || 0) > 1) return false; const s = nestOf(e); if (!s) return false;
    e.hp = 1; e.awake = false; e.enter = 1; e.inNest = 1; e.nestT = 0; e.wind = null; e.star = null; e.stumble = 0; e.hop = null; e.smallT = -1; e.shove = 0; for (const k in e.fx) e.fx[k] = 0; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === e) g.reds.splice(i, 1);
    if (g.team.focus === e.id) { g.team.focus = null; g.team.approach = false; } g._move(e, 'idle'); s.nest.push(e); S.say('gull in nest'); g.ev({ k: 'nest', how: 'in', x: s.x, y: s.y, enemy: e.id }); return true;
  };
  M.die = e => { if (e.kind === 'broodstump' && e.nest) for (const q of e.nest.splice(0)) out(q); };
  /* the last ones of a place are gulls in a nest without anybody else: nothing to do here, the stump still stands */
  return M;
}

/* puts the parts together. make(S) gives the own hooks of the stage. S = { say, walk, M, W, quiet } */
function stage(g, make, force) {
  const S = { say: once(g) }, w = walker(g); S.walk = w.W; const M = S.M = mobs(g, S), R = make(S), own1 = Object.assign({}, R), Q = S.Q;
  const old = dt => { for (let i = g.things.length - 1; i >= 0; i--) { const t = g.things[i]; t.t += dt; if (t.gone && t.t > 1) g.things.splice(i, 1); } };
  R.step = dt => { old(dt); w.step(dt, S.moved); S.moved = 0; M.step(dt); if (S.W) { S.W.step(dt); S.moved = S.W.shift; } if (S.Q) S.Q.step(dt); if (own1.step && !g.result) own1.step(dt); };
  R.wait = dt => { old(dt); if (own1.wait) own1.wait(dt); };
  R.damage = (h, e, n, src, crit) => { n = M.damage(h, e, n, src); return own1.damage ? own1.damage(h, e, n, src, crit) : n; };
  R.kill = e => !!(own1.kill && own1.kill(e)) || M.kill(e);
  R.die = e => { M.die(e); if (own1.die) own1.die(e); };
  if (force) R.hurt = (h, e, n, how) => { if (own1.hurt) n = own1.hurt(h, e, n, how); const f = force[how]; if (f !== undefined) n = max(1, Math.round(n * f)); return S.soft && e && e.kind === 'roller' ? min(n, max(0, h.hp - 1)) : n; };      // soft: a thing never wins the fight
  return R;
}
/* a quiet place: nobody fights there. A small gift for a team that walks to it. gift: health (share), points, rope (part of the party skill), ult */
function quiet(g, S, o) {
  const t = add(g, Object.assign({ kind: 'quiet', y: 1.6, state: 'waits', tap: 1 }, o)), T = g.team;
  S.Q = { t, step() {
    if (t.state !== 'waits' || g.phase === 'fight' || hyp(T.x - t.x, T.y - t.y) > 1.7 || living(g).some(e => hyp(e.x - T.x, e.y - T.y) < 9)) { if (t.state === 'waits') t.tap = g.phase === 'fight' ? 0 : 1; return; }
    put(t, 'used'); t.tap = 0; const G = o.gift || {}; for (const h of g.heroes) if (!h.down) { if (G.health) g._heal(h, G.health * h.hpMax, h); if (G.ult) g._gain(h, G.ult); } if (G.points) g._points(G.points); if (G.rope) g.party.charge = min(100, g.party.charge + G.rope);
    g.ev({ k: 'quiet', what: t.what, x: t.x, y: t.y }); g.say('quiet', { what: t.what });
  } }; return t;
}
/* a big one that sits does not wait for ever: when the team stays far away for three seconds, it comes. base() = its normal speed at this moment */
function comes(g, e, base, v) { let t = 0, on = false; return dt => { const T = g.team, d = hyp(T.x - e.x, T.y - e.y) - e.r; if (!on) { t = d > 3.6 && !(e.stumble > 0) ? t + dt : 0; if (t > 3) on = true; } else if (d < 2.4) { on = false; t = 0; } const s = on ? max(v, base()) : base(); if (e.d.speed !== s) own(e, { speed: s }); }; }
/* something big rolls along a lane from right to left: the red floor of the engine is the warning. It also rolls over enemies */
const LANES = [1.45, 3.8, 6.15];
function roller(g, S, kind, name, factor, crush) {
  const B = root.HZ && root.HZ.B || g.roll || {}, F = { id: -1, kind: 'roller', x: 0, y: 0, r: 0.9, dead: true, awake: false, boss: false, cls: 'normal', fx: { weak: 0 }, d: { id: 'roller', attacks: [] }, wind: null, atk: 0, face: -1, hp: 1, hpMax: 1 }, A = { name, factor, shape: 'line', size: 14, answer: 'walk', red: 'line', effect: null };
  return { atk(n) { F.atk = n; }, go(lane, dur, len) {
    const T = g.team, y = LANES[lane], x = min(g.ground.x1 + 2, T.x + 10.5), L = len || 18, q = { id: g._id++, shape: 'line', x, y, r: L, r2: 0, dir: PI, len: L, w: 2.05, ang: 0, t: 0, dur, e: F, f: factor, effect: null, pull: false, flee: [], a: A, roll: 1 };
    if (g.careful) for (const p of g.heroes) if (g.rnd() < 0.3) q.flee.push(p.i); g.reds.push(q); g.ev({ k: 'red', id: q.id }); const v = 11, t = add(g, { kind, x: T.x + v * dur, y, r: 1, state: 'rolls', v, red: q.id, lane }); g.ev({ k: 'shell', x: t.x, y }); return q;
  }, step(dt) { for (const t of g.things) if (t.kind === kind && !t.gone) { t.x -= t.v * dt; t.z = abs(Math.sin(t.x * 0.9)) * 0.12; if (crush) for (const e of g.enemies) if (!e.dead && e.awake && !e.d.thing && !e.boss && !e.enter && !(t.seen || (t.seen = {}))[e.id] && abs(e.x - t.x) < e.r + 0.9 && abs(e.y - t.y) < e.r + 0.85 && e.z < 1.2) { t.seen[e.id] = 1; S.say('shell hits'); g.ev({ k: 'crushed', enemy: e.id, x: e.x, y: e.y }); knock(g, e, e.hpMax * crush); if (!e.dead) { e.shove = 0.25; e.sxv = -7; e.syv = 0; e.fx.stun = max(e.fx.stun, 0.8); g._breakStar(e); } } if (t.x < g.team.x - 16 || t.x < -2) t.gone = true; } } };
}
const enemyAtk = (g, k) => { const HZ = root.HZ || (node ? require('./engine.js') : null), F = HZ.B.formulas.enemyAttack; return (F[0] + F[1] * (g.level - 1)) * HZ.B.enemy.normal.attack * g._few('attack') * g.help * (k || 1); };

const RULES = {
  /* =================================================================== 2-1 The Leaning Wood: the front into the wind */
  '2-1': {
    teach: ['wind'],
    attach: g => stage(g, S => {
      let n = 0; quiet(g, S, { x: 29.5, what: 'bread', gift: { health: 0.18 } });
      const W = S.W = wind(g, S, { first: 5.5, every: [7.5, 9], bow: 1.5, bow1: 2.4, sec: 0.75, v: 3.4, when: () => g.phase === 'fight', bows: () => S.say('first gust'),
        /* the first one comes from behind: the hint shows the finger what to do. The second one from the front: standing well is enough. Then the dice */
        dir: () => { n++; const f = Math.cos(g.team.dir) >= 0 ? 1 : -1; return n === 1 ? f : n === 2 ? -f : g.rnd() < 0.5 ? 1 : -1; } });
      return { end: won => [won ? 1 : 0, nobodyFell(g), S.M.slid ? 1 : 0] };
    }, { small: 1, byStar: 1.2, byRed: 1.2 })
  },
  /* =================================================================== 2-2 Forty Loose Kites: over the string, to the post */
  '2-2': {
    teach: ['string'],
    attach: g => stage(g, S => {
      const M = S.M, T = g.team, P = add(g, { kind: 'kitepost', x: 46, y: 1.7, r: 1.9, state: 'empty', max: 4 }), K = []; let late = -1, hung = 0, hang = 0, dry = 0; quiet(g, S, { x: 30, what: 'bench', gift: { points: 3 } });
      [[37.5, 5.6, 'gold'], [41.5, 2.6, 'red'], [50.5, 5.9, 'green'], [54.5, 3.0, 'white']].forEach((p, i) => { const s = add(g, { kind: 'goodkite', n: i + 1, colour: p[2], ax: p[0], ay: p[1], hx: p[0], hy: p[1], x: p[0] + 1.6, y: p[1] + 0.8, z: 2.7, len: 3, seed: i * 2 + 1, state: 'flies' }); K.push(s); });
      const R = { goal: null,
        step(dt) {
          const here = g.wave >= 2 || g.phase !== 'fight' && g.wave === 1 && T.x > 32;
          for (const s of K) {
            if (s.state === 'flies') { const x = s.hx + Math.sin(g.t * 0.35 + s.n * 2) * 2.2, y = clamp(s.hy + Math.sin(g.t * 0.27 + s.n) * 1.1, 1.2, 6.6); s.kx = x; s.ky = y; M.pull(s, x, y, dt); s.tap = here && late >= 0 || here && !hung && !K.some(k => k.state === 'held') ? 1 : 0; if (here && M.over(s)) { put(s, 'falls'); s.tap = 0; M.count(); S.say('good kite'); g.ev({ k: 'kite', how: 'down', n: s.n, of: 4, x, y }); } }
            else if (s.state === 'falls') { s.z = max(1.9, 2.7 - s.t * 2); s.kx += (T.x - s.kx) * min(1, dt * 7); s.ky += (T.y - s.ky) * min(1, dt * 7); if (s.t > 0.45) put(s, 'held'); }
            else if (s.state === 'held') { const i = K.filter(k => k.state === 'held').indexOf(s); s.kx += (T.x - 0.7 + i * 0.7 - s.kx) * min(1, dt * 8); s.ky += (T.y - s.ky) * min(1, dt * 8); s.z = 2.5 + 0.15 * Math.sin(g.t * 3 + s.n); }
            else if (s.state === 'hangs') { s.kx += (P.x + (s.place - 1.5) * 1.1 - s.kx) * min(1, dt * 6); s.ky += (P.y - 0.1 - s.ky) * min(1, dt * 6); s.z += (3.1 + 0.1 * Math.sin(g.t * 2 + s.n) - s.z) * min(1, dt * 6); }
            if (s.state !== 'flies') { s.ax = s.kx; s.ay = s.ky; s.x = s.kx; s.y = s.ky + 0.01; }
          }
          const held = K.filter(k => k.state === 'held'); P.tap = held.length ? 1 : 0; hang -= dt;
          if (held.length && hang <= 0 && hyp(T.x - P.x, T.y - P.y) < P.r + 0.9) { const s = held[0]; hang = 0.3; s.place = hung; hung++; P.n = hung; put(s, 'hangs'); g.ev({ k: 'kite', how: 'hung', n: hung, of: 4, x: P.x, y: P.y }); g.say('kite ' + hung); if (hung === 4) { put(P, 'turns'); g.say('post turns'); for (const e of g.enemies) if (e.kind === 'cutstring' && !e.dead) M.down(e, 4); for (const e of living(g)) if (e.kind !== 'cutstring' && !e.boss) g._effect(e, 'slow', 5, g.heroes[0]); } }
          R.goal = here ? { kind: 'kite', n: hung, max: 4 } : null;
          if (late >= 0) {      // the enemies are gone: only the kites are left. After 30 s the wind brings them
            late += dt; if (late > 30) for (const s of K) if (s.state === 'flies') { put(s, 'falls'); break; }
            let b = null, bd = 1e9; if (held.length && (held.length > 1 || !K.some(k => k.state === 'flies'))) b = { x: P.x, y: P.y + 1.4 }; else for (const s of K) if (s.state === 'flies') { const mx = (s.ax + s.x) / 2, my = (s.ay + s.y) / 2, d = hyp(mx - T.x, my - T.y); if (d < bd) { bd = d; b = { x: mx, y: my }; } } if (b) g.nextAt = { x: b.x, y: b.y, exact: true };
            if (hung === 4 && P.t > 1.2) { g.nextAt = null; g._clear(); }
          }
        },
        hold() { if (g.wave < g.waves) return false; if (hung >= 4) return P.t < 1.2; if (late < 0) { late = 0; open(g, P.x, P.y); } return true; },
        end: won => [won ? 1 : 0, nobodyFell(g), M.two] }; return R;
    }, { small: 1, byStar: 1.25, byRed: 1.2 })
  },
  /* =================================================================== 2-3 Somebody Hold Me: take the string and walk away */
  '2-3': {
    teach: ['reel', 'pull'],
    attach: g => stage(g, S => {
      const T = g.team, NEED = 5.8; let K = null, r = null, p = 0, held = false, tug = 0, cone = false, downs = 0, wait = 1.5, hop = 0, slack = 0, breath = 0, idle = 0; quiet(g, S, { x: 28, what: 'hilltop', gift: { ult: 20 } });
      const high = () => K && !K.dead && K.z > 0.9, slip = () => { held = false; p = 0; tug = 0; K.walkOwn = 0; put(r, 'runs'); wait = 2.5; S.say('string slips'); g.ev({ k: 'reel', how: 'slips', x: r.x, y: r.y }); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'comealong'); if (K) { K.z = K.d.fly; r = add(g, { kind: 'reel', x: K.x - 2.5, y: K.y + 1, state: 'runs', e: K.id, p: 0, r: 1.2 }); r.tx = r.x; r.ty = r.y; } },
        damage: (h, e, n, src) => e !== K ? n : e.z > 0.9 ? n * (src === 'ult' ? 0.85 : melee(h) ? 0.45 : 0.75) : n * 1.2,
        turned(e, a) { if (e === K && a.name === 'Tug') { p = min(1, p + 0.25); cone = true; } },
        red(q) { if (q.e === K && q.a.name === 'Box Slam') { breath = 1.6; } },
        walk(e) { if (e !== K || !held) return false; const dx = e.x - T.x, dy = e.y - T.y, d = hyp(dx, dy) || 1, far = 4.6 - p * 1.2; if (d > far) { e.x = T.x + dx / d * far; e.y = clamp(T.y + dy / d * far, 0.8, 6.8); } e.face = dx > 0 ? -1 : 1; e.vx = e.vy = 0; if (e.hurtT <= 0) g._move(e, 'walk'); return true; },
        step(dt) {
          if (!K) return; R.goal = { kind: 'pull', n: min(3, downs), max: 3 }; if (K.dead) { if (r) { r.gone = true; } return; } r.p = p; { const q = K.wind && K.wind.a.name === 'Box Slam' && g.reds.find(q => q.e === K); if (q) { const k = min(1, dt * 2.6); K.x += (q.x - K.x) * k; K.y += (clamp(q.y + 0.2, 0.8, 7) - K.y) * k; } } r.kx = K.x; r.ky = K.y; r.kz = K.z;
          if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; own(K, { speed: 3.8 }); g.ev({ k: 'phase', enemy: K.id, n: 2 }); }
          const lies = K.lie > 0; if (lies) { K.lie -= dt; K.stumble = max(K.stumble, 0.05); K.z = max(0, K.z - 9 * dt); if (K.lie <= 0) { K.stumble = 0; g._move(K, 'idle'); put(r, 'runs'); wait = 2.2; } } else if (breath > 0) { breath -= dt; K.z = max(0, K.z - 12 * dt); K.rest = max(K.rest, 0.2); } else if (!K.hop) { const z = K.d.fly * (1 - p * 0.75) + 0.1 * Math.sin(g.t * 2); K.z += clamp(z - K.z, -4 * dt, 3 * dt); }
          if (lies) { if (K.lie > 0) put(r, 'lies'); r.tap = 0; return; }
          if (!held) {      // the reel jumps through the grass, waits, jumps again
            idle += dt; wait -= dt; if (r.state === 'runs') { if (hop > 0) { hop -= dt; const k = 1 - max(0, hop) / 0.5; r.x = r.fx + (r.tx - r.fx) * k; r.y = r.fy + (r.ty - r.fy) * k; r.z = Math.sin(k * PI) * 0.8; if (hop <= 0) { r.z = 0; put(r, 'waits'); wait = idle > 14 ? 9 : 3.4; } } else if (wait <= 0) { const G = g.ground; let b = null, bv = 1e9; for (let i = 0; i < 10; i++) { const a = g.rnd() * 6.28, d = 2.6 + g.rnd() * 2, x = clamp(K.x + Math.cos(a) * d, G.x0 + 1.8, G.x1 - 1.8), y = clamp(K.y + Math.sin(a) * d * 0.8, 1.6, 6.0), v = abs(hyp(x - T.x, y - T.y) - 3.2) + (hyp(x - K.x, y - K.y) < 1.8 ? 4 : 0); if (v < bv) { bv = v; b = [x, y]; } } r.fx = r.x; r.fy = r.y; r.tx = b[0]; r.ty = b[1]; hop = 0.5; } }
            else if (r.state === 'waits' && wait <= 0) put(r, 'runs'); r.tap = r.state === 'waits' ? 1 : 0;
            let near = hyp(T.x - r.x, T.y - r.y) < 1.25; for (const h of g.heroes) if (!h.down && hyp(h.x - r.x, h.y - r.y) < 0.75) near = near || S.walk.go; if (near && r.z < 0.4 && !K.hop && !K.enter && (r.state === 'waits' || r.state === 'runs')) { held = true; idle = 0; p = 0; tug = 0; slack = 0; r.tap = 0; put(r, 'held'); T.focus = null; T.approach = false; K.hopT = 0; S.say('reel taken'); g.ev({ k: 'reel', how: 'taken', x: r.x, y: r.y }); }
            return;
          }
          r.x = T.x; r.y = T.y; r.z = 0.9; K.hopT = 0; if (!K.star) g._warnT = max(g._warnT, 0.9);
          const dx = T.x - K.x, dy = T.y - K.y, d = hyp(dx, dy) || 1, away = S.walk.go ? S.walk.x * dx / d + S.walk.y * dy / d : 0;
          if (away > 0.15) { p = min(1, p + S.walk.d * min(1, away + 0.25) / NEED); slack = 0; } else if (tug !== 1) { slack += dt; if (slack > 2.2) { p = max(0, p - 0.1 * dt); if (slack < 9) { const v = 0.8 * dt; T.x -= dx / d * v; T.y -= dy / d * v * 0.5; g.ground.keepTeam(T); } } if (slack > 9) { slip(); return; } }
          if (!tug && p > 0.45 && free(K) && !g.reds.length) { tug = 1; cone = false; warn(g, K, 'Tug', true); if (K.star) { K.star.dur = K.wind.dur = downs ? 1.4 : 2.0; } }
          else if (tug === 1) { if (K.star) cone = cone || K.star.turned && g._inCone(K, T.x, T.y, T.dir); else { tug = 2; if (!cone) { slip(); return; } if (K.stumble > 0) K.stumble = 0.4; } }
          if (p >= 1 && tug !== 1) { held = false; p = 0; downs++; K.wind = null; K.star = null; K.hop = null; K.lie = 5; K.stumble = 5; g._move(K, 'stun'); g._warnT = max(g._warnT, 5.6); put(r, 'lies'); g.say('kite down ' + min(3, downs), { n: downs }); g.ev({ k: 'reel', how: 'down', n: downs, x: K.x, y: K.y }); g.ev({ k: 'dizzy', enemy: K.id, n: downs }); g.ev({ k: 'stumble', enemy: K.id }); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), downs >= 3 ? 1 : 0] }; return R;
    }, { small: 0.85, byStar: 1.1, byRed: 1.2 })
  },
  /* =================================================================== 2-4 The Walking Nests: think, then tap */
  '2-4': {
    teach: ['nest'],
    attach: g => stage(g, S => { quiet(g, S, { x: 55, what: 'feather', gift: { rope: 40 } }); return { end: won => [won ? 1 : 0, nobodyFell(g), S.M.twice ? 0 : 1] }; }, { small: 1, byStar: 1.3, byRed: 1.3 })
  },
  /* =================================================================== 2-5 Quiet as Wool: walk in the loud wind, stand in the silence */
  '2-5': {
    teach: ['hush'],
    attach: g => stage(g, S => {
      const T = g.team, END = 61, LOUD = [2.9, 3.7], H = add(g, { kind: 'hush', y: 0, flat: 1, state: 'loud', left: 1, n: 0 }), WOOL = [[11.5, 4.9], [18, 2.5], [25.5, 5.4], [32.5, 3.1], [44, 5.2], [51, 2.6], [57, 4.6]].map((p, i) => add(g, { kind: 'wool', flat: 1, x: p[0], y: p[1], r: 1.75, state: 'lies', n: i })); let sec = 4.6, noise = 0, woke = 0, early = 0, gulls = [], cold = 0, warnT = 2.5, silences = 0, she = null; quiet(g, S, { x: 38.5, what: 'pillow', gift: { health: 0.12, points: 2 } });
      const wool = () => WOOL.some(w => hyp(T.x - w.x, (T.y - w.y)) < w.r);
      const wake = () => {
        woke++; early = 1; H.n = woke; noise = 0; put(H, 'awake'); g.ev({ k: 'hush', state: 'awake' }); g.ev({ k: 'awake', n: woke, x: T.x, y: T.y }); if (woke === 1) g.say('gulls awake', { n: 1 }); gulls = [];
        for (let i = 0; i < 3; i++) { const e = g._add('hookgull', clamp(T.x + (i - 1) * 3.4 + (i === 1 ? 4 : 0), 1, g.stage.len - 1), 1 + i * 2.6, { hp: 0.95, attack: 1.0 }, false); e.z = 6 + i * 0.7; e.enter = 1; e.fallIn = 1; e.gx = e.x; e.rest = 0.7; gulls.push(e); } warnT = 3;
      };
      return {
        step(dt) {
          H.x = T.x; if (cold > 0) cold -= dt; for (const e of gulls) if (e.fallIn && !e.dead) { e.enter = 0; e.rest = max(e.rest, 0.3); e.z = max(e.d.fly, e.z - 7 * dt); if (e.z <= e.d.fly + 0.01) e.fallIn = 0; }
          if (she && !she.gone) { she.x -= 2.1 * dt * (0.55 + 0.9 * abs(Math.sin(she.t / 0.7 * PI))); if (Math.floor(she.t / 0.7) > she.step) { she.step++; g.ev({ k: 'keys', x: she.x, y: she.y, n: she.step }); } if (she.t > she.end) she.gone = true; }
          for (const w of WOOL) w.on = hyp(T.x - w.x, T.y - w.y) < w.r ? 1 : 0;
          if (g.wave > 0 || T.x > END) { if (g.wave > 0) S.say('last clearing'); if (H.state !== 'over') { put(H, 'over'); g.ev({ k: 'hush', state: 'over' }); } return; }
          if (H.state === 'awake') {      // everybody is awake: a small fight, then the wood sleeps again
            const n = gulls.filter(e => !e.dead); if (!n.length) { if (woke >= 4) { put(H, 'over'); return; } put(H, 'loud'); sec = 5.5; g.say(woke === 1 ? 'sleep again' : 'sleep again ' + woke); g.ev({ k: 'hush', state: 'loud' }); return; }
            warnT -= dt; if (warnT <= 0 && !g.enemies.some(e => e.wind)) for (const e of n) if (free(e) && !e.fallIn) { const h = g._near(e); if (h && hyp(h.x - e.x, h.y - e.y) < 5) { warnT = 4; warn(g, e, 'Swoop', true); break; } } return;
          }
          if (H.state === 'over') return; H.left = max(0, 1 - H.t / sec);
          if (H.state === 'loud' && H.t >= sec) { put(H, 'fades'); sec = 1.1; g.ev({ k: 'hush', state: 'fades' }); }
          else if (H.state === 'fades' && H.t >= sec) { silences++; put(H, 'quiet'); sec = 2.5; noise = 0; S.say('wind stops');
            /* once somebody else walks through the sleeping wood. No gull wakes for her */
            if (!she && silences > 1 && (silences > 2 || T.x > 34) && T.x < 54) { sec = 5.2; she = add(g, { kind: 'walker', x: T.x + 8.5, y: 0.5, state: 'walks', end: 6.4, step: 0 }); g.say('keys'); } g.ev({ k: 'hush', state: 'quiet' }); }
          else if (H.state === 'quiet') { if (H.t > 0.3 && S.walk.v > 0.8 && !wool()) { noise += dt; H.loud = min(1, noise / 0.3); if (noise > 0.3) { wake(); return; } } else { noise = max(0, noise - dt * 0.5); H.loud = min(1, noise / 0.3); } if (H.t >= sec) { put(H, 'loud'); sec = g.range(LOUD); H.loud = 0; g.ev({ k: 'hush', state: 'loud' }); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), early ? 0 : 1]
      };
    }, { small: 1, byStar: 1.45, byRed: 1.35 })
  },
  /* =================================================================== 2-6 The Hungry Press: oil on the floor, a bucket under the stone */
  '2-6': {
    teach: ['oil', 'bucket'],
    attach: g => stage(g, S => {
      const T = g.team, X = 43, P = []; let A = null, B = null, slide = null, was = false, dir = [1, 0], pressed = 0, back = 0, warmed = 0, first = false, stuck = 0, near = null; quiet(g, S, { x: 28, what: 'boots', gift: { health: 0.12, rope: 25 } });
      const pool = (x, y, r) => P.push(add(g, { kind: 'oil', flat: 1, x, y, r, state: 'spreads', n: P.length })), inPool = () => P.find(o => hyp(T.x - o.x, T.y - o.y) < o.r);
      pool(20.2, 5.2, 1.5); 
      const dizzy = sec => { stuck = sec; A.stumble = sec; g._move(A, 'stun'); g._warnT = max(g._warnT, sec + 0.4); g.ev({ k: 'stumble', enemy: A.id }); };
      return {
        wake(q, i) { if (i !== 1) return; A = g.enemies.find(e => e.kind === 'aunt_verjuice'); near = comes(g, A, () => A.phase > 1 ? 1.5 : 0, 1.4); [[38.8, 2.2, 1.5], [39.6, 6.0, 1.6], [49.6, 3.6, 1.7]].forEach(p => pool(p[0], p[1], p[2])); },
        turned(e, a) { if (e === A && a.name === 'Bucket Swing' && !B) { const s = T.x < A.x ? -1 : 1; B = add(g, { kind: 'bucket', x: clamp(A.x + s * 3.4, X - 9, X + 9), y: clamp(T.y + (T.y < 3.8 ? 1.2 : -1.2), 1.6, 6), z: 0, r: 0.6, state: 'falls', tap: 1 }); B.x0 = A.x; B.y0 = A.y; own(A, { attacks: A.d.attacks.filter(q => q.name !== 'Bucket Swing') }); S.say('bucket falls'); g.ev({ k: 'bucket', how: 'falls', x: B.x, y: B.y }); } },
        red(q, any) {
          if (q.e !== A || !A || A.dead) return; if (q.a.name === 'Hot Drip') { return; } if (q.a.name !== 'Press Down') return;
          if (B && B.state === 'lies' && hyp(B.x - q.x, B.y - q.y) < q.r + 0.5) { pressed++; put(B, 'pressed'); B.tap = 0; back = 7; dizzy(5); g.say(pressed === 1 ? 'bucket pressed' : 'bucket pressed ' + pressed); g.ev({ k: 'bucket', how: 'pressed', x: B.x, y: B.y }); g.ev({ k: 'dizzy', enemy: A.id, n: pressed }); }
          else dizzy(any ? 1.4 : 2.2);
          if (P.length < 7) pool(clamp(q.x, X - 9, X + 9), clamp(q.y, 1.4, 6.2), 1.35); else { const o = P[1 + (warmed++ % (P.length - 1))]; o.x = clamp(q.x, X - 9, X + 9); o.y = clamp(q.y, 1.4, 6.2); put(o, 'spreads'); o.t = 0; }
        },
        damage: (h, e, n) => e === A && stuck > 0 ? n * 1.15 : n,
        step(dt) {
          for (const o of P) if (o.state === 'spreads' && o.t > 0.8) put(o, 'lies');
          // the end of a walk in a pool: two steps more in the same direction
          const go = S.walk.go; if (go) { dir = [S.walk.x, S.walk.y]; } if (slide) { slide.t += dt; const v = 6.2 * max(0.15, 1 - slide.t / 0.62) * dt, x = T.x, y = T.y; T.x += slide.x * v; T.y += slide.y * v; g.ground.keepTeam(T); S.moved = T.x - x; for (const h of g.heroes) if (!h.down) { h.x += T.x - x; h.y += T.y - y; h.home = true; } if (slide.t > 0.6 || g._way.length) slide = null; }
          else if (was && !g._way.length && T.mode === 'go' && inPool()) { slide = { t: 0, x: dir[0], y: dir[1] }; S.say('first slide'); g.ev({ k: 'oil', x: T.x, y: T.y }); } was = go && g._way.length > 0 || go;
          if (B) { if (B.state === 'falls') { const k = min(1, B.t / 0.6); B.dx = B.x0 + (B.x - B.x0) * k; B.dy = B.y0 + (B.y - B.y0) * k; B.z = Math.sin(k * PI) * 1.6 + (1 - k) * 1.4; if (k >= 1) { B.z = 0; put(B, 'lies'); } } if (B.state === 'lies' && B.t > 24 && !(stuck > 0)) back = 0.01; if (back > 0) { back -= dt; if (back <= 0) { g.ev({ k: 'bucket', how: 'back', x: B.x, y: B.y }); B.gone = true; B.t = 0; B = null; const a = g.stage.mobs.aunt_verjuice.attacks.find(q => q.name === 'Bucket Swing'); if (A && !A.dead) own(A, { attacks: A.d.attacks.concat([a]) }); } } }
          if (!A || A.dead) return; if (stuck > 0) stuck -= dt; near(dt);
          if (A.phase < 2 && A.hp <= A.hpMax * 0.5) { A.phase = 2; g.ev({ k: 'phase', enemy: A.id, n: 2 }); }
          if (!first && g._groupT > 3 && free(A) && !g.reds.length) { first = true; longer(warn(g, A, 'Press Down'), 2.2); g._warnT = max(g._warnT, 4.6); }
          // the stone wants the bucket: while it lies there, she presses more often
          if (B && B.state === 'lies' && B.t > 1.6 && free(A) && !g.reds.length && g._warnT < 1.5) { const h = g._near(A); if (h && hyp(T.x - A.x, T.y - A.y) - A.r < 5.5) { warn(g, A, 'Press Down'); const q = g.reds[g.reds.length - 1]; if (q && q.e === A) { q.x = T.x; q.y = T.y; longer(q, 2.0); } g._warnT = 4.4; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), pressed ? 1 : 0]
      };
    }, { small: 0.95, byStar: 1.05, byRed: 1.15 })
  },
  /* =================================================================== 2-7 The Pilot Floats: the fight place moves with him */
  '2-7': {
    teach: ['pilot', 'line2'],
    attach: g => {
      const own2 = Object.assign({}, g.stage); own2.groups = g.stage.groups.map(q => Object.assign({}, q)); g.stage = own2; const G0 = own2.groups;
      return stage(g, S => {
        const T = g.team, N = add(g, { kind: 'pilot', x: 12, y: 3.4, z: 1.9, state: 'floats', high: 1, n: 0 }), GOAL = 77; let boots = 0, lamp = null, lampT = 0, still = 0, landed = 0, gust = 0, wasLow = false, ropeSaid = false; quiet(g, S, { x: 45, what: 'view', y: 1.8, gift: { health: 0.15 } });
        const W = S.W = wind(g, S, { first: 6, every: [6, 7.5], bow: 1.2, bow1: 1.8, sec: 0.85, v: 2.4, first1: false, dir: () => 1, when: () => !lamp && !landed && (g.phase === 'fight' || g.wave > 0), over: () => { }, on: () => { gust = 0.9; } });
        const kites = () => g.enemies.filter(e => !e.dead && e.kind === 'cutstring' && e.awake && !(e.low > 0) && !e.enter);
        return {
          spawn(q, i) { if (i === 3) { lamp = g._add('falselamp', min(g.stage.len - 5, N.x + 5.5), 0.75, {}, false); lamp.state = 'on'; lampT = 0; g.say('false lamp'); g.ev({ k: 'light', state: 'lamp', x: lamp.x, y: lamp.y }); look(g, lamp.x - 2, 1.0); } },
          wake(q, i) { if (i === 0) g.say('nim flies'); g.place = g.goal = G0[i]; },
          walk(e, dt) {      // kites want his rope
            if (e.kind !== 'cutstring' || e.low > 0) return false; const dx = N.x - e.x, dy = N.y + 0.15 - e.y, d = hyp(dx, dy) || 1; e.face = dx > 0 ? 1 : -1;
            if (d > 0.95) { g._go(e, N.x - dx / d * 0.8, N.y + 0.15 - dy / d * 0.8, 2.6, dt, 0.08, false); g._move(e, 'walk'); e.atRope = 0; } else { e.vx = e.vy = 0; if (!e.atRope) { e.atRope = 1; if (!ropeSaid) { ropeSaid = true; g.say('rope'); } g.ev({ k: 'pilot', how: 'rope', x: N.x, y: N.y }); } g._move(e, 'idle'); } return true;
          },
          die(e) { if (e === lamp) { lamp = null; g.say('false lamp out'); g.ev({ k: 'light', state: 'out', x: e.x, y: e.y }); add(g, { kind: 'falselamp', x: e.x, y: e.y, state: 'out' }); } },
          step(dt) {
            for (const e of g.enemies) if (e.kind === 'cutstring' && !e.nimmed) { e.nimmed = 1; own(e, { attacks: [] }); }
            const foes = living(g).length, pull = kites().filter(e => e.atRope && hyp(e.x - N.x, e.y - N.y) < 1.5).length, under = hyp(T.x - N.x, T.y - N.y) < 2.2; let v = 0;
            // the way: slow while there is a fight, faster when nobody is left, a big step with each gust
            if (landed) { N.z = max(0, N.z - 1.6 * dt); landed += dt; if (landed > 1.6 && !g.result) { for (const e of g.enemies) if (!e.dead) g._leave(e); g.nextAt = null; g._clear(); } return; }
            if (lamp) { lampT += dt; const a = clamp((lampT - 0.8) / 2.5, 0, 1); N.y += (lerp(3.4, 0.7, a) - N.y) * min(1, dt * 1.5); N.z = max(0.05, N.z - 0.1 * dt); v = 0.25 * (lamp.x - 1.5 > N.x ? 1 : 0); if (lampT > 9 && !lamp.hurtBy) knockSlow(lamp, dt); } else { N.y += (3.4 + 0.25 * Math.sin(g.t * 0.7) - N.y) * min(1, dt * 1.2); v = foes ? 0.35 : 1.5; if (g.phase === 'walk' && g.wave === 0) v = 0; else if (!foes && N.x > T.x + 6) v = 0.4; }
            if (gust > 0) { gust -= dt; v += 3.2 * max(0, gust); } if (g.wave < 4 && foes) v *= N.x > G0[min(3, max(0, g.wave - 1))].x + 11 ? 0.2 : 1; N.x = min(GOAL, N.x + v * dt); N.v = v;
            // his height: each kite at the rope pulls him down, the team under him lifts him
            const boot = N.state === 'walks'; N.z = clamp(N.z + ((pull ? -0.34 * pull : 0.12) + (under ? 0.16 : 0)) * dt, 0, 1.9); N.pull = pull; N.under = under ? 1 : 0; if (N.z <= 0.01 && !boot) { put(N, 'walks'); boots++; if (boots === 1) g.say('boots'); g.ev({ k: 'pilot', how: 'boots', x: N.x, y: N.y }); } else if (boot && N.z > 0.6) { put(N, 'floats'); if (boots === 1) g.say('nim rises'); g.ev({ k: 'pilot', how: 'rises', x: N.x, y: N.y }); } else if (!boot) put(N, pull ? 'sinks' : 'floats');
            // the fight place goes with him. A group that has not begun waits where he is
            const cx = clamp(N.x + 1.5, 13, g.stage.len - 11); for (let i = g.wave; i < G0.length; i++) if (G0[i].enter) G0[i].x = cx; if (g.phase === 'fight' && g.place) { g.place.x += clamp(cx - g.place.x, -3 * dt, 3 * dt); g.ground.x0 = g.place.x - 10; g.ground.x1 = g.place.x + 10; if (T.x < g.ground.x0 + 1.6) { const d = g.ground.x0 + 1.6 - T.x; T.x += d; for (const h of g.heroes) if (h.x < g.ground.x0 + 0.6) h.x = g.ground.x0 + 0.6; } }
            else if (g.phase !== 'fight' && g.wave > 0 && !g.nextAt) { /* the team walks with him: the arrow shows where he is */ }
            if (g.phase === 'clear' && g.wave === 2) { still += dt; if (still < 5) { g._clearT = min(g._clearT, 0.5); } }      // the quiet place: five seconds without anybody
            if (N.x >= GOAL - 0.05 && !foes && g.wave >= g.waves) { landed = 0.01; put(N, 'lands'); g.say('nim lands'); g.ev({ k: 'pilot', how: 'lands', x: N.x, y: N.y }); }
            if (g.wave >= g.waves && g.phase === 'walk') g.nextAt = N.x < GOAL - 1 ? { x: min(N.x + 0.5, GOAL), y: 4.6, exact: true } : null;
          },
          hold() { if (g.wave < g.waves) return false; if (g.phase === 'fight') open(g, GOAL, 4.6); return true; },
          end: won => [won ? 1 : 0, nobodyFell(g), boots ? 0 : 1]
        };
        function lerp(a, b, k) { return a + (b - a) * k; }
        function knockSlow(e, dt) { e.hp -= e.hpMax * 0.12 * dt; if (e.hp <= 0) g._kill(e); }
      }, { small: 1, byStar: 1.45, byRed: 1.3 });
    }
  },
  /* =================================================================== 2-8 Up the Trunk: three lanes, a tree that bends, and eggshells */
  '2-8': {
    teach: ['lane'],
    attach: g => stage(g, S => {
      const T = g.team, GOAL = 84, Q = roller(g, S, 'eggshell', 'Eggshell', 1.7, 0.6); Q.atk(enemyAtk(g, 1.15)); S.soft = true; let run = false, shells = 0, side = 7, last = -1, up = 0, late = 0; quiet(g, S, { x: 46.5, what: 'branch', gift: { health: 0.15, points: 2 } });
      const lane = () => { let b = 0; LANES.forEach((y, i) => { if (abs(y - T.y) < abs(LANES[b] - T.y)) b = i; }); return b; };
      const roll = n => { const a = lane(), L = [a]; if (n > 1) { const o = [0, 1, 2].filter(i => i !== a); L.push(o[Math.floor(g.rnd() * 2)]); } shells++; for (const i of L) Q.go(i, shells === 1 ? 2.3 : 1.65); S.say('first shell'); };
      const W = S.W = wind(g, S, { first: 2.2, every: [5.4, 6.0], bow: 0.9, bow1: 1.3, sec: 0.5, v: 3.4, hold: false, dir: () => -1, when: () => g.phase !== 'fight' && !g.hold, bows: q => { g.say('call ' + min(5, q.n), { n: q.n }); }, over: q => { if (g.phase !== 'fight') roll(q.n > 1 ? 2 : 1); } });
      const R = { goal: null,
        step(dt) {
          Q.step(dt); R.goal = { kind: 'call', n: W.n, max: 4 }; if (g.phase === 'fight' && g.wave === 2) { side -= dt; if (side <= 0 && !g.reds.length) { side = 9; roll(1); g._warnT = max(g._warnT, 2); } }
          if (!run || g.result) return; late += dt; let n = 0; for (const h of g.heroes) if (!h.down && h.x > GOAL - 2.6) n++; if (T.x > GOAL - 0.9 && n || late > 45) { up = 1; S.say('nest'); for (const e of g.enemies) if (!e.dead) g._leave(e); g.nextAt = null; g._clear(); }
        },
        clear(i) { if (i === 0) { [['snagling', 43, 5.6], ['snagling', 50, 2.2]].slice(0, g.heroes.length < 3 ? 1 : 2).forEach(q => { const e = g._add(q[0], q[1], q[2], { hp: 0.6 }, false); e.rest = 1; e.road = 1; }); } },
        hold() { if (g.wave < g.waves) return false; if (run) return true; run = true; open(g, GOAL + 0.6, 3.8); g.party.charge = min(100, g.party.charge + 40); [['snagling', 74, 2.4], ['snagling', 79, 5.4]].slice(0, g.heroes.length < 3 ? 1 : 2).forEach(q => { const e = g._add(q[0], q[1], q[2], { hp: 0.6 }, false); e.rest = 1; }); g.ev({ k: 'run', on: true, x: GOAL }); return true; },
        end: won => [won ? 1 : 0, nobodyFell(g), up && W.n < 5 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.45, byRed: 1.3 })
  },
  /* =================================================================== 2-9 Mother Updraft: the bow into the wind */
  '2-9': {
    teach: ['bow', 'glow'],
    attach: g => stage(g, S => {
      const T = g.team, Q = roller(g, S, 'mast', 'Mast Roll', 1.5, 0), L = add(g, { kind: 'lamplight', x: 28, y: 4, r: 2.3, state: 'nest', flat: 1 }), nim = add(g, { kind: 'nim', x: 33.6, y: 0.4, state: 'hidden' }); let K = null, off = 0, blown = 0, stuck = 0, bread = 0, eaten = 0, gustT = 4, mastT = 9, lampT = 3, light = 0, tired = 0, tiredN = 0, feathers = 0, near = null;
      const down = sec => { stuck = sec; K.wind = null; K.star = null; K.stumble = sec; K.smallT = -1; g._move(K, 'stun'); g._warnT = max(g._warnT, sec + 0.6); g.ev({ k: 'stumble', enemy: K.id }); };
      const W = S.W = wind(g, S, { first: 1e9, every: null, bow: 1.35, bow1: 2.3, sec: 2.1, v: 5.2, dir: () => K && T.x > K.x ? 1 : -1, bows: () => { S.say('first great gust'); blown = 0; } });
      return {
        wake() { K = g.enemies.find(e => e.kind === 'mother_updraft'); near = comes(g, K, () => K.phase > 2 ? 1.7 : 0, 1.5); Q.atk(K ? K.atk * 0.36 : enemyAtk(g, 1.2)); },
        turned(e, a) { if (e === K && a.name === 'Boat Beak') { stuck = 2.6; K.stumble = 2.6; g._warnT = max(g._warnT, 3.2); g.ev({ k: 'stuck', enemy: K.id, x: K.x, y: K.y }); } },
        damage: (h, e, n) => e === K && K.stumble > 0 ? n * 1.12 : n,
        red(q, any) { if (q.e === K && q.a.name === 'Light as an Egg') { put(L, 'feet'); light = 0; lampT = 8.5; if (!K.dead) { tiredN++; g.say(tiredN === 1 ? 'tired' : 'tired ' + tiredN); g.ev({ k: 'tired', enemy: K.id }); K.z = 0; tired = 4.6; down(4.6); } } },
        walk(e, dt) {      // the small gulls bring her bread
          if (!e.bread || !K) return false; const dx = K.x - e.x, dy = K.y - 0.3 - e.y, d = hyp(dx, dy) || 1; e.face = dx > 0 ? 1 : -1; if (d < K.r + 0.6) { eaten++; const n = Math.round(K.hpMax * 0.03); K.hp = min(K.hpMax, K.hp + n); g.ev({ k: 'bread', x: K.x, y: K.y, n: eaten }); e.bread = 0; g._leave(e); return true; } g._go(e, K.x, K.y - 0.3, 2.5, dt, 0.1, false); g._move(e, 'walk'); return true;
        },
        step(dt) {
          Q.step(dt); if (!K) return; if (K.dead) { put(L, 'nest'); for (const h of g.heroes) h.z = 0; return; } if (stuck > 0) stuck -= dt; if (tired > 0) tired -= dt; const ph = K.phase; if (W.state === 'calm') near(dt);
          if (ph >= 2 && nim.state === 'hidden') put(nim, 'stands');
          // four soft feathers, not one
          for (const q of g.reds.slice()) if (q.e === K && q.a.name === 'Down Fall' && !q.done) { q.done = 1; longer(q, 2.1); q.r = 1.75; feathers++; const cx = q.x, cy = q.y, G = g.ground, s = [[3.9, g.rnd() * 2 - 1], [-3.9, g.rnd() * 2 - 1], [0.4, cy > 3.8 ? -3.6 : 3.6]]; for (const d of s) { const c = Object.assign({}, q, { id: g._id++, x: clamp(cx + d[0], G.x0 + 1, G.x1 - 1), y: clamp(cy + d[1], 0.8, 6.8), flee: q.flee.slice() }); g.reds.push(c); g.ev({ k: 'red', id: c.id }); } }
          // a wide lane is better than a narrow one: her Mast Roll is a mast on a whole lane
          for (const q of g.reds.slice()) if (q.e === K && q.a.name === 'Mast Roll' && !q.done) { q.done = 1; const i = g.reds.indexOf(q); g.reds.splice(i, 1); K.wind = null; g._move(K, 'hit'); K.mt = 0; K.rest = 0.8; masts(); }
          // the great wind
          if (ph >= 2 && !g.cut) { gustT -= dt; if (gustT <= 0 && W.state === 'calm' && !g.reds.length && !light && !(K.stumble > 0) && !K.star && !K.wind && !K.hop) { gustT = ph > 2 ? 15 : 11; W.start(T.x > K.x ? 1 : -1); K.attack = 'Great Gust'; K.last = 'Great Gust'; g._move(K, 'windup'); K.mt = 0; } }
          if (W.state !== 'calm') { K.rest = max(K.rest, 0.4); K.smallT = -1; K.small = max(K.small, 0.5); g._warnT = max(g._warnT, 1.4); if (W.state === 'blows') { if (K.move !== 'hit' && !(K.stumble > 0)) g._move(K, 'hit'); if (K.move === 'hit' && K.mt > 0.3) K.mt = 0.1; if (W.rim && !W.held && blown !== W.n) { blown = W.n; off++; S.say('blown off'); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.2); shaken(g, h, 0.6); g.ev({ k: 'edge', hero: h.i, x: T.x }); } W.t = 99; } } }
          // bread, once
          if (ph === 2 && !bread && K.hp / K.hpMax < 0.58) { bread = 1; g.say('bread'); for (let i = 0; i < (g.heroes.length < 3 ? 2 : 3); i++) { const e = g._enter('hookgull', T.x < K.x ? -1 : 1, { hp: 0.7, attack: 0.7 }, i * 1.7); e.bread = 1; e.final = 1; own(e, { attacks: [] }); } }
          if (ph === 2) { mastT -= dt; if (mastT <= 0 && W.state === 'calm' && !g.reds.length && !K.wind && !(K.stumble > 0)) { mastT = 13; masts(); K.attack = K.last = 'Mast Roll'; g._move(K, 'hit'); K.mt = 0; g._warnT = max(g._warnT, 2.6); } }
          // the last egg: she carries the lamp over the floor
          if (ph >= 3) {
            if (!K.flies) { K.flies = 1; own(K, { fly: 1.5 }); put(L, 'feet'); lampT = 3.5; } if (!(tired > 0) && !(K.stumble > 0) && !K.hop) K.z += clamp(1.5 + 0.12 * Math.sin(g.t * 2) - K.z, -4 * dt, 2 * dt); else if (tired > 0) K.z = max(0, K.z - 5 * dt);
            if (!light) { if (L.state === 'feet') { L.x += (K.x - L.x) * min(1, dt * 5); L.y += (K.y - L.y) * min(1, dt * 5); } lampT -= dt; if (lampT <= 0 && W.state === 'calm' && !g.reds.length && !(K.stumble > 0) && !K.star) { light = 1; put(L, 'wanders'); L.x = K.x + (T.x > K.x ? 1.5 : -1.5); L.y = K.y; g.ev({ k: 'light', state: 'wanders', x: L.x, y: L.y }); } }
            else if (light === 1) { const dx = T.x - L.x, dy = T.y - L.y, d = hyp(dx, dy) || 1; if (d > 0.2) { L.x += dx / d * 2.3 * dt; L.y += dy / d * 2.3 * dt; } g._warnT = max(g._warnT, 1.2); if (L.t > 3.6 && free(K)) { light = 2; put(L, 'stops'); const a = K.d.attacks.find(q => q.name === 'Light as an Egg'); g._warn(K, a, false); const q = g.reds[g.reds.length - 1]; q.x = L.x; q.y = L.y; q.r = 2.6; longer(q, 1.7); } else if (L.t > 9) { light = 0; lampT = 6; put(L, 'feet'); } }
            else if (light === 2 && !g.reds.some(q => q.e === K && q.a.name === 'Light as an Egg')) { light = 0; lampT = max(lampT, 5); put(L, 'feet'); }
          } else { L.x = K.x; L.y = K.y + 0.2; }
          for (const h of g.heroes) { const inside = light && !h.down && hyp(h.x - L.x, h.y - L.y) < L.r; h.z = clamp((h.z || 0) + (inside ? 1.6 : -4) * dt, 0, inside ? 0.7 : 9); if (h.z < 0) h.z = 0; if (inside) { h.fx.slow = max(h.fx.slow, 0.25); if (h.z > 0.4) { S.say('floats'); if (!h.floatT) { h.floatT = 1; g.ev({ k: 'floats', hero: h.i }); } } } else h.floatT = 0; }
        },
        end(won) { for (const h of g.heroes) h.z = 0; return [won ? 1 : 0, nobodyFell(g), off ? 0 : 1]; }
      };
      function masts() { const a = LANES.reduce((b, y, i) => abs(y - T.y) < abs(LANES[b] - T.y) ? i : b, 0), o = [0, 1, 2].filter(i => i !== a); Q.go(a, 2.0, 22); if (g.rnd() < 0.4) Q.go(o[Math.floor(g.rnd() * 2)], 2.2, 22); }
    }, { small: 0.95, byStar: 0.95, byRed: 0.95 })
  }
};
Object.assign(OLD, RULES); if (node) module.exports = OLD; root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
