/* Horizons: the small rules of the nine stages of chapter 4 "The Old Ropemill" (CH4.md). No drawing, no DOM. Same format as rules2.js, loaded after it: it adds '4-1' to '4-9' to HZRULES.
 * All stages share mobs(): the lines of a bobbinjack, and the last shearling who gives up. trail() = a rope that lies where the team has walked (4-7, 4-9).
 * Things (g.things) that are new: tripline {x,y0,y1,n,left}, person {who}, shears, tallgrass {rx,ry,k}, grassfront, beanpot, crate {e}, plate {side,n}, aimline {on,x,y,dx,dy,l,side,lit: the line on which the wheel would roll now}, cord {n,colour,set}, tune {i,seq}, wardrobe, door4, bench4 (phone) {p,cut}, lamp4 {n,cut,by},
 *   dark4, drill {what,dir,x,y,dur,i,of}, ropeend {n}, rope4 {p}, bundle {n,left}, coil, belt {x,w}, gate4, spool, roof {n}.
 * Events that are new: tline {how:'tied'|'snaps',x}, trip {enemy|team,x,y,n}, gives {x,y}, hide {how:'in'|'out'|'found'}, boo {x,y,n}, crate {how:'up'|'breaks'|'gone',x,y}, pot {x,y}, roll4 {enemy}, wall {side,fresh,n,x,y}, hums, note {n,x,y,by:'otta'|'team',ok},
 *   tune {n}, wrong {x,y}, lamp {how:'cut'|'lit',n,x,y}, photo {n}, scratch {x,y}, bow {n}, order4 {what}, orderdone {what}, ordermissed {what}, salute {n}, rope {how:'taken'|'lost'|'meets',x,y,n}, loop4 {x,y,n}, spool {x,y,n}, chewed {x,y}, gatebite {x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules.js') : root.HZRULES;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };

/* ===================================================================== small helpers (as in rules2.js) */
const add = (g, o) => { const t = Object.assign({ kind: '', x: 0, y: 0, z: 0, state: '', t: 0, n: 0, gone: false }, o); g.things.push(t); return t; };
const put = (t, s) => { if (t.state !== s) { t.state = s; t.t = 0; } };
const look = (g, x, sec) => { g.ev({ k: 'look', x, sec }); const V = root.HZV; if (V && V.look && typeof document !== 'undefined') V.look(x, sec); };
const living = g => g.enemies.filter(e => !e.dead && e.awake && !e.d.thing);
const free = e => !e.dead && e.awake && !e.wind && !e.enter && !e.hop && !(e.stumble > 0) && !(e.fx.stun > 0) && !(e.shove > 0) && e.smallT < 0;
const longer = (q, sec) => { if (!q) return; q.dur = sec; if (q.e && q.e.wind) q.e.wind.dur = sec; };
const own = (e, x) => { e.d = Object.assign({}, e.d, x); };
const nobodyFell = g => g.stat.falls <= (g.stage && g.stage.falls || 0) ? 1 : 0;          // stage.falls = so many may fall (the big bosses)
const open = (g, x, y) => { g.phase = 'walk'; g.team.focus = null; g.team.approach = false; g.place = null; g.ground.x0 = 0; g.ground.x1 = g.stage.len; g.nextAt = x == null ? null : { x, y, exact: true }; };
const once = g => { const seen = {}; return (n, x) => { if (seen[n]) return false; seen[n] = 1; g.say(n, x); return true; }; };
const knock = (g, e, n) => { if (e.dead) return; n = max(1, Math.round(n)); e.hp -= n; g._since = 0; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: 0, enemy: e.id, big: true }); if (e.hp <= 0) g._kill(e); };
const bruise = (g, h, share) => { if (h.down) return; const n = min(h.hp - 1, Math.round(h.hpMax * share)); if (n < 1) return; h.hp -= n; g.stat.taken += n; g.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y }); };
const dazed = (g, h, sec) => { if (h.down) return; h.atkT = -1; h.cast = null; h.fx.stun = max(h.fx.stun, sec); g._move(h, 'hurt'); h.mt = 0; };
/* an enemy forgets what it was about to do */
const calm = (g, e) => { e.wind = null; e.star = null; e.smallT = -1; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === e) g.reds.splice(i, 1); };
/* an enemy that the rule holds: it does nothing by itself */
const HELD = -7, hold = (e, a) => { e.wind = { a: a || null, t: 0, dur: 1e9, red: HELD }; e.hopT = 0; e.turnTo = undefined; e.smallT = -1; }, letgo = e => { if (e.wind && e.wind.red === HELD) e.wind = null; };
const dizzy = (g, e, sec) => { calm(g, e); e.stumble = sec; g._move(e, 'stun'); g._warnT = max(g._warnT, sec + 0.4); g.ev({ k: 'stumble', enemy: e.id }); };
/* does the red floor q reach this point */
const inRed = (q, x, y, r) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (q.shape === 'circle') return d < q.r + r; if (q.shape === 'ring') return d < q.r + r && d > q.r2 - r; if (q.shape === 'arc') return d < q.r + r && abs(wrap(Math.atan2(dy, dx) - q.dir)) < q.ang / 2; const a = dx * Math.cos(q.dir) + dy * Math.sin(q.dir), b = abs(-dx * Math.sin(q.dir) + dy * Math.cos(q.dir)); return a > -0.3 - r && a < q.len + r && b < q.w / 2 + r; };
/* a red floor made by the rule */
const red = (g, e, a, o) => { const q = Object.assign({ id: g._id++, shape: 'line', x: e.x, y: e.y, r: 0, r2: 0, dir: 0, len: 0, w: 0, ang: 0, t: 0, dur: 1.8, e, f: a.factor, effect: a.effect, pull: false, flee: [], a }, o); if (g.careful) for (const p of g.heroes) if (g.rnd() < 0.3) q.flee.push(p.i); g.reds.push(q); g.ev({ k: 'red', id: q.id }); return q; };
/* how fast the team really walks at this moment (a tap, no turn): {v, x, y}. Asked once in a step */
function walker(g) { const T = g.team, W = { v: 0, x: 0, y: 0, order: 0 }; let ox = T.x, oy = T.y; return { W, step(dt, moved) { const dx = T.x - ox - (moved || 0), dy = T.y - oy, d = hyp(dx, dy); W.px = ox + (moved || 0); W.py = oy; ox = T.x; oy = T.y; W.v = dt > 0 && d < 1.5 ? d / dt : 0; if (d > 1e-4) { W.x = dx / d; W.y = dy / d; } W.go = W.v > 0.6 && T.mode !== 'hull'; W.d = W.go ? d : 0; } }; }

