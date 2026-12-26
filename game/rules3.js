/* Horizons: the small rules of the nine stages of chapter 3 (CH3.md). No drawing, no DOM. Same format as rules2.js, loaded after it: it adds '3-1' to '3-9' to HZRULES.
 * All stages share mobs(): the row of the kerblings, the roll of a rollick, the call of a spoonbell.
 * A rule here may also have tap(o) → true: it answers a finger itself (o = the order as the player gave it, not yet cut to the ground).
 * Things (g.things) that are new: drop {what,dur} (3-1), chair {ring,x} (3-2), cork, wchair (3-3), scale {k}, souppot {n} (3-4), knock {n,fam}, folk {fam}, goat, flood (3-5, water of the street), sling {side,n,k} (3-6),
 *   wheel {n,dir,cool}, channel {x0,x1,fx,dir} (3-7), refuge {n}, lstone {r} (3-8), gutter, wedge, lowhouse, rail, below (3-9), quiet {what}.
 * Events that are new: row {x,y,n}, roll {enemy,how:'starts'|'bump'}, crushed {enemy,x,y}, bell {how:'wrong'|'right',x,y}, drop {how:'opens'|'caught'|'broken'|'thrown'|'hits'|'lands',what,x,y}, chair {how:'heave'|'small'|'back'|'hit'|'top',x,y,n},
 *   cork {how:'out'|'kick'|'deep'|'back',x,y,n}, tilt {dir,how:'warn'|'jolt'|'level'}, soup {how:'spill'|'done',x,y,n}, door {how:'knock'|'open'|'shut',x,y}, folk {how:'follow'|'back'|'safe',x,y,n}, water {n,x}, goat {how,x,y},
 *   sling {how:'bends'|'shoots'|'hit'|'land',x,y,n}, loop {x,y}, wheel {x,y,n}, flood {dir}, washed {enemy|hero,x,y}, stone {how:'comes'|'rolls'|'passes'|'touch',x,y,n}, gutter {x,y}, wedge {how:'in'|'out',x,y,n}, house {how:'creaks'|'breaks',x,n}, rail {x}, quiet {what,x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules2.js') : root.HZRULES;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };

/* ===================================================================== small helpers (as in rules2.js) */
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
const once = g => { const seen = {}; return (n, x) => { if (seen[n]) return false; seen[n] = 1; g.say(n, x); return true; }; };
/* damage that comes from a thing and not from a hero */
const knock = (g, e, n) => { if (e.dead) return; n = max(1, Math.round(n)); e.hp -= n; g._since = 0; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: 0, enemy: e.id, big: true }); if (e.hp <= 0) g._kill(e); };
const bruise = (g, h, share) => { if (h.down) return; const n = min(h.hp - 1, Math.round(h.hpMax * share)); if (n < 1) return; h.hp -= n; g.stat.taken += n; g.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y }); };
const shaken = (g, h, sec) => { if (h.down) return; h.atkT = -1; h.hurtT = max(h.hurtT, sec); g._move(h, 'hurt'); h.mt = 0; };
/* the enemy forgets what it wanted to do, its red floor goes away */
const stop = (g, e) => { e.wind = null; e.star = null; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === e) g.reds.splice(i, 1); };
const dizzy = (g, e, sec) => { if (e.dead) return; stop(g, e); e.smallT = -1; e.hop = null; e.hopT = 0; e.roll = null; e.stumble = max(e.stumble || 0, sec); e.rest = 0; g._move(e, 'stun'); g.ev({ k: 'stumble', enemy: e.id }); };
const push = (e, x, y, sec) => { if (e.boss) return; e.shove = sec; e.sxv = x / sec; e.syv = y / sec; };
/* a list of a group, cut for a small party, as single names */
const names = (g, list) => { const l = []; for (const q of g._cut(list)) for (let i = 0; i < q[1]; i++) l.push(q[0]); return l; };
/* carries the whole team over the ground, without a step of its own */
const carry = (g, S, dx, dy) => { const T = g.team, x = T.x, y = T.y; T.x += dx; T.y += dy || 0; g.ground.keepTeam(T); const mx = T.x - x, my = T.y - y; for (const h of g.heroes) if (!h.down) { h.x += mx; h.y += my; h.home = true; h.homeT = 0; } S.moved = (S.moved || 0) + mx; return mx; };
/* how fast the team really walks at this moment */
function walker(g) { const T = g.team, W = { v: 0, x: 0, y: 0 }; let ox = T.x, oy = T.y; return { W, step(dt, moved) { const dx = T.x - ox - (moved || 0), dy = T.y - oy, d = hyp(dx, dy); ox = T.x; oy = T.y; W.v = dt > 0 && d < 1.5 ? d / dt : 0; if (d > 1e-4) { W.x = dx / d; W.y = dy / d; } W.go = W.v > 0.6 && T.mode !== 'hull'; W.d = W.go ? d : 0; } }; }

/* ===================================================================== kerblings, rollicks and spoonbells, the same in all stages of the chapter */
function mobs(g, S) {
  const T = g.team, M = { rows: [], chalk: 0, over: 0, wrong: 0 };
  const rowOf = e => { let r = M.rows.find(q => g.t - q.t < 3 && q.list.length < 6); if (!r) { r = { list: [], cross: null, t: g.t, wait: 0 }; M.rows.push(r); } r.list.push(e); e.row = r; };
  M.cross = r => { r.cross = null; let b = null, bd = 1e9; for (const e of r.list) if (!e.dead) { const d = hyp(e.x - T.x, e.y - T.y); if (d < bd) { bd = d; b = e; } } if (b && r.list.filter(e => !e.dead).length > 1) { r.cross = b; r.list.sort((a, c) => hyp(a.x - b.x, a.y - b.y) - hyp(c.x - b.x, c.y - b.y)); } };
  M.isCross = e => !!(e.row && e.row.cross === e);
  M.friends = (e, r) => g.enemies.filter(q => q !== e && !q.dead && q.awake && !q.d.thing && !q.boss && !q.enter && hyp(q.x - e.x, q.y - e.y) < r + q.r);
  /* it rolls: the picture of the red line comes true */
  M.roll = (e, q, v) => { e.roll = { x: Math.cos(q.dir) * v, y: Math.sin(q.dir) * v, t: 0, hit: {} }; g.ev({ k: 'roll', how: 'starts', enemy: e.id }); };
  M.rolling = (e, dt) => {
    const r = e.roll, G = g.ground, D = r.x > 0 ? 1 : -1; r.t += dt; e.rest = max(e.rest, 0.4); e.hopT = 0; e.x += r.x * dt; e.y = clamp(e.y + r.y * dt, 0.9, 6.8); e.face = D; e.spin = (e.spin || 0) + r.x * dt;
    for (const q of g.enemies) if (q !== e && !q.dead && q.awake && !q.d.thing && !q.enter && !r.hit[q.id] && hyp(q.x - e.x, q.y - e.y) < q.r + e.r + 0.15 && (!q.boss || e.boss)) { r.hit[q.id] = 1; if (q.boss) continue; M.over++; S.say('own friends'); g.ev({ k: 'crushed', enemy: q.id, x: q.x, y: q.y }); knock(g, q, q.hpMax * 0.4); if (!q.dead) { dizzy(g, q, 1.2); push(q, D * 0.8, q.y > e.y ? 0.8 : -0.8, 0.2); } }
    if (D > 0 ? e.x >= G.x1 - e.r - 0.15 : e.x <= G.x0 + e.r + 0.15) { e.x = clamp(e.x, G.x0 + e.r + 0.1, G.x1 - e.r - 0.1); e.roll = null; g.ev({ k: 'roll', how: 'bump', enemy: e.id, x: e.x, y: e.y }); if (!e.boss) dizzy(g, e, 2.4); return true; } if (r.t > 2.6) e.roll = null; return false;
  };
  const fast = (e, sec) => { if (e.fast > 0) { e.fast = sec; return; } e.fast = sec; e.fast0 = [e.d.speed, e.atk]; own(e, { speed: e.d.speed * 1.5 }); e.atk *= 1.2; };
  M.step = dt => {
    for (const q of g.reds) if (!q.long && q.e.kind === 'rollick' && q.a.name === 'Big Roll') { q.long = 1; const c = Math.cos(q.dir), X = c > 0 ? g.ground.x1 : g.ground.x0; if (abs(c) > 0.3) { q.len = clamp(abs(X - q.x) / abs(c) - 0.2, q.len, 14); q.r = q.len; } }
    for (const e of g.enemies) {
      if (e.dead) continue;
      if (e.fast > 0) { e.fast -= dt; if (e.fast <= 0 && e.fast0) { own(e, { speed: e.fast0[0] }); e.atk = e.fast0[1]; e.fast = 0; } }
      if (e.kind === 'kerbling' && !e.row && e.awake) rowOf(e);
      if (e.kind === 'spoonbell') { if (e.star && e.wind && e.wind.a.name === 'Supper Call') e.rings = 1; else if (e.rings) { e.rings = 0; if (e.wrong) e.wrong = 0; else if (!(e.stumble > 0) && !(e.fx.stun > 0) && e.move === 'hit') { let n = 0; for (const q of M.friends(e, 8)) { fast(q, 5); n++; } if (n) { S.say('supper'); g.ev({ k: 'bell', how: 'right', x: e.x, y: e.y }); } } } }
    }
    for (let i = M.rows.length - 1; i >= 0; i--) {
      const r = M.rows[i], up = r.list.filter(e => !e.dead); if (!up.length) { M.rows.splice(i, 1); continue; } if (r.wait > 0) { r.wait -= dt; if (r.wait <= 0) M.cross(r); continue; }
      if (!r.cross) { if (up.length > 1 && up.every(e => !e.enter || true) && g.t - r.t > 0.05) M.cross(r); continue; }
      if (r.cross.dead) {      // the first one is gone: all the others run into each other
        const n = up.length; if (n) { M.chalk++; for (const e of up) dizzy(g, e, 2.4); g._warnT = max(g._warnT, 1.6); S.say('chalk'); g.ev({ k: 'row', x: r.cross.x, y: r.cross.y, n }); } r.cross = null; r.wait = 5;
      }
    }
  };
  M.walk = (e, dt, gap) => {
    if (e.roll) { M.rolling(e, dt); if (e.roll) g._move(e, 'walk'); return true; }
    const r = e.row; if (!r || !r.cross || r.cross === e || r.cross.dead || gap < 2.4) return false; const L = r.list, i = L.indexOf(e); let p = null; for (let k = i - 1; k >= 0; k--) if (!L[k].dead) { p = L[k]; break; } if (!p) p = r.cross;
    const dx = T.x - p.x, dy = T.y - p.y, d = hyp(dx, dy) || 1, x = p.x - dx / d * 0.95, y = clamp(p.y - dy / d * 0.95, 0.6, 7); g._go(e, x, y, e.d.speed * (e.fx.slow > 0 ? 0.6 : 1.25), dt, 0.1, false); e.ang = null; if (e.hurtT <= 0) g._move(e, 'walk'); if (abs(dx) > 0.3) e.face = dx > 0 ? 1 : -1; return true;
  };
  M.damage = (h, e, n) => M.isCross(e) ? n * 1.3 : n;
  M.red = q => { if (q.e.kind === 'rollick' && q.a.name === 'Big Roll' && !q.e.dead) M.roll(q.e, q, 11); };
  M.turned = (e, a) => { if (a.name !== 'Supper Call') return; e.wrong = 1; M.wrong++; const L = M.friends(e, 7); for (const q of L) dizzy(g, q, 2.2); g._warnT = max(g._warnT, 2.4); S.say('wrong note'); g.ev({ k: 'bell', how: 'wrong', x: e.x, y: e.y, n: L.length }); };
  return M;
}

