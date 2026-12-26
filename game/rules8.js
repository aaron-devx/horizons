/* Horizons: the small rules of the nine stages of chapter 8 "Terrace Road" (CH8.md). No drawing, no DOM. Loaded after rules7.js, takes the helpers HZR4, HZR6 and HZR7 and adds '8-1' to '8-9' to HZRULES.
 * rain() = what umbrellas and water pipes do, the same in all stages of the chapter: an open ferrule stops hits from the front and shields those behind it (e.guard = the side that it protects, it needs a moment to turn round). It must close to stab. Turned to in time, it stands closed for three seconds.
 *   The jet of a downspout pushes the whole team back, if it hits. Turned to in time, the pipe drinks its own water. An overflow leaves a cold puddle that slows.
 * Things (g.things) that are new: rain8 {k,want,state: light|heavy}, puddle8 {r,left}, surge8 {x,state: off|comes|runs,cut,cx,cy}, drain8 {state: pours|shut}, line8 {x0,x1}, cloth8 {x,y,r,on,n}, goat8 {n,hearts,go,state: walks|stands|eats|gone|home}, farmgate8 {state: shut|open}, gate8 {side,n,k,fill,f,state: ready|runs|open},
 *   curtain8 {k,state: falls|open}, tube8 {level,e}, word8 {text,e}, wave8 {x,y,dir}, ice8 {r,left}, prop8 {n,hp,state: stands|hit|broken}, slope8 {lean,k}, farmer8 {n}, lane8 {y,x,state: warn|runs|back}, toll8 {n,price,state: waits|paid|closed}, coins8 {r,left}, box8 {x,y,k}, sign8 {n,show}.
 * Events that are new: ting8 {enemy,x,y}, shut8 {enemy,x,y}, open8 {enemy,x,y}, umbdown {n,x,y}, wet8 {n,x,y}, pour {how:'on'|'off'}, jet8 {x,y}, gulp8 {x,y}, surge {how:'warn'|'cut'|'slides',n}, drain8 {x,y}, step8 {n,x,y}, bow8 {x,y}, dry8, goat {how:'bites'|'hit'|'lost'|'home',n,x,y}, farmgate {x,y},
 *   gate8 {how:'turns'|'runs',n,x,y}, washed {n,x,y}, curtain {x,y}, forty {how:'number'|'kneels'|'empty',n,x,y}, freeze {x,y}, behind8 {n}, roller {how:'warn'|'back'|'crash',x,y}, prop {how:'hit'|'breaks',n,x,y}, lean {n}, toll8 {how:'paid'|'poor'|'closed',n,x,y}, clang8 {x,y}, doors8 {how:'open'|'shut',x,y}, through8 {n,x,y}, price8 {how:'turns'|'stopped'|'up',n,x,y}, falls8 {x,y}, coins8 {x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules7.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, calm, hold, letgo, dizzy, red, stage, quiet, comes } = K4, { office, near, still } = K6, { wood, waves, finish } = K7;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), hurtless = (g, e) => e.hurtT <= 0 || e.move !== 'hurt';
/* the front of the team points at dir (0 = uphill), and somebody stands there */
const faces = (g, dir) => { const b = g.heroes.find(h => h.place === 'bow' && !h.down); return !!b && b.fx.stun <= 0 && abs(wrap(g.team.dir - dir)) < 0.96; };