/* ===================================================================== bobbinjacks and shearlings, the same in all stages of the chapter */
const LINE = { first: 1.3, every: [7, 9.5], tie: 0.9, life: 12, gap: 2.5, lie: 2.5 };
function mobs(g, S) {
  const T = g.team, M = { trips: 0, best: 0, lines: [] };
  /* a line from the back to the front of the hall with a gap at one end. top = the gap is at the back */
  M.line = (x, top, e, o) => { const q = add(g, Object.assign({ kind: 'tripline', flat: 1, x, y: 3.8, y0: top ? LINE.gap : 0.15, y1: top ? 7.45 : 7.6 - LINE.gap, state: 'shoots', e: e ? e.id : 0, had: {}, left: LINE.life, top: top ? 1 : 0 }, o)); M.lines.push(q); return q; };
  M.snap = q => { if (q.state === 'snaps') return; put(q, 'snaps'); g.ev({ k: 'tline', how: 'snaps', x: q.x, y: (q.y0 + q.y1) / 2 }); };
  M.teamTrips = q => { M.snap(q); M.fell = 1; S.say('team trips'); for (const h of g.heroes) if (abs(h.x - q.x) < 2.4) { dazed(g, h, 0.85); bruise(g, h, 0.03); } g._way.length = 0; T.approach = false; T.focus = null; g.ev({ k: 'trip', team: 1, x: T.x, y: T.y, n: 0 }); if (S.tripped) S.tripped(q); };
  M.trip = (e, q) => { q.had[e.id] = 1; q.n++; M.trips++; M.best = max(M.best, q.n); const s = e.vx0 || (T.x > e.x ? 1 : -1); calm(g, e); e.enter = 0; g._stumble(e); e.stumble = LINE.lie; e.shove = 0.2; e.sxv = s * 4; e.syv = 0; e.ang = null; g.ev({ k: 'trip', enemy: e.id, x: e.x, y: e.y, n: q.n }); S.say('first trip'); if (q.n === 3) S.say('row falls'); };
  M.step = dt => {
    let ties = 0; for (const q of M.lines) if (q.state !== 'snaps' && !q.boss) ties++; const L = living(g);
    for (const e of g.enemies) {
      if (e.fled) { e.x += e.fled * 6.5 * dt; e.face = e.fled; g._move(e, 'walk'); if (e.deadT > 1.6) e.keep = false; continue; } if (e.dead || !e.awake) continue;
      if (e.kind === 'bobbinjack' && !e.enter && !S.noLines) {
        if (e.tying > 0) { e.tying -= dt; if (e.stumble > 0 || e.fx.stun > 0) { e.tying = 0; letgo(e); continue; } if (e.tying <= 0) { letgo(e); g._move(e, 'hit'); e.mt = 0; e.rest = 0.5; const q = e.line; if (q && q.state === 'shoots') { put(q, 'tight'); g.ev({ k: 'tline', how: 'tied', x: q.x, y: 3.8 }); S.say('first line'); } } continue; }
        e.tieT = (e.tieT === undefined ? LINE.first : e.tieT) - dt; if (e.tieT > 0 || ties >= 2 || !free(e) || g.phase !== 'fight') continue; const O = L.filter(q => q !== e && q.kind !== 'bobbinjack');
        let m = 0; for (const q of O) m += q.x; const s = (O.length ? m / O.length : g._second && g._second.from === 'left' ? T.x - 1 : e.x) >= T.x ? 1 : -1, x = clamp(T.x + s * 2.7, g.ground.x0 + 2, g.ground.x1 - 2);
        if (abs(x - T.x) < 1.2 || M.lines.some(q => q.state !== 'snaps' && abs(q.x - x) < 2.2)) { e.tieT = 1; continue; } e.tieT = g.range(LINE.every); e.tying = LINE.tie; hold(e); g._move(e, 'windup'); e.mt = 0; g._look(e, x); e.line = M.line(x, T.y > 3.8, e); ties++; if (T.approach) { T.approach = false; if (T.mode === 'focus') g._way.length = 0; }
      }
    }
    for (let i = M.lines.length - 1; i >= 0; i--) {
      const q = M.lines[i]; if (q.state === 'snaps') { if (q.t > 0.5) { q.gone = true; M.lines.splice(i, 1); } continue; } if (q.state !== 'tight') { if (q.t > 2) M.snap(q); continue; }
      q.left -= dt; const w = q.e && !q.boss ? g.enemies.find(e => e.id === q.e && !e.dead) : 1; if (q.left <= 0 || !w || g.phase !== 'fight' && !q.boss) { M.snap(q); continue; }
      for (const e of g.enemies) if (!e.dead && e.awake && !e.boss && !e.d.thing && e.kind !== 'bobbinjack' && !e.hop && !q.had[e.id] && e.z < 1 && e.px0 !== undefined && (e.px0 - q.x) * (e.x - q.x) <= 0 && abs(e.x - e.px0) < 1 && e.x !== e.px0 && e.y > q.y0 - 0.2 && e.y < q.y1 + 0.2 && !(e.stumble > 0)) { e.vx0 = e.x > e.px0 ? 1 : -1; M.trip(e, q); }
      const a = S.walk.px; if (S.walk.go && (a - q.x) * (T.x - q.x) <= 0 && a !== T.x && T.y > q.y0 - 0.1 && T.y < q.y1 + 0.1) M.teamTrips(q);
    }
    for (const e of g.enemies) e.px0 = e.x;
    /* brave in a group, afraid alone */
    if (g.phase === 'fight' && !g._second && !S.noGive && L.length === 1 && L[0].kind === 'shearling' && !L[0].enter && !g.enemies.some(e => !e.dead && e !== L[0])) { const e = L[0]; e.alone = (e.alone || 0) + dt; if (e.alone > 0.7) M.gives(e); }
  };
  M.gives = e => { calm(g, e); add(g, { kind: 'shears', x: e.x + e.face * 0.6, y: e.y, state: 'lies' }); if (g.stage.id === '4-2') S.say('gives up'); g.ev({ k: 'gives', x: e.x, y: e.y, enemy: e.id }); const s = e.x > g.team.x ? 1 : -1; g._leave(e); e.fled = s; e.keep = true; e.stumble = 0; };
  M.damage = (h, e, n) => e.tied > 0 ? n * 1.5 : n;
  M.die = e => { if (e.kind === 'bobbinjack') for (const q of M.lines) if (q.e === e.id) M.snap(q); };
  return M;
}

/* a rope that lies where the team has walked. LEN = how long it can be. loop() = the team has crossed its own rope: the points of the loop, or null */
function trail(g, S, LEN) {
  const T = g.team, q = add(g, { kind: 'rope4', flat: 1, state: 'off', p: [], len: 0 }), R = { q, on: false, s: 0 };
  R.start = (x, y) => { R.on = true; R.s = 0; q.p = [{ x, y, s: 0 }]; put(q, 'on'); }; R.stop = how => { R.on = false; put(q, how || 'off'); };
  R.cut = () => { const l = q.p[q.p.length - 1]; q.p = [l]; };
  R.step = () => { if (!R.on) return; const a = q.p[q.p.length - 1], d = hyp(T.x - a.x, T.y - a.y); if (d > 0.3) { R.s += d; q.p.push({ x: T.x, y: T.y, s: R.s }); while (q.p.length > 2 && R.s - q.p[0].s > LEN) q.p.shift(); q.len = R.s - q.p[0].s; } };
  R.loop = () => { if (!R.on || !S.walk.go) return null; for (let i = 0; i < q.p.length && R.s - q.p[i].s > 5; i++) if (hyp(T.x - q.p[i].x, T.y - q.p[i].y) < 0.8) return q.p.slice(i); return null; };
  return R;
}
const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i].y > y) !== (p[j].y > y) && x < (p[j].x - p[i].x) * (y - p[i].y) / (p[j].y - p[i].y) + p[i].x) c = !c; return c; };

