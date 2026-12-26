/* Horizons: the small rules of the nine stages of chapter 9 "Stolen Property". No drawing, no DOM. Loaded after rules8.js, takes the helpers HZR4, HZR6, HZR7 and HZR8 and adds '9-1' to '9-9' to HZRULES.
 * archive() = what drawers and candles do, the same in all stages of the chapter: a slidejaw is hard while it is shut and soft while it is open (phase 2). It opens before it bites. Turned to in time, its jaw stays stuck open.
 *   A dripseal walks to a friend and presses a wax seal on it: the seal takes the next three hits, one skill breaks it at once, and all seals melt when their candle goes out. Hot drips leave wax on the floor that slows.
 * Things (g.things) that are new: drawer9 {side: back|front,k,state: sleeps|shakes|awake}, hugo9 {state: sleeps|peeks}, ladder9, wax9 {r,left}, shelf9 {n,k,out}, crank9 {n,a,b,k,state: ready|turns}, exit9 {state: shut|open}, ear9 {n,full,state: listens|loud|silent}, dark9 {x,y,r,k,state: off|on},
 *   seal9 {n,e,heat,state: cold|glows|broken}, jaws9 {x,state: waits|runs|held}, vault9 {state: shut|open}, shelfrow9 {x0,x1,k}, fallen9 {x,y,k}, desk9, phoebe9 {n,state: writes|starts|done}, page9 {x,y,z,seven,state: falls|lies|taken|eaten}, slot9 {n,letter,hero,state: shut|shakes|open}, rail9, gap9 {state: dark|lit}.
 * Events that are new: jaw9 {how:'open'|'shut'|'stuck',x,y}, sealon9 {x,y}, sealoff9 {how:'hit'|'skill'|'melts',n,x,y}, drip9 {x,y}, drawer9 {how:'shakes'|'wakes',n,x,y}, crank9 {how:'turns'|'done',n,x,y}, shelf9 {how:'out'|'in',n,x,y}, exit9 {x,y}, ear9 {how:'loud'|'full'|'empty',n,x,y}, hush9 {x,y}, dark9 {how:'on'|'off'},
 *   heat9 {n,x,y}, great9 {how:'cold'|'breaks',n,x,y}, jaws9 {how:'runs'|'held'|'free'|'bites',x,y}, vault9 {x,y}, push9 {how:'warn'|'hits',n,x,y}, meet9 {n,x,y}, book9 {x,y}, card9 {how:'line'|'blot'|'done',n,x,y}, page9 {how:'right'|'wrong'|'eaten',n,x,y}, filed9 {how:'in'|'out',hero,n,x,y}, count9 {n,x,y}, short9 {x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules8.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K8 = root.HZR8;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, calm, hold, letgo, dizzy, red, stage, quiet, comes } = K4, { office, near, still } = K6, { wood, waves, finish } = K7, { faces, floor } = K8;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), hurtless = (g, e) => e.hurtT <= 0 || e.move !== 'hurt';

/* ===================================================================== drawers and candles */
const JAW = { shut: 0.62, open: 1.5, stuck: 3.2, out: 1.6, bite: 0.9 }, WAX = { hits: 3, every: 8.5, r: 1.15, life: 7 };
function archive(g, S) {
  const T = g.team, D = { woken: 0, sealed: 0, broken: 0, pools: [], walls: [], drip: null, wake: null };
  const fresh = e => { const f = e.move === 'hit' && (e._am !== 'hit' || e.mt < e._at); e._am = e.move; e._at = e.mt; return f; };
  const isOpen = D.open = e => e.openT > 0 || e.stumble > 0 || e.fx.stun > 0 || !!(e.wind && e.attack === 'Shut' && e.wind.t > 0.3);
  const off = (e, how) => { if (!(e.seal9 > 0) && how !== 'hit') return; e.seal9 = 0; g.ev({ k: 'sealoff9', how, n: 0, x: e.x, y: e.y }); };
  /* a drawer in the wall (or in the low row at the front). It hears a team that walks close to it */
  D.wall = (x, side) => { const q = add(g, { kind: 'drawer9', x, y: side === 'front' ? 7.3 : 0.35, side, n: D.walls.length, k: 0, state: 'sleeps' }); D.walls.push(q); return q; };
  D.hears = (q, x, y) => abs(x - q.x) < 1.9 && (q.side === 'front' ? y > 2.9 : y < 4.7);
  D.rouse = q => { put(q, 'awake'); q.k = 1; D.woken++; const h = g.heroes.filter(o => !o.down).sort((a, b) => abs(a.x - q.x) - abs(b.x - q.x))[0]; if (h) bruise(g, h, 0.08); g.ev({ k: 'drawer9', how: 'wakes', n: D.woken, x: q.x, y: q.y }); S.say('a drawer wakes'); if (D.wake) D.wake(q); };
  D.walk = (e, dt) => {
    if (e.kind !== 'dripseal' || e.enter || e.dead) return false;
    if (e.press9 > 0) { e.press9 -= dt; if (hurtless(g, e)) g._move(e, 'seal'); if (e.press9 <= 0) { const q = e.to9; e.to9 = null; e.sealT = WAX.every; g._move(e, 'idle'); if (q && !q.dead) { q.seal9 = WAX.hits; q.by9 = e.id; D.sealed++; g.ev({ k: 'sealon9', x: q.x, y: q.y }); S.say('it seals a friend'); } } return true; }
    const q = e.to9; if (!q) return false; if (q.dead || q.left || q.seal9 > 0) { e.to9 = null; e.sealT = 1; return false; }
    e.small = max(e.small, 0.6); const d = S.W.goTo(e, q.x + (e.x > q.x ? 1 : -1) * (q.r + 0.5), clamp(q.y + 0.1, 0.5, 7.1), 4.4, dt); if (d < 0.3) { e.press9 = 0.65; e.face = q.x > e.x ? 1 : -1; } return true;
  };
  D.step = dt => {
    for (const e of g.enemies) {
      if (e.dead) continue; const f = fresh(e);
      if (e.kind === 'slidejaw') {
        if (e.openT > 0) e.openT -= dt; if (f && e.attack === 'Shut' && !(e.stumble > 0)) e.openT = max(e.openT || 0, JAW.bite);
        const p = isOpen(e) ? 2 : 1; if (p !== e.phase) { e.phase = p; if (e.awake && !e.enter) g.ev({ k: 'jaw9', how: p > 1 ? 'open' : 'shut', x: e.x, y: e.y }); }
      } else if (e.kind === 'dripseal' && e.awake && !e.enter) {
        if (e.sealT === undefined) e.sealT = 2 + g.rnd() * 1.6; if (g.phase !== 'fight') continue; e.sealT -= dt; if (e.sealT > 0 || e.to9 || e.press9 > 0 || !free(e)) continue;
        const L = living(g).filter(q => q !== e && q.kind !== 'dripseal' && !q.enter && !(q.seal9 > 0) && !q.boss && q.cls !== 'mini' && !q.flat).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0];
        if (L) e.to9 = L; else if (living(g).length === 1 && !e.feet9) { e.feet9 = 1; dizzy(g, e, 3.4); g.ev({ k: 'sealon9', x: e.x, y: e.y }); S.say('its own feet'); e.sealT = 9; } else e.sealT = 1.5;
      }
    }
    for (let i = D.pools.length - 1; i >= 0; i--) { const q = D.pools[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; D.pools.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) h.fx.slow = max(h.fx.slow, 0.12); }
    if (g.phase !== 'fight' && !g.result) for (const q of D.walls) {
      if (q.state === 'awake') continue; if (q.state === 'sleeps' && !q.past && abs(T.x - q.x) < 0.6 && !D.hears(q, T.x, T.y)) { q.past = 1; D.past = (D.past || 0) + 1; g.ev({ k: 'drawer9', how: 'past', n: D.past, x: q.x, y: q.y }); }
      if (D.hears(q, T.x, T.y)) { if (q.state === 'sleeps') { put(q, 'shakes'); g.ev({ k: 'drawer9', how: 'shakes', n: D.woken, x: q.x, y: q.y }); S.say('it shakes'); } q.k += dt / 0.55; if (q.k >= 1) D.rouse(q); }
      else { q.k = max(0, q.k - dt / 0.8); if (q.k <= 0 && q.state === 'shakes') put(q, 'sleeps'); }
    }
  };
  D.damage = (h, e, n, src) => {
    if (e.seal9 > 0) {
      if (src && src !== 'normal') { D.broken++; off(e, 'skill'); S.say('a skill breaks it'); return n; }
      if (!(g.t - (e.sealAt || -9) < 0.2)) { e.sealAt = g.t; e.seal9--; if (e.seal9 <= 0) off(e, 'hit'); else g.ev({ k: 'sealoff9', how: 'hit', n: e.seal9, x: e.x, y: e.y }); } return 0;
    }
    return e.kind === 'slidejaw' ? n * (isOpen(e) ? JAW.open : JAW.shut) : n;
  };
  D.turned = (e, a) => { if (e.kind === 'slidejaw' && a.name === 'Shut') { e.openT = JAW.stuck; g.ev({ k: 'jaw9', how: 'stuck', x: e.x, y: e.y }); S.say('the jaw is stuck'); } };
  D.red = q => {
    if (!q.a || !q.e) return; if (q.a.name === 'Pull Out') { q.e.openT = JAW.out; q.e.rest = max(q.e.rest, 1.1); }
    else if (q.a.name === 'Hot Drip') { const G = g.ground, w = add(g, { kind: 'wax9', flat: 1, x: clamp(q.x, G.x0 + 0.8, G.x1 - 0.8), y: clamp(q.y, 0.8, 6.8), r: WAX.r, left: WAX.life, state: 'lies' }); D.pools.push(w); if (D.pools.length > 5) D.pools[0].left = 0; g.ev({ k: 'drip9', x: w.x, y: w.y }); if (D.drip) D.drip(q.x, q.y, q.r); }
  };
  D.die = e => { if (e.kind !== 'dripseal') return; let n = 0; for (const q of g.enemies) if (q.by9 === e.id && q.seal9 > 0 && !q.dead) { off(q, 'melts'); n++; } if (n) S.say('the wax melts'); };
  return D;
}
/* puts the parts together: the helpers of chapter 4, paper of chapter 6, bark and moths of chapter 7, the archive, and the own hooks of the stage */
function stacks(g, make, force) {
  return stage(g, S => {
    const N = S.N = office(g, S), W = S.W = wood(g, S), D = S.D = archive(g, S), R = make(S), q = Object.assign({}, R);
    R.step = dt => { N.step(dt); W.step(dt); D.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { N.red(r); D.red(r); if (q.red) q.red(r, any); }; R.die = e => { N.die(e); W.die(e); D.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { N.turned(e, a); W.turned(e, a); D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!e.roll7 || q.walk && q.walk(e, dt, gap) || D.walk(e, dt) || W.walk(e, dt) || N.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, W.damage(h, e, N.damage(h, e, n)), src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { N.hurt(h, e, how); W.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
/* the team stands at a thing for some seconds and turns it. q.k goes from 0 to 1. gives true when it is done */
const work = (g, S, q, x, y, sec, dt, ev) => { const at = near(g.team, x, y) < 1.75; q.near = at ? 1 : 0; if (at && still(g, S)) { if (!q.on) { q.on = 1; g.ev(Object.assign({ x: q.x, y: q.y }, ev)); } q.k += dt / sec; } else { q.on = 0; q.k = max(0, q.k - dt * 0.3); } if (q.k < 1) return false; q.k = 0; q.on = 0; return true; };
const RULES = {
  /* =================================================================== 9-1 Two to Three: the drawers in the wall hear who walks close to them. On the other side of the corridor they sleep */
  '9-1': {
    teach: ['drawers9'],
    attach: g => stacks(g, S => {
      const T = g.team, D = S.D, HOME = g.stage.len - 4, HU = add(g, { kind: 'hugo9', x: 5.4, y: 0.9, state: 'sleeps' }), LA = add(g, { kind: 'ladder9', x: HOME + 0.6, y: 0.7, state: 'stands' }); let more = 0, home = 0, last = 0;
      for (const x of [9.5, 12.8, 16.1]) D.wall(x, 'back'); for (const x of [42.6, 45.6, 48.6]) D.wall(x, 'front'); D.wall(74, 'back'); D.wall(77, 'back'); quiet(g, S, { x: 20.2, y: 1.6, what: 'tea9', gift: { health: 0.12, points: 1 } });
      D.wake = () => { if (g.wave < g.waves) more = min(3, more + 1); };
      const R = { goal: null,
        wake(q, i) { const l = more; more = 0; for (let k = 0; k < l; k++) g._enter('slidejaw', k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k * 0.9); if (l) S.say('it brought a friend'); void i; },
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the ladder'); } open(g, HOME, 2.6); return true; },
        step(dt) {
          void dt; R.goal = { kind: 'woken9', n: D.woken, max: 3 }; if (HU.state === 'sleeps' && T.x > 7.6) { put(HU, 'peeks'); S.say('hugo peeks'); }
          if (home) { if (home === 1 && LA.t9 > 0.7) { home = 2; finish(g); } LA.t9 = (LA.t9 || 0) + dt; return; } if (last && g.phase !== 'fight' && near(T, HOME, 2.6) < 1.7) { home = 1; LA.t9 = 0; g.say('the ladder'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), D.woken <= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 9-2 Shelf Mark: four shelves on rails, three cranks, and each crank moves two shelves */
  '9-2': {
    teach: ['cranks9'],
    attach: g => stacks(g, S => {
      const T = g.team, C = g.stage.groups[0].x, DEEP = 4.3, SH = [-9, -3, 3, 9].map((d, n) => add(g, { kind: 'shelf9', x: C + d, y: 0.2, n, out: n === 0 || n === 3 ? 1 : 0, k: n === 0 || n === 3 ? 1 : 0, sy: n === 0 || n === 3 ? 4.5 : 0.2, state: 'rests' })), CR = [-6, 0, 6].map((d, n) => add(g, { kind: 'crank9', x: C + d, y: 0.9, n, a: n, b: n + 1, k: 0, state: 'ready', tap: 1 })), EX = add(g, { kind: 'exit9', x: C + 12.4, y: 0.5, state: 'shut' });
      const M = waves(g, [[['slidejaw', 1], ['triplicate', 1]], [['wellspit', 1], ['slidejaw', 1]], [['slidejaw', 1], ['nayblock', 1], ['triplicate', 1]], [['wellspit', 1], ['slidejaw', 2]]], { every: 20 }); let turns = 0, done = 0, home = 0, quietT = 0; quiet(g, S, { x: 6, what: 'trolley9', gift: { points: 2 } });
      const R = { goal: null, wake() { g.say('four shelves'); },
        hold() { if (home) return false; if (!done) { if (M.left()) M.send(); return true; } open(g, EX.x, 2.1); return true; },
        step(dt) {
          R.goal = { kind: 'shelves9', n: SH.filter(q => !q.out).length, max: 4 };
          for (const q of SH) {
            const k0 = q.k; q.k = q.out ? min(1, q.k + dt / 0.9) : max(0, q.k - dt / 0.9); if (q.k === k0) { if (q.state !== 'rests') put(q, 'rests'); continue; } put(q, 'moves'); q.sy = q.y + q.k * DEEP; if (!q.out) continue; const y1 = q.y + q.k * DEEP;
            for (const e of living(g)) { if (e.enter || e.z > 1.2 || abs(e.x - q.x) > 1 + e.r * 0.5 || e.y > y1 + 0.5 || (q.had || (q.had = {}))[e.id]) continue; q.had[e.id] = 1; if (e.roll7) { e.roll7 = null; letgo(e); } e.y = clamp(y1 + 0.8, 0.5, 7); knock(g, e, e.hpMax * 0.12); if (!e.dead) dizzy(g, e, 2.6); g.ev({ k: 'shelf9', how: 'hits', n: q.n, x: e.x, y: e.y }); S.say('the shelf hits'); }
          }
          if (home) { if (home === 1 && EX.t9 > 0.7) { home = 2; finish(g); } EX.t9 = (EX.t9 || 0) + dt; return; } if (done) { if (g.phase !== 'fight' && near(T, EX.x, 2.1) < 1.6) { home = 1; EX.t9 = 0; g.say('through the exit'); } return; } if (g.phase !== 'fight') return;
          M.step(dt); const L = living(g), idle = !M.left() && !L.length, want = CR.find(q => SH[q.n].out) || CR[1]; quietT = idle ? quietT + dt : 0; if (quietT > 1.5) S.say('turn the cranks'); g.nextAt = quietT > 3 ? { x: want.x, y: 2.3, exact: true } : null;
          for (const q of CR) if (q.state === 'turns') { if (q.t > 1) put(q, 'ready'); } else if (work(g, S, q, q.x, 2.3, 1.5, dt, { k: 'crank9', how: 'turns', n: turns })) {
            turns++; put(q, 'turns'); for (const n of [q.a, q.b]) { const s = SH[n]; s.out = s.out ? 0 : 1; s.had = {}; g.ev({ k: 'shelf9', how: s.out ? 'out' : 'in', n, x: s.x, y: s.y }); } g._points(1); g.say('crank ' + min(6, turns));
            if (SH.every(s => !s.out)) { done = 1; for (const z of CR) z.tap = 0; put(EX, 'open'); g._second = null; g.nextAt = null; g.ev({ k: 'exit9', x: EX.x, y: EX.y }); for (const e of living(g)) { if (e.enter) g._leave(e); else dizzy(g, e, 4.5); } }
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), turns <= 5 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 9-3 Quiet, Please: the lamp hears every skill. When its ear is full, it shouts. Then it is quiet itself */
  '9-3': {
    teach: ['ear9'],
    attach: g => stacks(g, S => {
      const T = g.team, EA = add(g, { kind: 'ear9', x: 0, y: 0, n: 0, full: 0, state: 'off' }), DA = add(g, { kind: 'dark9', flat: 1, x: 0, y: 0, r: 3.6, k: 0, state: 'off' }); let K = null, base = null, ph = 1, still9 = 9, shout = 0, was = null, turnedIt = 0, down = 0, cut0 = null; quiet(g, S, { x: 28, what: 'chair9', gift: { health: 0.15 } });
      const hears = () => ph < 2 || hyp(T.x - DA.x, T.y - DA.y) < DA.r;
      const loud = n => { if (!K || K.dead || down > 0 || shout) return; if (!hears()) { S.say('it hears nothing'); return; } const q = EA.n; EA.n = min(100, EA.n + n); still9 = 0; if (q < 60 && EA.n >= 60) { g.ev({ k: 'ear9', how: 'loud', n: EA.n, x: K.x, y: K.y }); S.say('the ear fills'); } };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'hushlamp'); base = comes(g, K, () => ph > 1 ? 1.3 : 1.5, 2.9); put(EA, 'listens'); g.say('quiet please'); },
        skill(h, slot, c) { loud(14 * max(1, c && c.k && c.k.points || 1)); void h; void slot; },
        damage: (h, e, n) => e !== K ? n : down > 0 ? n * 1.6 : n,
        turned(e, a) { if (e === K && a.name === 'QUIET') turnedIt = 1; },
        step(dt) {
          if (!K) return; R.goal = { kind: 'ear9', n: EA.full, max: 2 }; EA.x = K.x; EA.y = K.y; if (K.dead) { put(EA, 'off'); put(DA, 'off'); DA.k = max(0, DA.k - dt); return; } g._warnT = max(g._warnT, 0.6);
          if (g.cut && g.cut !== cut0) { loud(45); } cut0 = g.cut; still9 += dt; if (still9 > 1.4 && !shout && down <= 0) { const q = EA.n; EA.n = max(0, EA.n - 17 * dt); if (q > 0 && EA.n <= 0) g.ev({ k: 'ear9', how: 'empty', n: 0, x: K.x, y: K.y }); }
          DA.k += ((ph > 1 && down <= 0 ? 1 : 0) - DA.k) * min(1, dt * 2.5); DA.x += (K.x - DA.x) * min(1, dt * 5); DA.y += (K.y - DA.y) * min(1, dt * 5);
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !shout && down <= 0) { ph = K.phase = 2; put(DA, 'on'); DA.x = K.x; DA.y = K.y; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.ev({ k: 'dark9', how: 'on', x: K.x, y: K.y }); g.say('the lamp goes dark'); }
          if (was && !K.star) { was = null; shout = 0; down = turnedIt ? 5 : 3.8; turnedIt = 0; K.stumble = 0; calm(g, K); hold(K); EA.n = 0; put(EA, 'silent'); g.ev({ k: 'hush9', x: K.x, y: K.y }); S.say('it is quiet itself'); }
          if (down > 0) { down -= dt; if (hurtless(g, K)) g._move(K, 'hush'); g._warnT = max(g._warnT, 0.8); if (down <= 0) { down = 0; letgo(K); K.rest = 0.8; put(EA, 'listens'); g._move(K, 'idle'); } return; }
          if (shout) { if (K.star) was = 'QUIET'; else if (!was && !K.wind) shout = 0; return; }
          if (EA.n >= 100 && !(K.stumble > 0) && !(K.fx.stun > 0) && !g.cut) { shout = 1; EA.full++; put(EA, 'loud'); calm(g, K); K.rest = 0; g._warn(K, AT(K, 'QUIET'), true); if (K.star) K.star.dur = K.wind.dur = 1.7; was = 'QUIET'; g.ev({ k: 'ear9', how: 'full', n: EA.full, x: K.x, y: K.y }); g.say('the ear is full'); return; }
          base(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), EA.full <= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 9-4 Hot Wax: a cold seal is hard. A candle drips on the team, so: stand at the seal, walk out of the red, then break it while it glows */
  '9-4': {
    teach: ['wax9', 'glow9'],
    attach: g => stacks(g, S => {
      const T = g.team, D = S.D, HEAT = 7, HARD = 8, GR = g.stage.groups, SE = []; let broken = 0, cold = 0, ask = null, lack = 0, beat = 0; quiet(g, S, { x: 42, what: 'stamp9', gift: { points: 2 } });
      GR.forEach((q, i) => [-5, 5].forEach(d => SE.push(add(g, { kind: 'seal9', x: q.x + d, y: 0.5, n: SE.length, at: i + 1, e: HARD, heat: 0, state: 'cold', tap: 0 }))));
      const here = () => g.phase === 'fight' ? SE.filter(q => q.at === g.wave && q.state !== 'broken') : [];
      const brk = (q, hot) => { put(q, 'broken'); q.tap = 0; q.heat = 0; broken++; if (!hot) cold++; if (ask === q) ask = null; g.nextAt = null; g._points(1); g.ev({ k: 'great9', how: 'breaks', hot: hot ? 1 : 0, n: broken, x: q.x, y: q.y }); g.say('seal ' + broken); };
      D.drip = (x, y, r) => { for (const q of here()) if (hyp(x - q.x, y - 1.7) < r + 0.5) { q.heat = HEAT; if (q.state !== 'glows') put(q, 'glows'); g.ev({ k: 'heat9', n: q.n, x: q.x, y: q.y }); S.say('the seal glows'); } };
      const R = { goal: null, wake(q, i) { if (!i) g.say('four seals'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = here().find(z => abs(o.x - z.x) < 1.7 && o.y < 2) || null; if (!ask) return false; T.focus = null; g._walk(ask.x, 2, 'go'); return true; },
        hold: () => here().length > 0,
        step(dt) {
          R.goal = { kind: 'seals9', n: broken, max: 4 }; const L = here(); for (const q of SE) q.tap = L.includes(q) ? 1 : 0; if (!L.length) { ask = null; return; }
          for (const q of L) if (q.state === 'glows') { q.heat -= dt; if (q.heat <= 0) { q.heat = 0; put(q, 'cold'); g.ev({ k: 'great9', how: 'cold', n: q.n, x: q.x, y: q.y }); } }
          const at = L.find(q => near(T, q.x, 2) < 1.9), rest = still(g, S), few = living(g).length;
          if (at && at.state === 'glows' && !g.reds.some(q => inRed(q, T.x, T.y, 0.3)) && (ask === at || rest && at.t > 0.7)) { brk(at, 1); return; }
          if (at && at.state === 'cold' && rest && (ask === at || !few)) { beat += dt; if (beat > 0.9) { beat = 0; at.e--; g.ev({ k: 'great9', how: 'cold', n: at.n, x: at.x, y: at.y }); S.say('cold wax is hard'); if (at.e <= 0) { brk(at, 0); return; } } }
          lack = g._second || g.enemies.some(e => !e.dead && e.kind === 'dripseal') ? 0 : lack + dt; if (lack > 2) { lack = 0; const q = GR[g.wave - 1]; g._enter('dripseal', T.x > q.x ? -1 : 1, { hp: q.hp * 1.4, attack: q.attack }); S.say('one more candle'); }
          const t = L.find(q => q.state === 'glows') || L.slice().sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x))[0]; g.nextAt = few <= 2 || t.state === 'glows' ? { x: t.x, y: 2, exact: true } : null;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), broken === 4 && !cold ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 9-5 Row Nine: the shelves close from behind. A Half Landing that lies flat holds them open for some seconds */
  '9-5': {
    teach: ['jaws9'],
    attach: g => stacks(g, S => {
      const T = g.team, HOME = g.stage.len - 4.5, J = add(g, { kind: 'jaws9', x: -7, y: 0, k: 0, state: 'waits' }), VA = add(g, { kind: 'vault9', x: HOME + 1.2, y: 0.4, state: 'shut' }); add(g, { kind: 'sign9', x: 11.5, y: 0.5, state: 'stands' }); let on = 0, touch = 0, safe = 0, held = 0, home = 0, last = 0;
      const bite = () => { touch++; safe = 3; held = 1.5; g.ev({ k: 'jaws9', how: 'bites', x: J.x, y: T.y }); S.say('the shelves bite'); for (const h of g.heroes) if (!h.down && h.x < J.x + 3.4) { bruise(g, h, 0.12); if (h.x < J.x + 1.2) h.x = J.x + 1.2; } g._way.length = 0; T.x = min(g.ground.x1 - 1.2, J.x + 3.2); S.moved = (S.moved || 0) + 1.8; J.x -= 1.4; };
      const R = { goal: null,
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the vault'); } open(g, HOME, 2.6); return true; },
        step(dt) {
          const fight = g.phase === 'fight', G = g.ground; safe -= dt; if (home) { if (home === 1 && VA.t > 0.9) { home = 2; finish(g); } return; }
          if (last && !fight && near(T, HOME, 2.6) < 1.8) { home = 1; put(VA, 'open'); put(J, 'held'); g.nextAt = null; g.ev({ k: 'vault9', x: VA.x, y: VA.y }); g.say('the vault'); return; }
          if (!on) { if (T.x > 9) { on = 1; J.x = T.x - 13; put(J, 'runs'); g.ev({ k: 'jaws9', how: 'runs', x: J.x, y: 3 }); g.say('the shelves close'); } return; }
          const gap = T.x - J.x; R.goal = { kind: 'gap9', n: max(0, Math.round(gap)), max: gap < 5 ? -1 : 99 };
          for (const e of living(g)) { if (e.kind !== 'half_landing') continue; if (!(e.flat > 0)) { e.held9 = 0; continue; } if (e.held9 || e.x - J.x > 15 || e.x > T.x + 7) continue; e.held9 = 1; held = 9; put(J, 'held'); g.ev({ k: 'jaws9', how: 'held', x: J.x, y: 3 }); S.say('it holds them'); }
          if (held > 0) { held -= dt; if (held <= 0) { put(J, 'runs'); g.ev({ k: 'jaws9', how: 'free', x: J.x, y: 3 }); } return; }
          J.x += dt * (fight ? 0.42 : gap > 15 ? 4.8 : gap > 9 ? 2.8 : 2.1); if (fight && J.x > G.x0) for (const e of living(g)) if (!e.enter && !e.roll7 && e.x < J.x + 0.7) { e.x = J.x + 0.75; if (!(e.jaw9 > g.t)) { e.jaw9 = g.t + 2.5; knock(g, e, e.hpMax * 0.12); if (!e.dead && !(e.flat > 0)) dizzy(g, e, 1.8); S.say('it bites them too'); } }
          if (safe <= 0 && g.heroes.some(h => !h.down && h.x < J.x + 0.55)) bite();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), touch === 0 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 9-6 Two Halves of a Good Dog: one health, two ends. They walk apart, then they push the shelf together. On a pile of books nobody is hurt */
  '9-6': {
    teach: ['dog9'],
    attach: g => stacks(g, S => {
      const T = g.team, HALF = 8.2, SR = add(g, { kind: 'shelfrow9', x: 0, y: 3.7, x0: 0, x1: 0, k: 0, state: 'off' }), BOOKS = []; let K = null, B = null, C = 0, a1 = null, a2 = null, ph = 1, st = 'free', stT = 0, next = 8, between = 0, hitNow = 0; quiet(g, S, { x: 28, what: 'bone9', gift: { health: 0.15 } });
      const step1 = (x, y) => BOOKS.some(q => q.state === 'lies' && hyp(q.x - x, (q.y - y) * 1.2) < 1.35), set = s => { st = s; stT = 0; };
      const end = () => { SR.k = 0; put(SR, 'off'); for (const e of [K, B]) if (e && !e.dead) letgo(e); set('free'); next = ph > 1 ? 8.5 : 11; };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; C = GR1.x; K = g.enemies.find(e => e.kind === 'bookends'); const G = g.ground; B = g._add('bookend_back', max(G.x0 + 1.4, C - 9), 3.6, { hp: 1, attack: q.attack }, false); B.awake = true; B.hpMax = K.hpMax; B.hp = K.hp; B.twin = 1; B.face = 1; own(B, { attacks: B.d.attacks.filter(a => a.name !== 'Bark').map(a => a.name === 'Wag' ? Object.assign({}, a, { phases: null }) : a) }); a1 = comes(g, K, () => ph > 1 ? 2.3 : 1.9, 3.2); a2 = comes(g, B, () => ph > 1 ? 2.3 : 1.9, 3.2); g.say('two halves'); },
        walk(e, dt) { if (st !== 'go' || e !== K && e !== B) return false; const s = e === K ? 1 : -1, d = S.W.goTo(e, C + s * HALF, 3.7, 6.2, dt); if (d < 0.25) e.face = -s; e.small = 9; return true; },
        hurt(h, e, n) { if ((e === K || e === B) && e.attack === 'Push' && (st === 'push' || st === 'slam')) { if (step1(h.x, h.y)) { S.say('up on the books'); return 0; } hitNow++; } return n; },
        red(q) { if (!q.a || q.a.name !== 'Push') return; set('slam'); const safe = hitNow < 2 ? 1 : 0; if (!safe) between++; hitNow = 0; g.ev({ k: 'push9', how: 'hits', safe, n: between, x: C, y: 3.7 }); },
        die(e) { if (e === K && B && !B.dead) { calm(g, B); g._kill(B); } else if (e === B && K && !K.dead) { calm(g, K); K.hp = 0; g._kill(K); } if (e === K || e === B) { put(SR, 'off'); SR.k = 0; } },
        step(dt) {
          for (let i = BOOKS.length - 1; i >= 0; i--) { const q = BOOKS[i]; q.left -= dt; if (q.state === 'falls') { q.k = min(1, q.k + dt / 0.45); if (q.k >= 1) put(q, 'lies'); } if (q.left <= 0) { q.gone = true; BOOKS.splice(i, 1); } }
          if (!K || !B) return; if (K.dead || B.dead) { R.goal = null; return; } const m = min(K.hp, B.hp); K.hp = B.hp = m; R.goal = { kind: 'dog9', n: between, max: 0 }; stT += dt;
          if (ph < 2 && m <= K.hpMax * 0.5 && st === 'free') { ph = 2; K.phase = B.phase = 2; next = min(next, 2.5); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('a good dog growls'); }
          if (st === 'free') { a1(dt); a2(dt); next -= dt; if (next <= 0 && !g.reds.length && !g.cut && free(K) && free(B)) { for (const e of [K, B]) { calm(g, e); hold(e); } set('go'); SR.x = C; SR.x0 = C - HALF; SR.x1 = C + HALF; put(SR, 'comes'); g.ev({ k: 'push9', how: 'warn', n: 0, x: C, y: 3.7 }); S.say('they walk apart'); } return; }
          g._warnT = max(g._warnT, 0.6);
          if (st === 'go') { if (hyp(K.x - C - HALF, K.y - 3.7) < 0.4 && hyp(B.x - C + HALF, B.y - 3.7) < 0.4 || stT > 3.2) { const a = AT(K, 'Push'); K.x = C + HALF; B.x = C - HALF; K.y = B.y = 3.7; K.attack = B.attack = 'Push'; for (const e of [K, B]) { e.face = e === K ? -1 : 1; g._move(e, 'windup'); e.mt = 0; } K.dir = PI; hitNow = 0; red(g, K, a, { shape: 'line', x: C - HALF + 0.9, y: 3.7, dir: 0, len: HALF * 2 - 1.8, w: 3.4, dur: ph > 1 ? 2 : 2.5 }); put(SR, 'warn'); g.say('between them'); set('push'); } return; }
          if (st === 'push') { if (stT > 4) end(); return; }
          if (st === 'slam') { SR.k = min(1, stT / 0.22); K.x = C + HALF + (1.15 - HALF) * SR.k; B.x = C - HALF - (1.15 - HALF) * SR.k; for (const e of [K, B]) g._move(e, 'hit'); if (SR.k >= 1) { put(SR, 'shut'); for (const e of [K, B]) dizzy(g, e, 3.8); for (let i = 0; i < 3; i++) BOOKS.push(add(g, { kind: 'fallen9', x: clamp(C + (i - 1) * 5 + (g.rnd() - 0.5) * 1.6, C - 7, C + 7), y: i % 2 ? 2.7 : 4.9, n: i, k: 0, left: 17, state: 'falls' })); S.say('books fall out'); set('dazed'); } return; }
          if (st === 'dazed') { SR.k = max(0, 1 - stT / 1.2); if (stT > 3.8) end(); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), between === 0 ? 1 : 0] }; const GR1 = g.stage.groups[1]; return R;
    })
  },
  /* =================================================================== 9-7 Due Back in Two Weeks: Phoebe writes seven lines. Ink on the desk, and she starts the line again. The team at the desk with its front to the ink stops it */
  '9-7': {
    teach: ['card9'],
    attach: g => stacks(g, S => {
      const T = g.team, C = g.stage.groups[0].x, DE = add(g, { kind: 'desk9', x: C, y: 1.5, state: 'stands' }), PH = add(g, { kind: 'phoebe9', x: C, y: 0.95, n: 0, k: 0, max: 7, state: 'waits' }), INK = [], EVERY = 8; let blots = 0, stops = 0, done = 0; quiet(g, S, { x: 6, what: 'kettle9', gift: { points: 2 } });
      const M = waves(g, [[['slidejaw', 1], ['wellspit', 1]], [['triplicate', 1], ['dripseal', 1]], [['wellspit', 1], ['half_landing', 1]], [['slidejaw', 1], ['wellspit', 1]], [['nayblock', 1], ['dripseal', 1]]], { every: 17 });
      const covers = s => near(T, C, 2.6) < 2.9 && Math.cos(T.dir) * s > 0.3;
      const blot = (x, how) => { blots++; PH.k = 0; put(PH, 'starts'); g.ev({ k: 'card9', how: 'blot', n: blots, x: C, y: 1.5 }); S.say(how); void x; };
      const R = { goal: null, wake() { put(PH, 'writes'); g.say('she writes'); },
        hold() { if (done) return false; if (M.left()) M.send(); return true; },
        step(dt) {
          R.goal = { kind: 'card9', n: PH.n, max: PH.max }; if (g.phase !== 'fight') return;
          for (let i = INK.length - 1; i >= 0; i--) { const q = INK[i]; if (q.state !== 'flies') { if (q.t > 0.8) { q.gone = true; INK.splice(i, 1); } continue; } q.k += dt / 1.9; const k = min(1, q.k); q.x = q.x0 + (C - q.x0) * k; q.y = q.y0 + (1.5 - q.y0) * k; q.z = 0.7 + Math.sin(k * PI) * 2.3; if (k > 0.84 && covers(q.side)) { put(q, 'stopped'); stops++; g.ev({ k: 'ink9', how: 'stopped', n: stops, x: q.x, y: q.y }); g._points(1); S.say('the front stops the ink'); } else if (k >= 1) { put(q, 'lands'); if (!done) blot(q.x, 'a blot'); } }
          if (done) { if (done === 1 && PH.t > 1.2) { done = 2; finish(g); } return; } M.step(dt);
          for (const e of living(g)) { if (e.kind === 'wellspit') { if (e.desk9 === undefined) e.desk9 = 3 + g.rnd() * 2; if (e.enter || e.dry) continue; e.desk9 -= dt; if (e.desk9 <= 0 && free(e) && INK.length < 2 && !g.enemies.some(q => q.star)) { e.desk9 = EVERY; g._look(e, C); g._move(e, 'hit'); e.mt = 0; e.small = max(e.small, 1); e.rest = max(e.rest, 0.5); INK.push(add(g, { kind: 'ink9', x: e.x, y: e.y, z: 0.7, x0: e.x, y0: e.y, side: e.x > C ? 1 : -1, k: 0, state: 'flies' })); g.ev({ k: 'ink9', how: 'flies', n: 0, x: e.x, y: e.y }); S.say('ink for the desk'); } }
            else if (e.kind === 'nayblock' && !e.enter) { const at = hyp(e.x - C, e.y - 1.9) < 1.7 && free(e); e.stamp9 = at ? (e.stamp9 || 0) + dt : 0; if (e.stamp9 > 4) { e.stamp9 = 0; blot(e.x, 'no on the card'); } } }
          PH.k += dt / 10; if (PH.state === 'starts' && PH.t > 0.8) put(PH, 'writes'); if (PH.k >= 1) { PH.k = 0; PH.n++; g.ev({ k: 'card9', how: PH.n >= PH.max ? 'done' : 'line', n: PH.n, x: C, y: 1.5 }); if (PH.n === 4) g.say('four lines'); if (PH.n >= PH.max) { done = 1; put(PH, 'done'); g._second = null; g.say('the card is finished'); for (const e of living(g)) { if (e.enter) g._leave(e); else dizzy(g, e, 4.5); } } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !blots ? 1 : 0] }; void DE; return R;
    })
  },
  /* =================================================================== 9-8 Crossed Sevens: many pages fall. Only the ones with a line through the seven are hers. Moths want them too */
  '9-8': {
    teach: ['sevens9'],
    attach: g => stacks(g, S => {
      const T = g.team, W = S.W, P = [], NEED = 6, LIE = 11; let got = 0, wrong = 0, eaten = 0, ask = null, drop = 1.2, n = 0, run = 0, done = 0; quiet(g, S, { x: 6, what: 'lamp9', gift: { points: 2 } });
      const M = waves(g, [[['wordmoth', 1], ['slidejaw', 1]], [['dripseal', 1], ['half_landing', 1]], [['wordmoth', 2]], [['slidejaw', 1], ['dripseal', 1]], [['wordmoth', 1], ['half_landing', 1]]], { every: 19 });
      const lies = () => P.filter(q => q.state === 'lies'), take = q => { ask = null; put(q, 'taken'); q.tap = 0; if (q.seven) { got++; g._points(1); g.ev({ k: 'page9', how: 'right', n: got, x: q.x, y: q.y }); g.say('page ' + got); } else { wrong++; g.ev({ k: 'page9', how: 'wrong', n: wrong, x: q.x, y: q.y }); S.say('a wrong page'); const s = g.stage.groups[0]; g._enter('slidejaw', q.x > T.x ? 1 : -1, { hp: s.hp * 0.8, attack: s.attack }); } };
      const fall = () => { const G = g.ground, right = P.filter(q => q.seven && (q.state === 'falls' || q.state === 'lies')).length; run = right >= 2 ? 9 : run + 1; const seven = right < 2 && (run > 2 || g.rnd() < 0.5) ? 1 : 0; if (seven) run = 0; let x = 0, y = 0, k = 0; do { x = G.x0 + 2 + g.rnd() * (G.x1 - G.x0 - 4); y = 1.4 + g.rnd() * 4.8; } while (k++ < 12 && P.some(q => hyp(q.x - x, q.y - y) < 2.1)); P.push(add(g, { kind: 'page9', x, y, z: 5, seven, n: n++, k: 0, state: 'falls', tap: 0 })); g.ev({ k: 'page9', how: 'falls', n, x, y }); };
      W.lure = e => { if (e.word7 || e.star || e.wind || !(g.phase === 'fight')) return null; const q = lies().filter(z => z.seven && z.t > 2.5 && z !== ask && (!z.moth || z.moth === e.id)).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; if (!q) return null; q.moth = e.id; return { x: q.x, y: q.y, v: 3.4, at: dt => { q.k += dt / 2.2; if (q.k >= 1 && q.state === 'lies') { put(q, 'eaten'); q.tap = 0; eaten++; g.ev({ k: 'page9', how: 'eaten', n: eaten, x: q.x, y: q.y }); S.say('a moth eats it'); } } }; };
      const R = { goal: null, wake() { g.say('look at the sevens'); },
        tap(o) { if (o.type !== 'go') return false; const q = lies().filter(z => abs(o.x - z.x) < 1.05 && abs(o.y - z.y) < 0.95).sort((a, b) => hyp(a.x - o.x, a.y - o.y) - hyp(b.x - o.x, b.y - o.y))[0]; ask = q || null; if (!q) return false; T.focus = null; g._walk(q.x, q.y, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); return true; },
        step(dt) {
          R.goal = { kind: 'sevens9', n: got, max: NEED }; if (g.phase !== 'fight') return; if (done) { if (done === 1 && stopT() > 0.9) { done = 2; finish(g); } return; } M.step(dt); drop -= dt; if (drop <= 0 && P.filter(q => q.state === 'falls' || q.state === 'lies').length < 5) { drop = 2.6; fall(); }
          for (let i = P.length - 1; i >= 0; i--) { const q = P[i]; if (q.state === 'falls') { q.z = max(0, 5 - q.t * 2.1); if (q.z <= 0) { put(q, 'lies'); q.tap = 1; } } else if (q.state === 'lies') { if (q.t > LIE && q !== ask && !q.moth) { put(q, 'blows'); q.tap = 0; } else if (q === ask && near(T, q.x, q.y) < 1.15) take(q); else if (q.moth && !g.enemies.some(e => e.id === q.moth && !e.dead)) { q.moth = 0; q.k = 0; } } else if (q.t > 0.9) { q.gone = true; P.splice(i, 1); } }
          if (ask && ask.state !== 'lies') ask = null; if (got >= NEED) { done = 1; doneAt = g.t; g._second = null; g.say('six pages'); for (const e of living(g)) { if (e.enter) g._leave(e); else dizzy(g, e, 4.5); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !wrong ? 1 : 0] }; let doneAt = 0; const stopT = () => g.t - doneAt; return R;
    })
  },
  /* =================================================================== 9-9 Everything in Its Place: the Index files heroes. The drawer with the letter of the hero shakes: go there. It counts, and when somebody is missing it is one short */
  '9-9': {
    teach: ['filed9', 'short9'],
    attach: g => stacks(g, S => {
      const T = g.team, C = g.stage.groups[0].x, SL = []; let K = null, base = null, ph = 1, next = 6.5, FI = null, late = 0, freed = 0, count = 0, cnT = 0, cnN = 0, short = 0, cross = 12, was = null, turn9 = 9, lastSlot = -1;
      const letter = h => String(h.name || h.id || '?').charAt(0).toUpperCase(); [-9, -3.6, 3.6, 9].forEach((d, n) => SL.push(add(g, { kind: 'slot9', x: C + d, y: 0.5, n, letter: '', hero: 0, state: 'shut', tap: 0 }))); add(g, { kind: 'rail9', flat: 1, x: C, y: 3.7, state: 'lies' });
      const names = () => { const H = g.heroes, L = []; for (let i = 0; i < 4; i++) L.push(H[i % H.length]); for (let i = 3; i > 0; i--) { const j = Math.floor(g.rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } SL.forEach((q, i) => { q.hero = L[i].i; q.letter = letter(L[i]); }); };
      const file = h => { const q = SL.filter(z => z.hero === h.i).sort((a, b) => abs(b.x - T.x) - abs(a.x - T.x))[0] || SL[0]; q.hero = h.i; q.letter = letter(h); FI = { h, q, t: 0 }; h.inside = 1; h.atkT = -1; h.cast = null; h.target = null; h.shield = 0; for (const k in h.fx) h.fx[k] = 0; h.down = true; h.downLeft = 60; g._move(h, 'idle'); g._places(); put(q, 'shakes'); q.tap = 1; lastSlot = q.n; g.ev({ k: 'filed9', how: 'in', hero: h.i, n: q.n, x: q.x, y: q.y }); g.say('filed'); };
      const out = how => { const { h, q } = FI, G = g.ground; FI = null; h.inside = 0; h.x = clamp(q.x, G.x0 + 0.8, G.x1 - 0.8); h.y = 1.7; const hp = h.hp; g._rise(h, 1); h.hp = max(1, how === 'late' ? hp * 0.8 : hp); if (h._v) { h._v.x = h.x; h._v.y = h.y; } put(q, 'open'); q.tap = 0; if (how !== 'late') { freed++; g._gain(h, 22); g._points(1); } g.ev({ k: 'filed9', how: 'out', hero: h.i, n: q.n, x: q.x, y: q.y }); S.say(how === 'late' ? 'the drawer spits' : 'out of the drawer'); next = max(next, ph > 2 ? 9 : 12); };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'the_index'); base = comes(g, K, () => ph > 2 ? 1.6 : 1.25, 2.6); names(); g.say('it counts'); },
        tap(o) { if (!FI || o.type !== 'go' || abs(o.x - FI.q.x) > 1.6 || o.y > 2.2) return false; T.focus = null; g._walk(FI.q.x, 2, 'go'); return true; },
        red(q, any) { if (!q.a || q.a.name !== 'Filed' || FI) return; const L = g.heroes.filter(h => !h.down && hyp(h.x - q.x, h.y - q.y) < q.r + 0.2); void any; if (L.length && g.heroes.filter(h => !h.down).length > 1) file(L.sort((a, b) => hyp(a.x - q.x, a.y - q.y) - hyp(b.x - q.x, b.y - q.y))[0]); },
        damage: (h, e, n) => e === K && short > 0 ? n * 1.6 : n,
        die(e) { if (e === K && FI) out('end'); },
        step(dt) {
          for (const q of SL) if (q.state === 'open' && q.t > 1.6) put(q, 'shut'); if (!K) return; if (K.dead) { R.goal = null; return; } R.goal = FI ? { kind: 'filed9', n: max(0, Math.ceil(5 - FI.t)), max: FI.t > 5 ? -1 : 9 } : { kind: 'late9', n: late, max: 0 }; K.short9 = short;
          if (FI) { FI.t += dt; if (FI.t > 5 && !FI.late) { FI.late = 1; late++; } g.nextAt = { x: FI.q.x, y: 2, exact: true }; if (near(T, FI.q.x, 2) < 1.7) out('team'); else if (FI.t > 11) out('late'); } else g.nextAt = null;
          const p = K.hp <= K.hpMax * 0.34 ? 3 : K.hp <= K.hpMax * 0.68 ? 2 : 1; if (p > ph && !K.star && !g.reds.length && !count) { ph = K.phase = p; g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'full turn' : 'cross reference'); names(); K.rest = 0.6; if (p > 2) { cross = 3; cnT = 4; } }
          if (was && !K.star) { was = null; }
          if (short > 0) { short -= dt; return; } if (K.stumble > 0 || K.fx.stun > 0 || K.wind || K.star || g.cut) return; next -= dt; cross -= dt; cnT -= dt; turn9 -= dt; if (g.reds.some(q => q.e === K)) return;
          /* it counts out loud: one, two, three, four. Somebody is missing: it is one short and looks for the card */
          if (count) { cnN += dt / 0.55; const n = Math.floor(cnN); if (n !== count.n && n <= 4) { count.n = n; if (n > 0) g.ev({ k: 'count9', n, x: K.x, y: K.y }); } if (hurtless(g, K)) g._move(K, 'count'); if (cnN < 4.6) return; const here = g.heroes.filter(h => !h.down).length; count = 0; letgo(K); cnT = 21; if (here < g.heroes.length) { short = 5.5; dizzy(g, K, 5.5); g.ev({ k: 'short9', x: K.x, y: K.y }); g.say('one short'); } else { g._warn(K, AT(K, 'One Short'), true); if (K.star) K.star.dur = K.wind.dur = 1.5; was = 1; S.say('all here'); } return; }
          if (!free(K)) return;
          if (ph > 2 && cnT <= 0) { count = { n: 0 }; cnN = 0; calm(g, K); hold(K); g._move(K, 'count'); K.mt = 0; g.say('it counts us'); return; }
          if (next <= 0 && !FI) { const L = g.heroes.filter(h => !h.down); if (L.length > 1) { next = ph > 2 ? 11 : 14; const h = L[Math.floor(g.rnd() * L.length)], a = AT(K, 'Filed'); calm(g, K); K.attack = a.name; g._look(K, h.x); g._move(K, 'windup'); K.mt = 0; const q = red(g, K, a, { shape: 'circle', x: h.x, y: h.y, r: a.size, dur: 1.9 }); K.wind = { a, t: 0, dur: q.dur, red: q.id }; g.ev({ k: 'filed9', how: 'aims', hero: h.i, n: 0, x: h.x, y: h.y }); return; } next = 4; }
          if (ph > 1 && cross <= 0) { cross = ph > 2 ? 15 : 17; const a = AT(K, 'Cross Reference'); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; const d = Math.atan2(T.y - K.y, T.x - K.x), q = red(g, K, a, { shape: 'line', x: T.x - Math.cos(0.42) * 7, y: T.y - Math.sin(0.42) * 7, dir: 0.42, len: 14, w: 1.5, dur: 1.9 }); red(g, K, a, { shape: 'line', x: T.x - Math.cos(-0.42) * 7, y: T.y - Math.sin(-0.42) * 7, dir: -0.42, len: 14, w: 1.5, dur: 1.9 }); K.wind = { a, t: 0, dur: q.dur, red: q.id }; void d; S.say('two lines'); return; }
          if (ph > 2 && turn9 <= 0 && near(T, K.x, K.y) < 4) { turn9 = 13; g._warn(K, AT(K, 'Full Turn'), true); if (K.star) K.star.dur = K.wind.dur = 1.35; S.say('it turns'); return; }
          base(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !late ? 1 : 0] }; void lastSlot; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZRULES = OLD; root.HZR9 = { archive, stacks, work };
if (node) module.exports = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
