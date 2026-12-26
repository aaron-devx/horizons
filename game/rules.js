/* Horizons: the small rules of the nine stages of chapter 1 (RULES_CH1.md). No drawing, no DOM. Works in a page (window.HZRULES) and in Node.
 *   options.rule = HZRULES['1-4']      each entry: { teach:[new controls], attach(g) → R }. The hooks of R are called by engine.js ("RULE").
 * Things in g.things: { kind, x, y, z, state, t (seconds in this state), n, r, k (0..1 part of the work), tap, flat, gone, shine }.
 * More events than the engine has: look {x,sec} (the picture looks there; HZV.look is called too), power {on}, chain, ward {n}, hat {n,enemy,x,y}, chip {n,of,x,y,how:'taken'|'stolen'|'back'|'lost'},
 *   edge {hero,x}, run {on}, crank {n,by}, door, line {n,x,y}, called {hero,on,x,y}, dark {sec}, stuck {enemy,x,y}, lever {n,enemy}, dizzy {n,enemy}. */
(function (root) {
'use strict';
const hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

/* ===================================================================== small helpers */
const add = (g, o) => { const t = Object.assign({ kind: '', x: 0, y: 0, z: 0, state: '', t: 0, n: 0, gone: false }, o); g.things.push(t); return t; };
const put = (t, s) => { if (t.state !== s) { t.state = s; t.t = 0; } };
const look = (g, x, sec) => { g.ev({ k: 'look', x, sec }); const V = root.HZV; if (V && V.look && typeof document !== 'undefined') V.look(x, sec); };
const alive = g => { let n = 0; for (const e of g.enemies) if (!e.dead) n++; return n; };
const fill = (g, h) => { if (!h || !h.hasUlt || h.down || h.ready) return false; h.ult = 100; h.ready = true; g.ev({ k: 'ready', hero: h.i }); return true; };
const free = e => !e.dead && e.awake && !e.wind && !e.enter && !e.hop && !(e.stumble > 0) && !(e.fx.stun > 0) && !(e.shove > 0) && e.smallT < 0;
/* a warning now, out of turn. Gives back the red floor when it is one */
const warn = (g, e, name, star) => { const a = e.d.attacks.find(q => q.name === name); if (!a || !g._near(e)) return null; const n = g.reds.length; g._warn(e, a, !!star); g._first = null; return g.reds.length > n ? g.reds[g.reds.length - 1] : null; };
const longer = (q, sec) => { if (!q) return; q.dur = sec; if (q.e && q.e.wind) q.e.wind.dur = sec; };
const nobodyFell = g => g.stat.falls <= (g.stage && g.stage.falls || 0) ? 1 : 0;          // stage.falls = so many may fall (the big bosses)
const own = (e, x) => { e.d = Object.assign({}, e.d, x); };                             // own data for one enemy, the others keep theirs
/* is the point in the red line (or circle) */
const inFloor = (q, x, y, r) => { const dx = x - q.x, dy = y - q.y; if (q.shape !== 'line') return hyp(dx, dy) < q.r + r; const a = dx * Math.cos(q.dir) + dy * Math.sin(q.dir), b = abs(-dx * Math.sin(q.dir) + dy * Math.cos(q.dir)); return a > -r && a < q.len + r && b < q.w / 2 + r; };
/* all things get older, also while the fight is held. The rest of the rule follows */
function rule(g, R) {
  const step = R.step, wait = R.wait, old = dt => { for (let i = g.things.length - 1; i >= 0; i--) { const t = g.things[i]; t.t += dt; if (t.gone && t.t > 1) g.things.splice(i, 1); } };
  R.step = dt => { old(dt); if (step) step(dt); }; R.wait = dt => { old(dt); if (wait) wait(dt); };
  if (R.force && !R.hurt) { const F = R.force; R.hurt = (h, e, n, how) => { const f = F[how]; return f === undefined ? n : max(1, Math.round(n * f)); }; }      // force: { small, byStar, byRed } of this stage
  return R;
}
/* ends the closing of a place without a new group: the ropes open, the picture follows the team, the arrow shows the goal. The rule must end the stage with g._clear() */
const open = (g, x, y) => { g.phase = 'walk'; g.team.focus = null; g.team.approach = false; g.place = null; g.ground.x0 = 0; g.ground.x1 = g.stage.len; g.nextAt = { x, y, exact: true }; };

const RULES = {
  /* =================================================================== 1-1 Night Watch: level 30 for two waves, then the chain breaks */
  '1-1': {
    teach: ['tap', 'attack', 'skill'],
    attach(g) {
      const B = g.heroes.find(h => h.id === 'brisa') || g.heroes[0], cast = {}, fly = []; let strong = true, two = 0, seq = 0;
      const chain = add(g, { kind: 'bigchain', x: 54, y: -0.6, state: 'taut' }); for (const h of g.heroes) for (const s of h.skills) s.hidden = 1;
      g.ev({ k: 'power', on: true });
      return rule(g, {
        damage(h, e, n, src) {
          if (strong) return 2100 + Math.floor(g.rnd() * 1700);
          const c = cast[h.i]; if (src === 'skill' && c && c.name === 'Keel Cut') { c.hit[e.id] = 1; if (Object.keys(c.hit).length > 1) two = 1; } return n;
        },
        hurt: (h, e, n) => strong ? max(1, Math.round(n * 0.12)) : n,
        skill(h, slot) { cast[h.i] = { name: h.skills[slot].name, hit: {} }; },
        die(e) { if (!strong) return; const s = e.x >= B.x ? 1 : -1; fly.push({ e, vx: s * (8 + g.rnd() * 5), vy: (g.rnd() - 0.5) * 2, vz: 5 + g.rnd() * 3 }); },
        step(dt) { if (strong) for (const h of g.heroes) for (const q of h.skills) q.cd = 9;          // the button waits (hidden: true) until wave 3
          for (let i = fly.length - 1; i >= 0; i--) { const f = fly[i], e = f.e; e.x += f.vx * dt; e.y = clamp(e.y + f.vy * dt, 0.3, 7.3); f.vz -= 13 * dt; e.z = max(0, e.z + f.vz * dt); if (e.deadT > 0.8) fly.splice(i, 1); } },
        clear(i) { if (i !== 1) return; seq = 0.001; g.hold = 3.0; look(g, chain.x, 3.0); },
        wait(dt) {
          if (!seq) return; seq += dt; if (chain.state === 'taut' && seq > 0.7) { put(chain, 'parts'); g.ev({ k: 'chain', x: chain.x }); }
          if (chain.state === 'parts' && chain.t > 1.6) put(chain, 'slack'); if (strong && seq > 1.6) { strong = false; g.ev({ k: 'power', on: false }); }
        },
        wake(q, i) { if (i === 2) { strong = false; put(chain, 'slack'); for (const h of g.heroes) for (const s of h.skills) { s.hidden = 0; s.cd = 0; } g.sp = max(g.sp, 4); } },
        end: won => [won ? 1 : 0, B.hp >= B.hpMax * 0.5 ? 1 : 0, two]
      });
    }
  },
  /* =================================================================== 1-2 He Landed on Fish: keep the snaglings away from the stranger */
  '1-2': {
    teach: ['star'],
    attach(g) {
      const T = add(g, { kind: 'stranger', x: 18.6, y: 4.0, r: 0.8, state: 'sleeps' }); let hits = 0, count = 0, first = true; g.rhythm = 0.62;
      return rule(g, {
        force: { small: 0.9 },
        star(e) { if (!first) return; first = false; e.wind.dur = e.star.dur = 2.3; },
        damage(h, e, n) { if (e.prey) { e.prey = 0; e.direct = 1.5; e.think = 0; } return n; },     // a hit turns it round: now it wants Brisa
        step() {
          if (T.state === 'hit' && T.t > 0.6) put(T, 'sleeps'); for (const h of g.heroes) if (!h.down) { const dx = h.x - T.x, dy = h.y - T.y, d = hyp(dx, dy) || 1; if (d < 1.15) { h.x += dx / d * min(0.06, 1.15 - d); h.y += (abs(dy) < 0.05 ? 1 : dy / d) * min(0.06, 1.15 - d); } }      // nobody stands on him
          for (const e of g.enemies) if (!e.dead && e.awake && !e.enter && !e.seen) { e.seen = 1; if (e.d.speed > 2 && ++count % 2) { e.prey = 1; e.bite = 0; own(e, { speed: 2.0 }); } }
        },
        walk(e, dt) {
          if (!e.prey) return false; const dx = e.x - T.x, dy = e.y - T.y, d = hyp(dx, dy) || 1, R = e.r + T.r;
          if (d > R + 0.25) { g._go(e, T.x + dx / d * R, T.y + dy / d * R, e.d.speed, dt, 0.05, false); g._move(e, 'walk'); e.face = dx > 0 ? -1 : 1; return true; }
          e.vx = e.vy = 0; e.face = dx > 0 ? -1 : 1; const b = e.bite; e.bite += dt; if (b < 0.9 && e.bite >= 0.9) { g._move(e, 'windup'); e.mt = 0; }
          if (b < 1.5 && e.bite >= 1.5) { g._move(e, 'hit'); e.mt = 0; hits++; T.n = hits; put(T, 'hit'); T.t = 0; g.ev({ k: 'ward', n: hits, x: T.x, y: T.y }); } if (e.bite >= 2.6) e.bite = 0; if (e.bite < 0.9) g._move(e, 'idle'); return true;
        },
        end(won) { if (won) put(T, 'wakes'); return [won ? 1 : 0, hits ? 0 : 1, g.stat.turned >= 3 ? 1 : 0]; }
      });
    }
  },
  /* =================================================================== 1-3 The Hat Collector: a hat for each skill */
  '1-3': {
    teach: ['red'],
    attach(g) {
      const cast = {}, used = {}, lie = []; let H = null, off = 0, since = 0, red = false, last = 0;
      const blow = e => {
        off++; const k = off, s = g.rnd() < 0.5 ? -1 : 1, G = g.ground, t = add(g, { kind: 'hat', n: k, x: e.x, y: e.y, z: 3.2, state: 'flies' });
        t.x0 = e.x; t.y0 = e.y; t.x1 = clamp(e.x + s * (2.5 + g.rnd() * 3.5), G.x0 + 1, G.x1 - 1); t.y1 = clamp(e.y + (g.rnd() - 0.5) * 5, 0.6, 7); lie.push(t);
        g.ev({ k: 'hat', n: k, enemy: e.id, x: t.x1, y: t.y1 }); if (!e.wind && !e.hop) e.rest = max(e.rest, 0.9);
        if (off === 6) half(e);
      };
      const half = e => { if (e.phase > 1 || e.dead) return; e.phase = 2; own(e, { speed: 3.4 }); g.ev({ k: 'phase', enemy: e.id, n: 2 }); };
      return rule(g, {
        force: { small: 0.8, byStar: 1.15, byRed: 1.3 },
        wake(q, i) { if (i === 1) H = g.enemies.find(e => e.kind === 'eleven_hats'); },
        skill(h) { cast[h.i] = (cast[h.i] || 0) + 1; },
        damage(h, e, n, src) { if (e === H && src === 'skill' && cast[h.i] && used[h.i] !== cast[h.i] && off < 11) { used[h.i] = cast[h.i]; blow(e); } return n; },
        step(dt) {
          for (const t of lie) if (t.state === 'flies') { const k = min(1, t.t / 1.1); t.x = t.x0 + (t.x1 - t.x0) * k; t.y = t.y0 + (t.y1 - t.y0) * k; t.z = 3.2 * (1 - k * k) + Math.sin(k * Math.PI) * 1.6; if (k >= 1) { t.z = 0; put(t, 'lies'); } }
          if (!H || H.dead) return; since += dt; if (H.hp <= H.hpMax * 0.5) half(H);
          if (!red) { g._warnT = max(g._warnT, 1); if (since > 2.2 && free(H)) { const q = warn(g, H, 'Hat Rain'); longer(q, 2.4); red = true; g._warnT = 5.5; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), off >= 3 ? 1 : 0]
      });
    }
  },
  /* =================================================================== 1-4 The Clean Edge: five bright chips */
  '1-4': {
    teach: ['guard'],
    attach(g) {
      const all = 5, C = [[12.5, 5.6], [29, 2.4], [38.5, 1.7], [56, 5.2]].map((p, i) => add(g, { kind: 'chip', n: i + 1, x: p[0], y: p[1], state: 'lies', tap: 1 })), S = add(g, { kind: 'chip', n: 5, x: 0, y: 0, state: 'stolen', gone: true }); C.push(S); S.wait = 1; g.things.pop();
      let got = 0, lost = 0, thief = null, t20 = 0, late = -1; const LIMIT = 20, take = (c, how) => { got++; put(c, 'taken'); c.tap = 0; c.shine = 0; g.ev({ k: 'chip', how: how || 'taken', n: got, of: all, x: c.x, y: c.y }); };
      return rule(g, {
        force: { small: 1, byStar: 1.35 },
        wake(q, i) { if (i !== 1) return; thief = g.enemies.find(e => e.kind === 'hookgull'); if (!thief) { S.x = 46; S.y = 3; S.gone = false; S.wait = 0; S.tap = 1; put(S, 'lies'); g.things.push(S); return; } thief.shine = 1; thief.shineLeft = 1; S.gone = false; S.wait = 0; S.x = thief.x; S.y = thief.y; g.things.push(S); g.ev({ k: 'chip', how: 'stolen', n: got, of: all, x: S.x, y: S.y, enemy: thief.id }); },
        step(dt) {
          if (thief) {
            S.x = thief.x; S.y = thief.y; S.z = thief.z + 0.6; if (g.phase === 'fight') t20 += dt; thief.shineLeft = max(0, 1 - t20 / LIMIT);
            if (thief.dead) { thief.shine = 0; thief = null; S.z = 0; S.tap = 1; S.x = clamp(S.x, g.ground.x0 + 1.6, g.ground.x1 - 1.6); S.y = clamp(S.y, 1.2, 6.4); put(S, 'lies'); g.ev({ k: 'chip', how: 'back', n: got, of: all, x: S.x, y: S.y }); }
            else if (t20 >= LIMIT && !thief.wind) { const e = thief; thief = null; e.shine = 0; e.up = 1; lost++; put(S, 'lost'); S.gone = true; g._leave(e); g.ev({ k: 'chip', how: 'lost', n: got, of: all, x: S.x, y: S.y }); }
          }
          for (const c of C) if (c.state === 'taken' && c.t > 0.7) c.gone = true;
          for (const e of g.enemies) if (e.up) { e.z += 7 * dt; e.x += 5 * dt; }
          for (const c of C) if (c.state === 'lies' && !c.gone) { let near = hyp(g.team.x - c.x, g.team.y - c.y) < 1.0; for (const h of g.heroes) if (!h.down && hyp(h.x - c.x, h.y - c.y) < 1.0) near = true; if (near) take(c); }
          if (late >= 0) { late += dt; let b = null, bd = 1e9; for (const c of C) if (c.state === 'lies') { const d = hyp(g.team.x - c.x, g.team.y - c.y); if (d < bd) { bd = d; b = c; } if (late > 25) take(c, 'taken'); } if (b) g.nextAt = { x: b.x, y: b.y, exact: true }; else if (!C.some(c => c.state === 'taken' && c.t < 0.6)) { g.nextAt = null; g._clear(); } }
        },
        /* the last fight is won and a chip still lies somewhere: the ropes open, the chips shine, after 25 s Pip brings them */
        hold() { if (g.wave < g.waves) return false; const left = C.filter(c => c.state === 'lies' && !c.gone); if (!left.length) return false; if (late < 0) { late = 0; for (const c of left) c.shine = 1; open(g, left[0].x, left[0].y); } return true; },
        end: won => [won ? 1 : 0, g.stat.blocked >= 3 ? 1 : 0, lost ? 0 : 1]
      });
    }
  },
  /* =================================================================== 1-5 The Field Tears: the ground behind the team is gone */
  '1-5': {
    teach: ['party'],
    attach(g) {
      const E = add(g, { kind: 'edge', x: -2.5, y: 0, state: 'still' }), lamp = add(g, { kind: 'falselamp', x: 31, y: -0.1, state: 'on' }), last = {}; let run = -1, stood = 0, time = 0, warnT = 2; const GOAL = 75.5;
      return rule(g, {
        force: { small: 0.9 },
        clear(i) { if (i === 0) { put(lamp, 'out'); g.party.charge = 100; look(g, lamp.x, 1.2); } },
        step(dt) {
          time += dt; const T = g.team; let v = time > 3 ? 1.1 : 0, stop = 1e9;
          if (run >= 0) { run += dt; v = run < 1 ? 2.2 : T.x - E.x > 9 ? 4.6 : 2.8; stop = 71; } else if (g.phase === 'fight' && g.place) stop = g.place.x - (g.place.w || 20) / 2 - 2; else if (g.wave === 0) stop = 4;
          const x = E.x; if (E.x < stop) E.x = min(stop, E.x + v * dt); put(E, E.x > x ? 'moves' : 'still');
          for (const h of g.heroes) if (!h.down && h.x < E.x - 0.15 && !(g.t - (last[h.i] || -9) < 0.9)) {                // never the end: a hero keeps 1 health
            last[h.i] = g.t; stood++; const n = min(h.hp - 1, Math.round(h.hpMax * 0.12)); if (n > 0) { h.hp -= n; g.stat.taken += n; g.ev({ k: 'hurt', hero: h.i, n, x: h.x, y: h.y }); } h.x = E.x + 1.8; h.vx = 0; h.hurtT = 0.3; g._move(h, 'hurt'); h.mt = 0; g.ev({ k: 'edge', hero: h.i, x: E.x });
          }
          if (stood && T.x < E.x + 1.7) T.x = E.x + 1.9;
          for (const e of g.enemies) if (!e.dead && e.awake && !e.enter && e.x < E.x) e.x = E.x + 0.4;
          if (run >= 0 && !g.result) { let n = 0; for (const h of g.heroes) if (!h.down && h.x > GOAL - 2.5) n++; if (T.x > GOAL - 0.8 && n || run > 60) { for (const e of g.enemies) if (!e.dead) g._leave(e); g.nextAt = null; g._clear(); return; }
            warnT -= dt; if (warnT <= 0 && !g.enemies.some(e => e.wind)) for (const e of g.enemies) if (free(e) && e.rest <= 0) { const h = g._near(e); if (h && hyp(h.x - e.x, h.y - e.y) - e.r < 1.8) { warnT = 3.5; warn(g, e, e.d.attacks[0].name, true); break; } } }
        },
        /* the second fight is won: the last part is a run to the stone road. Crabs stand in the way like walls */
        hold() {
          if (g.wave < g.waves) return false; if (run >= 0) return true; run = 0; open(g, GOAL + 1, 3.8); g.party.charge = 100; E.x = max(E.x, g.team.x - 11.5); g.ev({ k: 'run', on: true, x: GOAL });
          [['rivet_crab', 56, 2.4], ['rivet_crab', 62, 5.2], ['snagling', 67, 3.4]].slice(0, g.heroes.length < 3 ? 2 : 3).forEach(q => { const e = g._add(q[0], q[1], q[2], { hp: 0.8 }, false); e.rest = 1.5; });
          return true;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), stood ? 0 : 1]
      });
    }
  },
  /* =================================================================== 1-6 She Goes Round: seven steps, a stop, and round again */
  '1-6': {
    teach: ['ult'],
    attach(g) {
      const Y = add(g, { kind: 'yard', x: 44, y: 3.8, r: 5.2, flat: 1, state: 'still' }); let M = null, a = null, way = 1, beat = 0, stand = 0, dizzy = 0, mark = false; const by = () => g.heroes.find(h => h.id === 'brisa' && h.hasUlt) || g.heroes.find(h => h.hasUlt);
      fill(g, by());
      return rule(g, {
        force: { small: 0.8, byStar: 1.1, byRed: 1.2 },
        wake(q, i) { if (i !== 1) return; M = g.enemies.find(e => e.kind === 'merrigo'); if (!g.heroes.some(h => h.ready)) fill(g, by()); },
        turned(e) { if (e === M) mark = true; },
        step() {
          if (!M || M.dead) return; M.hopT = 0; M.turnTo = undefined;
          if (mark && M.stumble > 0) { mark = false; dizzy++; M.stumble = 3; g._warnT = max(g._warnT, 3.6); way = -way; beat = 0; a = null; g.ev({ k: 'dizzy', enemy: M.id, n: dizzy }); }
          if (M.phase < 2 && M.hp <= M.hpMax * 0.5) { M.phase = 2; g.ev({ k: 'phase', enemy: M.id, n: 2 }); }
        },
        walk(e, dt) {
          if (e !== M) return false; if (a === null) a = Math.atan2((e.y - Y.y) / 2.1, (e.x - Y.x) / 5); if (stand > 0) { stand -= dt; e.vx = e.vy = 0; g._move(e, 'idle'); return true; }
          const v = e.phase > 1 ? 2.3 : 1.8, k = v / hyp(5 * Math.sin(a), 2.1 * Math.cos(a)); a += way * k * dt; beat += dt; const gx = Y.x + Math.cos(a) * 5, gy = Y.y + Math.sin(a) * 2.1, dx = gx - e.x, dy = gy - e.y, d = hyp(dx, dy) || 1, m = min(d, v * 1.5 * dt);
          if (d > 1.6) a = Math.atan2((e.y - Y.y) / 2.1, (e.x - Y.x) / 5) + way * 0.25; e.x += dx / d * m; e.y += dy / d * m; if (abs(dx) > 0.02) e.face = dx > 0 ? 1 : -1; if (e.hurtT <= 0) g._move(e, 'walk');
          if (beat > 7 * 0.5) { beat = 0; stand = e.phase > 1 ? 1.7 : 2.4; if (e.phase > 1) way = -way; } return true;                     // she counts to seven and stops
        },
        end: won => [won ? 1 : 0, nobodyFell(g), dizzy >= 2 ? 1 : 0]
      });
    }
  },
  /* =================================================================== 1-7 The Order Plate: three turns of the crank open the door */
  '1-7': {
    teach: ['auto'],
    attach(g) {
      const K = add(g, { kind: 'crank', x: 41, y: 2.7, r: 1.6, state: 'idle', k: 0, tap: 1 }), door = add(g, { kind: 'door', x: 52.4, y: 3.8, state: 'shut' }), TURN = 5.5; let help = 0, blocks = 0, alone = 0, thrown = 0, since = 0;
      const turn = by => { K.n++; K.k = K.part = 0; door.n = K.n; g.ev({ k: 'crank', n: K.n, by, x: K.x, y: K.y }); if (K.n >= 3) { K.n = 3; put(K, 'done'); K.tap = 0; put(door, 'opens'); g.ev({ k: 'door', x: door.x }); g.nextAt = null; } };
      const here = () => g.wave === 2 && g.phase === 'fight';
      return rule(g, {
        force: { small: 1, byStar: 1.4, byRed: 1.4 },
        step(dt) {
          if (door.state === 'opens' && door.t > 1.2) put(door, 'open'); if (!here()) return; since += dt; if (K.n >= 3) return;
          const T = g.team, on = hyp(T.x - K.x, T.y - K.y) <= K.r && g._up() > 0; if (on || alone > 25) { put(K, 'turning'); K.k += dt / TURN; K.part = K.k; if (K.k >= 1) turn('team'); } else put(K, 'idle'); if (K.n >= 3) return;
          let n = 0; for (const e of g.enemies) if (!e.dead) n++; if (!n && !g._second && !on) alone += dt;                                             // 25 s without anybody: the drum turns alone
          if (n <= 1 && !g._second && !help && since > 9) { help = 1; const L = []; for (const q of g._cut([['snagling', 2], ['hookgull', 1]])) for (let i = 0; i < q[1]; i++) L.push(q[0]); g._second = { list: L, from: 'right', g: {}, k: 0 }; }
          const w = g.enemies.find(e => e.kind === 'winchhand' && free(e)); if (w && since > 3 + thrown * 7 && thrown < 4 && !g.reds.length) { const h = g._near(w); if (h && hyp(h.x - w.x, h.y - w.y) < 7) { thrown++; const q = warn(g, w, 'Block Throw'), dx = K.x - w.x, dy = K.y - w.y; if (q && on && hyp(dx, dy) < q.len - 0.3) { q.y = w.y; q.dir = w.dir = Math.atan2(dy, dx); } g._warnT = max(g._warnT, 4); } }
        },
        red(q) { if (q.a && q.a.shot === 'block' && here() && K.n < 3 && inFloor(q, K.x, K.y, 0.9)) { blocks++; turn('block'); } },
        hold() { if (K.n >= 3 || g.wave !== 2) return false; g.nextAt = { x: K.x, y: K.y + 0.6, exact: true }; return true; },
        end: won => [won ? 1 : 0, nobodyFell(g), blocks ? 1 : 0]
      });
    }
  },
  /* =================================================================== 1-8 Gear Hall: three feed lines, and then a blue light */
  '1-8': {
    teach: ['two'],
    attach(g) {
      const at = [], AT = [[[21.8, 2.3]], [[43.4, 2.2], [46.4, 5.0]]], light = {}; let fast = 0, L = null, call = null, bye = -1, show = 0, showT = 0, dark = 0;      // show: 1 the harbour must come, 2 it shines, 3 it is over. Until then he keeps a little health
      return rule(g, {
        force: { small: 0.9, byRed: 1.1 },
        spawn(q, i) { if (AT[i]) AT[i].forEach(p => { const e = g._add('feedline', p[0], p[1], {}, true); e.state = 'runs'; e.t = 0; }); },
        wake(q, i) {
          if (i === 1) { const U = g.heroes.filter(h => h.hasUlt && !h.down).sort((a, b) => (b.id === 'brisa') - (a.id === 'brisa') || (b.id === 'otta') - (a.id === 'otta')); let n = 0; for (const h of U) if (n < 2) { fill(g, h); n++; } }
          if (i === 2) { L = g.enemies.find(e => e.kind === 'leander'); if (L) g.say('leander start'); }
        },
        clear(i) { if (i === 1) { g.say('after last wave', { wait: true }); g.hold = 0.7; } },
        die(e) {
          if (!e.d.thing) return; at.push(g.t); const n = at.length; if (n > 1 && at[n - 1] - at[n - 2] <= 10) fast = 1; e.state = 'broken'; e.t = 0; add(g, { kind: 'feedline', x: e.x, y: e.y, state: 'broken', n });
          g.ev({ k: 'line', n, x: e.x, y: e.y }); if (n === 3) g.say('lines broken');
        },
        star(e, a) { if (e === L && a.name === 'Lights Out') { g.ev({ k: 'dark', sec: e.star.dur }); } },
        kill(e) {                                                                          // he gives up at 1 health
          if (e !== L) return false; if (show < 3 && bye < 0) { e.hp = Math.round(e.hpMax * 0.08); return true; } e.hp = 1; if (bye >= 0) return true; bye = 0; e.gone = 1; e.wind = null; e.star = null; e.stumble = 0; for (const k in e.fx) e.fx[k] = 0; e.awake = false; e.hop = null; e.z = 0; e.enter = 0; g.reds.length = 0;
          if (g.team.focus === e.id) { g.team.focus = null; g.team.approach = false; } g._move(e, 'hurt'); e.mt = 0; g.say('leander end'); return true;
        },
        step(dt) {
          let others = 0, lines = 0; for (const e of g.enemies) if (!e.dead) { if (!e.d.thing) others++; else { lines++; e.t += dt; e.state = e.hp < e.hpMax * 0.55 ? 'hurt' : 'runs'; } }
          if (lines && !others && !g._second && g.phase === 'fight' && g._since > 15) for (const e of g.enemies) if (e.d.thing && !e.dead) { e.hp -= e.hpMax * 0.08 * dt; if (e.hp <= 0) g._kill(e); }      // nobody touches a line for 15 s: it tears alone
          if (!L || L.dead) return;
          if (bye >= 0) { bye += dt; if (bye > 1.4) { L.enter = 1; L.face = 1; g._move(L, 'walk'); L.x += 3.6 * dt; if (L.x > g.ground.x1 + 7) g._leave(L); } return; }
          const s = L.hp / L.hpMax; if (L.phase < 2 && s <= 0.6) { L.phase = 2; dark = 1; g.say('leander 60%'); g.ev({ k: 'phase', enemy: L.id, n: 2 }); }
          if (L.phase < 3 && s <= 0.3) { L.phase = 3; show = 1; showT = 0; g.say('leander 30%'); g.ev({ k: 'phase', enemy: L.id, n: 3 }); }
          if (dark && L.phase === 2 && free(L) && !g.enemies.some(e => e.star)) { const h = g._near(L); if (h && hyp(h.x - L.x, h.y - L.y) < 4.2) { dark = 0; warn(g, L, 'Lights Out', true); g._warnT = max(g._warnT, 4); } }
          if (show === 1) {                                                                // the strong one comes at once, and it always comes
            showT += dt; if (L.hp < L.hpMax * 0.08) L.hp = Math.round(L.hpMax * 0.08); if (showT > 1.2) { L.fx.stun = 0; L.stumble = 0; L.hop = null; L.z = 0; L.shove = 0; L.smallT = -1; if (L.wind && !g.reds.some(q => q.e === L)) { L.wind = null; L.star = null; } }
            if (free(L) && !g.reds.length) { show = 2; showT = 0; warn(g, L, 'A Harbour That Is Not There'); g._warnT = max(g._warnT, 4.5); } else if (showT > 6) show = 3;
          } else if (show === 2) { showT += dt; if (L.hp < L.hpMax * 0.08) L.hp = Math.round(L.hpMax * 0.08); if (showT > 0.2 && !g.reds.some(q => q.e === L && q.a.name === 'A Harbour That Is Not There') || showT > 4) show = 3; }
          for (const q of g.reds.slice()) if (q.e === L && !q.done) {
            if (q.a.name === 'A Harbour That Is Not There') {                       // a whole harbour: four lamps along that long side of the ground where the team stands. The other side is free
              q.done = 1; longer(q, 2.4); q.r = 2.5; q.y = g.team.y < 3.8 ? 1.6 : 6.0; const m = g.place ? g.place.x : q.x; [-6.9, -2.3, 2.3, 6.9].forEach((d, i) => { if (!i) { q.x = m + d; return; } const c = Object.assign({}, q, { id: g._id++, x: m + d, flee: [] }); g.reds.push(c); g.ev({ k: 'red', id: c.id }); });
            }
            else if (q.a.name === 'Come and See') { q.done = 1; longer(q, 2.1); let h = null, bd = 0; for (const p of g.heroes) if (!p.down) { const d = hyp(p.x - q.x, p.y - q.y); if (d > bd && d < 6) { bd = d; h = p; } } if (h) { call = { h, q, orders: g.stat.orders }; h.called = 1; g.ev({ k: 'called', hero: h.i, on: true, x: q.x, y: q.y }); } }
          }
          if (call) { const h = call.h; if (h.down || g.stat.orders !== call.orders || g.reds.indexOf(call.q) < 0) { h.called = 0; g.ev({ k: 'called', hero: h.i, on: false }); call = null; } else { const dx = call.q.x - h.x, dy = call.q.y - h.y, d = hyp(dx, dy); if (d > 0.3) { h.x += dx / d * 3.4 * dt; h.y += dy / d * 3.4 * dt; } } }      // a hero walks to the lamp until the finger gives an order
        },
        end(won) { if (!won && L && !L.dead) g.say('lost to leander'); return [won ? 1 : 0, nobodyFell(g), fast]; }
      });
    }
  },
  /* =================================================================== 1-9 The Winch King: hooks in the floor, a lever on his back */
  '1-9': {
    teach: [],
    attach(g) {
      const V = add(g, { kind: 'lever', x: 0, y: 0, z: 1.2, state: 'hidden', tap: 0 }), GATE = [1, 0.74, 0.44]; let K = null, stuck = -1, near = 0, wide = false;
      return rule(g, {
        force: { small: 1.25, byStar: 0.9, byRed: 0.9 },
        wake() { K = g.enemies.find(e => e.kind === 'winch_king'); },
        red(q, any) { if (q.e === K && q.a.name === 'Reel In' && !any) stuck = 0.3; },
        turned(e, a) { if (e === K) { wide = true; if (a.shot === 'hook') g.ev({ k: 'stuck', enemy: e.id, x: e.x, y: e.y }); } },
        damage: (h, e, n) => e !== K ? n : n * (V.n >= 3 ? 1.1 : 1) * (e.stumble > 0 ? 1.12 : 1),
        step(dt) {
          if (!K || K.dead) { if (V.state === 'ready') put(V, 'hidden'); return; }
          if (stuck > 0) { stuck -= dt; if (stuck <= 0 && !K.wind) { g._stumble(K); wide = true; g.ev({ k: 'stuck', enemy: K.id, x: K.x, y: K.y }); } }
          const can = V.n < 3 && K.hp / K.hpMax <= GATE[V.n]; if (wide && K.stumble > 0) { wide = false; if (can) { K.stumble = 2.6; g._warnT = max(g._warnT, 3); } }
          V.x = K.x - K.face * 1.1; V.y = K.y - 0.05; if (K.stumble > 0 && can) { if (V.state !== 'ready') { put(V, 'ready'); V.tap = 1; near = 0; } } else if (V.state === 'ready' || V.state === 'pulled' && V.t > 1.2) { put(V, 'hidden'); V.tap = 0; }
          if (V.state === 'ready') { const T = g.team; if (hyp(T.x - K.x, T.y - K.y) - K.r < 3.2) near += dt; if (near > (V.n ? 1 : 2.5)) { V.n++; put(V, 'pulled'); V.tap = 0; K.stumble = max(K.stumble, 1.8); g.party.charge = min(100, g.party.charge + 12); g.ev({ k: 'lever', n: V.n, enemy: K.id }); g.say('lever ' + V.n); if (V.n === 3) K.atk *= 0.9; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), g.stat.pulled === 0 ? 1 : 0]
      });
    }
  }
};
if (typeof module !== 'undefined' && module.exports) module.exports = RULES;
root.HZRULES = RULES;
})(typeof globalThis !== 'undefined' ? globalThis : this);