/* puts the parts together. make(S) gives the own hooks of the stage. S = { say, walk, M, moved } */
function stage(g, make, force) {
  const S = { say: once(g), moved: 0 }, w = walker(g); S.walk = w.W; const M = S.M = mobs(g, S), R = make(S), own1 = Object.assign({}, R);
  const old = dt => { for (let i = g.things.length - 1; i >= 0; i--) { const t = g.things[i]; t.t += dt; if (t.gone && t.t > 1) g.things.splice(i, 1); } };
  if (own1.tap) { const o0 = g.order; g.order = o => { if (o && !g.result && !g.cut && own1.tap(o)) { g.stat.orders++; g.ev({ k: 'order', type: 'go', x: o.x === undefined ? g.team.x : o.x, y: o.y === undefined ? g.team.y : o.y }); return { ok: true }; } return o0.call(g, o); }; }
  R.step = dt => { old(dt); w.step(dt, S.moved); S.moved = 0; M.step(dt); if (S.Q) S.Q.step(dt); if (own1.step && !g.result) own1.step(dt); };
  R.wait = dt => { old(dt); if (own1.wait) own1.wait(dt); };
  R.walk = (e, dt, gap) => !!(own1.walk && own1.walk(e, dt, gap)) || M.walk(e, dt, gap);
  R.damage = (h, e, n, src, crit) => { n = M.damage(h, e, n, src); return own1.damage ? own1.damage(h, e, n, src, crit) : n; };
  R.red = (q, any) => { M.red(q); if (own1.red) own1.red(q, any); };
  R.turned = (e, a) => { M.turned(e, a); if (own1.turned) own1.turned(e, a); };
  if (force) R.hurt = (h, e, n, how) => { if (own1.hurt) n = own1.hurt(h, e, n, how); const f = force[how]; return f !== undefined ? max(1, Math.round(n * f)) : n; };
  return R;
}
/* a quiet place: nobody fights there. A small gift for a team that walks to it */
function quiet(g, S, o) {
  const t = add(g, Object.assign({ kind: 'quiet', y: 1.6, state: 'waits', tap: 1 }, o)), T = g.team;
  S.Q = { t, step() {
    if (t.state !== 'waits' || g.phase === 'fight' && !o.always || hyp(T.x - t.x, T.y - t.y) > 1.7 || living(g).some(e => hyp(e.x - T.x, e.y - T.y) < 9)) { if (t.state === 'waits') t.tap = g.phase === 'fight' && !o.always ? 0 : 1; return; }
    put(t, 'used'); t.tap = 0; const G = o.gift || {}; for (const h of g.heroes) if (!h.down) { if (G.health) g._heal(h, G.health * h.hpMax, h); if (G.ult) g._gain(h, G.ult); } if (G.points) g._points(G.points); if (G.rope) g.party.charge = min(100, g.party.charge + G.rope);
    g.ev({ k: 'quiet', what: t.what, x: t.x, y: t.y }); g.say('quiet', { what: t.what });
  } }; return t;
}
/* between two groups: the next one waits until the rule wants it */
const later = g => { if (g.phase === 'walk') g.phase = 'clear'; g._clearT = min(g._clearT, 0.5); g.ground.x0 = 0; g.ground.x1 = g.stage.len; };
const near = (o, x, y, rx, ry) => (o.type === 'go' || o.type === 'hull') && abs(o.x - x) < rx && abs(o.y - y) < (ry || rx);