/* ===================================================================== umbrellas, pipes and the rain */
const UMB = { front: 0.5, back: 1.2, shut: 1.5, roof: 0.55, turn: 1.25, sec: 3 }, PUD = { r: 1.15, life: 7 };
function rain(g, S) {
  const T = g.team, U = { shut: 0, jets: 0, pools: [], heavy: 0, slide: null, down: 1, sky: add(g, { kind: 'rain8', state: 'light', k: 0.4, want: 0.4 }) };
  const fresh = e => { const f = e.move === 'hit' && (e._um !== 'hit' || e.mt < e._ut); e._um = e.move; e._ut = e.mt; return f; };
  const isOpen = U.open = e => e.kind === 'ferrule' && !e.dead && !(e.shutT > 0) && !(e.stumble > 0) && !(e.fx.stun > 0) && !(e.wind && e.attack === 'Point');
  /* the whole team slides over the wet stones */
  U.push = (dx, dy, sec) => { g._way.length = 0; T.approach = false; T.focus = null; U.slide = { dx, dy, t: 0, dur: sec }; for (const h of g.heroes) if (!h.down) { h.atkT = -1; h.hurtT = sec * 0.7; g._move(h, 'hurt'); h.mt = 0; } };
  const slides = dt => {
    const q = U.slide, k0 = min(1, q.t / q.dur); q.t += dt; const k1 = min(1, q.t / q.dur), e = v => 1 - (1 - v) * (1 - v), d = e(k1) - e(k0), G = g.ground, x = T.x, y = T.y; T.x += q.dx * d; T.y += q.dy * d; G.keepTeam(T); const mx = T.x - x, my = T.y - y;
    for (const h of g.heroes) if (!h.down) { h.x = clamp(h.x + mx, G.x0 + h.r, G.x1 - h.r); h.y = clamp(h.y + my, 0.4, 7.2); h.home = true; h.homeT = 0; } S.moved = (S.moved || 0) + mx; g._way.length = 0; if (k1 >= 1) U.slide = null;
  };
  /* who stands under an open umbrella, behind its cloth */
  U.roof = e => { if (e.kind === 'ferrule' || e.boss || e.d.fly) return null; for (const u of g.enemies) if (isOpen(u) && u.awake && !u.enter && abs(u.y - e.y) < 1.5 && (e.x - u.x) * (u.guard || 1) < 0.35 && abs(e.x - u.x) < 2.1) return u; return null; };
  U.pool = (x, y) => { const G = g.ground, q = add(g, { kind: 'puddle8', flat: 1, x: clamp(x, G.x0 + 0.8, G.x1 - 0.8), y: clamp(y, 0.8, 6.8), r: PUD.r, left: PUD.life, state: 'lies' }); U.pools.push(q); if (U.pools.length > 5) U.pools[0].left = 0; return q; };
  U.walk = (e, dt) => {
    if (!U.heavy || e.boss || e.kind === 'ferrule' || e.kind === 'downspout' || e.d.fly || e.enter || e.roll7 || e.star || e.wind) return false;
    let u = null, bd = 1e9; for (const q of g.enemies) if (isOpen(q) && q.awake && !q.enter) { const d = hyp(q.x - e.x, q.y - e.y); if (d < bd) { bd = d; u = q; } } if (!u) return false;
    const k = e.id % 3 - 1, G = g.ground, d = S.W.goTo(e, clamp(u.x - u.guard * (1.05 + 0.3 * abs(k)), G.x0 + 0.6, G.x1 - 0.6), clamp(u.y + k * 0.62, 0.6, 7), 4.8, dt); e.small = max(e.small, 0.6); e.rest = max(e.rest, 0.4); if (d < 0.3) { e.face = u.guard; if (e.hurtT <= 0) g._move(e, 'idle'); S.say('they hide'); } return true;
  };
  U.step = dt => {
    const Y = U.sky; Y.want = U.heavy ? 1 : S.wet === undefined ? 0.4 : S.wet; Y.k += (Y.want - Y.k) * min(1, dt * 1.7); if (U.slide) slides(dt);
    for (const e of g.enemies) {
      if (e.dead) continue; const f = fresh(e); if (e.more8 && e.stumble > 0) { e.stumble += e.more8; g._warnT = max(g._warnT, e.stumble + 0.4); e.more8 = 0; } if (e.kind !== 'ferrule') continue;
      e.shine = U.heavy && e.awake && !e.enter ? 1 : 0; const want = T.x > e.x ? 1 : -1; if (!e.guard) e.guard = want; if (want !== e.guard && !e.wind) { e.turn8 = (e.turn8 || 0) + dt; if (e.turn8 > UMB.turn) { e.guard = want; e.face = want; e.turn8 = 0; } } else e.turn8 = 0;
      if (f && e.attack === 'Point' && !(e.shutT > 0)) e.shutT = 1.3; if (e.shutT > 0) e.shutT -= dt; const p = isOpen(e) ? 1 : 2; if (p !== e.phase) { e.phase = p; if (e.awake && !e.enter) g.ev({ k: p > 1 ? 'shut8' : 'open8', enemy: e.id, x: e.x, y: e.y }); }
    }
    for (let i = U.pools.length - 1; i >= 0; i--) { const q = U.pools[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; U.pools.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) h.fx.slow = max(h.fx.slow, 0.12); }
  };
  U.turned = (e, a) => { if (e.kind === 'ferrule' && a.name === 'Point') { e.shutT = UMB.sec; e.more8 = 1; S.say('it stands closed'); } else if (e.kind === 'downspout' && a.name === 'Water Jet') { e.more8 = 1; g.ev({ k: 'gulp8', x: e.x, y: e.y }); S.say('it drinks it'); } };
  U.damage = (h, e, n) => {
    if (e.kind === 'ferrule') {
      const o = isOpen(e); e.hitShut = o ? 0 : 1; if (!o) return n * UMB.shut; if ((h.x - e.x) * (e.guard || 1) < -0.15) { S.say('from behind'); return n * UMB.back; }
      if (!(g.t - (e.ting || -9) < 0.32)) { e.ting = g.t; U.tings = (U.tings || 0) + 1; g.ev({ k: 'ting8', enemy: e.id, x: e.x + e.guard * 0.6, y: e.y }); if (U.tings === 6) S.say('it stops everything'); } return n * UMB.front;
    }
    const u = U.roof(e); return u && (h.x - u.x) * (u.guard || 1) > -0.2 ? n * UMB.roof : n;
  };
  U.hurt = (h, e, how) => { if (!e || e.kind !== 'downspout' || how !== 'byStar' || e.attack !== 'Water Jet' || g.t - (U.jetAt || -9) < 0.8) return; U.jetAt = g.t; U.jets++; const a = Math.atan2(T.y - e.y, T.x - e.x); U.push(Math.cos(a) * 3 * U.down, Math.sin(a) * 1.1, 0.5); g.ev({ k: 'jet8', x: T.x, y: T.y }); S.say('washed back'); };
  U.red = q => { if (!q.a || !q.e) return; if (q.a.name === 'Overflow') U.pool(q.x, q.y); else if (q.a.name === 'Shake Dry') q.e.shutT = 1.6; };
  U.die = e => {
    if (e.kind !== 'ferrule' || e.left) return; if (e.hitShut) { U.shut++; g.ev({ k: 'umbdown', n: U.shut, x: e.x, y: e.y }); S.say('first closed'); }
    if (!U.heavy) return; const L = living(g).filter(q => q !== e && !q.boss && q.kind !== 'ferrule' && !q.enter && abs(q.x - e.x) < 2.6 && abs(q.y - e.y) < 1.9); if (L.length) { for (const q of L) dizzy(g, q, 2.8); g.ev({ k: 'wet8', n: L.length, x: e.x, y: e.y }); S.say('they stand in the rain'); }
  };
  return U;
}
/* puts the parts together: the helpers of chapter 4, paper of chapter 6, bark and parcels of chapter 7, the rain, and the own hooks of the stage */
function terrace(g, make, force) {
  return stage(g, S => {
    const N = S.N = office(g, S), W = S.W = wood(g, S), U = S.U = rain(g, S), R = make(S), q = Object.assign({}, R), look0 = g._look;
    g._look = function (e, x) { if (e.guard) { e.face = e.guard; return; } look0.call(this, e, x); };
    R.step = dt => { N.step(dt); W.step(dt); U.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { N.red(r); U.red(r); if (q.red) q.red(r, any); }; R.die = e => { N.die(e); W.die(e); U.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { N.turned(e, a); W.turned(e, a); U.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!e.roll7 || q.walk && q.walk(e, dt, gap) || U.walk(e, dt) || W.walk(e, dt) || N.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = U.damage(h, e, W.damage(h, e, N.damage(h, e, n))); return q.damage ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { N.hurt(h, e, how); W.hurt(h, e, how); U.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
/* a warning that a rule gives by hand: a red floor that stays where the big one stands */
const floor = (g, K, name, o) => { const a = AT(K, name); calm(g, K); K.attack = a.name; g._look(K, g.team.x); g._move(K, 'windup'); K.mt = 0; const q = red(g, K, a, Object.assign({ x: K.x, y: K.y }, o)); K.dir = q.dir; K.wind = { a, t: 0, dur: q.dur, red: q.id }; return q; };
const RULES = {
  /* =================================================================== 8-1 Lost Property: when it pours, the others hide under an umbrella. Take the umbrella away */
  '8-1': {
    teach: ['umbrella'],
    attach: g => terrace(g, S => {
      const U = S.U; let clock = 8; quiet(g, S, { x: 29, what: 'stand8', gift: { health: 0.12, points: 1 } });
      const R = { goal: null,
        step(dt) {
          R.goal = { kind: 'shut8', n: min(4, U.shut), max: 4 }; if (U.shut >= 4) S.say('four closed'); const L = living(g), a = g.phase === 'fight' && L.some(e => e.kind === 'ferrule'), b = a && L.some(e => e.kind !== 'ferrule');
          if (!a) { if (U.heavy) { U.heavy = 0; put(U.sky, 'light'); g.ev({ k: 'pour', how: 'off' }); } clock = min(clock, 7); return; } if (!b && !U.heavy) return;
          clock -= dt; if (clock > 0) return; U.heavy = U.heavy ? 0 : 1; clock = U.heavy ? 8 : 10; put(U.sky, U.heavy ? 'heavy' : 'light'); g.ev({ k: 'pour', how: U.heavy ? 'on' : 'off' }); if (U.heavy) { S.say('it pours'); for (const e of L) if (e.kind === 'ferrule') { e.shutT = 0; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), U.shut >= 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 8-2 Uphill Water: every 12 seconds the hill sends its rain down the steps. The front cuts it like a ship */
  '8-2': {
    teach: ['surge8'],
    attach: g => terrace(g, S => {
      const T = g.team, U = S.U, HOME = g.stage.len - 5, SU = add(g, { kind: 'surge8', flat: 1, x: 0, y: 3.8, state: 'off', k: 0 }), DR = add(g, { kind: 'drain8', x: HOME + 1.5, y: 0.7, state: 'pours' }); let next = 7, slid = 0, cuts = 0, home = 0, last = 0, had = {}, done = 0; U.down = 1.35; S.wet = 0.7; quiet(g, S, { x: 34, what: 'shelter', gift: { health: 0.12, points: 1 } });
      const R = { goal: null,
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; next = min(next, 3); g.say('to the drain'); } open(g, HOME - 0.6, 3.6); return true; },
        step(dt) {
          R.goal = { kind: 'slides8', n: slid, max: 0 }; if (home) { if (home === 1 && DR.t > 1.2) { home = 2; finish(g); } return; }
          if (last && g.phase !== 'fight' && T.x > HOME - 1.4) { home = 1; put(DR, 'shut'); put(SU, 'off'); g._points(1); g.ev({ k: 'drain8', x: DR.x, y: DR.y }); g.say('the drain'); return; }
          if (SU.state === 'off') { next -= dt * (g.phase === 'fight' || last ? 1 : 0.55); if (next <= 0) { put(SU, 'comes'); SU.cut = 0; done = 0; had = {}; g.ev({ k: 'surge', how: 'warn', n: 0, x: T.x + 9, y: 3.8 }); S.say('water comes'); } return; }
          if (SU.state === 'comes') { SU.x = T.x + 15; SU.k = min(1, SU.t / 2.3); if (SU.t > 2.3) { put(SU, 'runs'); SU.x = T.x + 14; } return; }
          SU.x -= 16 * dt; if (!done && SU.x < T.x + 1.3) {
            done = 1; if (faces(g, 0)) { cuts++; SU.cut = 1; SU.cx = T.x; SU.cy = T.y; g._points(1); for (const h of g.heroes) if (!h.down) g._gain(h, 5); g.ev({ k: 'surge', how: 'cut', n: cuts, x: T.x + 1.6, y: T.y }); S.say('they cut the water'); }
            else { slid++; U.push(-5.5, 0, 0.75); for (const h of g.heroes) bruise(g, h, 0.05); g.ev({ k: 'surge', how: 'slides', n: slid, x: T.x, y: T.y }); S.say('they slide'); }
          }
          for (const e of living(g)) if (!had[e.id] && !e.enter && e.z < 1.2 && SU.x < e.x) { had[e.id] = 1; if (SU.cut && e.x < SU.cx && SU.cx - e.x < 5 && abs(e.y - SU.cy) < 1.7) continue; if (e.roll7) { e.roll7 = null; letgo(e); } dizzy(g, e, 2); e.shove = 0.5; e.sxv = -6.5; e.syv = 0; knock(g, e, e.hpMax * 0.07); S.say('the water takes them too'); }
          if (SU.x < T.x - 16 || SU.x < g.ground.x0 - 5) { put(SU, 'off'); next = last ? 5.5 : 11.5; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), slid ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 8-3 The Parade: two steps and a hop, always on the white line. Under its silk it is dry */
  '8-3': {
    teach: ['parade'],
    attach: g => terrace(g, S => {
      const T = g.team, C = g.stage.groups[1].x, B = 0.6, Y = 3.8, CL = add(g, { kind: 'cloth8', x: C, y: Y, r: 2.35, state: 'off', on: 0, n: 0 }); add(g, { kind: 'line8', flat: 1, x: C, y: Y, x0: C - 11, x1: C + 11, state: 'lies' });
      let K = null, ph = 1, beat = 0, bt = 0, dir = -1, next = 3.2, turn = 0, steps = 0, tick = 0, down = 0, was = null, turnedBow = 0; S.wet = 0.55; quiet(g, S, { x: 28, what: 'stands8', gift: { health: 0.15 } });
      const landed = n => { if (n !== 'Grand Bow') return; down = turnedBow ? 3.8 : 3.1; turnedBow = 0; K.stumble = 0; calm(g, K); hold(K); g.ev({ k: 'bow8', x: K.x, y: K.y }); S.say('it waits for applause'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'parade_canopy'); K.y = Y; dir = T.x > K.x ? 1 : -1; put(CL, 'on'); g.say('parade'); },
        walk: e => e === K,
        turned(e, a) { if (e === K && a.name === 'Grand Bow') turnedBow = 1; },
        damage: (h, e, n) => e !== K ? n : down > 0 ? n * 1.55 : n * 0.95,
        step(dt) {
          R.goal = { kind: 'steps8', n: min(40, steps), max: 40 }; if (!K) return; CL.x = K.x; CL.y = K.y; if (K.dead) { put(CL, 'off'); return; } const G = g.ground;
          K.hopT = 0; K.turnTo = undefined; g._warnT = max(g._warnT, 1); K.y += (Y - K.y) * min(1, dt * 6); const dry = hyp(T.x - K.x, T.y - K.y) < CL.r + 0.1 ? 1 : 0; CL.on = dry; CL.n = steps;
          if (dry && down <= 0) { tick += dt; if (tick >= 1) { tick -= 1; for (const h of g.heroes) if (!h.down) g._heal(h, h.hpMax * 0.01, h); g.ev({ k: 'dry8', x: T.x, y: T.y }); S.say('dry under it'); } }
          bt += dt; if (bt >= B) { bt -= B; beat = (beat + 1) % 3; if (down <= 0) { if (dry && !(K.stumble > 0)) { steps++; if (steps === 20) S.say('20 steps'); else if (steps === 40) S.say('40 steps'); } g.ev({ k: 'step8', n: beat, x: K.x, y: K.y }); if (beat === 0) dir = K.x > G.x1 - 2.4 ? -1 : K.x < G.x0 + 2.4 ? 1 : abs(T.x - K.x) > 3.2 ? (T.x > K.x ? 1 : -1) : dir; } }
          if (was && !K.star) landed(was); was = K.star ? K.attack : null;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && down <= 0 && !K.wind && !K.star) { ph = K.phase = 2; turn = 0; next = 1; S.wet = 0.8; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('finale'); }
          if (down > 0) { down -= dt; K.z = max(0, K.z - dt * 6); if (hurtless(g, K)) g._move(K, 'lies'); if (down <= 0) { down = 0; letgo(K); K.rest = 0.6; next = 2.2; g._move(K, 'idle'); } return; }
          if (K.stumble > 0 || K.fx.stun > 0) { K.z = max(0, K.z - dt * 5); return; } if (K.wind && !K.star) { K.z = max(0, K.z - dt * 5); return; }
          const v = (ph > 1 ? 2.7 : 2.2) * (K.star ? 0.55 : 1) * (K.fx.slow > 0 ? 0.7 : 1), k = bt / B; K.x = clamp(K.x + dir * v * dt * (beat === 2 ? 1.25 : 0.55 + 0.9 * Math.sin(k * PI)), G.x0 + 1.2, G.x1 - 1.2); K.z = beat === 2 ? Math.sin(k * PI) * 0.95 : 0; if (!K.star) { K.face = dir; if (hurtless(g, K) && !(K.move === 'hit' && K.mt < 0.35)) g._move(K, beat === 2 ? 'hop' : 'walk'); }
          next -= dt; if (next > 0 || beat !== 0 || K.star || g.reds.length || abs(T.x - K.x) > 7) return; const O = ph > 1 ? ['Needles of Rain', 'Step, Step, Hop', 'Gold Fringe', 'Grand Bow', 'Step, Step, Hop'] : ['Step, Step, Hop', 'Gold Fringe', 'Step, Step, Hop', 'Grand Bow'], n = O[turn++ % O.length]; K.z = 0;
          if (n === 'Needles of Rain') { floor(g, K, n, { shape: 'ring', r: 15, r2: 2.75, dur: 2.7 }); S.say('needles'); next = 2.2; } else { g._warn(K, AT(K, n), n !== 'Gold Fringe'); next = ph > 1 ? 1.9 : 2.4; S.say(n === 'Grand Bow' ? 'it bows' : n === 'Gold Fringe' ? 'fringe' : 'count the steps'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), steps >= 40 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 8-4 Goats First: six goats walk home. They eat paper, and some enemies do not like that */
  '8-4': {
    teach: ['goats8'],
    attach: g => terrace(g, S => {
      const T = g.team, HOME = g.stage.len - 5, ROW = [1.3, 6.4, 2, 5.8, 1, 6.8], GRAZE = [-5.4, -3.4, -0.8, 1.6, 3.8, 5.8], PAPER = { curlbark: 1, parcelmite: 1, triplicate: 1 }, GO = ROW.map((y, n) => add(g, { kind: 'goat8', n, x: 2 + n * 0.75, y, state: 'walks', hearts: 3, face: 1, go: 0, bite: 0 })), FG = add(g, { kind: 'farmgate8', x: HOME + 1.6, y: 0.9, state: 'shut' });
      let last = 0, home = 0, lost = 0, run = null, next = 5, over = 0, overT = 0, eaten = 0, done = 0; S.wet = 0.3; quiet(g, S, { x: 39, what: 'cheese', gift: { health: 0.15 } });
      const goats = () => GO.filter(q => q.state !== 'gone' && q.state !== 'home'), go = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.15) { q.go = 0; return 0; } const m = min(d, v * dt) / d; q.x += dx * m; q.y += dy * m; q.go = v > 4 ? 2 : 1; if (abs(dx) > 0.15) q.face = dx > 0 ? 1 : -1; return d; };
      const off = () => { if (run) { run.e.job = 0; letgo(run.e); run = null; } next = g.range([5, 7]); }, scare = q => { lost++; put(q, 'gone'); q.face = -1; if (q.prey) { q.prey.by8 = 0; q.prey = null; } for (const z of goats()) z.hearts += lost > 1 ? 3 : 1; g.ev({ k: 'goat', how: 'lost', n: lost, x: q.x, y: q.y }); g.say('goat lost ' + min(3, lost)); };
      const R = { goal: null,
        hold() { if (g.wave < g.waves || done) return false; if (!last) { last = 1; put(FG, 'open'); g.ev({ k: 'farmgate', x: FG.x, y: FG.y }); g.say('to the farm'); } open(g, HOME - 2.2, 3.8); return true; },
        walk(e, dt) { if (!run || run.e !== e || run.st !== 'runs') return false; const q = run.q; if (S.W.goTo(e, q.x + (e.x < q.x ? -0.85 : 0.85), q.y + 0.1, 3.7, dt) > 0.35) return true; run.st = 'butts'; run.b = 0; hold(e, e.d.attacks[0]); e.face = q.x > e.x ? 1 : -1; g._move(e, 'windup'); e.mt = 0; return true; },
        step(dt) {
          R.goal = { kind: 'goats8', n: 6 - lost, max: 6 }; if (over) { overT += dt; if (over === 1 && overT > 1.3) { over = 2; g._end(false); } return; }
          if (lost > 2) { over = 1; off(); return; } if (done) { if (done === 1 && FG.t > 0.9) { done = 2; finish(g); } return; }
          for (const q of GO) {
            if (q.state === 'home') continue; if (q.state === 'gone') { if (q.t < 2.4) { q.x -= 7.5 * dt; q.go = 2; } else q.gone = true; continue; }
            if (last && g.phase !== 'fight') { put(q, 'walks'); go(q, HOME + 1.5, 2.3, 4.6, dt); if (q.x > HOME + 1.1) { put(q, 'home'); q.gone = true; home++; g.ev({ k: 'goat', how: 'home', n: home, x: q.x, y: q.y }); S.say('first goat home'); if (home >= 6 - lost) { done = 1; put(FG, 'full'); g._points(2); g.say(lost ? 'goats home' : 'six goats'); } } continue; }
            if (g.phase !== 'fight') { put(q, 'walks'); const x = min(HOME - 7, T.x - 1.6 - q.n * 0.7); if (x > q.x + 0.2) go(q, x, ROW[q.n], x - q.x > 4 ? 5.4 : 3.4, dt); else q.go = 0; continue; }
            let e = q.prey; if (e && (e.dead || e.enter || e.roll7 || hyp(e.x - q.x, e.y - q.y) > 3.2)) { e.by8 = 0; q.prey = e = null; } if (!e) for (const z of living(g)) if (PAPER[z.kind] && !z.enter && !z.roll7 && !z.by8 && hyp(z.x - q.x, z.y - q.y) < 2.3) { q.prey = e = z; z.by8 = 1; break; }
            if (e) { const d = go(q, e.x + (q.x < e.x ? -0.75 : 0.75), clamp(e.y + 0.12, 0.6, 7), 4.2, dt); if (d < 0.5) { if (q.state !== 'eats') { put(q, 'eats'); q.bite = 0.25; } q.go = 0; q.face = e.x > q.x ? 1 : -1; q.bite += dt; if (q.bite > 0.62) { q.bite = 0; g.ev({ k: 'goat', how: 'bites', n: q.n, x: e.x, y: e.y }); knock(g, e, e.hpMax * 0.34); S.say('it eats paper'); if (e.dead) { eaten++; if (eaten === 3) S.say('three eaten'); } } } continue; }
            put(q, run && run.q === q ? 'stands' : 'walks'); if (run && run.q === q && run.st === 'butts') { q.go = 0; continue; } const P = g.place || g.goal; if (P) go(q, clamp(P.x + GRAZE[q.n], g.ground.x0 + 0.8, g.ground.x1 - 0.8), clamp(ROW[q.n], 0.8, 6.9), 2.1, dt);
          }
          if (g.phase !== 'fight') { if (run) off(); return; }
          if (run) {
            const e = run.e, q = run.q; run.t += dt; if (e.dead || e.stumble > 0 || e.fx.stun > 0 || run.t > 11 || q.state === 'gone' || e.hp < run.hp - e.hpMax * 0.15) { if (e.dead || e.hp < run.hp - e.hpMax * 0.15 || e.stumble > 0) { g.ev({ k: 'goat', how: 'saved', n: q.n, x: q.x, y: q.y }); S.say('goat saved'); } off(); return; }
            if (run.st === 'butts') { if (hyp(e.x - q.x, e.y - q.y) > 1.6) { run.st = 'runs'; letgo(e); return; } run.b += dt; if (run.b > 1.35) { run.b = 0; g._move(e, 'hit'); e.mt = 0; q.hearts--; q.hitT = 0.4; g.ev({ k: 'goat', how: 'hit', n: q.n, x: q.x, y: q.y }); S.say('goat hit'); if (q.hearts <= 0) { scare(q); off(); } } else if (run.b > 0.5 && run.b < 0.6) { g._move(e, 'windup'); e.mt = 0; } } return;
          }
          next -= dt; if (next > 0) return; const L = living(g).filter(e => free(e) && !e.roll7 && !e.by8 && !e.d.fly), A = goats(); if (!L.length || !A.length) { next = 1.4; return; } const e = L.find(z => !PAPER[z.kind]) || L[Math.floor(g.rnd() * L.length)], q = A.sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; run = { e, q, st: 'runs', t: 0, b: 0, hp: e.hp }; e.job = 1; calm(g, e); S.say('after a goat');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), lost ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 8-5 The Farm Behind the Water: two cranks. Each turn sends a flood over its own half of the terrace, down to the edge */
  '8-5': {
    teach: ['gates8'],
    attach: g => terrace(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NEED = 3, GA = [-1, 1].map((s, i) => add(g, { kind: 'gate8', x: C + s * 4.6, y: 0.9, side: s, i, n: 0, k: 0, fill: 1, f: 0, state: 'ready', tap: 1 })), CU = add(g, { kind: 'curtain8', x: C, y: 0.3, state: 'falls', k: 0 }), M = waves(g, [[['ferrule', 1], ['curlbark', 2]], [['downspout', 1], ['wordmoth', 1], ['curlbark', 2]], [['half_landing', 1], ['parcelmite', 2]], [['ferrule', 1], ['curlbark', 2]], [['downspout', 2], ['curlbark', 1]]], { every: 19 });
      let washed = 0, total = 0, done = 0, home = 0, quietT = 0; S.wet = 0.35; quiet(g, S, { x: 6, what: 'lamp8', gift: { points: 2 } });
      const R = { goal: null, wake() { g.say('two gates'); },
        hold() { if (home) return false; if (!done) { if (M.left()) M.send(); return true; } open(g, C, 2.1); return true; },
        walk: e => !!e.wash,
        step(dt) {
          R.goal = { kind: 'gates8', n: total, max: NEED * 2 }; CU.k += (total / (NEED * 2) - CU.k) * min(1, dt * 2.4); const G = g.ground;
          if (home) { if (home === 1 && CU.t9 > 0.8) { home = 2; finish(g); } CU.t9 = (CU.t9 || 0) + dt; return; } if (done && g.phase !== 'fight') { if (near(T, C, 2.1) < 1.5) { home = 1; CU.t9 = 0; g.say('behind the water'); } return; }
          for (const q of GA) {
            if (q.state === 'ready') q.fill = min(1, q.fill + dt / 9); if (q.state !== 'runs') continue; q.f += dt * 12;
            for (const e of living(g)) { const d = (e.x - C) * q.side; if (q.had[e.id] || e.enter || e.z > 1.2 || d < 0.15 || d > q.f) continue; q.had[e.id] = 1; if (e.roll7) { e.roll7 = null; letgo(e); } if (e.kind === 'half_landing') { dizzy(g, e, 3.2); e.shove = 0.5; e.sxv = q.side * 5; e.syv = 0; continue; } calm(g, e); hold(e); e.stumble = 0; e.wash = q.side; e.flat = 0; }
            if (q.t > 1.8) put(q, q.n >= NEED ? 'open' : 'ready');
          }
          for (const e of living(g)) if (e.wash) { e.x += e.wash * 11.5 * dt; e.stumble = 0; g._move(e, 'stun'); if (e.x < G.x0 + 1.1 || e.x > G.x1 - 1.1) { const s = e.wash; e.wash = 0; letgo(e); washed++; g.ev({ k: 'washed', n: washed, x: e.x, y: e.y }); W0(e); g._leave(e); e.fled = s; e.keep = true; S.say(washed === 1 ? 'first one washed' : washed === 8 ? 'eight washed' : 'washed'); } }
          if (g.phase !== 'fight' || done) return; M.step(dt); const L = living(g), idle = !M.left() && !L.length, q0 = GA.filter(q => q.n < NEED && q.state === 'ready').sort((a, b) => b.fill - a.fill)[0]; g.nextAt = idle && q0 ? { x: q0.x, y: 2.3, exact: true } : null; if (idle) { quietT += dt; if (quietT > 3) S.say('turn the cranks'); }
          for (const q of GA) {
            const at = near(T, q.x, 2.3) < 1.75; q.near = at ? 1 : 0; if (q.state !== 'ready' || q.n >= NEED) continue; if (at && q.fill < 1) S.say('it must fill'); if (at && q.fill >= 1 && still(g, S)) { if (!q.on) { q.on = 1; g.ev({ k: 'gate8', how: 'turns', n: q.n, x: q.x, y: q.y }); } q.k += dt / 2.4; } else { q.on = 0; q.k = max(0, q.k - dt * 0.3); }
            if (q.k >= 1) { q.k = 0; q.on = 0; q.n++; q.fill = 0; q.f = 0; q.had = {}; total++; put(q, 'runs'); g._points(1); g.ev({ k: 'gate8', how: 'runs', n: total, x: q.x, y: q.y }); g.say('gate ' + total); if (total >= NEED * 2) { done = 1; for (const z of GA) z.tap = 0; put(CU, 'open'); g._second = null; g.nextAt = null; g.ev({ k: 'curtain', x: C, y: 0.5 }); for (const e of living(g)) { if (e.enter) { g._leave(e); continue; } if (!e.wash) dizzy(g, e, 4.5); } } }
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), washed >= 8 ? 1 : 0] }; const W0 = e => { if (e.word7) { const k = g.heroes[e.word7.h].skills[e.word7.s]; if (k) k.blank = 0; e.word7 = null; } }; return R;
    })
  },
  /* =================================================================== 8-6 Forty Fingers of Rain: the water climbs. At forty it kneels and pours. Be behind it */
  '8-6': {
    teach: ['forty'],
    attach: g => terrace(g, S => {
      const T = g.team, TU = add(g, { kind: 'tube8', state: 'off', level: 0, e: 0 }); let K = null, base = null, ph = 1, level = 8, empty = 0, behind = 0, pours = 0, was = null, said = 0, wv = null; const ICE = []; S.wet = 0.08; quiet(g, S, { x: 28, what: 'book8', gift: { ult: 12, points: 1 } });
      const ONE = ['ZERO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'], word = n => n < 20 ? ONE[n] : (n < 30 ? 'TWENTY' : n < 40 ? 'THIRTY' : 'FORTY') + (n % 10 ? '-' + ONE[n % 10] : '');
      const says = t => { for (const q of g.things) if (q.kind === 'word8') q.gone = true; add(g, { kind: 'word8', x: K.x, y: K.y, text: t, e: K.id, state: 'floats' }); g.ev({ k: 'forty', how: 'number', n: Math.floor(level), x: K.x, y: K.y }); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'full_measure'); base = comes(g, K, () => ph > 1 ? 2.4 : 2, 3.2); put(TU, 'on'); TU.e = K.id; S.wet = 0.5; g.say('measure'); },
        damage: (h, e, n) => e !== K ? n : empty > 0 ? n * 1.65 : n * 0.95,
        red(q) {
          if (!K || q.e !== K) return; if (q.a.name === 'Shower') { if (ph > 1) { const i = add(g, { kind: 'ice8', flat: 1, x: q.x, y: q.y, r: 1.5, left: 14, state: 'lies' }); ICE.push(i); g.ev({ k: 'freeze', x: q.x, y: q.y }); S.say('it freezes'); } else S.U.pool(q.x, q.y); }
          if (q.a.name !== 'Forty') return; pours++; const b = Math.cos(Math.atan2(T.y - K.y, T.x - K.x) - q.dir) < 0.12; if (b) { behind++; g._points(1); g.ev({ k: 'behind8', n: behind }); S.say(behind === 1 ? 'behind it' : 'behind it again'); } wv = add(g, { kind: 'wave8', flat: 1, x: K.x, y: K.y, dir: q.dir, len: q.len, state: 'runs' }); level = 0; empty = ph > 1 ? 3.8 : 4.3; K.wind = null; hold(K); g.ev({ k: 'forty', how: 'empty', n: 0, x: K.x, y: K.y }); S.say('it is empty');
        },
        step(dt) {
          for (const q of g.things) if (q.kind === 'word8') { if (K && q.e === K.id) { q.x = K.x; q.y = K.y; } if (q.t > 2.2) q.gone = true; } else if (q.kind === 'wave8' && q.t > 1.6) q.gone = true;
          for (let i = ICE.length - 1; i >= 0; i--) { const q = ICE[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; ICE.splice(i, 1); } }
          if (!K) return; TU.level = level; TU.x = K.x; TU.y = K.y; R.goal = { kind: 'forty', n: Math.floor(level), max: 40 }; if (K.dead) { put(TU, 'off'); S.wet = 0; return; } g._warnT = max(g._warnT, empty > 0 ? 0.9 : 0);
          /* on ice the team slides one step further than it wants */
          const ice = ICE.find(q => near(T, q.x, q.y) < q.r); if (ice && S.walk.go) { S.iceX = S.walk.x; S.iceY = S.walk.y; S.iceT = 0.25; } else if (S.iceT > 0) { S.iceT -= dt; if (ice && !g._way.length && !S.U.slide) { S.iceT = 0; S.U.push(S.iceX * 1.7, S.iceY * 1.1, 0.5); S.say('ice'); } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !(empty > 0) && !(K.wind && K.attack === 'Forty')) { ph = K.phase = 2; S.wet = 0.7; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('over the line'); }
          if (empty > 0) { empty -= dt; if (hurtless(g, K)) g._move(K, 'lies'); if (empty <= 0) { empty = 0; letgo(K); K.rest = 0.6; g._move(K, 'idle'); } return; }
          const now = K.star || K.wind ? K.attack : null; if (now && now !== was && now !== 'Forty') { level = min(39.4, level + (ph > 1 ? 4 : 5)); says(word(Math.floor(level))); } was = now; if (K.wind && K.attack === 'Forty') return;
          base(dt); level = min(40, level + dt * (ph > 1 ? 2.2 : 1.8)); if (level > 30) S.say('thirty'); if (Math.floor(level) >= 34 && said !== pours + 1) { said = pours + 1; says(word(Math.floor(level))); }
          if (level < 40 || K.wind || K.star || K.stumble > 0 || K.fx.stun > 0 || g.reds.some(q => q.e === K)) return; K.hopT = 0; if (K.hop) return; const dir = Math.atan2(clamp(T.y - K.y, -1.1, 1.1), T.x - K.x); floor(g, K, 'Forty', { shape: 'line', dir, len: 10.5, w: 3.7, dur: ph > 1 ? 2.3 : 2.7 }); g._move(K, 'kneel'); K.mt = 0; says('FORTY'); g.ev({ k: 'forty', how: 'kneels', n: 40, x: K.x, y: K.y }); S.say('it kneels');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), behind >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 8-7 The Slipping Field: everything slides to the low wall. What rolls down breaks the poles that hold it */
  '8-7': {
    teach: ['slope8'],
    attach: g => terrace(g, S => {
      const T = g.team, C = g.stage.groups[0].x, TIME = 70, X0 = C - 13, X1 = C + 13, PO = [1.05, 2.4, 3.8, 5.2, 6.55].map((y, n) => add(g, { kind: 'prop8', x: X0 + 1.9, y, n, hp: 2, state: 'stands' })), SL = add(g, { kind: 'slope8', flat: 1, x: C, y: 3.8, lean: 0, k: 0, state: 'holds' }), LA = add(g, { kind: 'lane8', x: 0, y: 0, state: 'off' }), WA = add(g, { kind: 'wall8', x: X0 + 1, y: 0.05, state: 'holds' });
      [0, 1, 2].forEach(n => add(g, { kind: 'farmer8', x: X0 + 1.1, y: [1.7, 3.2, 5.9][n], n, state: 'works' })); const M = waves(g, [[['downspout', 1], ['curlbark', 2]], [['ferrule', 1], ['parcelmite', 2]], [['downspout', 1], ['ferrule', 1], ['curlbark', 1]]], { every: 19 }); let on = 0, done = 0, broken = 0, next = 5, sent = 0, backs = 0, over = 0; S.wet = 0.8; quiet(g, S, { x: 5.5, what: 'beans', gift: { points: 2 } });
      const R = { goal: null, wake() { on = 1; g.say('the field slides'); }, hold() { if (done || over) return false; if (M.left()) M.send(); return true; },
        step(dt) {
          R.goal = { kind: 'field8', n: max(0, Math.ceil(TIME * (1 - SL.k))), max: 0 }; if (over) { if (over === 1 && SL.t > 1.3) { over = 2; g._end(false); } return; } if (!on || done || g.phase !== 'fight') { if (LA.state !== 'off') put(LA, 'off'); return; } M.step(dt); const G = g.ground, w = 3 - M.left(); if (w > sent) { sent = w; SL.lean = sent; g.ev({ k: 'lean', n: sent }); g.say('it leans ' + sent); }
          SL.k = min(1, SL.k + dt / TIME * (1 - 0.1 * broken)); if (SL.k > 0.5) S.say('half propped');
          /* the ground takes everybody along, slowly */
          const v = 0.24 * SL.lean * dt; if (v > 0 && !S.U.slide) { const x = T.x; T.x -= v; G.keepTeam(T); const m = T.x - x; S.moved = (S.moved || 0) + m; for (const w9 of g._way) w9.x = max(G.x0 + 1.2, w9.x + m); for (const h of g.heroes) if (!h.down) h.x = max(G.x0 + h.r, h.x + m); for (const e of living(g)) if (!e.enter && !e.roll7) e.x = max(G.x0 + 1, e.x - v); }
          /* a loose log, always on the row of a pole that still stands */
          if (LA.state === 'off') { next -= dt; if (next > 0 || SL.k > 0.95) return; const L = PO.filter(p => p.state !== 'broken'); if (!L.length) return; const p = L[Math.floor(g.rnd() * L.length)]; LA.p = p; LA.y = p.y; LA.x = X1 + 0.6; LA.v = 8 + 1.4 * SL.lean; put(LA, 'warn'); g.ev({ k: 'roller', how: 'warn', x: X1 - 1, y: p.y }); S.say('it rolls down'); return; }
          if (LA.state === 'warn') { if (LA.t > 2.5) { put(LA, 'runs'); LA.x = X1 + 0.6; } return; }
          if (LA.state === 'back') { LA.x += 12 * dt; for (const e of living(g)) if (!e.enter && !LA.had[e.id] && abs(e.x - LA.x) < 0.9 && abs(e.y - LA.y) < 1.1) { LA.had[e.id] = 1; knock(g, e, e.hpMax * 0.14); if (!e.dead) dizzy(g, e, 1.9); } if (LA.x > X1 + 1) { put(LA, 'off'); next = g.range([3.6, 5.2]) - 0.5 * SL.lean; } return; }
          if (LA.state === 'crash') { if (LA.t > 0.6) { put(LA, 'off'); next = g.range([3.8, 5.4]) - 0.5 * SL.lean; } return; } LA.x -= LA.v * dt;
          if (abs(LA.x - T.x) < 1.5 && abs(LA.y - T.y) < 1.55 && g._up() > 0) { if (faces(g, 0)) { backs++; LA.had = {}; put(LA, 'back'); g._points(1); g.ev({ k: 'roller', how: 'back', x: LA.x, y: LA.y }); S.say(backs === 1 ? 'they throw it back' : 'and another one'); } else { put(LA, 'crash'); g.ev({ k: 'roller', how: 'crash', x: LA.x, y: LA.y }); for (const h of g.heroes) if (!h.down && hyp(h.x - LA.x, h.y - LA.y) < 2.4) { bruise(g, h, 0.08); h.hurtT = 0.4; g._move(h, 'hurt'); } S.say('from the wrong side'); } return; }
          if (LA.x < LA.p.x + 0.7) { const p = LA.p; put(LA, 'crash'); p.hp--; put(p, p.hp > 0 ? 'hit' : 'broken'); if (p.hp <= 0) { broken++; g.ev({ k: 'prop', how: 'breaks', n: broken, x: p.x, y: p.y }); g.say('pole ' + min(3, broken)); if (broken >= 5) { over = 1; put(SL, 'falls'); put(WA, 'falls'); g.say('the wall falls'); } } else { g.ev({ k: 'prop', how: 'hit', n: p.n, x: p.x, y: p.y }); S.say('a pole is hit'); } }
          if (SL.k >= 1) win();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), broken ? 0 : 1] };
      const win = () => { done = 1; put(SL, 'done'); put(LA, 'off'); g.say('the wall holds'); g._points(2); for (const e of living(g)) if (!e.enter) dizzy(g, e, 4); }, step0 = R.step; R.step = dt => { step0(dt); if (on && !done && !over && SL.k >= 1) win(); }; return R;
    })
  },
  /* =================================================================== 8-8 Small Change: a slot takes one shining point and everybody waits. Then it takes two */
  '8-8': {
    teach: ['toll8'],
    attach: g => terrace(g, S => {
      const T = g.team, TH = g.stage.groups.map((q, n) => add(g, { kind: 'toll8', x: q.x + (n ? -1.5 : 1.5), y: 0.75, n, price: 1, state: 'waits', tap: 0 })); let paid = 0; S.wet = 0.45; quiet(g, S, { x: 37, what: 'names8', gift: { health: 0.15, points: 1 } });
      const pay = q => { if (paid >= 3) { g.ev({ k: 'toll8', how: 'closed', n: paid, x: q.x, y: q.y }); return; } if (g.sp < q.price) { q.no = 0.5; g.ev({ k: 'toll8', how: 'poor', n: q.price, x: q.x, y: q.y }); S.say('not enough'); return; } g.sp -= q.price; paid++; put(q, 'paid'); for (const z of TH) { z.price = min(3, paid + 1); if (paid >= 3) z.closed = 1; } g.ev({ k: 'toll8', how: 'paid', n: paid, x: q.x, y: q.y }); for (const e of living(g)) if (!e.enter) dizzy(g, e, 2.6); g.say('paid ' + paid); };
      const R = { goal: null, wake(q, i) { S.say(i ? 'the last bend' : 'walking stairs'); },
        tap(o) { if (g.phase !== 'fight' || o.type !== 'go') return false; const q = TH.find(z => z.x > g.ground.x0 && z.x < g.ground.x1 && abs(o.x - z.x) < 1.25 && o.y < z.y + 0.75); if (!q) return false; pay(q); return true; },
        step(dt) { R.goal = { kind: 'paid8', n: paid, max: 0 }; for (const q of TH) { if (q.no > 0) q.no -= dt; q.tap = g.phase === 'fight' && q.x > g.ground.x0 && q.x < g.ground.x1 && paid < 3 ? 1 : 0; q.poor = g.sp < q.price ? 1 : 0; if (q.state === 'paid' && q.t > 2.6) put(q, paid >= 3 ? 'closed' : 'waits'); } },
        end: won => [won ? 1 : 0, nobodyFell(g), paid ? 0 : 1] }; void T; return R;
    })
  },
  /* =================================================================== 8-9 The Price Has Changed: its doors stop everything from the front. Behind it hangs the box, and the shortest way leads through the doors */
  '8-9': {
    teach: ['doors8', 'box8'],
    attach: g => terrace(g, S => {
      const T = g.team, C = g.stage.groups[0].x, BX = add(g, { kind: 'box8', x: C, y: 3.8, state: 'off', k: 0 }), SG = add(g, { kind: 'sign8', x: C, y: 3.8, state: 'off', n: 406000, show: 406000 }); add(g, { kind: 'stone8', x: C - 9.5, y: 0.8, state: 'stands' });
      let K = null, base = null, ph = 1, st = '', t = 0, next = 1.8, turn = 0, openT = 0, lie = 0, through = 0, side0 = 0, tw = 0, up = 1, hits = 0, prices = 0, was = null, tries = 0; const COIN = []; S.wet = 0.6;
      const go = s => { st = s; t = 0; }, G = () => g.ground, behind = x => (x - K.x) * K.guard < -0.15, opens = sec => { openT = sec; K.wind = null; K.star = null; go('open'); g.ev({ k: 'doors8', how: 'open', x: K.x, y: K.y }); S.say('the doors hang open'); };
      const raises = () => { prices++; SG.n = [812000, 1218000, 2030000, 4060000][min(3, prices - 1)]; up = 1.3; g.ev({ k: 'price8', how: 'up', n: prices, x: K.x, y: K.y }); g.say('price ' + min(3, prices)); };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'tollkeeper'); K.guard = T.x > K.x ? 1 : -1; K.face = K.guard; base = comes(g, K, () => ph > 1 ? 1.9 : 1.6, 3.1); side0 = Math.sign(T.x - K.x); put(BX, 'on'); put(SG, 'on'); g.say('toll'); go('stands'); },
        /* a tap on the box or behind the open doors: the whole team goes there by the shortest way */
        tap(o) { if (!K || K.dead || o.type !== 'go' || !(openT > 0 || st === 'price')) return false; const bx = K.x - K.guard * 2.6; if ((o.x - K.x) * K.guard > 0.4 || abs(o.x - bx) > 3.4 || abs(o.y - K.y) > 3.6) return false; T.focus = null; g._walk(clamp(bx, G().x0 + 1.2, G().x1 - 1.2), openT > 0 ? K.y : clamp(o.y, 1.2, 6.4), 'go'); g.ev({ k: 'order', type: 'go', x: bx, y: K.y }); return true; },
        turned(e, a) { if (e !== K) return; if (a.name === 'Barrier') opens(4.2); else if (a.name === 'Iron Doors') opens(5.4); },
        damage: (h, e, n) => {
          if (e !== K) return n; const b = behind(h.x); if (b) { hits += n; return n * (st === 'price' ? 1.5 : 1.35); } if (openT > 0 || lie > 0 || K.stumble > 0) return n * 1.05; if (!(g.t - (K.clang || -9) < 0.34)) { K.clang = g.t; S.clangs = (S.clangs || 0) + 1; g.ev({ k: 'clang8', x: K.x + K.guard * 1.1, y: K.y }); if (S.clangs === 7) S.say('iron doors'); } return n * 0.45;
        },
        hurt: (h, e, n, how) => { if (e !== K || how === 'small' || up <= 1) return n; K.upT = g.t; return n * up; },
        red(q) {
          if (!K || q.e !== K) return; if (q.half) return; if (q.a.name === 'Across the Road') { K.wind = null; lie = ph > 2 ? 3.2 : 3.7; hold(K); go('lies'); g.ev({ k: 'falls8', x: K.x, y: K.y }); S.say('it lies across the road'); for (const h of g.heroes) if (!h.down && abs(h.y - K.y) < 1.8 && (h.x - K.x) * K.guard > 0 && abs(h.x - K.x) < 6.5) { S.say('in the doorway'); break; } }
          if (q.a.name === 'Two Hundred Years of Coins') { for (let i = 0; i < 6; i++) { const a = i * PI / 3 + 0.4, c = add(g, { kind: 'coins8', flat: 1, x: clamp(K.x + Math.cos(a) * 4, G().x0 + 1, G().x1 - 1), y: clamp(K.y + Math.sin(a) * 2.7, 0.8, 6.9), r: 1.05, left: 10, state: 'lies' }); COIN.push(c); } g.ev({ k: 'coins8', x: K.x, y: K.y }); S.say('coins roll'); }
        },
        walk(e) { return e === K && (st === 'price' || st === 'middle'); },
        step(dt) {
          if (!K) return; t += dt; R.goal = { kind: 'doors8', n: through, max: 1 }; for (let i = COIN.length - 1; i >= 0; i--) { const q = COIN[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; COIN.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) h.fx.slow = max(h.fx.slow, 0.12); }
          BX.x = K.x - K.guard * 1.5; BX.y = K.y; SG.x = K.x; SG.y = K.y; SG.show += (SG.n - SG.show) * min(1, dt * 2.6); if (K.dead) { put(BX, 'off'); put(SG, 'paid'); S.wet = 0.1; for (const q of COIN) q.left = min(q.left, 0.4); return; }
          K.hopT = 0; K.turnTo = undefined; const want = K.hp <= K.hpMax * 0.3 ? 3 : K.hp <= K.hpMax * 0.65 ? 2 : 1, s = Math.sign(T.x - K.x) || side0; K.phase = max(K.phase, ph);
          if (openT > 0 && s !== side0 && abs(T.y - K.y) < 1.7) { through++; g._points(1); g.ev({ k: 'through8', n: through, x: K.x, y: K.y }); g.say(through === 1 ? 'through the doors' : 'through again'); } side0 = s;
          if (openT > 0) { openT -= dt; K.stumble = max(K.stumble, min(openT, 0.3)); if (hurtless(g, K)) g._move(K, 'open'); g._warnT = 1; if (openT <= 0) { openT = 0; K.stumble = 0; K.rest = 0.6; tw = 0; next = 1.2; g._move(K, 'idle'); g.ev({ k: 'doors8', how: 'shut', x: K.x, y: K.y }); go('stands'); } return; }
          if (lie > 0) { lie -= dt; if (hurtless(g, K)) g._move(K, 'lies'); g._warnT = 1; if (lie <= 0) { lie = 0; letgo(K); K.rest = 0.7; next = 1.3; tw = 0; g._move(K, 'idle'); go('stands'); } return; }
          g._warnT = max(g._warnT, 1); if (K.wind && up > 1 && K.wind.a && K.wind.a.factor > 0) K.used8 = 1; else if (K.used8 && !K.wind && !K.star) { K.used8 = 0; up = 1; }
          if (want > ph && !K.wind && !K.star && st === 'stands') { ph = K.phase = want; turn = 0; next = 1.2; S.wet = ph > 2 ? 1 : 0.85; g.ev({ k: 'phase', enemy: K.id, n: ph }); g.say('phase' + ph); SG.n = ph > 2 ? 9999999 : max(SG.n, 1218000); return; }
          /* it turns round slowly */
          const w = T.x > K.x ? 1 : -1; if (w !== K.guard && !K.wind && !K.star && st === 'stands' && !(K.stumble > 0) && abs(T.x - K.x) > 0.5) { tw += dt; if (tw > (ph === 2 ? 1.7 : 2.4)) { tw = 0; K.guard = w; K.face = w; g.ev({ k: 'turns8', x: K.x, y: K.y }); } } else if (w === K.guard) tw = 0;
          if (st === 'price') {
            g._look(K, T.x); if (hurtless(g, K)) g._move(K, 'price'); SG.show = SG.n * (1 + 0.5 * min(1, t / 3)) + 13 * Math.floor(t * 30); BX.k = min(1, t / 3.2); if (hits > K.hpMax * 0.012) { letgo(K); K.rest = 0.4; SG.show = SG.n; next = 1.6; dizzy(g, K, 2.6); g._points(1); g.ev({ k: 'price8', how: 'stopped', n: prices, x: K.x, y: K.y }); S.say('the box'); go('stands'); } else if (t > 3.4) { letgo(K); raises(); K.rest = 0.4; next = 1; g._move(K, 'idle'); go('stands'); } return;
          }
          if (st === 'middle') { const d = 3.8 - K.y; if (abs(d) > 0.12 && t < 2.4) { K.y += clamp(d, -2.6 * dt, 2.6 * dt); g._move(K, 'walk'); return; } letgo(K); const g1 = K.guard > 0 ? 0 : PI, dur = ph > 2 ? 2.3 : 2.6, a = AT(K, 'Across the Road'); K.y = 3.8; const q = floor(g, K, 'Across the Road', { shape: 'line', y: 0.75, dir: g1, len: 6.8, w: 2.3, dur }), q2 = red(g, K, a, { shape: 'line', x: K.x, y: 6.85, dir: g1, len: 6.8, w: 2.3, dur: dur - 0.02 }); q2.half = 1; void q; g._move(K, 'tips'); K.mt = 0; S.say('it tips over'); go('stands'); return; }
          if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0) return; base(dt); next -= dt; if (next > 0 || g.reds.length || K.move === 'hit' && K.mt < 0.4 || w !== K.guard && tw > 0) return;
          const O = ph === 1 ? ['Barrier', 'Exact Change', 'The Price Has Gone Up', 'Barrier', 'Exact Change'] : ph === 2 ? ['Iron Doors', 'Across the Road', 'Barrier', 'The Price Has Gone Up', 'Exact Change'] : ['Two Hundred Years of Coins', 'Barrier', 'Across the Road', 'Iron Doors', 'The Price Has Gone Up'], n = O[turn % O.length], d = near(T, K.x, K.y) - K.r; g._warnT = max(g._warnT, 1);
          if (d > (n === 'Exact Change' || n === 'The Price Has Gone Up' ? 6 : n === 'Across the Road' ? 5 : 3.6)) { next = 0.3; if (++tries > 9) { tries = 0; turn++; } return; } tries = 0; turn++; next = ph === 1 ? 1.9 : ph === 2 ? 1.6 : 1.4;
          if (n === 'Barrier' || n === 'Iron Doors') { g._warn(K, AT(K, n), true); if (K.star) K.star.dur = K.wind.dur = 1.35; S.say(n === 'Barrier' ? 'barrier' : 'both doors'); } else if (n === 'Exact Change') { const a = AT(K, n); floor(g, K, n, { shape: 'arc', dir: Math.atan2(T.y - K.y, T.x - K.x), r: 6, ang: a.ang, dur: 1.75 }); S.say('exact change'); } else if (n === 'Two Hundred Years of Coins') { floor(g, K, n, { shape: 'ring', r: 6.6, r2: 2.9, dur: 2.2 }); S.say('the lid flies off'); }
          else if (n === 'Across the Road') { hold(K); go('middle'); } else { hits = 0; calm(g, K); hold(K, AT(K, n)); K.attack = n; go('price'); BX.k = 0; g.ev({ k: 'price8', how: 'turns', n: prices, x: K.x, y: K.y }); S.say('the number turns'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), through ? 1 : 0] }; void was; return R;
    })
  }
};
if (OLD) for (const k in RULES) OLD[k] = RULES[k];
root.HZR8 = { rain, terrace, faces, floor }; root.HZRULES8 = RULES; if (node) module.exports = OLD || RULES;
})(typeof window !== 'undefined' ? window : globalThis);
