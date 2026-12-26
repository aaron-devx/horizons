/* Horizons: the small rules of the nine stages of chapter 13 "The Listeners". No drawing, no DOM. Loaded after rules12.js, takes the helpers HZR4 to HZR12 and adds '13-1' to '13-9' to HZRULES.
 * reef() puts the enemies of this chapter together: the trumpet that catches a skill of the team and says it back two seconds later (a weak skill comes back weak), the glass that has nothing to say while a small sun shines in it, and those of chapters 11 and 12 (hull, lamp, cloud, ram, boom).
 * Things (g.things) that are new: ring13, echo13 {k,r}, bolt13 {k,r,state: marks|strikes}, glass13 {left,state: warm|cold|taken}, chairs13, anselm13 {state: listens|startled|walks|stops|there, k}, door13 {state: shut|open}, cloud13 {r}, path13 {x0,step,rows,path,at,k,state: dark|warns|flash|over}, bottle13, marlo13 {state: walks|thinks|talks|forgets,k}, sleeper13 {state: sleeps|wakes}, swell13 {k,state: off|grows|split|pushed}, row13 {n,side,k,broken,state: sings|shines|broken|mute}, step13.
 * Events that are new: say13 {how:'catches'|'back'|'lost',x,y,enemy}, echo13 {how:'marks'|'sounds',n,x,y}, bolt13 {how:'marks'|'strikes',x,y}, glass13 {how:'warm'|'cold'|'gone',n,x,y}, answer13 {how:'blocked'|'both',n,x,y}, listen13 {how:'broken'|'done',n,x,y}, flash13 {how:'warns'|'shines',x}, stone13 {how:'right'|'wrong'|'over',n,x,y}, thunder13 {how:'breath'|'boom',x,y},
 *   hide13 {how:'hides'|'calm'|'fright',n,x,y}, marlo13 {how:'thinks'|'forgets'|'talks',n,x,y}, swell13 {how:'grows'|'split'|'pushed',n,x,y}, row13 {how:'shines'|'broken'|'sings',q,n,x,y}, open13 {how:'open'|'again',n,x,y}, breath13 {x,y}, anselm13 {how:'stops'|'there',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules12.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K12 = root.HZR12;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, stage, quiet } = K4, { near, still } = K6, { waves, finish } = K7, { deck, faces, carry, over } = K11, { crew, stop, ambush } = K12;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a = (a + PI) % (2 * PI); return a < 0 ? a + PI : a - PI; };
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
const SAY = { rest: 5.5, sec: 1.7, dur: 1.35 }, SUN = 1.3;

/* the trumpets and the glasses */
function shells(g, S) {
  const T = g.team, D = { say: 1.5, back: 0 };
  D.skill = (h, slot, c) => {
    if (D.say > 0 || g.phase !== 'fight') return; let b = null, d = 9; for (const e of living(g)) if (e.kind === 'sayagain' && free(e) && !e.say13) { const l = hyp(e.x - T.x, e.y - T.y); if (l < d) { d = l; b = e; } } if (!b) return;
    D.say = SAY.rest; b.say13 = { t: 0, points: c && c.k && c.k.points || 1 }; b.rest = max(b.rest, 0.4); g.ev({ k: 'say13', how: 'catches', x: b.x, y: b.y, enemy: b.id }); S.say('say that again');
  };
  D.step = dt => {
    D.say -= dt;
    for (const e of g.enemies) {
      if (e.kind === 'sayagain') {
        const s = e.say13; if (!s) { e.pose = null; continue; } if (e.dead || e.stumble > 0 || e.fx.stun > 0) { e.say13 = null; e.pose = null; g.ev({ k: 'say13', how: 'lost', x: e.x, y: e.y, enemy: e.id }); continue; }
        s.t += dt; e.pose = 'catch'; if (s.t >= SAY.sec && !e.wind) { e.say13 = null; e.pose = null; D.back++; red(g, e, AT(e, 'Come Again'), { shape: 'circle', x: T.x, y: T.y, r: 1.9, dur: SAY.dur, f: 0.22 + 0.18 * s.points }); g._move(e, 'hit'); e.mt = 0; e.rest = max(e.rest, 1); g.ev({ k: 'say13', how: 'back', x: e.x, y: e.y, enemy: e.id }); }
      } else if (e.kind === 'sureglass' && !e.dead) { const w = e.wind && e.wind.a && e.wind.a.name || ''; e.see13 = w === 'Local Thunder' ? 'flash' : w === 'Sudden Hail' ? 'cloud' : e.rest > 0.25 || e.stumble > 0 ? 'sun' : ''; if (e.see13 === 'sun') S.say('nothing in the glass'); }
    }
  };
  D.damage = (h, e, n) => e.kind === 'sureglass' && e.see13 === 'sun' ? n * SUN : n;
  return D;
}
function reef(g, make, force) {
  return stage(g, S => {
    const A = deck(g, S), B = crew(g, S), D = S.D = shells(g, S), Q = S.amb = ambush(g), R = make(S), q = Object.assign({}, R); R.hold = () => Q.on() || !!(q.hold && q.hold());
    R.step = dt => { A.step(dt); B.step(dt); D.step(dt); Q.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { A.red(r); B.red(r); if (q.red) q.red(r, any); }; R.die = e => { A.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { A.turned(e, a); if (q.turned) q.turned(e, a); };
    R.skill = (h, slot, c) => { D.skill(h, slot, c); if (q.skill) q.skill(h, slot, c); };
    R.walk = (e, dt, gap) => e.up11 > 0 || !!(q.walk && q.walk(e, dt, gap)) || B.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, B.damage(h, e, A.damage(h, e, n, src), src)); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { n = A.hurt(h, e, n); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
/* a person of the rule comes to a place on the ground */
const come = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.12) return true; const k = min(1, v * dt / d); q.x += dx * k; q.y += dy * k; if (abs(dx) > 0.3) q.face = dx > 0 ? 1 : -1; return false; };
const RULES = {
  /* =================================================================== 13-1 Soft Feet: two seconds after a skill its echo lands on the other side of the ring */
  '13-1': {
    teach: ['echo13'],
    attach: g => reef(g, S => {
      const RI = add(g, { kind: 'ring13', flat: 1, x: g.stage.groups[0].x, y: 3.8, k: 0, state: 'still' }), E = []; let n = 0; quiet(g, S, { x: 31, y: 1.5, what: 'sign13', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { RI.x = g.stage.groups[i].x; if (!i) g.say('soft feet'); },
        damage(h, e, k, src) { if (!skill(src)) return k; let q = E.find(z => z.h === h.i && g.t - z.t0 < 0.7 && !z.mark); if (!q) E.push(q = { h: h.i, t0: g.t, x: 0, y: 0, n: 0, k: 0, mark: null }); q.x += e.x; q.y += e.y; q.n++; q.k = max(q.k, k); return k; },
        step() {
          R.goal = { kind: 'echo13', n: min(3, n), max: 3 }; RI.k = E.length ? 1 : 0;
          for (let i = E.length - 1; i >= 0; i--) {
            const q = E[i], t = g.t - q.t0, C = g.place ? g.place.x : RI.x, G = g.ground; if (t < 0.7) continue;
            if (!q.mark) { if (E.filter(z => z.mark).length > 2) { E.splice(i, 1); continue; } let x = clamp(2 * C - q.x / q.n, G.x0 + 1, G.x1 - 1), y = clamp(7.6 - q.y / q.n, 1, 6.6), b = null, d = 6; for (const e of living(g)) { const l = hyp(e.x - x, e.y - y) + (e.hp / e.hpMax) * 1.5; if (l < d && !e.enter) { d = l; b = e; } } if (b) { x = clamp(x + (b.x - x) * 0.8, G.x0 + 1, G.x1 - 1); y = clamp(y + (b.y - y) * 0.8, 1, 6.6); } q.mark = add(g, { kind: 'echo13', flat: 1, x, y, r: 2.4, k: 0, state: 'marks' }); g.ev({ k: 'echo13', how: 'marks', n, x: q.mark.x, y: q.mark.y }); S.say('it sounds twice'); }
            q.mark.k = min(1, (t - 0.7) / 1.5); if (t < 2.2) continue; const m = q.mark; put(m, 'sounds'); m.gone = true; E.splice(i, 1); let b = 0; for (const e of living(g)) if (hyp(e.x - m.x, (e.y - m.y) * 1.15) < m.r + e.r) { knock(g, e, q.k * 1.25); if (e.dead) { n++; b++; } else e.fx.slow = max(e.fx.slow, 1); } g.ev({ k: 'echo13', how: 'sounds', n, hit: b, x: m.x, y: m.y }); if (b) S.say('an echo got it');
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && n >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-2 A Shelf of Weather: lightning leaves warm glass. It goes cold after some seconds */
  '13-2': {
    teach: ['glass13'],
    attach: g => reef(g, S => {
      const T = g.team, C = g.stage.groups[0].x, P = []; let n = 0, cold = 0, on = 0, next = 2.4, done = 0, doneAt = 0; quiet(g, S, { x: 6, what: 'glasses13', gift: { points: 2 } });
      const M = waves(g, [[['sureglass', 2], ['dampling', 2]], [['sayagain', 3]], [['sureglass', 2], ['sayagain', 2]], [['dampling', 2], ['sayagain', 2]]], { every: 16 });
      const piece = (x, y) => { const q = add(g, { kind: 'glass13', x: clamp(x, C - 11.4, C + 11.4), y: clamp(y, 0.9, 6.7), left: 8.5, state: 'warm', tap: 1 }); P.push(q); return q; };
      const strike = q => { put(q, 'strikes'); q.gone = true; g.ev({ k: 'bolt13', how: 'strikes', x: q.x, y: q.y }); for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) { bruise(g, h, 0.08); dazed(g, h, 0.6); } for (const e of living(g)) if (!e.enter && hyp(e.x - q.x, e.y - q.y) < q.r + e.r) { knock(g, e, e.hpMax * 0.16); if (!e.dead && !e.boss) dizzy(g, e, 1.1); } piece(q.x, q.y); };
      const L = [], R = { goal: null, wake() { on = 1; g.say('it hums'); }, red(q) { if (q.a && q.a.name === 'Local Thunder') piece(q.x, q.y); },
        tap(o) { if (o.type !== 'go') return false; const q = P.filter(z => abs(o.x - z.x) < 1.3 && abs(o.y - z.y) < 1.2).sort((a, b) => hyp(o.x - a.x, o.y - a.y) - hyp(o.x - b.x, o.y - b.y))[0]; if (!q) return false; T.focus = null; g._walk(q.x, q.y, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); else for (let i = 0; i < 2; i++) g._enter(g.rnd() < 0.5 ? 'sayagain' : 'dampling', i ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        step(dt) {
          R.goal = { kind: 'glass13', n: min(10, n), max: 10 }; if (done) { if (done === 1 && g.t - doneAt > 0.9) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight') return;
          next -= dt; if (next <= 0) { next = 3.1 + g.rnd() * 1.4; let x, y, k = 0; do { x = clamp(T.x + (g.rnd() - 0.5) * 17, C - 11, C + 11); y = 1.1 + g.rnd() * 5.4; } while (k++ < 12 && (hyp(x - T.x, y - T.y) < 3 || P.some(p => hyp(p.x - x, p.y - y) < 2.4))); L.push(add(g, { kind: 'bolt13', flat: 1, x, y, r: 1.5, k: 0, state: 'marks' })); g.ev({ k: 'bolt13', how: 'marks', x, y }); }
          for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; q.k = min(1, q.t / 1.6); if (q.k >= 1) { L.splice(i, 1); strike(q); } }
          for (let i = P.length - 1; i >= 0; i--) {
            const q = P[i]; q.left -= dt; if (q.state === 'warm' && q.left <= 0) { put(q, 'cold'); S.say('it went cold'); g.ev({ k: 'glass13', how: 'cold', n, x: q.x, y: q.y }); } if (q.left < -9) { q.gone = true; P.splice(i, 1); g.ev({ k: 'glass13', how: 'gone', n, x: q.x, y: q.y }); continue; }
            if (g.heroes.some(h => !h.down && hyp(h.x - q.x, h.y - q.y) < 1.05)) { P.splice(i, 1); q.tap = 0; if (q.state === 'cold') cold++; put(q, 'taken'); q.gone = true; n++; if (!cold && n % 3 === 0) g._points(1); g.ev({ k: 'glass13', how: 'warm', n, cold, x: q.x, y: q.y }); if (n === 5) g.say('five pieces'); }
          }
          if (n >= 10 && !done) { done = 1; doneAt = g.t; for (const q of L) q.gone = true; over(g); g.say('ten pieces'); } else M.step(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !cold ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-3 The End of Every Argument: it must answer every skill. Two skills at once: both mouths talk, and it jams */
  '13-3': {
    teach: ['answer13'],
    attach: g => reef(g, S => {
      const C = g.stage.groups[1].x; add(g, { kind: 'chairs13', x: C, y: 0.3, state: 'empty' }); let K = null, ph = 1, ask = 0, askT = 0, last = -9, n = 0, both = 0, own = 6, wait = 0; quiet(g, S, { x: 28, what: 'chair13', gift: { health: 0.15 } });
      const answer = () => { ask = 0; wait = ph > 1 ? 2.2 : 3; calm(g, K); g._warn(K, AT(K, 'No, You'), true); if (K.star) { const d = ph > 1 ? 1.15 : 1.45; K.star.dur = d; K.wind.dur = d; } S.say('no you'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'lastword'); g.say('they are still at it'); },
        skill() { if (!K || K.dead || K.enter || K.jam13 > 0) return; const two = g.t - last < 0.55; last = g.t; if (two && !K.star && g.t > (K.jamAt || 0)) { both++; ask = 0; K.jam13 = 4; K.jamAt = g.t + 11; dizzy(g, K, 4); K.pose = 'both'; g.ev({ k: 'answer13', how: 'both', n: both, x: K.x, y: K.y }); g.say(both > 1 ? 'both mouths again' : 'both mouths'); return; } if (!ask) { ask = 1; askT = 0; } },
        turned(e, a) { if (e !== K || a.name !== 'No, You') return; n++; g._points(1); g.ev({ k: 'answer13', how: 'blocked', n, x: K.x, y: K.y }); if (n === 1) S.say('it was wrong'); if (n === 5) S.say('five times wrong'); },
        damage: (h, e, k) => e === K && K.jam13 > 0 ? k * 1.35 : k,
        step(dt) {
          if (!K) return; R.goal = { kind: 'answer13', n: min(5, n), max: 5 }; if (K.dead || K.enter) return; if (K.jam13 > 0) { K.jam13 -= dt; if (K.jam13 <= 0 || !(K.stumble > 0)) { K.jam13 = 0; K.pose = null; } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !K.star && !(K.stumble > 0)) { ph = K.phase = 2; own = 3; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('before the question'); }
          wait -= dt; if (ask) askT += dt; if (ask && askT > 6) ask = 0; if (ask && askT > 0.55 && wait <= 0 && free(K) && !g.cut && !g.reds.some(q => q.e === K)) { answer(); return; } if (ask) g._warnT = max(g._warnT, 0.5);
          if (ph > 1) { own -= dt; if (own <= 0 && wait <= 0 && free(K) && !g.cut) { own = 8; answer(); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && n >= 5 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-4 The Closed Chapel: Anselm listens for sixty seconds. His small rain cloud heals the team and slows the enemies. Nobody may touch him */
  '13-4': {
    teach: ['listen13'],
    attach: g => reef(g, S => {
      const C = g.stage.groups[0].x, DO = add(g, { kind: 'door13', x: C, y: 0.1, state: 'shut' }), AN = add(g, { kind: 'anselm13', x: C, y: 1.5, face: 1, k: 0, state: 'listens' }), CL = add(g, { kind: 'cloud13', flat: 1, x: C, y: 2.5, r: 3.4, state: 'rains' }); let time = 60, cut = 0, on = 0, done = 0, doneAt = 0, tick = 0, shy = 0; quiet(g, S, { x: 6, what: 'mat13', gift: { points: 2 } });
      const M = waves(g, [[['sayagain', 2], ['keelover', 1]], [['headlong', 2], ['dampling', 2]], [['sureglass', 1], ['sayagain', 3]], [['keelover', 1], ['dampling', 2]], [['headlong', 2], ['sayagain', 2]]], { every: 15 });
      const seek = e => !e.enter && !e.boss && e.id % 3 === 0;
      const R = { goal: null, wake() { on = 1; g.say('he listens'); },
        hold() { if (done) return false; if (M.left()) M.send(); else for (let i = 0; i < 2; i++) g._enter(g.rnd() < 0.5 ? 'sayagain' : 'headlong', i ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        walk(e, dt) { if (done || !seek(e) || !free(e) || shy > 0) return false; const x = AN.x + (e.x > AN.x ? 1 : -1) * (e.r + 0.7), y = AN.y + 0.35, d = hyp(e.x - x, e.y - y); if (d > 0.35) { g._go(e, x, y, max(1.5, e.d.speed * 0.72) * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, AN.x); e.at13 = 0; } else { e.at13 = (e.at13 || 0) + dt; e.vx = e.vy = 0; g._look(e, AN.x); g._move(e, 'idle'); if (e.at13 > 0.3) S.say('let him listen'); } return true; },
        step(dt) {
          R.goal = { kind: 'listen13', n: max(0, Math.ceil(time)), max: 60 }; if (done) { if (done === 1 && g.t - doneAt > 1.2) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight') return; shy -= dt; if (AN.state === 'startled' && AN.t > 1.6) put(AN, 'listens'); if (AN.state === 'listens') time -= dt; AN.k = 1 - time / 60;
          for (const e of living(g)) if (e.at13 > 2 && free(e)) { e.at13 = 0; cut++; shy = 3; time = min(60, time + 5); put(AN, 'startled'); e.shove = 0.34; e.sxv = (e.x > AN.x ? 1 : -1) * 9; e.syv = 0; g.ev({ k: 'listen13', how: 'broken', n: cut, x: AN.x, y: AN.y }); g.say(cut > 1 ? 'again from the start' : 'where was I'); break; }
          tick -= dt; if (tick <= 0) { tick = 1; for (const h of g.heroes) if (!h.down && hyp(h.x - CL.x, (h.y - CL.y) * 1.1) < CL.r) { S.say('his rain'); if (h.hp < h.hpMax) g._heal(h, h.hpMax * 0.012, h); } } for (const e of living(g)) if (!e.boss && e.kind !== 'dampling' && hyp(e.x - CL.x, (e.y - CL.y) * 1.1) < CL.r) e.fx.slow = max(e.fx.slow, 0.2);
          if (time <= 30) S.say('he hears something'); if (time <= 0) { done = 1; doneAt = g.t; put(DO, 'open'); put(AN, 'there'); over(g); g._points(2); g.ev({ k: 'listen13', how: 'done', n: cut, x: AN.x, y: AN.y }); g.say('under the mat'); } else M.step(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !cut ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-5 Stones You Can Only See Once: the lightning shows the path for one second. Then from stone to stone, from memory */
  '13-5': {
    teach: ['flash13'],
    attach: g => reef(g, S => {
      const T = g.team, HOME = g.stage.len - 4, X0 = 34, DX = 4.2, N = 6, ROW = [1.5, 3.8, 6.1], A = X0 - 2.9, Z = X0 + (N - 1) * DX + 2.9, P = []; for (let i = 0; i < N; i++) P.push(i ? clamp(P[i - 1] + Math.floor(g.rnd() * 3) - 1, 0, 2) : Math.floor(g.rnd() * 3)); if (P.every(v => v === P[0])) P[3] = (P[3] + 1) % 3 === 0 ? 1 : (P[3] + 1) % 3;
      const PA = add(g, { kind: 'path13', flat: 1, x: (A + Z) / 2, y: 3.8, x0: X0, step: DX, rows: ROW, path: P, from: A, to: Z, at: -1, go: null, k: 0, wrong: 0, state: 'dark' }); let next = 0.8, wrong = 0, at = -1, go = null, crossed = 0, home = 0, rest = 0; quiet(g, S, { x: 27, y: 1.5, what: 'verse13', gift: { health: 0.12, points: 1 } });
      const gap = () => g.wave >= 1 && !crossed && g.phase === 'walk', px = i => X0 + i * DX;
      const back = () => { wrong++; PA.wrong = wrong; at = -1; go = null; PA.at = -1; PA.go = null; carry(g, S, A - 1.6 - T.x, 3.8 - T.y); stop(g); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.05); dazed(g, h, 0.5); } next = min(next, 0.9); rest = 0.6; g.say(wrong > 1 ? 'the cloud again' : 'the cloud'); };
      const R = { goal: null, wake(q, i) { if (i) g.say('the other side'); },
        tap(o) {
          if (!gap()) return false; if (o.type === 'next') { S.say('one stone'); return true; } if (o.type !== 'go') return false; if (rest > 0) return true; if (o.x < A && at < 0) return false; T.focus = null;
          if (at === N - 1 && o.x > px(N - 1) + 1.2) { go = { i: N, r: -1, x: Z + 1.2, y: 3.8 }; g._walk(go.x, go.y, 'go'); return true; }
          const i = clamp(Math.round((o.x - X0) / DX), 0, N - 1), r = ROW.map((y, n) => [abs(o.y - y), n]).sort((a, b) => a[0] - b[0])[0][1]; if (i !== at + 1) { S.say('one stone'); return true; } go = { i, r, x: px(i), y: ROW[r] }; PA.go = [i, r]; g._walk(go.x, go.y, 'go'); return true;
        },
        step(dt) {
          R.goal = { kind: 'flash13', n: wrong, max: 0, one: 1 }; if (home) { if (home === 1 && g.t > home1) { home = 2; finish(g); } return; } rest -= dt; if (!gap()) { put(PA, crossed ? 'over' : 'dark'); return; }
          if (T.x > A - 6) S.say('it shows the way'); if (at < 0 && !go && T.x > A - 0.4) { T.x = A - 0.4; stop(g); }
          if (T.x > A - 5) { if (g.nextAt) g.nextAt = null; } else if (!g.nextAt) g.nextAt = { x: A - 1.6, y: 3.8, exact: true };
          next -= dt; if (PA.state === 'dark' && next <= 0.7 && T.x > A - 9) { put(PA, 'warns'); g.ev({ k: 'flash13', how: 'warns', x: PA.x }); } if (PA.state === 'warns' && next <= 0) { put(PA, 'flash'); PA.k = 1; g.ev({ k: 'flash13', how: 'shines', x: PA.x }); } if (PA.state === 'flash') { const d = wrong > 1 ? 2 : 1.3; PA.k = PA.t < d ? 1 : max(0, 1 - (PA.t - d) * 3); if (PA.t > d + 0.35) { put(PA, 'dark'); PA.k = 0; next = wrong > 2 ? 2.6 : 4; } }
          idle = go && !g._way.length ? idle + dt : 0; if (go && idle > 0.4 && hyp(T.x - go.x, T.y - go.y) >= 0.5) { go = null; PA.go = null; }          // something else stopped the walk
          if (go && hyp(T.x - go.x, T.y - go.y) < 0.5) { const w = go; go = null; PA.go = null; if (w.i === N) { crossed = 1; put(PA, 'over'); g._points(2); open(g, HOME, 3.8); g.ev({ k: 'stone13', how: 'over', n: wrong, x: T.x, y: T.y }); g.say(wrong ? 'over the gap' : 'not one wrong step'); } else if (P[w.i] === w.r) { at = w.i; PA.at = at; g.ev({ k: 'stone13', how: 'right', n: at + 1, x: w.x, y: w.y }); } else { g.ev({ k: 'stone13', how: 'wrong', n: wrong + 1, x: w.x, y: w.y }); back(); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !wrong ? 1 : 0] }; let home1 = 0, idle = 0; return R;
    })
  },
  /* =================================================================== 13-6 Old Tuesday: after its own thunder it hides behind the team. Who turns round makes it run */
  '13-6': {
    teach: ['hide13'],
    attach: g => reef(g, S => {
      const T = g.team, C = g.stage.groups[1].x, BO = add(g, { kind: 'bottle13', x: C + 3, y: 0.3, state: 'broken' }); let K = null, ph = 1, act = null, next = 5.5, hid = 0, scared = 0; quiet(g, S, { x: 28, what: 'basket13', gift: { health: 0.15 } });
      const spot = () => ({ x: clamp(T.x - Math.cos(act.dir) * 2.5, g.ground.x0 + 1, g.ground.x1 - 1), y: clamp(T.y - Math.sin(act.dir) * 1.7, 0.8, 6.8) });
      const breath = () => { act = { what: 'breath', t: 0, dur: ph > 1 ? 1.6 : 1.9 }; calm(g, K); hold(K); g._move(K, 'windup_thunder'); K.mt = 0; red(g, K, AT(K, 'Big Thunder'), { shape: 'circle', x: K.x, y: K.y, r: 4.2, dur: act.dur, mine: 1 }); g.ev({ k: 'thunder13', how: 'breath', x: K.x, y: K.y }); S.say('a deep breath'); };
      const boom = () => { g._move(K, 'thunder'); K.mt = 0; g.ev({ k: 'thunder13', how: 'boom', x: K.x, y: K.y }); act = { what: 'runs', t: 0, dur: 3, dir: T.dir }; g.say(hid + scared ? 'it hides again' : 'it hides'); };
      const letit = () => { letgo(K); K.pose = null; K.hide13 = 0; act = null; next = ph > 1 ? 5 : 7; };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'old_tuesday'); g.say('the storm on the shelf'); }, walk: e => e === K && !e.enter && !!act,
        damage: (h, e, n) => e === K && K.hide13 > 0 ? n * 1.65 : n,
        step(dt) {
          if (!K) return; R.goal = { kind: 'hide13', n: min(2, hid), max: 2 }; if (K.dead || K.enter) return;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(K.stumble > 0) && !K.star) { ph = K.phase = 2; next = 2; put(BO, 'more'); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('more bottles'); for (let i = 0; i < 3; i++) g._enter('luffling', i % 2 ? -1 : 1, { hp: 0.8, attack: 0.9 }, i * 0.8); }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.8); K.vx = K.vy = 0; if (K.stumble > 0 || K.fx.stun > 0) { if (act.what === 'breath') { calm(g, K); for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].mine) g.reds.splice(i, 1); } letit(); return; }
            if (act.what === 'breath') { if (act.t >= act.dur) boom(); return; }
            const p = spot(), d = hyp(p.x - K.x, p.y - K.y);
            if (act.what === 'runs') { if (d < 0.4 || act.t > act.dur) { act = { what: 'hides', t: 0, dur: ph > 1 ? 2.6 : 3, dir: T.dir }; K.hide13 = 1; K.pose = 'hides'; g._move(K, 'hides'); g.ev({ k: 'hide13', how: 'hides', n: hid, x: K.x, y: K.y }); return; } const v = min(d, 9 * dt); K.x += (p.x - K.x) / d * v; K.y += (p.y - K.y) / d * v; K.face = p.x > K.x ? 1 : -1; g._move(K, 'walk'); return; }
            if (d > 0.3) { const v = min(d, 5 * dt); K.x += (p.x - K.x) / d * v; K.y += (p.y - K.y) / d * v; } K.face = T.x > K.x ? 1 : -1; g._move(K, 'hides');
            if (abs(wrap(T.dir - act.dir)) > 0.95) { scared++; g.ev({ k: 'hide13', how: 'fright', n: scared, x: K.x, y: K.y }); g.say(scared > 1 ? 'it takes fright again' : 'it takes fright'); letit(); K.shove = 0.34; K.sxv = (K.x > T.x ? 1 : -1) * 13; K.syv = 0; next = 3.5; return; }
            if (act.t >= act.dur) { hid++; g._points(2); g.ev({ k: 'hide13', how: 'calm', n: hid, x: K.x, y: K.y }); g.say(hid === 1 ? 'it holds a coat' : hid === 2 ? 'it is not alone' : 'better'); letit(); K.rest = max(K.rest, 1.2); } return;
          }
          if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0 || g.cut || g.reds.some(q => q.e === K)) return; next -= dt; if (next <= 0 && free(K)) breath();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && hid >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-7 Marlo Says Nothing: every ten seconds he thinks of something interesting. Walk to him before he opens his mouth */
  '13-7': {
    teach: ['marlo13'],
    attach: g => reef(g, S => {
      const T = g.team, HOME = g.stage.len - 5, MA = add(g, { kind: 'marlo13', x: 9, y: 2, face: 1, k: 0, state: 'walks', tap: 0 }), SL = []; for (let i = 0; i < 9; i++) SL.push(add(g, { kind: 'sleeper13', x: 12 + i * 10 + (i % 3) * 1.4, y: -0.2, n: i % 3, state: 'sleeps' })); let next = 8, side = 1, talks = 0, kept = 0, home = 0, homeAt = 0; quiet(g, S, { x: 41, y: 1.5, what: 'pillow13', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'wider stairs' : 'nine seconds'); },
        tap(o) { if (o.type !== 'go' || MA.state !== 'thinks' || abs(o.x - MA.x) > 1.4 || abs(o.y - MA.y) > 1.8) return false; T.focus = null; g._walk(MA.x - (T.x < MA.x ? 0.9 : -0.9), MA.y + 0.2, 'go'); return true; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('one more flight'); return true; },
        step(dt) {
          R.goal = { kind: 'marlo13', n: talks, max: 2 }; if (home) { come(MA, HOME + 1.4, 2.4, 3, dt); if (home === 1 && g.t - homeAt > 1.2) { home = 2; over(g); finish(g); } return; } const fight = g.phase === 'fight', G = g.ground;
          if (MA.state === 'walks') { const x = clamp(T.x + side * (fight ? 5.2 : 4.4), max(2, G.x0 + 1.5), min(g.stage.len - 2, G.x1 - 1.5)); come(MA, x, side > 0 ? 1.4 : 6.2, fight ? 2.6 : 4.8, dt); MA.go = hyp(MA.x - x, 0) > 0.4; if (!S.amb.on()) next -= dt * (fight ? 0.8 : 1); if (next <= 0) { put(MA, 'thinks'); MA.k = 0; MA.tap = 1; g.ev({ k: 'marlo13', how: 'thinks', n: talks, x: MA.x, y: MA.y }); S.say('he thinks'); } }
          else if (MA.state === 'thinks') {
            MA.k += dt / (fight ? 3.6 : 3); MA.go = false; const d = min(hyp(T.x - MA.x, T.y - MA.y), ...g.heroes.filter(h => !h.down).map(h => hyp(h.x - MA.x, h.y - MA.y) + 0.3));
            if (d < 1.55) { kept++; put(MA, 'forgets'); MA.tap = 0; g._points(1); g.ev({ k: 'marlo13', how: 'forgets', n: kept, x: MA.x, y: MA.y }); S.say('he forgets it'); next = 9 + g.rnd() * 2; side = -side; }
            else if (MA.k >= 1) { talks++; put(MA, 'talks'); MA.tap = 0; g.ev({ k: 'marlo13', how: 'talks', n: talks, x: MA.x, y: MA.y }); g.say(['did you know', 'also', 'and another'][min(2, talks - 1)]); next = 9 + g.rnd() * 2; side = -side; const L = SL.filter(q => q.state === 'sleeps').sort((a, b) => abs(a.x - MA.x) - abs(b.x - MA.x)).slice(0, 2); L.forEach(q => put(q, 'wakes')); const s = g.stage.groups[0]; if (fight) for (let i = 0; i < 2; i++) g._enter('sayagain', i ? -1 : 1, { hp: 0.9, attack: s.attack * 0.8 }, i); else S.amb.start(['sayagain', 'sayagain', 'sayagain'], { hp: s.hp, attack: s.attack }); }
          } else if (MA.t > (MA.state === 'talks' ? 2.4 : 1.1)) put(MA, 'walks');
          if (g.wave >= g.waves && !fight && T.x > HOME - 1.2 && !S.amb.on()) { home = 1; homeAt = g.t; put(MA, 'walks'); MA.go = true; g.nextAt = null; g.say(talks ? 'at the top' : 'not one word'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && talks <= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-8 Third Row, Second from the Left: every twelve seconds the note swells. The front must point up the steps, to the right */
  '13-8': {
    teach: ['swell13'],
    attach: g => reef(g, S => {
      const T = g.team, SW = add(g, { kind: 'swell13', flat: 1, x: g.stage.groups[0].x, y: 3.8, side: 1, k: 0, state: 'off' }); let next = 7, pushed = 0, split = 0, right = 0; quiet(g, S, { x: 32, what: 'flowers13', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'twenty-four of them' : 'the air shakes'); },
        step(dt) {
          R.goal = { kind: 'swell13', n: pushed, max: 1, one: 1 }; right = abs(wrap(T.dir)) < 0.96 ? 0.5 : max(0, right - dt); SW.x = T.x; if (g.phase !== 'fight') { if (SW.state === 'grows') put(SW, 'off'); SW.k = 0; next = max(next, 4); return; }
          if (SW.state === 'grows') {
            SW.k = min(1, SW.t / 2.3); g._warnT = max(g._warnT, 0.6); if (SW.k < 1) return; const G = g.ground, ok = right > 0 && g._up() > 0; next = 11 + g.rnd() * 2;
            if (ok) { split++; put(SW, 'split'); g._points(2); for (const e of living(g)) if (!e.boss && !e.enter && e.x > T.x - 1) dizzy(g, e, 1.3); g.ev({ k: 'swell13', how: 'split', n: split, x: T.x, y: T.y }); S.say('the bow splits it'); }
            else { pushed++; put(SW, 'pushed'); carry(g, S, max(-8.5, G.x0 + 2 - T.x), 0); stop(g); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.07); dazed(g, h, 0.7); } g.ev({ k: 'swell13', how: 'pushed', n: pushed, x: T.x, y: T.y }); g.say(pushed > 1 ? 'down again' : 'down the steps'); } return;
          }
          next -= dt; if (next <= 0 && !g.cut && !g.enemies.some(e => e.star)) { put(SW, 'grows'); SW.k = 0; g.ev({ k: 'swell13', how: 'grows', n: split, x: T.x, y: T.y }); S.say('it swells'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && pushed < 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 13-9 The Held Note: turn the front to the row that shines, and its note breaks. When every row is broken, the stone opens. Anselm walks to the empty step */
  '13-9': {
    teach: ['row13', 'round13', 'all13'],
    attach: g => reef(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NAME = ['Low Row', 'Middle Row', 'High Row'], RO = [[-10.4, 2.4], [0, 0.2], [10.4, 2.4]].map((p, n) => add(g, { kind: 'row13', x: C + p[0], y: p[1], n, side: n - 1, k: 0, broken: 0, hits: 0, state: 'sings' })), ST = add(g, { kind: 'step13', flat: 1, x: C + 1.5, y: 6.7, state: 'empty' }), AN = add(g, { kind: 'anselm13', x: C - 12.4, y: 7.1, face: 1, k: 0, state: 'walks' }); let K = null, ph = 1, act = null, next = 3.4, turn = 0, opens = 0, missed = 0, breath = 3, L = null;
      const shut = q => q.state === 'broken' || q.state === 'mute', all = () => RO.every(shut), hit = (f, a, eff) => { for (const h of g.heroes) if (!h.down) { g._hurtHero(h, K, f, 'byStar'); if (eff && !h.down) g._onHero(h, eff, K); } };
      const row = () => { const F = RO.filter(q => !shut(q)); if (!F.length) return; let q; if (ph < 2) { do q = RO[turn++ % 3]; while (shut(q)); } else { q = F[Math.floor(g.rnd() * F.length)]; if (q === L && F.length > 1) q = F.find(z => z !== L); } L = q; act = { what: 'row', q, t: 0, dur: ph > 2 ? 1.75 : ph > 1 ? 1.85 : 2.2 }; put(q, 'shines'); q.k = 0; g._move(K, 'windup_row' + q.n); K.mt = 0; g.ev({ k: 'row13', how: 'shines', q: q.n, n: q.broken, x: q.x, y: q.y }); S.say('turn to the row'); };
      const round = () => { act = { what: 'round', t: 0, dur: 2.6, i: 0 }; for (const q of RO) if (!shut(q)) q.k = 0.5; g._move(K, 'windup_round'); K.mt = 0; S.say('one after the other'); };
      const swell = () => { act = { what: ph > 2 && g.rnd() < 0.6 ? 'half' : 'swell', t: 0, dur: ph > 2 ? 2.2 : 2.3 }; for (const q of RO) if (q.state === 'sings') { put(q, 'shines'); q.k = 0; } g._move(K, act.what === 'half' ? 'windup_half' : 'windup_swell'); K.mt = 0; put(AN, 'stops'); g.ev({ k: 'swell13', how: 'grows', n: 0, x: K.x, y: K.y }); if (act.what === 'half') S.say('half a breath'); else S.say('all of them'); };
      const openup = () => { opens++; const sec = ph > 2 ? 7.5 : 6.5; act = { what: 'open', t: 0, dur: sec }; K.open13 = sec; letgo(K); dizzy(g, K, sec); K.pose = 'open'; g._points(2); g.ev({ k: 'open13', how: 'open', n: opens, x: K.x, y: K.y }); g.say(opens > 1 ? 'open again' : 'the stone opens'); };
      const again = () => { K.open13 = 0; K.pose = null; act = null; next = 1.6; hold(K); for (const q of RO) if (!(q.n === 1 && ph > 2)) put(q, 'sings'); g.ev({ k: 'open13', how: 'again', n: opens, x: K.x, y: K.y }); S.say('a little lower'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'held_note'); K.y = 1.5; hold(K); g.say('forty years'); }, walk: e => e === K,
        damage: (h, e, n, src) => e !== K ? n : K.open13 > 0 ? n * 1.55 : K.small13 > 0 ? n * 1.1 : n * (skill(src) ? 0.6 : 0.42),
        step(dt) {
          if (!K) return; R.goal = { kind: 'row13', n: min(2, ...RO.map(q => q.broken)), max: 2 }; if (K.dead) { for (const q of RO) put(q, 'mute'); if (AN.state !== 'there') { put(AN, 'there'); AN.x = ST.x; AN.y = ST.y - 0.1; } return; }
          const s = 1 - K.hp / K.hpMax, x = C - 12.4 + 13.9 * s; if (AN.state !== 'stops' && AN.x < x - 0.1) { AN.x = min(x, AN.x + 1.6 * dt); put(AN, 'walks'); AN.go = true; } else AN.go = false; if (AN.state === 'stops' && !(act && (act.what === 'swell' || act.what === 'half'))) put(AN, 'walks'); AN.k = s;
          if (K.enter) return; const P = K.hp <= K.hpMax * 0.3 ? 3 : K.hp <= K.hpMax * 0.65 ? 2 : 1; if (P > ph && !act) { ph = K.phase = P; next = 1.4; g.ev({ k: 'phase', enemy: K.id, n: P }); if (P === 3) { put(RO[1], 'mute'); RO[1].broken = max(RO[1].broken, 2); } g.say(P === 2 ? 'the note climbs' : 'no voice left'); if (P === 2) g._enter('sayagain', 1, { hp: 0.8, attack: 0.9 }, 0); return; }
          if (K.small13 > 0) K.small13 -= dt; if (!(K.stumble > 0) && !K.wind) hold(K); g._warnT = max(g._warnT, 0.5);
          if (act) {
            act.t += dt; const k = min(1, act.t / act.dur);
            if (act.what === 'open') { if (act.t >= act.dur || !(K.stumble > 0)) again(); return; }
            if (act.what === 'row') { const q = act.q; q.k = k; if (k < 1) return; act = null; next = ph > 2 ? 1.5 : ph > 1 ? 1.9 : 2.3; if (faces(T, q.x, q.y) && g._up() > 0) { q.broken++; put(q, 'broken'); g._points(1); g._move(K, 'hurt'); K.mt = 0; g.ev({ k: 'row13', how: 'broken', q: q.n, n: q.broken, x: q.x, y: q.y }); S.say('its note breaks'); if (all()) { next = 0.7; act = { what: 'pause', t: 0, dur: 0.8 }; } }
              else { missed++; put(q, 'sings'); const a = AT(K, NAME[q.n]); hit(a.factor, a, a.effect); g._move(K, 'row' + q.n); K.mt = 0; g.ev({ k: 'row13', how: 'sings', q: q.n, n: missed, x: q.x, y: q.y }); } return; }
            if (act.what === 'pause') { if (k >= 1) openup(); return; }
            if (act.what === 'round') { while (act.i < 3 && act.t > act.i * 0.62) { const i = act.i++, a = AT(K, 'Round'), h = g.heroes.filter(p => !p.down)[i % max(1, g._up())]; const w = i === 0 || !h ? T : h; red(g, K, a, { shape: 'circle', x: clamp(w.x + (i ? (g.rnd() - 0.5) * 4 : 0), g.ground.x0 + 1, g.ground.x1 - 1), y: clamp(w.y + (i ? (g.rnd() - 0.5) * 2.4 : 0), 1, 6.6), r: 2.1, dur: 1.5 }); g.ev({ k: 'row13', how: 'round', q: i, n: i, x: RO[i].x, y: RO[i].y }); } if (k >= 1) { act = null; next = 1.6; for (const q of RO) if (!shut(q)) q.k = 0; } return; }
            const S0 = RO.filter(q => q.state === 'shines'); for (const q of S0) q.k = act.what === 'half' && act.t < 1 ? 0 : k; if (k < 1) return; const half = act.what === 'half', a = AT(K, half ? 'Half a Breath' : 'Swell'); act = null; next = 2; for (const q of S0) put(q, 'sings');
            if (faces(T, K.x, K.y - 1) && g._up() > 0) { g._points(2); g.ev({ k: 'swell13', how: 'split', n: 0, x: T.x, y: T.y }); if (half) { K.small13 = 3; g._move(K, 'hurt'); K.mt = 0; } S.say('the bow splits the sound'); } else { hit(a.factor, a, a.effect); carry(g, S, T.x < C ? -3 : 3, 6.2 - T.y); stop(g); for (const h of g.heroes) if (!h.down) dazed(g, h, 0.6); g._move(K, half ? 'half' : 'swell'); K.mt = 0; g.ev({ k: 'swell13', how: 'pushed', n: 1, x: T.x, y: T.y }); } return;
          }
          if (ph > 2) { breath -= dt; if (breath <= 0) { breath = 3.4; K.small13 = 0.7; g.ev({ k: 'breath13', x: K.x, y: K.y }); } }
          if (g.cut) return; next -= dt; if (next > 0) return; turn2++; if (ph > 1 && turn2 % 4 === 0) swell(); else if (ph > 1 && turn2 % 4 === 2) round(); else row();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && RO.every(q => q.broken >= 2) ? 1 : 0] }; let turn2 = 0; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR13 = { reef, shells };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