const RULES = {
  /* =================================================================== 3-1 Everything Rolls: catch it, then throw it */
  '3-1': {
    teach: ['catch', 'throw'],
    attach: g => stage(g, S => {
      const T = g.team, WHAT = ['onions', 'pan', 'cheese', 'stool']; let wait = 2.6, D = null, n = 0, bath = 0, bathT = 0, bathHit = 0, cat = null, aim = 0; quiet(g, S, { x: 29.5, what: 'loaf', gift: { health: 0.18 } });
      const drop = (what, x, y, dur) => { D = add(g, { kind: 'drop', what, x, y, z: 6, r: what === 'bath' ? 1.7 : what === 'cat' ? 1.8 : 1.35, state: 'opens', dur, n: ++n, tap: 1 }); g.ev({ k: 'drop', how: 'opens', what, x, y }); if (what === 'bath') g.say('bath'); else if (what !== 'cat') S.say('first fall'); };
      const spot = d0 => { const G = g.ground; let b = null, bv = -1e9; for (let i = 0; i < 14; i++) { const a = g.rnd() * 6.28, d = d0 + g.rnd() * 1.6, x = clamp(T.x + Math.cos(a) * d, G.x0 + 2, G.x1 - 2), y = clamp(T.y + Math.sin(a) * d * 0.9, 1.7, 5.9); let v = g.rnd() - abs(hyp(x - T.x, y - T.y) - d0 - 0.5); for (const e of living(g)) if (hyp(e.x - x, e.y - y) < 1.8) v -= 0.7; if (v > bv) { bv = v; b = [x, y]; } } return b; };
      const inRing = () => hyp(T.x - D.x, T.y - D.y) < D.r || g.heroes.filter(h => !h.down && hyp(h.x - D.x, h.y - D.y) < D.r * 0.8).length > 1;
      const caught = () => { put(D, 'held'); D.tap = 0; aim = 0; S.say(D.what === 'cat' ? 'cat' : 'caught'); g.ev({ k: 'drop', how: 'caught', what: D.what, x: D.x, y: D.y }); if (D.what === 'cat') { cat = D; D = null; for (const h of g.heroes) if (!h.down) g._gain(h, 15); } };
      const best = () => { let b = null, bv = -1e9; for (const e of living(g)) { if (e.enter) continue; const d = hyp(e.x - T.x, e.y - T.y); if (d > 11) continue; let v = -d * 0.15; for (const q of living(g)) if (q !== e && (D.what === 'bath' ? abs(q.y - e.y) < 1.6 && (q.x - T.x) * (e.x - T.x) > 0 : hyp(q.x - e.x, q.y - e.y) < 2)) v += 1; if (v > bv) { bv = v; b = e; } } return b; };
      const throwAt = e => { D.e = e.id; D.fx = T.x; D.fy = T.y; D.tx = e.x; D.ty = e.y; D.dir = e.x > T.x ? 1 : -1; put(D, D.what === 'bath' ? 'slides' : 'flies'); D.hit = {}; g.ev({ k: 'drop', how: 'thrown', what: D.what, x: T.x, y: T.y }); if (D.what === 'bath') { D.x = T.x + D.dir * 1.2; D.y = T.y; g.say('bath thrown'); } wait = g.range([5.0, 6.2]); };
      return {
        tap(o) { if (o.type === 'focus' && D && D.state === 'held') { const e = g._enemy(o.id); if (e && !e.enter) aim = e.id; } return false; },
        more(i) { if (i === 2) bathT = 2.6; },
        step(dt) {
          if (cat) { cat.x = T.x - 0.4; cat.y = T.y; cat.z = 2.2; }
          if (!cat && g.wave === 2 && g.phase !== 'fight' && T.x > 40 && (S.walk.go && S.walk.x > 0.6 || T.x > 52) && !D && !S.noCat) { S.noCat = 1; drop('cat', clamp(T.x + (S.walk.go ? S.walk.v * S.walk.x * 2.5 : 2.5), 42, 59), clamp(T.y, 2, 5.6), 2.6); }
          if (!D) { if (g.phase !== 'fight' || g._groupT < 1.2) return; if (bathT > 0) { bathT -= dt; if (bathT <= 0 && !bath) { bath = 1; const p = spot(2.6); drop('bath', p[0], p[1], 3.4); } return; } if (!living(g).some(e => !e.enter)) return; wait -= dt; if (wait <= 0 && !g.reds.length) { const p = spot(n ? 2.4 : 2.0), L = WHAT; drop(L[n % L.length], p[0], p[1], n ? 2.5 : 3.6); } return; }
          D.left = max(0, 1 - D.t / D.dur);
          if (D.state === 'opens') { D.z = D.t > D.dur - 0.5 ? 5.4 * (D.dur - D.t) / 0.5 : 5.4; if (D.t >= D.dur) { D.z = 0; if (inRing()) { caught(); return; }
            if (D.what === 'bath') { put(D, 'lies'); g.ev({ k: 'drop', how: 'broken', what: D.what, x: D.x, y: D.y }); return; } if (D.what === 'cat') { put(D, 'lands'); g.say('cat lands'); g.ev({ k: 'drop', how: 'lands', what: 'cat', x: D.x, y: D.y }); D.tap = 0; cat = null; D.gone = true; D.t = -2; D = null; return; }
            put(D, 'broken'); D.tap = 0; S.say('missed'); g.ev({ k: 'drop', how: 'broken', what: D.what, x: D.x, y: D.y }); for (const e of living(g)) if (!e.enter && hyp(e.x - D.x, e.y - D.y) < 1.4) { knock(g, e, e.hpMax * 0.35); dizzy(g, e, 1); } D.gone = true; D.t = 0; D = null; wait = g.range([4.6, 5.8]); } }
          else if (D.state === 'lies') { if (hyp(T.x - D.x, T.y - D.y) < 1.7 && !S.walk.go) caught(); }
          else if (D.state === 'held') { D.x = T.x; D.y = T.y; D.z = 2.4; const a = aim && g._enemy(aim); if (a) throwAt(a); else if (g.phase === 'fight' && D.t > (n < 3 ? 4.5 : 3)) { const e = best(); if (e) throwAt(e); } }
          else if (D.state === 'flies') { const k = min(1, D.t / 0.4), e = g._enemy(D.e); if (e) { D.tx = e.x; D.ty = e.y; } D.x = D.fx + (D.tx - D.fx) * k; D.y = D.fy + (D.ty - D.fy) * k; D.z = 2.4 * (1 - k) + Math.sin(k * PI) * 1.4; if (k >= 1) { for (const q of living(g)) { const d = hyp(q.x - D.tx, q.y - D.ty); if (q === e || d < 2.1) { knock(g, q, q.hpMax * (q === e ? 0.65 : 0.35)); dizzy(g, q, q === e ? 1.8 : 1.3); } } S.say('thrown'); g.ev({ k: 'drop', how: 'hits', what: D.what, x: D.x, y: D.y }); put(D, 'broken'); D.gone = true; D = null; } }
          else if (D.state === 'slides') { D.x += D.dir * 12 * dt; D.y += clamp(D.ty - D.y, -3 * dt, 3 * dt); D.z = 0; for (const q of living(g)) if (!D.hit[q.id] && !q.enter && abs(q.x - D.x) < 1.4 && abs(q.y - D.y) < 1.7) { D.hit[q.id] = 1; bathHit++; g.ev({ k: 'crushed', enemy: q.id, x: q.x, y: q.y }); knock(g, q, q.hpMax * 0.8); if (!q.dead) { dizzy(g, q, 2); push(q, D.dir * 1.2, 0, 0.2); } } if (D.x < g.ground.x0 - 1 || D.x > g.ground.x1 + 1 || D.t > 2.4) { g.ev({ k: 'drop', how: 'hits', what: 'bath', x: D.x, y: D.y, n: bathHit }); D.gone = true; D.t = 0; D = null; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), bathHit >= (g.heroes.length < 3 ? 2 : 3) ? 1 : 0]
      };
    }, { small: 1, byStar: 1.4, byRed: 1.3 })
  },
  /* =================================================================== 3-2 The Chair Stays: tap when the ring is closed */
  '3-2': {
    teach: ['heave'],
    attach: g => stage(g, S => {
      const T = g.team, TOP = 66, P = 1.4, G0 = g.stage.groups, C = add(g, { kind: 'chair', x: 9.5, y: 3.8, state: 'stands', who: 'DORCAS', tap: 1, ring: 1, tea: 1, r: 1.1 }); let best = C.x, beat = 0, mv = null, combo = 0, good = 0, tries = 0, idle = 0, spills = 0, far = 0, top = 0, last = false; quiet(g, S, { x: 31, what: 'faces', gift: { points: 3, health: 0.1 } });
      const foes = () => g.enemies.some(e => !e.dead && e.awake), behind = () => T.x > C.x - 4.4 && T.x < C.x + 0.4 && abs(T.y - C.y) < 2.4, gate = () => g.wave < g.waves ? G0[g.wave].x + (g.wave ? 0 : -1.5) : TOP;
      const spill = why => { C.tea = 0; spills++; S.say('tea'); g.ev({ k: 'chair', how: why, x: C.x, y: C.y }); };
      const heave = () => {
        if (mv || top) return; tries++; const err = min(beat, abs(P - beat)), ok = err <= (tries < 5 ? 0.3 : 0.22), near1 = gate() - C.x; if (near1 < 0.1) return; combo = ok ? combo + 1 : 0; if (ok) good++; mv = { t: 0, dur: ok ? 0.42 : 0.3, by: min(near1, ok ? combo > 2 ? 3.8 : 2.7 : 0.6), done: 0 }; C.ok = ok ? 1 : 0; C.n = combo; idle = 0; beat = 0; put(C, 'jumps'); T.focus = null; g._way.length = 0;
        for (const h of g.heroes) if (!h.down) { h.home = true; h.homeT = 0; } if (ok) S.say('heave'); if (combo === 3) S.say('three heaves'); g.ev({ k: 'chair', how: ok ? 'heave' : 'small', x: C.x, y: C.y, n: combo });
      };
      return {
        tap(o) { if (top || g.phase === 'fight' && foes()) return false; if (o.type === 'next' && behind() || near(o, C.x, C.y, 1.9, 2.3)) { if (behind()) heave(); else g._walk(C.x - 2.3, C.y, 'go'); return true; } return false; },
        step(dt) {
          const F = foes(); beat += dt; if (beat >= P) beat -= P; C.ring = F || top || mv ? 0 : 1 - beat / P; C.on = behind() ? 1 : 0; C.tap = F || top ? 0 : 1; C.calm = F ? 0 : 1;
          if (mv) { const k0 = min(1, mv.t / mv.dur); mv.t += dt; const k = min(1, mv.t / mv.dur), e = q => 1 - (1 - q) * (1 - q), d = (e(k) - e(k0)) * mv.by; C.x += d; const want = C.x - 2.2 - T.x; carry(g, S, clamp(want, -0.5, 1) * 0.5 + d * 0.5, (C.y - T.y) * min(1, dt * 6)); T.dir = 0; for (const h of g.heroes) if (!h.down && h.hurtT <= 0) g._move(h, 'run'); if (k >= 1) { mv = null; put(C, 'stands'); C.ring = 1 - beat / P; } best = max(best, C.x); }
          else if (F) {      // who goes too far away lets it roll
            const d = hyp(T.x - C.x, T.y - C.y); far = d > 4.6 ? far + dt : 0; const base = max(best - 6, g.ground.x0 + 1.6); if (far > 1.2 && C.x > base) { if (C.state !== 'rolls') { put(C, 'rolls'); S.say('rolls back'); } C.x = max(base, C.x - 0.6 * dt); if (C.x <= base + 1e-6 && best - base > 5.5) { best = C.x; spill('back'); put(C, 'stands'); far = 0; } } else if (C.state === 'rolls') put(C, 'stands');
            for (const e of g.enemies) if (e.roll && !e.dead && !e.roll.chair && hyp(e.x - C.x, (e.y - C.y) * 0.9) < 1.7) { e.roll.chair = 1; C.x = max(g.ground.x0 + 1.6, C.x - 1.5); spill('hit'); dizzy(g, e, 2.4); }
          } else if (!top && behind()) { idle += dt; if (idle > 7 && C.x < gate()) { const d = min(gate() - C.x, 0.7 * dt); C.x += d; carry(g, S, d, 0); best = max(best, C.x); } } if (C.x > 38) S.say('halfway');
          if (!F && g.phase === 'clear' && g.wave < g.waves && (C.x < gate() - 0.2 || mv)) later(g); else if (!F && g.phase === 'walk' && g.wave > 0 && g.wave < g.waves) { g.phase = 'clear'; }
          if (!F && !top && g.phase !== 'fight') g.nextAt = behind() ? null : { x: C.x - 2.3, y: C.y, exact: true }; if (g.phase === 'walk' && g.wave === 0) S.say('chair start');
          if (last && C.x >= TOP - 0.1 && !top) { top = 0.01; put(C, 'stands'); g.say('chair top'); g.ev({ k: 'chair', how: 'top', x: C.x, y: C.y }); } if (top) { top += dt; if (top > 1.5) { g.nextAt = null; g._clear(); } }
        },
        hold() { if (g.wave < g.waves) return false; if (!last) { last = true; open(g, C.x - 2.3, C.y); } return true; },
        end: won => [won ? 1 : 0, nobodyFell(g), spills ? 0 : 1]
      };
    }, { small: 1, byStar: 1.4, byRed: 1.35 })
  },
  /* =================================================================== 3-3 Forty Years in the Cellar: kick the cork */
  '3-3': {
    teach: ['cork', 'kick'],
    attach: g => stage(g, S => {
      const T = g.team; let K = null, C = null, corkT = 4.5, shot = 0, turned = 0, deep = 0, held = 0, wait = 0, cool = 0, kicks = 0, all = null, foams = [], outs = 0, lean = 0; const chairs = []; quiet(g, S, { x: 28, what: 'glasses', gift: { ult: 20 } });
      const shut = on => { K.shut = on ? 1 : 0; own(K, on ? { attacks: all, speed: K.phase > 1 ? 2.1 : 1.7 } : { attacks: all.filter(a => a.name !== 'First Dance'), speed: K.phase > 1 ? 1.75 : 1.35 }); };
      const out = () => { outs++; turned = shot = 0; const G = g.ground, d = T.x > K.x ? 1 : -1, tx = clamp(T.x + d * 2.4, G.x0 + 2.4, G.x1 - 2.4), ty = clamp(T.y + (T.y > 3.8 ? -1.6 : 1.6), 1.6, 6); C.fx = K.x; C.fy = K.y; C.tx = abs(tx - K.x) < 3.2 ? clamp(K.x + d * 4.6, G.x0 + 2.4, G.x1 - 2.4) : tx; C.ty = ty; put(C, 'flies'); shut(false); wait = outs < 2 ? 3 : 1.7; S.say('cork out'); g.ev({ k: 'cork', how: 'out', x: K.x, y: K.y }); };
      const plug = () => { const by = C.state === 'kicked' ? 'kick' : 'star'; deep++; put(C, 'deep'); C.tap = 0; held = 5; K.shut = 0; stop(g, K); K.roll = null; K.hop = null; K.hopT = 0; K.stumble = 5; K.rest = 0; g._move(K, 'stun'); g._warnT = max(g._warnT, 5.5); if (deep < 4) g.say('too deep ' + deep); g.ev({ k: 'cork', how: 'deep', by, x: K.x, y: K.y, n: deep }); g.ev({ k: 'dizzy', enemy: K.id, n: deep }); g.ev({ k: 'stumble', enemy: K.id }); };
      const kick = () => { const x = S.walk.x, y = S.walk.y, a = Math.atan2(y, x), to = Math.atan2(K.y - C.y, K.x - C.x), hit = abs(wrap(a - to)) < 0.85, A = hit ? to : a; kicks++; cool = 0.45; C.vx = Math.cos(A) * 12; C.vy = Math.sin(A) * 12; C.aim = hit ? 1 : 0; put(C, 'kicked'); S.say('cork kicked'); g.ev({ k: 'cork', how: 'kick', x: C.x, y: C.y, dir: A }); };
      return {
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'wedding_cask'); if (!K) return; all = K.d.attacks; K.shut = 1; C = add(g, { kind: 'cork', x: K.x, y: K.y, state: 'in', r: 0.5 }); for (let k = 0; k < 7; k++) chairs.push(add(g, { kind: 'wchair', x: q.x - 9 + k * 3, y: k % 2 ? 0.55 : 0.75, n: k, state: 'stands', x0: q.x - 9 + k * 3 })); },
        turned(e, a) { if (e === K && a.name === 'Cork Shot') turned = 1; },
        red(q) { if (q.e !== K || !K || K.dead) return; if (q.a.name === 'First Dance') { S.M.roll(K, q, 10); } if (q.a.name === 'Foam' && K.phase > 1) foams.push(add(g, { kind: 'foam', x: q.x, y: q.y, r: 2.2, state: 'lies', flat: 1, n: foams.length })); },
        damage: (h, e, n) => e !== K ? n : held > 0 ? n * 1.2 : K.shut ? n * 0.62 : n * 1.1,
        walk(e, dt) {
          if (e !== K) return false; if (e.roll) return S.M.rolling(e, dt), g._move(e, 'walk'), true; if (K.shut || !C) return false; if (C.state === 'kicked' || C.state === 'flies' || wait > 0) { g._move(e, 'idle'); return true; }      // it looks for its cork
          const dx = C.x - e.x, dy = C.y - e.y, d = hyp(dx, dy) || 1, v = (K.phase > 1 ? 1.7 : 1.35) * (e.fx.slow > 0 ? 0.75 : 1); e.x += dx / d * v * dt; e.y = clamp(e.y + dy / d * v * dt, 1.2, 6.4); e.face = dx > 0 ? 1 : -1; g._move(e, 'walk'); return true;
        },
        step(dt) {
          if (cool > 0) cool -= dt; if (!K) return; if (K.dead) { if (C) C.gone = true; return; } if (wait > 0) wait -= dt;
          if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; if (K.shut) shut(true); g.ev({ k: 'phase', enemy: K.id, n: 2 }); S.say('foam'); }
          for (let i = foams.length - 1; i >= 0; i--) { const f = foams[i]; if (f.t > 11) { f.gone = true; f.t = 0; foams.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - f.x, h.y - f.y) < f.r) h.fx.slow = max(h.fx.slow, 0.3); }
          /* the floor leans to where the cask stands: chairs and cork slide there */
          const L = clamp((K.x - (g.place ? g.place.x : 43)) / 7, -1, 1); lean += (L - lean) * min(1, dt * 1.5); S.lean = lean; for (const c of chairs) c.x += clamp(c.x0 + lean * 3.4 - c.x, -4 * dt, 4 * dt);
          if (held > 0) { held -= dt; K.stumble = max(K.stumble, 0.05); C.x = K.x; C.y = K.y; if (held <= 0) { K.stumble = 0; g._move(K, 'idle'); put(C, 'in'); shut(true); corkT = 6; } return; }
          if (C.state === 'in') { C.x = K.x; C.y = K.y; corkT -= dt; if (shot) { if (!K.star && !K.wind) { if (turned && outs) { outs++; turned = shot = 0; S.say('cork out'); plug(); } else out(); } return; }
            if (corkT <= 0 && !K.roll && free(K) && !g.reds.length && !K.star) { warn(g, K, 'Cork Shot', true); if (K.star) { shot = 1; corkT = 9; K.star.dur = K.wind.dur = outs ? 1.4 : 2.0; } } else if (corkT < 1) g._warnT = max(g._warnT, 0.5); return; }
          if (C.state === 'flies') { const k = min(1, C.t / 0.45); C.x = C.fx + (C.tx - C.fx) * k; C.y = C.fy + (C.ty - C.fy) * k; C.z = Math.sin(k * PI) * 1.8; if (k >= 1) { C.z = 0; put(C, 'lies'); C.tap = 1; } return; }
          K.hopT = 0; const G = g.ground, dk = hyp(K.x - C.x, K.y - C.y);
          if (C.state === 'kicked') { const f = Math.exp(-1.0 * dt); C.x += C.vx * dt; C.y += C.vy * dt; C.vx *= f; C.vy *= f; if (C.x < G.x0 + 0.6 || C.x > G.x1 - 0.6) { C.vx *= -0.8; C.x = clamp(C.x, G.x0 + 0.6, G.x1 - 0.6); } if (C.y < 0.7 || C.y > 6.9) { C.vy *= -0.8; C.y = clamp(C.y, 0.7, 6.9); } if (dk < K.r + 0.55) { plug(); return; } if (hyp(C.vx, C.vy) < 2.2 || C.t > 2) { put(C, 'lies'); C.tap = 1; } return; }
          if (C.state === 'lies') {
            if (dk > K.r + 1) C.x = clamp(C.x + (K.x > C.x ? 0.22 : -0.22) * dt, G.x0 + 0.8, G.x1 - 0.8); let touch = hyp(T.x - C.x, T.y - C.y) < 1.15; for (const h of g.heroes) if (!h.down && hyp(h.x - C.x, h.y - C.y) < 0.75) touch = true; if (touch && S.walk.go && cool <= 0) { kick(); return; }
            if (dk < K.r + 0.35) { put(C, 'in'); C.tap = 0; shut(true); corkT = 3.8; S.say('cork back'); g.ev({ k: 'cork', how: 'back', x: K.x, y: K.y }); }
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), deep >= 2 ? 1 : 0]
      };
    }, { small: 0.9, byStar: 1.05, byRed: 1.15 })
  },
  /* =================================================================== 3-4 Soup for the Low Side: the team is the weight on a scale */
  '3-4': {
    teach: ['weight'],
    attach: g => stage(g, S => {
      const T = g.team, X = g.stage.groups[0].x, HALF = 9.6, MASS = { snagling: 0.5, kerbling: 0.28, spoonbell: 0.45, rollick: 1.6 }, FULL = 30, A = add(g, { kind: 'scale', x: X, y: 3.8, flat: 1, state: 'level', k: 0, x0: X - 12, x1: X + 12 }), P = add(g, { kind: 'souppot', x: X, y: 2.6, state: 'stands', n: 10, max: 10, v: 0, r: 0.9 }); let fed = 0, part = 0, packs = 0, wait = 0, joltT = 9, jolt = null, spilled = 0, was = 0, done = 0; quiet(g, S, { x: 7, what: 'bowls', gift: { health: 0.12, rope: 25 } });
      const PACK = [[['spoonbell', 1], ['snagling', 2], ['kerbling', 2]], [['kerbling', 5]], [['rollick', 1], ['snagling', 2]], [['kerbling', 3], ['snagling', 2]], [['rollick', 1], ['spoonbell', 1]]];
      const R = { goal: null,
        step(dt) {
          const in1 = g.phase === 'fight'; let W = in1 || T.x > X - 12 ? 2.4 * (T.x - X) : 0; for (const e of living(g)) W += (MASS[e.kind] || 0.4) * (clamp(e.x, X - 12, X + 12) - X); let want = clamp(W / 19, -1, 1);
          if (in1 && !done) { joltT -= dt; if (!jolt && joltT <= 0) { jolt = { t: 0, dir: abs(P.x - X) > 4 ? (P.x > X ? -1 : 1) : g.rnd() < 0.5 ? -1 : 1 }; g.ev({ k: 'tilt', how: 'warn', dir: jolt.dir }); } if (jolt) { jolt.t += dt; A.warn = jolt.t < 1 ? jolt.dir : 0; if (jolt.t > 1) { if (!jolt.on) { jolt.on = 1; g.ev({ k: 'tilt', how: 'jolt', dir: jolt.dir }); } want = clamp(want * 0.4 + jolt.dir * 0.9, -1, 1); } if (jolt.t > 2.7) { jolt = null; A.warn = 0; joltT = g.range([9, 12]); } } }
          A.k += clamp(want - A.k, -1.5 * dt, 1.5 * dt); P.k = A.k; if (!in1 && !done) { P.x = X; P.v = 0; return; } if (done) { done += dt; P.v *= 0.9; if (done > 1.6 && !g.result) { for (const e of g.enemies) if (!e.dead) g._leave(e); g.nextAt = null; R.free = 1; } return; }
          P.v += (1.75 * A.k - 0.85 * P.v) * dt; if (abs(A.k) < 0.12) P.v *= Math.exp(-1.6 * dt); P.x += P.v * dt; const off = P.x - X; if (abs(off) > 3) { S.say('room tips'); was = was || 1; } if (was && abs(off) < 1.6) { if (was < 2) g.ev({ k: 'tilt', how: 'level', dir: 0 }); was = 2; S.say('level'); }
          if (abs(off) > HALF) { P.x = X + Math.sign(off) * (HALF - 0.05); P.v = -Math.sign(off) * 2.4; P.n = max(0, P.n - 1); spilled++; fed = max(0, fed - 1); put(P, 'spills'); g.ev({ k: 'soup', how: 'spill', x: P.x, y: P.y, n: P.n }); S.say('spilled'); } else if (P.state === 'spills' && P.t > 0.8) put(P, abs(P.v) > 0.4 ? 'rolls' : 'stands'); else if (P.state !== 'spills') P.state = abs(P.v) > 0.4 ? 'rolls' : 'stands';
          const n = living(g).length; part += dt / (n ? 2.4 : 1.1); if (part >= 1) { part -= 1; fed = min(FULL, fed + 1); g.ev({ k: 'soup', how: 'fed', x: P.x, y: P.y, n: fed }); } A.fed = fed; R.goal = { kind: 'fed', n: fed, max: FULL }; if (fed >= FULL / 2) S.say('half time'); if (fed >= FULL - 4) S.say('last bowls');
          wait -= dt; g._groupT = min(g._groupT, 60); if (!g._second && n <= 1 && wait <= 0 && fed < FULL - 3) { const L = names(g, PACK[packs++ % PACK.length]); wait = 5; L.slice(0, 6 - n).forEach((k, i) => g._enter(k, i % 2 ? -1 : 1, { attack: g.stage.groups[0].attack, hp: 0.95 }, i * 0.7)); g.ev({ k: 'more', from: 'both' }); }
          if (fed >= FULL) { done = 0.01; g.say('soup done'); g.ev({ k: 'soup', how: 'done', x: P.x, y: P.y }); g.reds.length = 0; for (const e of living(g)) { stop(g, e); } g._warnT = 9; }
        },
        hold: () => !R.free,
        end: won => [won ? 1 : 0, nobodyFell(g), spilled ? 0 : 1] }; return R;
    }, { small: 1, byStar: 1.35, byRed: 1.25 })
  },
  /* =================================================================== 3-5 Seven Doors: knock, and lead the queue to the stairs */
  '3-5': {
    teach: ['door', 'queue'],
    attach: g => stage(g, S => {
      const T = g.team, DX = [13, 20, 27, 36, 43, 50, 57], HOME = 5.2, D = DX.map((x, i) => add(g, { kind: 'knock', x, y: 0.55, state: 'shut', n: i + 1, tap: 1, r: 1.2 })), W = add(g, { kind: 'flood', x: 60, y: 3.8, flat: 1, state: 'stands', n: 0 }), Q = [], path = []; let opened = 0, safe = 0, waves = 0, water = 60, goat = null, late = 0, broke = 0, end = 0, steps = 0; quiet(g, S, { x: 32, what: 'table', y: 6.0, always: 1, gift: { health: 0.15 } }); add(g, { kind: 'lowstairs', x: HOME - 1.8, y: 0.6, state: 'waits' });
      const WAVES = [[['kerbling', 4]], [['hookgull', 2], ['kerbling', 3]], [['rollick', 1], ['spoonbell', 1], ['snagling', 2]]], at = g.stage.groups[0].attack;
      const come = L => { const l = names(g, L); l.forEach((k, i) => { const s = i % 2 ? -1 : 1, x = T.x + s * (13 + i * 0.6), e = g._add(k, x < 3 ? T.x + 13 + i : x > 62 ? T.x - 13 - i : x, 1.2 + (i * 1.9) % 5.4, { attack: at, hp: 1.3 }, false); e.rest = 0.4; e.wants = k === 'kerbling' ? i % 3 === 1 : k === 'snagling' || k === 'hookgull' ? i % 2 === 1 : 0; }); g._warnT = max(g._warnT, 2.4); g.ev({ k: 'more', from: 'both' }); };
      const fams = () => { const s = new Set(); for (const q of Q) s.add(q.fam); return s.size; };
      const back = i => { const f = Q[i].fam; let k = i; while (k > 0 && Q[k - 1].fam === f) k--; const L = Q.splice(k), seen = {}; broke++; for (const q of L) { put(q, 'runs'); q.v = 5.5; if (!seen[q.fam]) { seen[q.fam] = 1; const d = D[q.fam]; put(d, 'shut'); d.tap = 1; d.cool = 1.5; opened--; } } S.say('ran back'); g.ev({ k: 'folk', how: 'back', x: L[0].x, y: L[0].y, n: L.length }); };
      const go = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.05) { q.vx = 0; return d; } const m = min(d, v * dt); q.x += dx / d * m; q.y += dy / d * m; q.vx = dx / d * v; q.face = dx > 0.02 ? 1 : dx < -0.02 ? -1 : q.face; return d; };
      const R = { goal: null,
        tap(o) { if (o.type === 'go') for (const d of D) d.ask = near(o, d.x, 0.9, 1.7, 1.9) ? 1 : 0; return false; },
        walk(e, dt) {
          if (!e.wants || !Q.length || e.fx.slow > 2 || e.roll) { e.prey = 0; return false; } let b = -1, bd = 14; for (let i = 0; i < Q.length; i++) { const d = hyp(Q[i].x - e.x, Q[i].y - e.y); if (d < bd) { bd = d; b = i; } } if (b < 0) return false; if (e.lazy > 0) { e.lazy -= dt; e.prey = 0; return false; }
          e.prey = 1; const q = Q[b]; if (bd > 0.8) { g._go(e, q.x, q.y, e.d.speed * 0.8, dt, 0.2, false); if (e.hurtT <= 0) g._move(e, 'walk'); e.face = q.x > e.x ? 1 : -1; e.grab = max(0, (e.grab || 0) - dt); } else { e.grab = (e.grab || 0) + dt; g._move(e, 'windup'); if (e.grab > 1.0) { e.grab = 0; e.lazy = 7; g._move(e, 'hit'); e.mt = 0; back(b); } } return true;
        },
        step(dt) {
          if (!g._awake) { if (T.x > 6) g._wake(); else { path.length = 0; g.nextAt = { x: D[0].x, y: 1.7, exact: true }; return; } } const L = living(g), here = !L.length; g._since = here ? 0 : g._since; g._groupT = min(g._groupT, 40); late += dt;
          const p = path[path.length - 1]; if (!p || hyp(p[0] - T.x, p[1] - T.y) > 0.14) { path.push([T.x, T.y]); if (path.length > 260) path.shift(); }
          for (let i = 0; i < D.length; i++) { const d = D[i]; if (d.cool > 0) d.cool -= dt; d.wet = d.x > W.x - 0.5 ? 1 : 0;
            if (d.state === 'shut') { d.full = fams() > 2 ? 1 : 0; d.tap = d.full || g.phase !== 'fight' ? 0 : 1; if (!(d.cool > 0) && abs(T.x - d.x) < 1.35 && T.y < 2.6 && !d.full && (d.ask || !S.walk.go)) { put(d, 'knocks'); d.tap = 0; S.say('first door'); g.ev({ k: 'door', how: 'knock', x: d.x, y: d.y }); } }
            else if (d.state === 'knocks' && d.t > 0.75) { put(d, 'open'); opened++; d.ask = 0; for (let k = 0; k < 2; k++) { const f = add(g, { kind: 'folk', x: d.x + k * 0.5, y: 0.9, fam: i, n: i * 2 + k, state: 'follows', face: -1 }); f.d0 = d; Q.push(f); } g.ev({ k: 'door', how: 'open', x: d.x, y: d.y }); g.ev({ k: 'folk', how: 'follow', x: d.x, y: 1, n: Q.length }); S.say('queue'); if (i === 4 && !goat) { goat = add(g, { kind: 'goat', x: d.x + 1, y: 1.2, state: 'stands', tap: 0, face: 1, v: 0 }); S.say('goat'); g.ev({ k: 'goat', how: 'out', x: d.x, y: 1 }); } } }
          /* the queue walks where the team walked */
          let j = path.length - 1, len = 0; for (let i = 0; i < Q.length; i++) { const want = 2.3 + i * 0.85; while (j > 0 && len < want) { len += hyp(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1]); j--; } const q = Q[i], t = path[j] || [T.x, T.y], far = hyp(q.x - t[0], q.y - t[1]); go(q, t[0], t[1], far > 3 ? 6.5 : 5, dt); }
          if (T.x < HOME + 2.6 && Q.length) { const f = fams(); const L1 = Q.splice(0); for (const q of L1) { put(q, 'safe'); } safe += f; S.say('first stairs'); g.ev({ k: 'folk', how: 'safe', x: HOME, y: 1.5, n: safe }); for (const h of g.heroes) if (!h.down) g._heal(h, 0.04 * f * h.hpMax, h); const n = Math.floor(safe / 2); if (n > W.n && safe < 7) { W.n = n; water = 60 - 8 * n; g.say('water ' + min(3, ++steps)); g.ev({ k: 'water', n, x: water }); } if (safe >= 7) g.say('all home'); }
          for (const q of g.things) if (q.kind === 'folk' && !q.gone) { if (q.state === 'safe') { if (go(q, HOME - 1.8, 0.7, 4.6, dt) < 0.1) { q.gone = true; q.t = 0; } } else if (q.state === 'runs') { if (go(q, q.d0.x, 0.7, 5.5, dt) < 0.1) { q.gone = true; q.t = 0; } } }
          W.x += clamp(water - W.x, -1.6 * dt, 1.6 * dt); for (const h of g.heroes) if (!h.down && h.x > W.x) h.fx.slow = max(h.fx.slow, 0.25); for (const e of L) if (e.x > W.x) e.fx.slow = max(e.fx.slow, 0.25);
          /* the goat goes the other way */
          if (goat && goat.state !== 'home') { const dx = goat.x - T.x, dy = goat.y - T.y, d = hyp(dx, dy) || 1; if (d < 3.4) { goat.scare = 1.1; goat.dx = abs(dx) > 0.35 ? Math.sign(dx) : goat.dx || -1; } if (goat.scare > 0) { goat.scare -= dt; put(goat, 'runs'); goat.x += goat.dx * 4.7 * dt; goat.y = clamp(goat.y + (dy / d) * 0.7 * dt, 1.2, 6.4); goat.face = goat.dx; } else put(goat, 'stands'); goat.x = clamp(goat.x, 4, min(61, W.x + 2)); if (goat.x >= min(61, W.x + 2) - 0.05 && goat.dx > 0) { goat.dx = -1; goat.x -= 0.2; } if (goat.x < HOME + 1.6) { put(goat, 'home'); goat.tap = 0; g.say('goat home'); g.ev({ k: 'goat', how: 'home', x: goat.x, y: goat.y }); } }
          if (waves < 3 && here && opened + (safe && waves === 2 ? 0 : 0) >= [1, 3, 5][waves] && fams() < 4) { come(WAVES[waves++]); }
          if (late > 170) { for (let i = 0; i < D.length; i++) if (D[i].state === 'shut' && fams() < 7) { put(D[i], 'open'); D[i].tap = 0; opened++; safe++; } late = -1e9; if (!Q.length && safe >= 7) g.say('all home'); }
          R.goal = { kind: 'doors', n: safe, max: 7 }; const left = D.filter(d => d.state === 'shut' || d.state === 'knocks'), f = fams(); if (here && safe < 7) { let b = null; if (f >= 3 || f && !left.length) b = { x: HOME + 1.4, y: 3.4 }; else { let bd = 1e9; for (const d of left) { const v = f ? abs(d.x - T.x) : 90 - d.x; if (v < bd) { bd = v; b = { x: d.x, y: 1.7 }; } } } g.nextAt = b ? Object.assign(b, { exact: true }) : null; } else g.nextAt = null;
          if (safe >= 7 && here) end += dt;
        },
        hold: () => !(safe >= 7 && end > 1.2 && waves >= 3 || safe >= 7 && end > 1.2 && waves < 3 && !living(g).length),
        end: won => [won ? 1 : 0, nobodyFell(g), goat && goat.state === 'home' ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.4, byRed: 1.3 })
  },
  /* =================================================================== 3-6 Seven Ships: lean into the rope, and it throws the team */
  '3-6': {
    teach: ['sling'],
    attach: g => stage(g, S => {
      const T = g.team; let K = null, L = [], lean = 0, fly = null, doors = 0, knot = 0, first = 0; quiet(g, S, { x: 28, what: 'rings', gift: { health: 0.12, ult: 12 } });
      const edge = s => s < 0 ? g.ground.x0 + 1.55 : g.ground.x1 - 1.55;
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'makefast'); L = [-1, 1].map((s, k) => add(g, { kind: 'sling', x: q.x + s * 11.2, y: 3.8, side: s, n: k ? 3 : 4, max: k ? 3 : 4, state: 'hangs', k: 0, tap: 0, flat: 1 })); R.goal = { kind: 'free', n: 0, max: 7 }; },
        tap(o) { if (!K || fly) return !!fly && o.type === 'go'; if (o.type === 'go') lean = o.x < g.ground.x0 + 2.2 ? -1 : o.x > g.ground.x1 - 2.2 ? 1 : 0; else if (o.type !== 'aim' && o.type !== 'skill' && o.type !== 'auto') lean = 0; return false; },
        turned(e, a) { if (e === K && a.name === 'Made Fast') { knot = 3.4; } },
        damage: (h, e, n) => e === K && K.stumble > 0 ? n * 1.1 : n,
        step(dt) {
          if (!K) return; for (const s of L) if (s.k > 0 && !(lean === s.side)) s.k = max(0, s.k - dt * 3); if (K.dead) { for (const s of L) s.tap = 0; fly = null; for (const h of g.heroes) h.z = 0; return; }
          if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; own(K, { speed: 2.2 }); g.ev({ k: 'phase', enemy: K.id, n: 2 }); }
          if (knot > 0) { if (knot > 3.3 || !K.tied) { K.tied = 1; K.wind = null; K.stumble = 3.4; g._warnT = max(g._warnT, 3.8); S.say('loop back'); g.ev({ k: 'loop', x: K.x, y: K.y }); } knot -= dt; if (knot <= 0) K.tied = 0; }
          // its red floors come in pairs and threes
          for (const q of g.reds.slice()) if (q.e === K && !q.done) { q.done = 1; if (q.a.name === 'Heave') { longer(q, 2.0); const G = g.ground, cy = q.y; for (const d of [[3.3, cy > 3.8 ? -2.6 : 2.6], [-3.3, cy > 3.8 ? -1.2 : 1.2]]) { const c = Object.assign({}, q, { id: g._id++, x: clamp(q.x + d[0], G.x0 + 1, G.x1 - 1), y: clamp(cy + d[1], 0.9, 6.7), flee: q.flee.slice() }); g.reds.push(c); g.ev({ k: 'red', id: c.id }); } } else if (q.a.name === 'Tighten' && K.phase > 1) { const c = Object.assign({}, q, { id: g._id++, y: clamp(q.y + (q.y > 3.8 ? -3.2 : 3.2), 1, 6.6), flee: q.flee.slice() }); g.reds.push(c); g.ev({ k: 'red', id: c.id }); } }
          if (fly) {      // everybody in the way falls over
            fly.t += dt; const d = fly.dir, x = T.x; T.x = clamp(T.x + d * 19 * dt, g.ground.x0 + 1.55, g.ground.x1 - 1.55); T.dir = d > 0 ? 0 : PI; S.moved = T.x - x; g._safe = max(g._safe, 0.12); g._turnT = 1; for (const h of g.heroes) if (!h.down) { const p = g._slot(h, T.x, T.y, T.dir); h.x += (p.x - h.x) * 0.5; h.y += (p.y - h.y) * 0.4; h.z = 0.5 * Math.sin(min(1, fly.t / 0.7) * PI); h.home = true; h.homeT = 0; h.face = d; if (h.hurtT <= 0) g._move(h, 'run'); }
            for (const e of living(g)) if (!fly.hit[e.id] && !(e.hop && e.z > 1.4) && (e.x - x) * d > -1.4 && abs(e.x - T.x) < e.r + 1.5 && abs(e.y - T.y) < e.r + 1.15) { fly.hit[e.id] = 1; if (e === K) { doors++; first = 1; const s = fly.s; s.n--; K.hop = null; K.hopT = 0; K.z = 0; g.stat.taken += 0; knock(g, K, K.hpMax * 0.06); if (!K.dead) { dizzy(g, K, 3.0); g._warnT = max(g._warnT, 3.4); } fly.end = 1; R.goal.n = doors; if (doors < 8) g.say('door ' + doors); g.ev({ k: 'sling', how: 'hit', x: K.x, y: K.y, n: doors }); } else { knock(g, e, e.hpMax * 0.6); if (!e.dead) { dizzy(g, e, 1.8); push(e, d * 1.4, 0, 0.2); } } }
            if (fly.end || fly.t > 1.3 || (d > 0 ? T.x >= g.ground.x1 - 2.2 : T.x <= g.ground.x0 + 2.2)) { if (!fly.end) g.ev({ k: 'sling', how: 'land', x: T.x, y: T.y }); if (fly.end) carry(g, S, -d * 1.5, 0); put(fly.s, fly.s.n > 0 ? 'hangs' : 'parted'); fly.s.k = 0; fly = null; lean = 0; for (const h of g.heroes) h.z = 0; T.focus = K.dead ? null : K.id; T.approach = false; T.moving = false; } return;
          }
          for (const s of L) { s.tap = 0; s.ty = T.y; s.on = s.n > 0 && s.t > 2 && hyp(T.x - edge(s.side), 0) < 4 ? 1 : 0; if (!(s.n > 0)) continue; const at = abs(T.x - edge(s.side)) < 0.3 && !g._way.length; if (at && lean === s.side && s.t > (s.state === 'hangs' ? 1.2 : 0)) { if (s.state !== 'bends') { put(s, 'bends'); g.ev({ k: 'sling', how: 'bends', x: s.x, y: T.y }); } s.k = min(1, s.k + dt / 0.6); s.y = T.y; if (s.k >= 1) { fly = { t: 0, dir: -s.side, s, hit: {} }; T.focus = null; T.approach = false; put(s, 'shoots'); S.say('first sling'); g.ev({ k: 'sling', how: 'shoots', x: T.x, y: T.y }); return; } } else if (s.state === 'bends') put(s, 'hangs'); }
        },
        end: won => { for (const h of g.heroes) h.z = 0; return [won ? 1 : 0, nobodyFell(g), doors >= 4 ? 1 : 0]; } }; return R;
    }, { small: 0.9, byStar: 1.05, byRed: 1.15 })
  },
  /* =================================================================== 3-7 The Old Cistern: lead them into the channel, then turn the wheel */
  '3-7': {
    teach: ['wheel'],
    attach: g => stage(g, S => {
      const T = g.team, W = g.stage.groups.map((q, i) => add(g, { kind: 'wheel', x: q.x, y: 0.5, state: 'ready', dir: i % 2 ? -1 : 1, n: 0, i, cool: 0, tap: 0 })), CH = g.stage.groups.map((q, i) => add(g, { kind: 'channel', x: q.x, y: 3.95, x0: q.x - 10, x1: q.x + 10, flat: 1, state: 'still', dir: W[i].dir, fx: 0 })), Y0 = 2.45, Y1 = 5.45; let F = null, most = 0, back = 0; quiet(g, S, { x: 55, what: 'mirror', gift: { ult: 15, points: 2 } });
      const inCh = o => o.y > Y0 && o.y < Y1;
      const turn = w => { w.ask = 0; w.n++; w.cool = 8; put(w, 'turns'); w.tap = 0; const c = CH[w.i]; F = { w, c, dir: w.dir, t: -0.4, x: w.dir > 0 ? c.x0 : c.x1, got: {}, n: 0, me: 0 }; if (w.n === 1) g.say('wheel ' + (w.i + 1)); g.ev({ k: 'wheel', x: w.x, y: w.y, n: w.n }); if (g.team.focus) g.team.approach = false; };
      const close = w => abs(T.x - w.x) < 1.9 && T.y < 2.75;
      const R = { goal: null,
        tap(o) { if (o.type !== 'go') return false; const w = W[g.wave - 1]; if (!w || g.phase !== 'fight') return false; if (near(o, w.x, 0.8, 1.7, 1.7)) { if (w.cool <= 0 && !F) { if (close(w)) { turn(w); return true; } w.ask = 1; } } else w.ask = 0; return false; },
        step(dt) {
          for (const w of W) { if (w.cool > 0) w.cool -= dt; w.left = clamp(w.cool / 8, 0, 1); const now = g.phase === 'fight' && W[g.wave - 1] === w; w.tap = now && w.cool <= 0 && !F ? 1 : 0; CH[w.i].dir = w.dir; if (w.state === 'turns' && w.t > 1) put(w, 'ready'); if (now && w.ask && w.cool <= 0 && !F && close(w)) turn(w); }
          let n = 0; for (const w of W) if (w.n) n++; R.goal = { kind: 'wheels', n, max: 3 };
          if (F) { F.t += dt; const c = F.c, d = F.dir, L = c.x1 - c.x0; if (F.t >= 0) { if (c.state !== 'floods') { put(c, 'floods'); g.ev({ k: 'flood', dir: d, x: F.x }); } F.x += d * 18 * dt; c.fx = F.x; c.fd = d;
            for (const e of living(g)) { if (e.enter || e.hop || F.got[e.id]) continue; if (inCh(e) && (F.x - e.x) * d > 0) { F.got[e.id] = 1; if (e.roll && e.roll.x * d < 0) { back++; e.roll.x = d * 12; e.roll.hit = {}; S.say('rollick back'); g.ev({ k: 'washed', enemy: e.id, x: e.x, y: e.y }); F.n++; most = max(most, F.n); continue; } F.n++; most = max(most, F.n); stop(g, e); e.roll = null; e.smallT = -1; e.wash = 1.2; e.wd = d; S.say('washed'); g.ev({ k: 'washed', enemy: e.id, x: e.x, y: e.y }); } }
            if (!F.me && inCh(T) && (F.x - T.x) * d > 0) { F.me = 1.1; g._way.length = 0; T.focus = null; T.approach = false; S.say('washed team'); g.ev({ k: 'washed', hero: 0, x: T.x, y: T.y }); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.1); shaken(g, h, 0.8); } }
            if (F.me > 0) { F.me -= dt; carry(g, S, d * 12 * dt, 0); if (F.me <= 0) F.me = -1; } if (!F.me) for (const h of g.heroes) if (!h.down && inCh(h) && !F.got['h' + h.i] && (F.x - h.x) * d > 0) { F.got['h' + h.i] = 1; bruise(g, h, 0.05); shaken(g, h, 0.4); h.x += d * 0.8; }
            if (F.t > L / 18 + 0.9) { put(c, 'still'); F.w.dir = -d; F = null; } } }
          const G = g.ground; for (const e of g.enemies) if (e.wash > 0 && !e.dead) { e.wash -= dt; e.rest = max(e.rest, 0.3); e.x += e.wd * 14 * dt; g._move(e, 'stun'); const end = e.wd > 0 ? e.x >= G.x1 - e.r - 0.5 : e.x <= G.x0 + e.r + 0.5; if (end || e.wash <= 0) { e.wash = 0; e.x = clamp(e.x, G.x0 + e.r + 0.4, G.x1 - e.r - 0.4); knock(g, e, e.hpMax * (e.kind === 'rivet_crab' || e.kind === 'rollick' ? 0.38 : 0.5)); if (!e.dead) dizzy(g, e, 2.2); g.ev({ k: 'crushed', enemy: e.id, x: e.x, y: e.y }); } }
          if (g.phase === 'fight') { const w = W[g.wave - 1]; g.nextAt = w && !w.n && !living(g).length ? { x: w.x, y: 1.5, exact: true } : null; if (g.nextAt) { w.ask = 1; g._since = 0; w.lone = (w.lone || 0) + dt; if (w.lone > 14) { w.lone = 0; g._walk(w.x, 1.5, 'go'); } } }
        },
        walk(e) { return e.wash > 0; },
        hold() { const w = W[g.wave - 1]; if (!w) return false; if (!w.n || F) return true; if (g.wave >= g.waves) S.say('high water'); return false; },
        end: won => [won ? 1 : 0, nobodyFell(g), most >= (g.heroes.length < 3 ? 2 : g.heroes.length < 4 ? 3 : 4) ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.4, byRed: 1.3 })
  },
  /* =================================================================== 3-8 The Stone Comes Down: knock early, step in, let it pass */
  '3-8': {
    teach: ['stone'],
    attach: g => stage(g, S => {
      const T = g.team, GOAL = 91, DX = [10, 17, 24, 30, 37, 44, 51, 58, 64, 71, 78, 85], D = DX.map((x, i) => add(g, { kind: 'refuge', x, y: 0.5, state: 'shut', n: i, tap: 0, r: 1.35 })), Z = add(g, { kind: 'lstone', x: -20, y: 5.0, r: 2.5, state: 'far', spin: 0, left: 1 }), LAST = add(g, { kind: 'refuge', x: GOAL, y: 0.5, state: 'last', n: 99, tap: 0, r: 1.35, last: 1 }); let wait = 3.2, dur = 4, seen = 0, passed = 0, touched = 0, hit = {}, me = 0, pushed = 0, run = false, top = 0, late = 0; quiet(g, S, { x: 47.5, what: 'names', gift: { health: 0.15, rope: 25 } });
      const inDoor = () => D.find(d => d.state === 'open' && abs(T.x - d.x) < d.r && T.y < 2.75);
      const R = {
        tap(o) { if (o.type === 'go') for (const d of D) d.ask = near(o, d.x, 0.8, 1.7, 1.8) ? 1 : 0; return false; },
        step(dt) {
          const fight = g.phase === 'fight', go = !g.result && !top;
          for (const d of D) { if (d.state === 'shut') { d.tap = abs(d.x - T.x) < 14 && (Z.state !== 'far' || !seen) ? 1 : 0; if (abs(T.x - d.x) < 1.3 && T.y < 2.7 && (d.ask || !S.walk.go)) { put(d, 'knocks'); d.ask = 0; g.ev({ k: 'door', how: 'knock', x: d.x, y: d.y }); } } else { d.tap = 0; if (d.state === 'knocks' && d.t > 0.9) { put(d, 'open'); S.say('door opens'); g.ev({ k: 'door', how: 'open', x: d.x, y: d.y }); } else if (d.state === 'open' && d.t > 7 && !(abs(T.x - d.x) < d.r && T.y < 2.75 && Z.state !== 'far')) { put(d, 'shut'); g.ev({ k: 'door', how: 'shut', x: d.x, y: d.y }); } } }
          const ref = inDoor(); Z.safe = ref ? 1 : 0; S.ref = ref;
          if (Z.state === 'far') { if (go && (fight ? living(g).length : T.x > 5)) wait -= dt; if (wait <= 0 && go) { seen++; dur = seen === 1 ? 5.2 : fight ? 4.4 : 4.0; put(Z, 'rumbles'); Z.left = 1; hit = {}; me = 0; S.say('stone comes'); g.ev({ k: 'stone', how: 'comes', x: T.x, y: 5, n: seen }); } }
          else if (Z.state === 'rumbles') { Z.left = clamp(1 - Z.t / dur, 0, 1); Z.x = T.x - 17; g._warnT = max(g._warnT, 1.2); if (Z.t >= dur) { put(Z, 'rolls'); Z.x = T.x - 15; g.ev({ k: 'stone', how: 'rolls', x: Z.x, y: 5, n: seen }); } }
          else if (Z.state === 'rolls') {
            const v = 11; Z.x += v * dt; Z.spin += v * dt / Z.r; g._warnT = max(g._warnT, 0.8);
            for (const e of living(g)) if (!hit[e.id] && abs(e.x - Z.x) < Z.r + 0.2 && e.y > 2.15 && !e.enter && !(e.z > 1.4)) { hit[e.id] = 1; stop(g, e); S.say('rolled flat'); g.ev({ k: 'crushed', enemy: e.id, x: e.x, y: e.y }); knock(g, e, e.hpMax * 0.85); if (!e.dead) { dizzy(g, e, 2.2); push(e, 1.6, 0, 0.2); } }
            if (ref) { for (const h of g.heroes) if (!h.down) { h.y = min(h.y, max(1.95, h.y - 6 * dt)); h.x += clamp(clamp(h.x, ref.x - 1.3, ref.x + 1.3) - h.x, -6 * dt, 6 * dt); } }
            if (!me && abs(Z.x + 1.6 - T.x) < 1 && !ref) { me = 1; touched++; pushed = 0.55; g._way.length = 0; S.say('touched'); g.ev({ k: 'stone', how: 'touch', x: T.x, y: T.y, n: touched }); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.24); shaken(g, h, 0.6); } }
            if (!me && Z.x > T.x + 2.2) { me = 2; passed++; if (passed < 7) g.say('sorry ' + passed); g.ev({ k: 'stone', how: 'passes', x: T.x, y: T.y, n: passed }); }
            if (Z.x > T.x + 18) { put(Z, 'far'); Z.x = -20; wait = fight ? g.range([9, 11]) : g.range([5.5, 6.5]); } }
          if (pushed > 0) { pushed -= dt; carry(g, S, 9 * dt, 0); }
          if (!run) return; late += dt; if (!top && T.x > GOAL - 1.6 && T.y < 3.4 && Z.state !== 'rolls' || late > 60) { top = 0.01; put(LAST, 'open'); g.say('last house'); g.ev({ k: 'door', how: 'open', x: LAST.x, y: LAST.y }); } if (top) { top += dt; if (top > 1.3) { for (const e of g.enemies) if (!e.dead) g._leave(e); g.nextAt = null; g._clear(); } }
        },
        clear(i) { if (i === 0) { wait = min(wait, 3.5); names(g, [['kerbling', 3]]).forEach((k, j) => { const e = g._add(k, 47 + j * 1.2, 4 + j * 0.8, { hp: 0.8, attack: 1.4 }, false); e.rest = 1; }); } },
        hold() { if (g.wave < g.waves) return false; if (run) return true; run = true; wait = min(wait, 2.5); open(g, GOAL, 1.7); names(g, [['kerbling', 3]]).forEach((k, j) => { const e = g._add(k, 79 + j * 1.2, 4.6 - j * 0.8, { hp: 0.8, attack: 1.4 }, false); e.rest = 1; }); return true; },
        end: won => [won ? 1 : 0, nobodyFell(g), passed >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.4, byRed: 1.3 })
  },
  /* =================================================================== 3-9 Ballast: it always wants to be just below you. So lead it */
  '3-9': {
    teach: ['below', 'wedge'],
    attach: g => stage(g, S => {
      const T = g.team, X = g.stage.groups[0].x, LEAD = 3.6, GX = [X - 5.5, X + 0.5, X + 6], G = GX.map((x, i) => add(g, { kind: 'gutter', x, y: 3.8, flat: 1, state: 'empty', n: i })), W = GX.map((x, i) => add(g, { kind: 'wedge', x: x + (i === 1 ? 0.9 : -0.9), y: 6.5, state: 'lies', n: i, tap: 0 })), H = [0, 1, 2].map(i => add(g, { kind: 'lowhouse', x: X + 6.6 + i * 2.1, y: 0.2, state: 'stands', n: i })), B0 = add(g, { kind: 'below', x: 0, y: 0, r: 1.6, flat: 1, state: 'hidden' }), RA = add(g, { kind: 'rail', x: X + 12, y: 3.8, state: 'stands' });
      let K = null, vx = 0, vy = 0, sit = 0, inG = -1, wedged = 0, wedges = 0, low = 0, broken = 0, rail = 0, edgeT = 8, holds = 0, kerbs = 6, tip = 0, moved = 0, pushT = 0;
      const R = { goal: null, tilt: 0,
        wake() { K = g.enemies.find(e => e.kind === 'ballast'); put(B0, 'shows'); },
        turned(e, a) { if (e !== K) return; if (a.name === 'Hold the Edge') { S.say('held'); K.stumble = 2.8; g._warnT = max(g._warnT, 3.4); } },
        damage: (h, e, n) => e === K ? wedged > 0 ? n * 1.15 : sit > 0 ? n * 1.05 : n * 0.9 : n,
        red(q) { if (q.e !== K || K.dead) return; if (q.a.name === 'Mind the Step') { S.M.roll(K, Object.assign({}, q), 8); vx = vy = 0; K.roll.max = min(1.15, (q.len + 0.5) / 8); } },
        walk(e, dt) {
          if (e !== K) return false; if (K.roll) { K.roll.t0 = (K.roll.t0 || 0) + dt; const gr = K.roll; if (S.M.rolling(K, dt) || gr.t0 > gr.max) { K.roll = null; vx = clamp(gr.x, -2, 2); } g._move(K, 'walk'); return true; } if (sit > 0 || K.stumble > 0) return true;
          const A = g.ground, tx = clamp(T.x + LEAD, A.x0 + 2.4, A.x1 - 2.0), dx = tx - K.x, pass = dx > 1 && K.x < T.x + 1.4 && abs(K.y - T.y) < 2.6, ty = pass ? (T.y > 3.8 ? 1.9 : 5.7) : clamp(T.y, 1.9, 5.7), sl = K.fx.slow > 0 ? 0.7 : 1, wx = clamp(dx * 1.15, -3.6, 3.6) * sl * (pass && abs(K.y - ty) > 0.9 ? 0.35 : 1), wy = clamp((ty - K.y) * 1.5, -2.6, 2.6) * sl; vx += clamp(wx - vx, -7 * dt, 7 * dt); vy += clamp(wy - vy, -7 * dt, 7 * dt); K.x += vx * dt; K.y = clamp(K.y + vy * dt, 1.7, 6); K.spin = (K.spin || 0) + vx * dt; if (hyp(vx, vy) > 0.35) { if (K.hurtT <= 0) g._move(K, 'walk'); moved += abs(vx) * dt; if (moved > 3) S.say('below you'); } else if (K.hurtT <= 0) g._move(K, 'idle'); K.face = T.x > K.x ? 1 : -1; return true;
        },
        step(dt) {
          if (!K) return; if (K.dead) { put(B0, 'hidden'); return; } const A = g.ground; K.hopT = 0; if (K.hop) K.hop = null; const ph = K.phase; R.tilt = tip += (clamp((K.x - X) / 9, -1, 1) - tip) * min(1, dt * 2);
          B0.x = clamp(T.x + LEAD, A.x0 + 2.4, A.x1 - 2.0); B0.y = clamp(T.y, 1.9, 5.7); B0.on = G.some(q => q.state === 'empty' && abs(q.x - B0.x) < 0.75) ? 1 : 0;
          // gutters
          for (let i = 0; i < 3; i++) { const q = G[i], w = W[i]; if (q.state === 'broken' && q.t > 11 && inG !== i) { put(q, 'empty'); put(w, 'lies'); } if (q.state === 'out' && q.t > 4) put(q, 'empty'); w.tap = q.state === 'holds' && wedged <= 0 ? 1 : 0; q.gone1 = q.x > A.x1 - 1 ? 1 : 0; }
          if (sit <= 0 && inG < 0 && !K.roll && !(K.stumble > 0) && !K.star && !K.wind) for (let i = 0; i < 3; i++) { const q = G[i]; if (q.state === 'empty' && !q.gone1 && g._groupT > 9 && abs(K.x - q.x) < 0.5 && abs(vx) < 1.9) { inG = i; sit = 4.6; vx = vy = 0; put(q, 'holds'); K.x = q.x; K.sunk = 1; g._warnT = max(g._warnT, 4.8); S.say('gutter'); g.ev({ k: 'gutter', x: q.x, y: K.y }); g.ev({ k: 'stuck', enemy: K.id, x: K.x, y: K.y }); break; } }
          if (sit > 0) { sit -= dt; K.rest = max(K.rest, 0.4); K.smallT = -1; const q = G[inG], w = W[inG]; if (wedged > 0) { wedged -= dt; K.stumble = max(K.stumble, 0.05); }
            else if (q && hyp(T.x - w.x, T.y - w.y) < 1.9) { pushT += dt; w.push = pushT / 0.4; if (pushT > 0.4) { wedges++; wedged = 6; sit = 6; pushT = 0; K.stumble = 6; put(q, 'wedged'); put(w, 'in'); w.tap = 0; g._move(K, 'stun'); g._warnT = max(g._warnT, 6.8); if (wedges < 4) g.say('wedge ' + wedges); g.ev({ k: 'wedge', how: 'in', x: w.x, y: w.y, n: wedges }); g.ev({ k: 'dizzy', enemy: K.id, n: wedges }); g.ev({ k: 'stumble', enemy: K.id }); } } else pushT = 0;
            if (sit <= 0) { const wd = q.state === 'wedged'; put(q, wd ? 'broken' : 'out'); if (wd) { put(w, 'broken'); g.ev({ k: 'wedge', how: 'out', x: w.x, y: w.y }); } inG = -1; K.sunk = 0; wedged = 0; K.stumble = 0; vx = 2.4; K.x += 0.6; g._move(K, 'idle'); } }
          // the houses at the low side
          if (ph < 3) { const deep = K.x > X + 5.2 && !(sit > 0) && !K.roll; low = deep ? low + dt : max(0, low - dt * 1.2); const h = H[broken]; if (h) { if (low > 3.5) { if (h.state === 'stands') { put(h, 'creaks'); S.say('creaks'); g.ev({ k: 'house', how: 'creaks', x: h.x, n: broken + 1 }); } } else if (h.state === 'creaks' && low < 1) put(h, 'stands'); if (low > 8) { put(h, 'broken'); broken++; low = 0; S.say('house breaks'); g.ev({ k: 'house', how: 'breaks', x: h.x, n: broken }); } } }
          if (ph === 2) { if (K.star && K.wind && K.wind.a.name === 'Net Shawl') S.say('nets'); kerbs -= dt; if (kerbs <= 0 && living(g).length < 3) { kerbs = 15; names(g, [['kerbling', 3]]).forEach((k, i) => g._enter(k, i % 2 ? -1 : 1, { hp: 0.8, attack: 1.5 }, i * 0.8)); } }
          if (ph >= 3) {      // the edge breaks away, and it wants to be the wall
            if (!rail) { rail = 0.01; put(RA, 'breaks'); S.say('railing'); g.ev({ k: 'rail', x: A.x1 }); g._warnT = max(g._warnT, 2); } if (rail < 1) { rail = min(1, rail + dt); A.x1 = X + 12 - 2.4 * rail; g.ground.keepTeam(T); RA.cut = rail; }
            edgeT -= dt; if (!holds && edgeT <= 0 && sit <= 0 && free(K) && !K.roll && !g.reds.length && hyp(T.x - K.x, T.y - K.y) < 6) { warn(g, K, 'Hold the Edge', true); if (K.star) { holds = 1; edgeT = 13; } } if (holds && !K.star) holds = 0;
          }
          R.goal = { kind: 'wedged', n: min(3, wedges), max: 3 };
        },
        end: won => [won ? 1 : 0, nobodyFell(g), broken ? 0 : 1] }; return R;
    }, { small: 0.95, byStar: 0.95, byRed: 0.95 })
  }
};
Object.assign(OLD, RULES); if (node) module.exports = OLD; root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