/* puts the parts together. make(S) gives the own hooks of the stage. S = { say, walk, M, quiet } */
function stage(g, make, force) {
  const S = { say: once(g) }, w = walker(g); S.walk = w.W; const M = S.M = mobs(g, S), R = make(S), own1 = Object.assign({}, R);
  const old = dt => { for (let i = g.things.length - 1; i >= 0; i--) { const t = g.things[i]; t.t += dt; if (t.gone && t.t > 1) g.things.splice(i, 1); } };
  R.step = dt => { old(dt); w.step(dt, S.moved); S.moved = 0; for (const e of g.enemies) if (e.tied > 0) e.tied -= dt; M.step(dt); if (S.Q) S.Q.step(dt); if (own1.step && !g.result) own1.step(dt); };
  R.wait = dt => { old(dt); if (own1.wait) own1.wait(dt); };
  R.damage = (h, e, n, src, crit) => { n = M.damage(h, e, n, src); return own1.damage ? own1.damage(h, e, n, src, crit) : n; };
  R.die = e => { M.die(e); if (own1.die) own1.die(e); };
  R.clear = i => { for (const q of M.lines) M.snap(q); if (own1.clear) own1.clear(i); };
  if (force) R.hurt = (h, e, n, how) => { if (own1.hurt) n = own1.hurt(h, e, n, how); const f = force[how]; return f !== undefined ? max(1, Math.round(n * f)) : n; };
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
/* a big one that sits does not wait for ever: when the team stays far away for three seconds, it comes */
function comes(g, e, base, v) { let t = 0, on = false; return dt => { const T = g.team, d = hyp(T.x - e.x, T.y - e.y) - e.r; if (!on) { t = d > 3.6 && !(e.stumble > 0) ? t + dt : 0; if (t > 3) on = true; } else if (d < 2.4) { on = false; t = 0; } const s = on ? max(v, base()) : base(); if (e.d.speed !== s) own(e, { speed: s }); }; }

root.HZR4 = { add, put, look, living, free, longer, own, nobodyFell, open, once, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, walker, mobs, trail, inside, stage, quiet, comes };      // rules5.js takes them
const RULES = {
  /* =================================================================== 4-1 The Long Walk: let them trip */
  '4-1': {
    teach: ['tripline'],
    attach: g => stage(g, S => {
      quiet(g, S, { x: 29, what: 'coat', gift: { health: 0.15 } }); add(g, { kind: 'person', who: 'gethin', x: 5.4, y: 0.9, state: 'stands', face: 1 }); const R = { goal: null, step() { R.goal = { kind: 'trip', n: min(3, S.M.trips), max: 3 }; }, end: won => [won ? 1 : 0, nobodyFell(g), S.M.trips >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 4-2 Beans and Shears: hide in the high grass, then jump out */
  '4-2': {
    teach: ['grass'],
    attach: g => stage(g, S => {
      const T = g.team, POT = [], BED = [], CR = []; let hid = 0, still = 0, amb = 0, cur = null, boos = 0, corin = null, hot = 0, fell = 0; quiet(g, S, { x: 35, what: 'beds', gift: { points: 3 } }); S.noGive = false;
      [18, 52].forEach((cx, i) => {
        POT.push(add(g, { kind: 'beanpot', x: cx + 1.2, y: 3.5, r: 0.7, state: 'stands', n: i }));
        [[-7.2, 2.2], [-3.4, 5.7], [5.4, 5.6], [8.2, 2.0]].forEach(p => { const b = add(g, { kind: 'tallgrass', x: cx + p[0], y: p[1], rx: 2.1, ry: 1.25, state: 'stands', n: BED.length, k: 0, tap: 0 }); b.f = add(g, { kind: 'grassfront', x: b.x, y: b.y + 1.75, bed: b, state: 'stands' }); BED.push(b); });
        for (let k = 0; k < (i ? 3 : 2); k++) CR.push(add(g, { kind: 'crate4', x: cx + 2.6 + k * 1.1, y: 1.3 + (k % 2) * 0.5, state: 'stands', n: CR.length, camp: i }));
      });
      const here = () => clamp(g.wave - 1, 0, 1), aware = () => !(hid > 0 || amb > 0), target0 = g._target; g._target = function (h) { return hid > 0 ? null : target0.call(this, h); };
      const drop = (c, how) => { c.e = null; put(c, how); g.ev({ k: 'crate', how: how === 'gone' ? 'gone' : 'breaks', x: c.x, y: c.y }); S.say(how === 'gone' ? 'crate gone' : 'crate breaks'); };
      const out = () => { hid = 0; still = 0; amb = 2.8; if (cur) { put(cur, 'flat'); cur.k = 0; } g.ev({ k: 'hide', how: 'out', x: T.x, y: T.y }); S.say('jump out'); };
      const boo = e => { amb = 0; hot = 2.6; boos++; let n = 0; for (const q of living(g)) if (!q.enter && hyp(q.x - e.x, q.y - e.y) < 3.5) { calm(g, q); g._stumble(q); q.stumble = 2.6; q.lost = 0; n++; for (const c of CR) if (c.e === q.id) drop(c, 'broken'); } g.ev({ k: 'boo', x: e.x, y: e.y, n }); };
      const R = {
        skill() { if (hid > 0) out(); },
        damage: (h, e, n) => { if (amb > 0) boo(e); return hot > 0 && e.stumble > 0 ? n * 1.4 : n; },
        walk(e, dt) {      // they have lost the team: first a look around, then back to the pot, then somebody takes a crate
          if (aware()) { e.lost = 0; return false; } e.lost = (e.lost || 0) + dt; e.small = max(e.small, 0.9); const p = POT[here()], c = CR.find(q => q.e === e.id);
          if (c) { g._go(e, g.ground.x1 - 0.8, 3.8, 2.1, dt, 0.2, false); e.face = 1; g._move(e, 'walk'); c.x = e.x; c.y = e.y + 0.02; if (e.x > g.ground.x1 - 1.4) { drop(c, 'gone'); } return true; }
          if (e.lost < 1) { e.vx = e.vy = 0; e.face = Math.sin(e.lost * 7 + e.id) > 0 ? 1 : -1; g._move(e, 'idle'); return true; }
          const i = living(g).indexOf(e), a = i * 1.9 + 0.5, x = p.x + Math.cos(a) * 1.5, y = p.y + 0.4 + Math.sin(a) * 1.2; if (hyp(x - e.x, y - e.y) > 0.4) { g._go(e, x, y, 3, dt, 0.25, false); g._move(e, 'walk'); } else { e.vx = e.vy = 0; g._move(e, 'idle'); g._look(e, p.x); }
          if (e.kind === 'shearling' && e.lost > 4.2 && !CR.some(q => q.state === 'carried')) { const k = CR.find(q => q.camp === here() && q.state === 'stands'); if (k) { k.e = e.id; put(k, 'carried'); g.ev({ k: 'crate', how: 'up', x: e.x, y: e.y }); } } return true;
        },
        red(q) { for (const p of POT) if (p.state === 'stands' && inRed(q, p.x, p.y, 0.45)) { put(p, 'falls'); fell = 1; S.say('pot falls'); g.ev({ k: 'pot', x: p.x, y: p.y }); for (const e of living(g)) if (hyp(e.x - p.x, e.y - p.y) < 2) dizzy(g, e, 1.5); } },
        die(e) { for (const c of CR) if (c.e === e.id) drop(c, 'broken'); },
        clear(i) { hid = amb = 0; for (const c of CR) if (c.camp === i && c.state === 'stands') drop(c, 'broken'); for (const b of BED) { b.tap = 0; b.k = 0; if (b.state === 'hides') put(b, 'flat'); } },
        step(dt) {
          if (hot > 0) hot -= dt; const L = living(g), f = g.phase === 'fight'; for (const b of BED) { if (b.state === 'flat' && b.t > 13) put(b, 'stands'); b.tap = f && b.state === 'stands' && !hid && b.x > g.ground.x0 && b.x < g.ground.x1 ? 1 : 0; b.f.state = b.state; if (b !== cur || !still && !hid) b.k = max(0, b.k - dt * 3); }
          S.noGive = g.wave >= g.waves;
          if (g.wave >= g.waves && f && !g._second && !corin && L.length === 1 && L[0].kind === 'shearling' && !L[0].enter) { const e = L[0]; calm(g, e); g.enemies.splice(g.enemies.indexOf(e), 1); T.focus = null; T.approach = false; corin = add(g, { kind: 'person', who: 'corin', x: e.x, y: e.y, state: 'gives', face: T.x > e.x ? 1 : -1 }); g.say('last shears', { wait: true }); g.ev({ k: 'gives', x: e.x, y: e.y }); }
          if (!f || !L.length) { hid = amb = 0; still = 0; return; }
          if (hid > 0) {
            hid += dt; g._warnT = max(g._warnT, 1.4); for (const h of g.heroes) { h.target = null; if (!h.cast && h.atkT >= 0) { h.atkT = -1; if (h.move === 'attack') g._move(h, 'idle'); } } if (hid > 1.2) S.say('they look');
            if (S.walk.go || T.focus || g._way.length && T.mode !== 'hull') out(); else if (hid > 10) { hid = 0; still = 0; put(cur, 'flat'); g.ev({ k: 'hide', how: 'found', x: T.x, y: T.y }); } return;
          }
          if (amb > 0) { amb -= dt; g._warnT = max(g._warnT, 0.8); return; }
          const b = BED.find(q => q.state === 'stands' && abs(T.x - q.x) < q.rx && abs(T.y - q.y) < q.ry + 0.2);
          if (b && !g._way.length && !T.approach) { cur = b; still += dt; b.k = min(1, still / 0.7); if (still > 0.7) { hid = 0.01; put(b, 'hides'); b.k = 1; T.focus = null; T.approach = false; g._later.length = 0; for (const e of L) { calm(g, e); e.lost = 0; } g.ev({ k: 'hide', how: 'in', x: T.x, y: T.y }); S.say('hidden'); } } else still = 0;
        },
        hold() { if (g.wave < g.waves) return false; if (!corin) { corin = add(g, { kind: 'person', who: 'corin', x: clamp(T.x + 4, g.ground.x0 + 1, g.ground.x1 - 1), y: 2.6, state: 'gives', face: -1 }); g.say('last shears', { wait: true }); } return corin.t < 2.2; },
        end: won => [won ? 1 : 0, nobodyFell(g), fell ? 0 : 1]
      }; S.hidden = () => hid; S.amb = () => amb; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  },
  /* =================================================================== 4-3 The Spare: it rolls through the team to the wall behind it. Choose the wall */
  '4-3': {
    teach: ['walls'],
    attach: g => stage(g, S => {
      const T = g.team, PL = []; let K = null, rollT = 3.2, roll = null, chain = 0, lit = 0, ever = 0, fresh = 0, near = null, hum = 0, first = true; const AIM = add(g, { kind: 'aimline', flat: 1, x: 0, y: 0, dx: 1, dy: 0, l: 0, on: 0, lit: 0, side: '' }); quiet(g, S, { x: 28, what: 'shelf', gift: { ult: 20 } });
      const A = () => K.d.attacks.find(a => a.name === 'Let Me');
      /* the line from the wheel through the team, as far as the wall */
      const aim = () => { const G = g.ground; let dx = T.x - K.x, dy = T.y - K.y; const l = hyp(dx, dy); if (l < 0.6) { dx = K.x > (G.x0 + G.x1) / 2 ? -1 : 1; dy = 0; } else { dx /= l; dy /= l; } const X0 = G.x0 + 1.3, X1 = G.x1 - 1.3, Y0 = 1.0, Y1 = 6.6; let b = 1e9, side = 'right'; const t = (v, n) => { if (v > 0.05 && v < b) { b = v; side = n; } }; if (dx > 1e-3) t((X1 - K.x) / dx, 'right'); if (dx < -1e-3) t((X0 - K.x) / dx, 'left'); if (dy > 1e-3) t((Y1 - K.y) / dy, 'front'); if (dy < -1e-3) t((Y0 - K.y) / dy, 'back'); return { dx, dy, l: b === 1e9 ? 1 : b, side }; };
      const start = sec => { const q = aim(); calm(g, K); K.hop = null; const r = red(g, K, A(), { dir: Math.atan2(q.dy, q.dx), len: q.l + 1.2, r: q.l + 1.2, w: 2.3, dur: sec, wheel: q }); K.wind = { a: A(), t: 0, dur: sec, red: r.id }; K.attack = 'Let Me'; K.dir = r.dir; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; g._warnT = max(g._warnT, sec + 1.2); };
      const wall = side => {
        const p = PL.find(q => q.side === side), f = p && p.state !== 'lit'; if (f) { put(p, 'lit'); lit++; ever = max(ever, lit); fresh = 1; g.say('wall ' + lit); } else S.say('same wall'); g.ev({ k: 'wall', side, fresh: f ? 1 : 0, n: lit, x: K.x, y: K.y }); roll = null; letgo(K);
        if (lit >= 4) { S.say('mill hums'); hum = 6; dizzy(g, K, 6); chain = 0; rollT = 3; fresh = 0; return; } if (chain > 0) { chain--; dizzy(g, K, 0.35); rollT = 0.05; return; }
        dizzy(g, K, fresh ? 3.5 : 1.1); rollT = fresh ? 2.6 : 2.2; fresh = 0; chain = K.phase > 1 ? 1 + (g.rnd() < 0.5 ? 1 : 0) : 0;
      };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'fifth_wheel'); near = comes(g, K, () => 1.6, 2.4); const G = g.ground, cx = (G.x0 + G.x1) / 2; [['left', G.x0 + 0.25, 3.8], ['right', G.x1 - 0.25, 3.8], ['back', cx, 0.12], ['front', cx, 7.45]].forEach((p, n) => PL.push(add(g, { kind: 'plate', side: p[0], x: p[1], y: p[2], n, state: 'dark', flat: p[0] === 'front' ? 1 : 0 }))); },
        red(q) { if (q.wheel && K && !K.dead) { roll = q.wheel; roll.left = roll.l; S.say('first roll'); g.ev({ k: 'roll4', enemy: K.id, x: K.x, y: K.y }); } },
        damage: (h, e, n) => e !== K ? n : K.stumble > 0 ? n * 1.2 : n * 0.8,
        step(dt) {
          if (!K) return; R.goal = { kind: 'wall', n: lit, max: 4 }; if (K.dead) { AIM.on = 0; return; } if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); }
          if (hum > 0) { hum -= dt; if (hum <= 0) { lit = 0; for (const p of PL) put(p, 'dark'); } }
          if (roll) { AIM.on = 0; hold(K, null); K.stumble = 0; g._move(K, 'walk'); K.vx = roll.dx * 18; K.vy = roll.dy * 18; const s = min(roll.left, 18 * dt); K.x += roll.dx * s; K.y += roll.dy * s; roll.left -= s; if (roll.left <= 1e-3) { K.vx = K.vy = 0; wall(roll.side); } return; }
          near(dt); AIM.on = !(K.stumble > 0) && rollT < 2.8 && !g.reds.some(q => q.wheel) && g.phase === 'fight' && !K.enter ? 1 : 0; if (AIM.on) { const q = aim(), w = PL.find(z => z.side === q.side); Object.assign(AIM, { x: K.x, y: K.y, dx: q.dx, dy: q.dy, l: q.l, side: q.side, lit: w && w.state === 'lit' ? 1 : 0 }); }
          if (g.reds.some(q => q.wheel)) return; if (!(K.stumble > 0)) rollT -= dt; if (rollT <= 0 && free(K) && !g.reds.length) { start(first ? 2.6 : chain || K.phase > 1 && fresh ? 1.35 : K.phase > 1 ? 1.6 : 1.9); first = false; rollT = 9; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), ever >= 4 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.15 })
  },
  /* =================================================================== 4-4 The Empty House: ring the cords as Otta hums. The tune ends where it begins */
  '4-4': {
    teach: ['tune'],
    attach: g => stage(g, S => {
      const T = g.team, COL = ['blue', 'gold', 'green'], SETS = [30, 57.5].map((x, s) => COL.map((c, n) => add(g, { kind: 'cord', set: s, n, colour: c, x: x + (n - 1) * 3.7, y: 1.7, state: 'hangs', tap: 0 }))), Q = add(g, { kind: 'tune', x: 0, y: 0, flat: 1, state: 'off', seq: [], show: [], i: 0, tone: 0 });
      const W = add(g, { kind: 'wardrobe', x: 36, y: 0.6, state: 'shut' }), D = [add(g, { kind: 'door4', x: 38, y: 1.2, state: 'shut', n: 0 }), add(g, { kind: 'door4', x: 63, y: 1.2, state: 'shut', n: 1 })]; let set = -1, done = 0, wrong = 0, inTune = 0, slow = 0, wait = 0, orders = -1, ears = 0, said = 0; quiet(g, S, { x: 23.5, what: 'heights', gift: { health: 0.12, points: 1 } });
      const make = n => { const r = [0, 1, 2]; for (let i = 2; i > 0; i--) { const j = Math.floor(g.rnd() * (i + 1)), t = r[i]; r[i] = r[j]; r[j] = t; } const seq = n ? [r[0], r[1], r[2], r[0]] : [r[0], r[1], r[0]], show = seq.slice(); if (n) show[3] = g.rnd() < 0.5 ? r[1] : r[2]; Q.seq = seq; Q.show = show; };
      const hum = () => { put(Q, 'hums'); Q.i = 0; Q.k = -1; for (const c of SETS[set]) c.tap = 0; g.ev({ k: 'hums', n: set }); }, begin = s => { set = s; wrong = 0; Q.set = s; Q.x = SETS[s][1].x; make(s); wait = 0.9; put(Q, 'waits'); open(g, Q.x, 3.8); g.ground.x1 = s ? g.stage.len : 39; };
      const solved = () => { put(Q, 'done'); done++; ears = 1; for (const c of SETS[set]) { put(c, 'swings'); c.tap = 0; } g.say('tune ' + done); g.ev({ k: 'tune', n: done, x: Q.x, y: 1.7 }); g._points(3); g.party.charge = min(100, g.party.charge + 25); };
      const ring = c => {
        const ok = c.n === Q.seq[Q.i]; put(c, ok ? 'pulled' : 'wrong'); g.ev({ k: 'note', n: c.n, x: c.x, y: c.y, by: 'team', ok: ok ? 1 : 0 });
        if (ok) { Q.i++; slow = 0; if (Q.i === 3 && Q.seq.length === 4) S.say('last note'); if (Q.i >= Q.seq.length) solved(); return; }
        wrong++; if (inTune === 0) inTune = 1; g.ev({ k: 'wrong', x: c.x, y: c.y }); S.say('wrong note 1'); for (const h of g.heroes) bruise(g, h, 0.03);
        if (wrong === 2) { put(W, 'opens'); W.x = Q.x + 6; const e = g._add('shearling', W.x, 1.6, { hp: 0.8 }, false); e.rest = 1; e.road = 1; S.say('wardrobe'); } wait = 1.3; put(Q, 'waits');
      };
      return {
        wake(q, i) { if (i === 1 && ears) { ears = 0; for (const e of g.enemies) if (!e.dead && e.awake) { e.fx.stun = 4; g._move(e, 'stun'); } g._warnT = max(g._warnT, 4.6); } },
        hold() { const s = g.wave - 1; if (done > s) return false; if (set < s) begin(s); return true; },
        step(dt) {
          for (const c of g.things) if (c.kind === 'cord' && (c.state === 'swings' || c.state === 'pulled' || c.state === 'wrong') && c.t > (Q.state === 'done' ? 3 : 0.7)) put(c, 'hangs');
          if (W.state === 'opens' && W.t > 2.5) put(W, 'shut'); if (set < 0) return; const C = SETS[set];
          if (Q.state === 'done') { if (Q.t > 1.3 && !living(g).length) { put(D[set], 'open'); put(Q, 'off'); g.nextAt = null; g._clear(); } return; } if (Q.state === 'off') return;
          if (Q.state === 'waits') { if (abs(T.x - Q.x) < 7) { g.nextAt = null; wait -= dt; } if (wait <= 0) { if (!said) { said = 1; g.say('hums'); } else if (set === 1) S.say('second tune'); hum(); } return; }
          if (Q.state === 'hums') { const k = Math.floor((Q.t - 0.3) / 0.72); if (k > Q.k && k >= 0) { Q.k = k; if (k < Q.show.length) { const c = C[Q.show[k]]; put(c, 'swings'); c.t = 0; g.ev({ k: 'note', n: c.n, x: c.x, y: c.y, by: 'otta', ok: 1 }); } else { put(Q, 'plays'); slow = 0; orders = g.stat.orders; for (const c of C) c.tap = 1; } } return; }
          /* the team rings the cord where it stops, once for each order. After a long time the arrow shows the right one */
          slow += dt; if (!g._way.length && g.stat.orders !== orders && !T.approach) { let b = null, bd = 1.5; for (const c of C) { const d = hyp(c.x - T.x, (c.y - T.y) * 0.8); if (d < bd) { bd = d; b = c; } } orders = g.stat.orders; if (b) ring(b); }
          if (Q.state === 'plays') { if (slow > 9 && !Q.again) { Q.again = 1; wait = 0.2; put(Q, 'waits'); Q.keep = Q.i; } else if (slow > 14 || wrong > 1 && slow > 2) { const c = C[Q.seq[Q.i]]; g.nextAt = { x: c.x, y: c.y, exact: true }; } else g.nextAt = null; } else if (Q.state !== 'done') g.nextAt = null; if (Q.state === 'plays' && slow === 0) Q.again = 0;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), inTune ? 0 : 1]
      };
    }, { small: 1, byStar: 1.15, byRed: 1.15 })
  },
  /* =================================================================== 4-5 The Warm Lamp: four lamps, one phone, forty pictures */
  '4-5': {
    teach: ['lamps'],
    attach: g => stage(g, S => {
      const T = g.team, NEED = 40, CUT = 3.0, L = [[15.4, 1.5], [32.6, 1.5], [16.4, 6.0], [31.6, 6.0]].map((p, n) => add(g, { kind: 'lamp4', x: p[0], y: p[1], n, state: 'lit', cut: 0, tap: 0 })), B = add(g, { kind: 'bench4', x: 24, y: 0.9, state: 'copies', p: 0, max: NEED, cut: 0 });
      const WAVES = [[['snagling', 2], ['shearling', 1]], [['shearling', 2], ['bobbinjack', 1]], [['shearling', 3]]]; let p = 0, w = 0, next = 0, last = -1, scratch = 0, over = false, relit = 0, calmT = 0, thief = null; S.noGive = true; quiet(g, S, { x: 6, what: 'cup', gift: { health: 0.1, points: 2 } });
      const lampOf = (x, y) => L[(x > 24 ? 1 : 0) + (y > 3.8 ? 2 : 0)], dark = (x, y) => !over && lampOf(x, y).state !== 'lit' && hyp(x - B.x, y - B.y) > 2.2;
      const DK = add(g, { kind: 'dark4', x: 24, y: 7.6, flat: 1, state: 'on', lamps: L, bench: B, tall: 0, tallT: 0 });      // tall: x of the tall dark one who looks on (wish of S4). It does nothing
      const send = () => { const q = WAVES[min(w, WAVES.length - 1)], k = g._few('count') < 0.8 ? 0.6 : 1; w++; let i = 0; for (const l of q) for (let j = 0; j < max(1, Math.round(l[1] * k)); j++) g._enter(l[0], i % 2 ? -1 : 1, { hp: 1, attack: 1.4 }, (i++ >> 1) * 1.2); g.ev({ k: 'more', from: 'both' }); g._groupT = min(g._groupT, 12); g._since = 0; next = 14; };
      const R = { goal: null,
        damage: (h, e, n) => { if (e.job === 9) B.cut = max(0, B.cut - 0.07); return dark(e.x, e.y) ? n * 0.6 : n; },
        walk(e, dt) {      // two at a time go to the lamps, the others fight. Later one goes for the phone
          if (e.kind !== 'shearling' || over || g.phase !== 'fight') return false; let q = e.job ? e.job === 9 ? B : L[e.job - 1] : null;
          if (q && q !== B && q.state !== 'lit') q = e.job = 0; if (!q) { e.idle4 = (e.idle4 || 0) + dt; if (e.idle4 < 1.6) return false; const J = g.enemies.filter(z => !z.dead && z.job); if (p >= NEED * 0.6 && !J.some(z => z.job === 9) && (calmT <= 0)) { e.job = 9; thief = e; S.say('the phone'); } else if (J.length < 2) { let b = null, bd = 1e9; for (const l of L) if (l.state === 'lit' && !J.some(z => z.job === l.n + 1)) { const d = hyp(l.x - e.x, l.y - e.y) + g.rnd() * 5; if (d < bd) { bd = d; b = l; } } if (b) e.job = b.n + 1; } if (!e.job) return false; e.idle4 = 0; q = e.job === 9 ? B : L[e.job - 1]; }
          const tx = q.x + (e.x > q.x ? 0.7 : -0.7), ty = q === B ? q.y + 0.9 : q.y, d = hyp(tx - e.x, ty - e.y); e.small = max(e.small, 0.6); if (d > 0.35) { g._go(e, tx, ty, e.d.speed * 0.9, dt, 0.2, false); g._move(e, 'walk'); if (abs(e.vx) > 0.4) e.face = e.vx > 0 ? 1 : -1; return true; }
          e.vx = e.vy = 0; g._look(e, q.x); g._move(e, 'windup'); q.cutting = 0.2; q.cut += dt / (q === B ? CUT * 1.9 : CUT); if (q.cut >= 1) { q.cut = 0; e.job = 0; e.idle4 = -2; if (q === B) { scratch++; calmT = 12; g.ev({ k: 'scratch', x: B.x, y: B.y }); S.say('scratch'); p = max(0, p - 2); } else { put(q, 'out'); g.ev({ k: 'lamp', how: 'cut', n: q.n, x: q.x, y: q.y }); S.say('first cut'); if (!L.some(l => l.state === 'lit')) S.say('all dark'); } } return true;
        },
        step(dt) {
          if (g.wave < 1) return; let lit = 0; for (const q of L.concat(B)) { if (q.cutting > 0) q.cutting -= dt; else q.cut = max(0, q.cut - dt * 0.25); } if (calmT > 0) calmT -= dt; if (thief && thief.dead) { thief = null; calmT = max(calmT, 14); }
          for (const l of L) { if (l.state === 'lit') lit++; const d = hyp(T.x - l.x, T.y - l.y); l.tap = l.state === 'out' ? 1 : 0; if (l.state === 'out' && d < 1.7 && l.t > 0.4) { l.on = (l.on || 0) + dt; if (l.on > 0.35) { l.on = 0; put(l, 'lit'); l.cut = 0; relit++; lit++; g.ev({ k: 'lamp', how: 'lit', n: l.n, x: l.x, y: l.y }); S.say('light again'); } } else l.on = 0; }
          const DW = p >= NEED * 0.75 && !over ? L.slice(0, 2).find(l => l.state === 'out' && l.t > 0.8 && hyp(T.x - l.x, T.y - l.y) > 3) : 0; if (DW) { DK.tall = DW.x + (DW.n ? 1.4 : -1.4); DK.tallT = min(1, DK.tallT + dt); } else DK.tallT = max(0, DK.tallT - dt * 3);
          if (over) return; p = min(NEED, p + dt * lit * 0.19); B.p = Math.floor(p); B.lit = lit; R.goal = { kind: 'photo', n: B.p, max: NEED }; if (B.p !== last) { last = B.p; if (last) g.ev({ k: 'photo', n: last }); if (last >= 10) S.say('ten pictures'); if (last >= 20) S.say('twenty pictures'); if (last >= 30) S.say('thirty pictures'); }
          if (p >= NEED) { over = true; put(B, 'done'); g.say('all pictures'); for (const l of L) { put(l, 'lit'); l.tap = 0; } for (const e of living(g)) if (e.kind === 'shearling' && !e.enter) S.M.gives(e); else g._leave(e); return; }
          next -= dt; const n = living(g).length; if (g.phase === 'fight' && (n <= 1 || next <= 0 && n < 4) && g._groupT > 3) send();
        },
        hold: () => !over,
        end: won => [won ? 1 : 0, nobodyFell(g), scratch ? 0 : 1] }; return R;
    }, { small: 1, byStar: 1.15, byRed: 1.15 })
  },
  /* =================================================================== 4-6 Attention!: do what he shouts */
  '4-6': {
    teach: ['drill'],
    attach: g => stage(g, S => {
      const T = g.team, Q = add(g, { kind: 'drill', x: 0, y: 0, flat: 1, state: 'off', what: '', dir: 0, dur: 1, i: 0, of: 0 }); let K = null, lessonT = 5, done = 0, tries = 0, list = [], first = {}, gap = 0, near = null; quiet(g, S, { x: 28, what: 'swing', gift: { rope: 40 } });
      const SEC = { halt: 1.9, front: 2.5, march: 2.8 }, ask = () => {
        const w = list[Q.i], fast = K.phase > 1 ? 0.8 : 1; Q.what = w; Q.dur = SEC[w] * (first[w] ? fast : 1.35); first[w] = 1; Q.bad = 0; Q.ok = 0; put(Q, 'asks'); Q.t = 0; T.approach = false; T.focus = null; if (T.mode === 'focus') g._way.length = 0;
        if (w === 'front') {      // he hops to another side of the team: turn the front to him
          const G = g.ground; let x = K.x, y = K.y; for (let i = 0; i < 24; i++) { const a = g.rnd() * 6.28; x = T.x + Math.cos(a) * 3.3; y = T.y + Math.sin(a) * 2.7; if (x > G.x0 + 1.4 && x < G.x1 - 1.4 && y > 1 && y < 6.8 && abs(wrap(a - T.dir)) > 1.2) break; } x = clamp(x, G.x0 + 1.2, G.x1 - 1.2); y = clamp(y, 0.9, 6.9); Q.jump = { x0: K.x, y0: K.y, x1: x, y1: y, t: 0 }; Q.dir = Math.atan2(y - T.y, x - T.x); g._move(K, 'walk'); K.mt = 0;
        } else Q.jump = null;
        if (w === 'march') { const G = g.ground; for (let i = 0; i < 20; i++) { const a = g.rnd() * 6.28, d = 3.6 + g.rnd() * 1.6; Q.x = T.x + Math.cos(a) * d; Q.y = T.y + Math.sin(a) * d * 0.8; if (Q.x > G.x0 + 2 && Q.x < G.x1 - 2 && Q.y > 1.6 && Q.y < 6 && hyp(Q.x - K.x, Q.y - K.y) > 1.8) break; } Q.x = clamp(Q.x, G.x0 + 2, G.x1 - 2); Q.y = clamp(Q.y, 1.6, 6); }
        g.ev({ k: 'order4', what: w, x: K.x, y: K.y });
      };
      const missed = () => { K.z = 0; Q.jump = null; put(Q, 'missed'); letgo(K); g.ev({ k: 'ordermissed', what: Q.what, x: K.x, y: K.y }); S.say('lesson missed'); for (const h of g.heroes) bruise(g, h, 0.07); g._move(K, 'hit'); K.mt = 0; K.rest = 0.8; lessonT = 7; g._warnT = max(g._warnT, 1.4); };
      const good = () => { put(Q, 'done'); g.ev({ k: 'orderdone', what: Q.what, x: T.x, y: T.y }); Q.i++; gap = 0.35; if (Q.i >= list.length) { letgo(K); done++; g.say('lesson ' + min(3, done), { n: done }); g.ev({ k: 'salute', enemy: K.id, n: done, x: K.x, y: K.y }); dizzy(g, K, 5); K.salute = 5; lessonT = 6.5; g._points(2); } };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'general_nuisance'); near = comes(g, K, () => K.phase > 1 ? 3.4 : 2.8, 3.4); },
        damage: (h, e, n) => e !== K ? n : K.stumble > 0 ? n * 1.25 : n * 0.85,
        star(e, a) { if (e === K && K.phase > 1 && a.name === 'Lesson Two' && K.star) { K.star.dur = K.wind.dur = 1.05; } },
        red(q) { if (q.e === K && q.a.name === "Isaura's Trick") { K.pause = 1; } },
        step(dt) {
          if (!K) return; R.goal = { kind: 'lesson', n: min(3, done), max: 3 }; if (K.salute > 0) { K.salute -= dt; if (!(K.stumble > 0)) K.salute = 0; } if (K.dead) { put(Q, 'off'); return; } if (K.phase < 2 && K.hp <= K.hpMax * 0.5) { K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); }
          if (K.attack === "Isaura's Trick" && K.wind) S.say("isaura's trick"); if (K.pause && !K.wind) { K.pause = 0; if (free(K)) dizzy(g, K, 2); }
          const s = Q.state; if (s === 'off' || s === 'missed' && Q.t > 1) { if (s !== 'off') put(Q, 'off'); lessonT -= dt; if (lessonT < 1) g._warnT = max(g._warnT, 0.6); if (lessonT <= 0 && free(K) && !g.reds.length && !K.star) { tries++; const n = min(3, done + 1), F = ['halt', 'front', 'march']; list = []; for (let i = 0; i < n; i++) { let w; do w = tries === 1 ? 'halt' : tries === 2 && i === 0 ? 'march' : F[Math.floor(g.rnd() * 3)]; while (i && w === list[i - 1]); list.push(w); } Q.i = 0; Q.of = n; put(Q, 'bows'); hold(K); g._move(K, 'windup'); K.mt = 0; K.attack = 'Bow'; g._look(K, T.x); S.say('bows'); g.ev({ k: 'bow', n: tries, x: K.x, y: K.y }); } return; }
          if (s === 'missed') return; if (K.stumble > 0 || K.fx.stun > 0) { if (s === 'done' && Q.i >= list.length && Q.t > 0.8) put(Q, 'off'); return; }
          hold(K); g._warnT = max(g._warnT, 1.5); K.vx = K.vy = 0; Q.kx = K.x; Q.ky = K.y; if (s === 'bows') { if (Q.t > (tries === 1 ? 1.4 : 0.9)) ask(); return; } if (s === 'done') { gap -= dt; if (gap <= 0) ask(); return; }
          /* asks */
          const w = Q.what; if (w === 'halt') { if (Q.t > 0.7 && (S.walk.v > 0.8 || g._way.length)) Q.bad += dt; if (Q.bad > 0.12) { missed(); return; } if (Q.t >= Q.dur) good(); }
          else if (w === 'front') { const J = Q.jump; if (J) { J.t = min(1, J.t + dt / 0.4); K.x = J.x0 + (J.x1 - J.x0) * J.t; K.y = J.y0 + (J.y1 - J.y0) * J.t; K.z = Math.sin(J.t * PI) * 1.5; if (J.t >= 1) { K.z = 0; Q.jump = null; g._look(K, T.x); g._move(K, 'windup'); g.ev({ k: 'landed', enemy: K.id, x: K.x, y: K.y }); } } if (Q.t > 0.45 && abs(wrap(T.dir - Q.dir)) < 0.62 && !g._way.length) { Q.ok += dt; if (Q.ok > 0.12) { good(); return; } } if (Q.t >= Q.dur) missed(); }
          else { if (hyp(T.x - Q.x, T.y - Q.y) < 1.15) { good(); return; } if (Q.t >= Q.dur) missed(); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), done >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.15 })
  },
  /* =================================================================== 4-7 Loose Ends: a rope behind the team, a loop round the enemies */
  '4-7': {
    teach: ['loop'],
    attach: g => stage(g, S => {
      const T = g.team, R0 = trail(g, S, 24); let E = null, wait = 0, most = 0, breath = 9, jumps = 0; quiet(g, S, { x: 55, what: 'goatbell', gift: { rope: 30, health: 0.08 } });
      const COILS = [10, 22, 36, 48, 62, 74].map((x, n) => add(g, { kind: 'coil', x, y: 0.5, state: 'lies', n }));
      const spot = () => { const G = g.ground; let b = [T.x + 3, 4]; for (let i = 0; i < 20; i++) { const a = g.rnd() * 6.28, d = 2.8 + g.rnd() * 2.6, x = T.x + Math.cos(a) * d, y = T.y + Math.sin(a) * d * 0.8; if (x > G.x0 + 2 && x < G.x1 - 2 && y > 1.6 && y < 6.1) { b = [x, y]; break; } } return b; };
      const next = sec => { if (E) { E.gone = true; E.tap = 0; E.t = 0; } E = null; wait = sec; R0.stop('slips'); };
      const tie = P => {
        let cx = 0, cy = 0; for (const p of P) { cx += p.x; cy += p.y; } cx /= P.length; cy /= P.length; const L = living(g).filter(e => !e.enter && (inside(P, e.x, e.y) || hyp(e.x - cx, e.y - cy) < 1.1 || P.some(p => hyp(p.x - e.x, p.y - e.y) < 0.45))); g.ev({ k: 'loop4', x: cx, y: cy, n: L.length }); if (!L.length) { S.say('empty loop'); R0.cut(); return; }
        let mx = 0, my = 0; for (const e of L) { mx += e.x; my += e.y; } mx /= L.length; my /= L.length; my = clamp(my, 1.2, 6.4); most = max(most, L.length); S.say('loop', { n: L.length }); if (L.length >= 3) S.say('three in a loop');
        L.forEach((e, i) => { calm(g, e); e.hop = null; e.tied = 4.6; e.fx.stun = 4.6; g._move(e, 'stun'); const a = i / L.length * 6.28, r = L.length > 1 ? 0.55 : 0, x = mx + Math.cos(a) * r, y = my + Math.sin(a) * r * 0.7; e.shove = 0.25; e.sxv = (x - e.x) / 0.25; e.syv = (y - e.y) / 0.25; g.ev({ k: 'stumble', enemy: e.id }); });
        add(g, { kind: 'bundle', x: mx, y: my + 0.05, n: L.length, left: 4.6, ids: L.map(e => e.id), state: 'tied' }); g._warnT = max(g._warnT, 2.4); next(5.5);
      };
      const R = { goal: null,
        wake() { next(0.8); breath = 9; jumps = 0; }, clear() { next(1e9); for (const c of COILS) put(c, 'lies'); },
        step(dt) {
          R.goal = { kind: 'loop', n: min(3, most), max: 3 }; for (const q of g.things) if (q.kind === 'bundle' && !q.gone) { q.left -= dt; const L = g.enemies.filter(e => !e.dead && q.ids.includes(e.id)); if (q.left <= 0 || !L.length) { q.gone = true; q.t = 0; } else { let x = 0, y = 0; for (const e of L) { x += e.x; y += e.y; } q.x = x / L.length; q.y = y / L.length + 0.1; q.n = L.length; } }
          if (g.phase !== 'fight') return; if (!E) { wait -= dt; if (wait <= 0) { const p = spot(); E = add(g, { kind: 'ropeend', x: p[0], y: p[1], n: 0, state: 'waits', tap: 1 }); } }
          else if (E.state === 'waits') { if (hyp(T.x - E.x, T.y - E.y) < 1.15) { put(E, 'held'); E.tap = 0; R0.start(E.x, E.y); S.say('end taken'); g.ev({ k: 'rope', how: 'taken', x: E.x, y: E.y }); } else if (E.t > 14) next(0.6); }
          else { E.x = T.x; E.y = T.y; R0.step(); const P = R0.loop(); if (P) tie(P); }
          /* some coils breathe */
          breath -= dt; if (breath < 1.2 && jumps < 1 + (g.wave > 1 ? 1 : 0) && living(g).length < 5) { const c = COILS.filter(q => q.x > g.ground.x0 && q.x < g.ground.x1).sort((a, b) => abs(b.x - T.x) - abs(a.x - T.x))[0]; if (c && c.state === 'lies') put(c, 'breathes'); if (breath <= 0) { breath = 13; jumps++; if (c) { put(c, 'jumps'); const e = g._add('snagling', c.x, 1.3, { hp: 1, attack: 1.4 }, false); e.rest = 0.8; } } } for (const c of COILS) if (c.state === 'jumps' && c.t > 1) put(c, 'lies');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), most >= 3 ? 1 : 0] }; S.R0 = R0; return R;
    }, { small: 1, byStar: 1.15, byRed: 1.1 })
  },
  /* =================================================================== 4-8 The Floor Walks: the back half runs to the gate, the front half runs back. Who is dizzy rides in */
  '4-8': {
    teach: ['belt'],
    attach: g => stage(g, S => {
      const T = g.team, V = 1.45, MID = 3.8, BL = g.stage.groups.map((q, n) => add(g, { kind: 'belt', x: q.x, y: MID, w: 20, n, flat: 1, state: 'stands', run: 0 })), GT = g.stage.groups.map((q, n) => add(g, { kind: 'gate4', x: q.x + 10.2, y: 1.95, n, state: 'turns', spools: 0 })); let bites = 0, eaten = 0, bt = 0, stirred = false; quiet(g, S, { x: 55, what: 'orderbook', gift: { points: 3 } });
      const eat = (e, q) => {
        const thick = e.d.hp >= 1.6; if (thick) { S.say('too thick'); g.ev({ k: 'chewed', x: e.x, y: e.y }); put(q, 'chews'); knock(g, e, e.hpMax * 0.5); if (!e.dead) { e.shove = 0.35; e.sxv = -13; e.syv = 6; e.stumble = 0; e.fx.stun = 0; e.rest = 1; g._move(e, 'hurt'); } return; }
        eaten++; put(q, 'chews'); q.spools++; g.ev({ k: 'spool', x: e.x, y: e.y, n: eaten }); S.say('spool'); if (eaten === 3) S.say('three spools'); add(g, { kind: 'spool', x: q.x - 0.4, y: 1.9, n: q.spools, state: 'flies', of: q.n }); e.hp = 0; e.spun = 1; g._kill(e);
      };
      const R = { goal: null,
        wake(q, i) { put(BL[i], 'walks'); S.say('floor walks'); }, clear(i) { put(BL[i], 'stands'); if (i === 1 && !stirred) { stirred = true; g.say('something turns'); } },
        step(dt) {
          const i = g.wave - 1, b = BL[i], q = GT[i]; for (const z of BL) z.run += z.state === 'walks' ? V * dt : 0; for (const z of GT) if (z.state !== 'turns' && z.t > 1.1) put(z, 'turns'); if (g.phase !== 'fight' || !b) return; const G = g.ground, G1 = b.x + 10; if (bt > 0) bt -= dt; R.goal = { kind: 'spool', n: min(3, eaten), max: 3 };
          const s = T.y < MID ? 1 : -1, x = T.x; T.x += s * V * dt; G.keepTeam(T); const d = T.x - x; S.moved = d; for (const h of g.heroes) if (!h.down) h.x = clamp(h.x + d, G.x0 + h.r, G.x1 - h.r); else h.x = clamp(h.x + (h.y < MID ? 1 : -1) * V * dt, G.x0 + h.r, G.x1 - 2);
          if (T.y < MID && T.x > G1 - 2.5 && bt <= 0) { bt = 2; bites++; S.say('gate bites'); g.ev({ k: 'gatebite', x: T.x, y: T.y }); put(q, 'chews'); for (const h of g.heroes) { bruise(g, h, 0.1); if (!h.down) { h.x -= 3.5; h.y = min(6.8, h.y + 2.6); } } g._way.length = 0; T.x -= 4; T.y = 5.3; T.approach = false; S.moved = -4 + d; }
          for (const e of g.enemies) {
            if (e.dead || !e.awake || e.d.thing || e.enter || e.hop) continue; const back = e.y < MID, weak = e.stumble > 0 || e.fx.stun > 0; if (weak && back) { if (e.stumble > 0) e.stumble += dt * 0.55; else e.fx.stun += dt * 0.55; }
            e.x = clamp(e.x + (back ? 1 : -1) * V * (weak ? 1.9 : 1) * dt, G.x0 + e.r, G.x1 - e.r - (weak ? 0 : 0.9)); if (weak && back && e.x > G1 - 1.7) eat(e, q);
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), bites ? 0 : 1] }; return R;
    }, { small: 1, byStar: 1.15, byRed: 1.15 })
  },
  /* =================================================================== 4-9 The Great Snarl: take one end and walk round the knot to the other one */
  '4-9': {
    teach: ['ends'],
    attach: g => stage(g, S => {
      const T = g.team, R0 = trail(g, S, 40), E = [0, 1].map(n => add(g, { kind: 'ropeend', x: 0, y: 0, n, state: 'rests', tap: 0, boss: 1 })), F = add(g, { kind: 'roof', x: 24, y: 0, n: 0, flat: 1, state: 'dark' }); let K = null, held = -1, meets = 0, rest = 1.6, near = null, lines = [], lineT = 0, pullT = 9, pulled = null, twice = 0;
      const lay = () => { const s = g.rnd() < 0.5; [[-1, s], [1, !s]].forEach(([d, up], i) => { const q = E[i]; q.x = clamp(K.x + d * (6 + g.rnd() * 2.6), g.ground.x0 + 2, g.ground.x1 - 2); q.y = up ? 2.0 + g.rnd() * 0.8 : 5.4 + g.rnd() * 0.6; put(q, 'waits'); q.tap = 1; }); };
      const lose = () => { if (held < 0) return; const q = E[held]; q.x = clamp(T.x, g.ground.x0 + 2, g.ground.x1 - 2); q.y = clamp(T.y, 1.8, 6); put(q, 'waits'); q.tap = 1; q.no = 0.9; held = -1; R0.stop('slips'); S.say('rope lost'); g.ev({ k: 'rope', how: 'lost', x: q.x, y: q.y }); };
      const meet = () => { meets++; F.n = meets; put(F, 'light'); g.ev({ k: 'rope', how: 'meets', x: T.x, y: T.y, n: meets }); if (meets < 4) g.say('ends meet ' + meets); held = -1; R0.stop('tight'); for (const q of E) { put(q, 'rests'); q.tap = 0; } rest = K.phase > 2 ? 7 : 7.5; lineT = 6; for (const q of lines) S.M.snap(q); lines = []; pulled = null; dizzy(g, K, 4.6); g.ev({ k: 'dizzy', enemy: K.id, n: meets }); };
      S.tripped = () => lose();
      const R = { goal: null,
        wake() {
          K = g.enemies.find(e => e.kind === 'great_snarl'); K.y = 3.4; near = comes(g, K, () => 0, 1.1); const way0 = g.ground.way;
          /* nobody walks through a knot that is as big as a church: the way goes round it, in front or behind */
          g.ground.way = (ax, ay, bx, by) => { if (!K || K.dead) return way0(ax, ay, bx, by); const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? clamp(((K.x - ax) * dx + (K.y - ay) * dy) / l, 0, 1) : 0, R1 = 2.7; if (hyp(ax + dx * t - K.x, ay + dy * t - K.y) > R1 - 0.3 || t < 0.02 || t > 0.98 || abs(ax - K.x) < 1.6 && abs(bx - K.x) < 1.6) return [{ x: bx, y: by }]; const s = dx > 0 ? 1 : -1, y = by < K.y && (ay < K.y || by < 2.6) ? 1.5 : 6.1, W = []; if ((K.x - s * 2.5 - ax) * s > 0.3) W.push({ x: K.x - s * 2.5, y }); if ((bx - K.x - s * 2.5) * s > 0.3) W.push({ x: K.x + s * 2.5, y }); W.push({ x: bx, y: by }); return W; };
        },
        hurt(h, e, n, how) { if (e === K && how === 'byStar') lose(); return n; },
        star(e, a) { if (e === K && a.name === 'I Had It') twice = 1; },
        turned(e, a) { if (e === K && a.name === 'I Had It') twice = 0; },
        damage: (h, e, n) => e !== K ? n : K.stumble > 2 || meets && K.open ? n * 1.2 : n * 0.9,
        red(q) { if (q === pulled) { pulled = null; if (!K.dead) dizzy(g, K, 1.8); } },
        step(dt) {
          if (!K) return; R.goal = { kind: 'ends', n: min(3, meets), max: 3 }; if (K.dead) { for (const q of E) { q.tap = 0; put(q, 'rests'); } for (const q of lines) S.M.snap(q); lines = []; return; } const ph = K.phase; if (F.state === 'light' && F.t > 5) put(F, 'dark'); if (held < 0 && !pulled) near(dt); else if (K.d.speed) own(K, { speed: 0 });
          for (const q of E) if (q.no > 0) q.no -= dt;
          if (E.every(q => q.state === 'rests')) { rest -= dt; if (rest <= 0 && !(K.stumble > 0)) lay(); }
          else if (held < 0) { for (const q of E) if (q.state !== 'rests' && !(q.no > 0) && hyp(T.x - q.x, T.y - q.y) < 1.2) { held = q.n; put(q, 'held'); q.tap = 0; R0.start(q.x, q.y); S.say('end taken'); g.ev({ k: 'rope', how: 'taken', x: q.x, y: q.y }); break; } }
          else { const q = E[held], o = E[1 - held]; q.x = T.x; q.y = T.y; R0.step(); if (hyp(T.x - o.x, T.y - o.y) < 1.4) { meet(); return; } }
          if (ph > 2) for (const q of E) if (q.state === 'waits' || q.state === 'creeps') { const d = hyp(q.x - T.x, q.y - T.y); if (d < 5.5 && d > 0.2 && !(q.no > 0)) { if (q.state === 'waits') { put(q, 'creeps'); S.say('creeps'); } q.x = clamp(q.x + (q.x - T.x) / d * 1.25 * dt, g.ground.x0 + 1.8, g.ground.x1 - 1.8); q.y = clamp(q.y + (q.y - T.y) / d * 1.0 * dt, 1.8, 6); } }
          /* tighter: lines from the knot to the walls, each with a gap */
          if (ph === 2) { lineT -= dt; lines = lines.filter(q => q.state !== 'snaps'); if (lineT <= 0 && !lines.length && !(K.stumble > 0)) { const u = g.rnd() < 0.5; for (const s of [-1, 1]) { const x = K.x + s * 4.3, q = S.M.line(x, s > 0 ? u : !u, K, { boss: 1, left: 1e9 }); if (abs(T.x - x) < 0.7) { T.x = x + (T.x > x ? 0.8 : -0.8); } lines.push(q); put(q, 'tight'); } lineT = 12; S.say('tighter'); g.ev({ k: 'tline', how: 'tied', x: K.x, y: K.y }); } } else if (lines.length) { for (const q of lines) S.M.snap(q); lines = []; }
          /* do not pull: it pulls everybody into the middle. Walk out */
          if (ph > 1) { pullT -= dt; if (pullT <= 0 && free(K) && !g.reds.length && !pulled) { pullT = 17; const a = K.d.attacks.find(q => q.name === 'Do Not Pull'); pulled = red(g, K, a, { shape: 'circle', x: K.x, y: K.y, r: 4.1, dur: 3.3 }); K.wind = { a, t: 0, dur: 3.3, red: pulled.id }; K.attack = a.name; g._move(K, 'windup'); K.mt = 0; g._warnT = max(g._warnT, 4); } if (pulled) { const dx = K.x - T.x, dy = K.y - T.y, d = hyp(dx, dy); if (d > 2.6 && d < 4.4 && !g._way.length) { const v = 0.9 * dt, x = T.x; T.x += dx / d * v; T.y += dy / d * v; g.ground.keepTeam(T); S.moved = T.x - x; for (const h of g.heroes) if (!h.down) { h.x += T.x - x; h.y += dy / d * v; } } } }
          if (twice && !K.wind && !K.star && !(K.stumble > 0)) { twice = 0; const a = K.d.attacks.find(q => q.name === 'I Had It'); if (g._near(K) && !g.reds.length) { g._warn(K, a, true); twice = 0; if (K.star) K.star.dur = K.wind.dur = 1.15; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), meets >= 3 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  }
};
if (OLD) for (const k in RULES) OLD[k] = RULES[k];
root.HZRULES4 = RULES; if (node) module.exports = OLD || RULES;
})(typeof window !== 'undefined' ? window : globalThis);
