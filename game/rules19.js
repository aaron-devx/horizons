/* Horizons: the small rules of the nine stages of chapter 19 "The Great Shears". No drawing, no DOM. Loaded after rules18.js, takes the helpers HZR4 to HZR18 and adds '19-1' to '19-9' to HZRULES.
 * tower() puts the enemies of this chapter together: the cutter with the welding mask whose flame cuts the rope of a hero (no ultimate for five seconds), and who sits down without the mask when it is beaten. All others come with forge() of rules18.js: mittens and icicles (16), tubs and gauges (17), stoves and time clocks (18).
 * ice() is for every sheet of ice on the floor: whoever walks on it slides on, an enemy that runs over it falls.
 * On a hero: grey19 = seconds until the rope is whole again. On an enemy: slip19.
 * Things (g.things) that are new: sits19 {n,x,y,face,bowl,state: falls|sits|eats}, pot19 {x,y,lane 0|1,face,go,n = bowls,state: waits|walks|tips|stands}, slick19 {flat,x,y,rx,ry,left}, icicle19 {x,y,r,dur,state: hangs|lands}, gust19 {flat,x,x0,x1,y0,y1,dur,state: warns|blows}, cross19 {flat,n,x,y,w,h,on}, plate19 {flat,x,y,w,h,k,dur,state: rings|gone|back}, gap19 {flat,x0,x1},
 *   ladder19 {x,y,state: waits|on}, tub19 {n,x,y,k,state: full|spilled}, ice19 {flat,x,y,rx,ry,left}, scale19 {x,y,n,k,state}, load19 {n,x,y,fx,fy,dur}, bridge19 {x,x0,x1,k,lie,state: up|down}, tin19 {n,x,y,state: lies|taken}, isle19 {n,x,y,x0,v,state}, wedge19 {n,x,y,k,state: stands|hit|taken}, crack19 {flat,x,y,x1,y1,left}, roald19 {x,y,state: taps}, door19 {x,k,state: shut|open},
 *   rein19 {n,x,y,k,hold,rust,state: tight|broken}, lean19 {flat,x,x0,x1,dir,k,state: level|warns|leans}, bed19 {n,x,y,k,state: sleeps|stirs|up}, blades19 {x,k,state: open|close|held}, chalk19 {flat,x,k,dur}, wall19 {n,x,k,left,state: falls|stands|lifts}, bolt19 {x,y,k,state: quiet|shines|open}, isaura19 {x,y,face,state: hangs|walks|stands}, whip19 {x,y,fx,fy,dur}, tins19 {x,y,fx,fy,n,dur}.
 * Events that are new: cut19 {how:'cut'|'whole',n,hero,x,y}, sits19 {n,x,y}, pot19 {how:'lane'|'spills'|'bowl'|'up',n,x,y}, icicle19 {how:'hangs'|'lands',n,x,y}, gust19 {how:'warns'|'blows',n,x,y}, ice19 {how:'new'|'slips',n,x,y}, chain19 {n,x,y}, plate19 {how:'rings'|'drops'|'falls'|'net'|'back',n,x,y}, run19 {how:'starts'|'caught'|'there',x,y}, tub19 {how:'kick',n,x,y}, wheel19 {how:'aims'|'rolls'|'wall'|'falls'|'drinks'|'hot',n,x,y},
 *   scale19 {how:'push'|'load',n,x,y}, bridge19 {how:'lies'|'truth'|'down',n,x,y}, tin19 {how:'take'|'wind',n,x,y}, isle19 {n,x,y}, wedge19 {how:'sets'|'hits'|'crack'|'empty'|'takes',n,x,y}, spoon19 {n,x,y}, rein19 {how:'strains'|'breaks',n,x,y}, lean19 {how:'warns'|'leans'|'level'|'bump',n,x,y}, bed19 {how:'stirs'|'wakes',n,x,y}, blade19 {how:'draws'|'falls'|'stands'|'lifts',n,x,y}, shears19 {how:'twice'|'bow'|'whip'|'open'|'closes',n,x,y}, last19 {how:'rudder'|'checked'|'morning',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules18.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K11 = root.HZR11, K12 = root.HZR12, K18 = root.HZR18, { finish } = root.HZR7;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { away, back, carry, over } = K11, { ambush } = K12, { forge } = K18, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const AT = (e, n) => e.d.attacks.find(a => a.name === n), up = g => g.heroes.filter(h => !h.down), GREY = 5, SITS = 8;

/* the cutters of the Loosed */
function tower(g, make, force) {
  return forge(g, S => {
    const R = make(S), q = Object.assign({}, R), SIT = S.sits = []; S.cuts = 0;
    R.hurt = (h, e, n, how) => { if (q.hurt) n = q.hurt(h, e, n, how); if (n > 0 && e && e.kind === 'burner' && how === 'byStar' && h.hasUlt && !h.down) { S.cuts++; h.grey19 = GREY; g.ev({ k: 'cut19', how: 'cut', n: S.cuts, hero: h.i, x: h.x, y: h.y }); S.say('the rope is cut'); } return n; };
    R.die = e => { if (e.kind === 'burner' && !e.left) { const G = g.ground, s = add(g, { kind: 'sits19', n: SIT.length, x: clamp(e.x, G.x0 + 0.7, G.x1 - 0.7), y: clamp(e.y, 0.9, 6.7), face: e.face, bowl: 0, state: 'falls' }); SIT.push(s); g.ev({ k: 'sits19', n: SIT.length, x: s.x, y: s.y }); S.say('is there any soup'); if (S.onSit) S.onSit(s); const old = SIT.filter(z => !z.gone); if (old.length > SITS) old[0].gone = true; } if (q.die) q.die(e); };
    R.step = dt => {
      for (const h of g.heroes) if (h.grey19 > 0) { h.grey19 -= dt; if (h.ready) h.ready = false; if (h.grey19 <= 0 || h.down) { h.grey19 = 0; if (!h.down && h.ult >= 100) { h.ready = true; g.ev({ k: 'ready', hero: h.i }); } g.ev({ k: 'cut19', how: 'whole', n: S.cuts, hero: h.i, x: h.x, y: h.y }); } }
      for (const z of g.things) if ((z.kind === 'load19' || z.kind === 'tins19' || z.kind === 'whip19') && z.t > z.dur + 0.7) z.gone = true;
      for (const s of SIT) if (s.state === 'falls' && s.t > 0.75) put(s, s.bowl ? 'eats' : 'sits'); if (q.step && !g.result) q.step(dt);
    };
    return R;
  }, force);
}
/* ice: L = the sheets {x,y,rx,ry,left} */
function ice(g, S, L, dt) {
  const T = g.team, W = S.ice19 || (S.ice19 = { x: T.x, y: T.y, vx: 0, vy: 0, cx: 0, cy: 0, n: 0 }), over19 = (q, x, y, r) => !q.gone && hyp((x - q.x) / (q.rx + (r || 0)), (y - q.y) / (q.ry + (r || 0))) < 1;
  for (const q of L) if (!q.gone) { q.left -= dt; if (q.left <= 0) q.gone = true; } for (let i = L.length - 1; i >= 0; i--) if (L[i].gone) L.splice(i, 1);
  const mx = T.x - W.x - W.cx, my = T.y - W.y - W.cy, on = L.some(q => over19(q, T.x, T.y)); W.cx = W.cy = 0; const vx = clamp(mx / dt, -7, 7), vy = clamp(my / dt, -7, 7);
  if (!on) { W.vx = vx; W.vy = vy; } else { const go = hyp(vx, vy) > 0.6, k = min(1, dt * 4); if (go) { W.vx += (vx - W.vx) * k; W.vy += (vy - W.vy) * k; } else { W.vx *= 1 - min(1, dt * 1.5); W.vy *= 1 - min(1, dt * 1.5); } if (hyp(W.vx, W.vy) > 0.3) { const x0 = T.x, y0 = T.y; carry(g, S, W.vx * 0.42 * dt, W.vy * 0.3 * dt); W.cx = T.x - x0; W.cy = T.y - y0; S.say('the ice is slippery'); } }
  W.x = T.x - W.cx; W.y = T.y - W.cy; W.x = T.x; W.y = T.y; W.cx = W.cy = 0;
  for (const e of living(g)) if (!e.enter && e.d.kind === 'normal' && e.d.speed > 0 && !(e.slip19 > g.t) && !(e.stumble > 0) && free(e) && (e.move === 'walk' || e.move === 'run') && L.some(q => over19(q, e.x, e.y))) { e.slip19 = g.t + 5.5; dizzy(g, e, 1.7); W.n++; g.ev({ k: 'ice19', how: 'slips', n: W.n, x: e.x, y: e.y }); S.say('it slips on the ice'); }
}
/* the whole floor leans to one side: dir -1 or 1. at = the team holds on to something */
function lean(g, S, dir, v, at, hit) {
  const T = g.team, G = g.ground;
  for (const e of living(g)) { if (e.enter || e.boss) continue; const x = clamp(e.x + dir * v * 1.1, G.x0 + 0.6, G.x1 - 0.6); if (x === e.x && !hit[e.id]) { hit[e.id] = 1; if (free(e)) dizzy(g, e, 1.6); knock(g, e, e.hpMax * 0.05); g.ev({ k: 'lean19', how: 'bump', n: 0, x: e.x, y: e.y }); } e.x = x; }
  if (at) return; const x0 = T.x; carry(g, S, dir * v, 0); if (abs(T.x - x0) < v * 0.5 && !hit.team) { hit.team = 1; for (const h of up(g)) bruise(g, h, 0.05); g.ev({ k: 'lean19', how: 'bump', n: 1, x: T.x, y: T.y }); S.say('against the wall'); }
}
const RULES = {
  /* =================================================================== 19-1 The Left Stair: Teo and Roald carry the pot. Ice falls at the wall, wind blows at the railing. A tap sends them to the other side */
  '19-1': {
    teach: ['pot19', 'cut19'],
    attach: g => tower(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 7, IN = 1.5, OUT = 6.15, PO = add(g, { kind: 'pot19', x: 4.2, y: IN, lane: 0, face: 1, go: 0, n: 36, state: 'waits', tap: 1 }), SL = []; let next = 5.5, th = null, spills = 0, home = 0, doneAt = 0, count = 0; quiet(g, S, { x: 36, y: 2.4, what: 'spoon19', gift: { health: 0.12, points: 1 } });
      const tip = () => { spills++; PO.n = max(0, PO.n - 3); put(PO, 'tips'); SL.push(add(g, { kind: 'slick19', flat: 1, x: PO.x + 0.4 * PO.face, y: clamp(PO.y, 1.1, 6.5), rx: 1.9, ry: 1.15, left: 18, state: 'new' })); g.ev({ k: 'pot19', how: 'spills', n: PO.n, x: PO.x, y: PO.y }); if (spills === 1) g.say('the pot tips'); else S.say('soup on the stair'); };
      const lane = n => { PO.lane = n; g.ev({ k: 'pot19', how: 'lane', n: PO.n, x: PO.x, y: PO.y }); };
      S.onSit = s => { if (PO.n > 0) { s.bowl = 1; PO.n--; g.ev({ k: 'pot19', how: 'bowl', n: PO.n, x: s.x, y: s.y }); } };
      const R = { goal: null, wake(q, i) { g.say(i ? 'more cutters' : 'you came up the stairs'); },
        tap(o) { if (o.type !== 'go' || home === 2 || hyp(o.x - PO.x, o.y - PO.y + 0.4) > 1.5) return false; lane(1 - PO.lane); return true; },
        hold() { if (g.wave < g.waves) return false; if (home) return home < 3; home = 1; open(g, HOME, 3.7); g.say('the last hundred steps'); return true; },
        step(dt) {
          R.goal = { kind: 'pot19', n: PO.n, max: 0, one: 1 }; if (home === 2) { if (g.t - doneAt > 2.4) { home = 3; finish(g); } return; } if (g.cut) return; ice(g, S, SL, dt);
          const G = g.ground, F = g.phase === 'fight', K = F ? living(g).filter(e => !e.enter && !e.d.thing).sort((a, b) => hyp(a.x - T.x, a.y - T.y) - hyp(b.x - T.x, b.y - T.y))[0] : null, s = K ? sign(T.x - K.x) || -1 : -1; let x = T.x + s * 2.9; if (F) { x = clamp(x, G.x0 + 1.4, G.x1 - 1.4); if (abs(x - T.x) < 1.7) x = clamp(T.x - s * 2.9, G.x0 + 1.4, G.x1 - 1.4); }
          const y = PO.lane ? OUT : IN, dx = x - PO.x, dy = y - PO.y; PO.go = 0; if (PO.state === 'tips' && PO.t < 0.9) { /* they stand */ } else { const vx = min(abs(dx), (abs(dx) > 4 ? 7.4 : 4.7) * dt) * sign(dx), vy = min(abs(dy), 4.8 * dt) * sign(dy); PO.x += vx; PO.y += vy; PO.go = abs(vx) + abs(vy) > 0.02 ? 1 : 0; if (abs(dx) > 0.3) PO.face = dx > 0 ? 1 : -1; put(PO, PO.go ? 'walks' : 'waits'); }
          if (th) {
            if (th.kind === 'icicle19') { if (th.state === 'hangs' && th.t >= th.dur) { put(th, 'lands'); g.ev({ k: 'icicle19', how: 'lands', n: count, x: th.x, y: th.y }); if (hyp(PO.x - th.x, (PO.y - th.y) * 1.2) < th.r + 0.4) tip(); for (const h of up(g)) if (hyp(h.x - th.x, h.y - th.y) < th.r) { bruise(g, h, 0.07); h.fx.slow = max(h.fx.slow, 1.5); } } else if (th.state === 'lands' && th.t > 1) { th.gone = true; th = null; } }
            else if (th.state === 'warns' && th.t >= th.dur) { put(th, 'blows'); g.ev({ k: 'gust19', how: 'blows', n: count, x: PO.x, y: OUT }); if (PO.y > th.y0) tip(); if (T.y > th.y0) { carry(g, S, -1.4, -0.4); S.say('the wind at the railing'); } } else if (th.state === 'blows' && th.t > 0.8) { th.gone = true; th = null; }
          } else if (home !== 2) { next -= dt; if (next <= 0) { next = F ? 6 : 5.2; count++; const go = !F && S.walk && S.walk.go ? 1 : 0; if (PO.lane) { th = add(g, { kind: 'gust19', flat: 1, x: T.x, x0: max(0, T.x - 18), x1: min(L, T.x + 18), y: OUT, y0: 5, y1: 7.2, dur: 2.5, state: 'warns' }); g.ev({ k: 'gust19', how: 'warns', n: count, x: PO.x, y: OUT }); S.say('the wind comes'); } else { th = add(g, { kind: 'icicle19', x: clamp(PO.x + go * 4.4 * 2.5, 1.5, L - 1.5), y: IN, r: 1.6, dur: 2.5, state: 'hangs' }); g.ev({ k: 'icicle19', how: 'hangs', n: count, x: th.x, y: th.y }); S.say('ice from above'); } } }
          if (home === 1 && T.x > HOME - 2.6) { home = 2; doneAt = g.t; stop(g); g.nextAt = null; put(PO, 'stands'); if (th) th.gone = true; g.ev({ k: 'pot19', how: 'up', n: PO.n, x: PO.x, y: PO.y }); g.say(PO.n >= 20 ? 'the pot is up' : 'a little soup is left'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && PO.n >= 20 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-2 Loose Plates: a plate rings twice and drops. Plates with a chalk cross hold. At the end the whole floor goes */
  '19-2': {
    teach: ['plate19', 'cross19'],
    attach: g => tower(g, S => {
      const T = g.team, L = g.stage.len, W = 4, H = 2.25, Y = [1.55, 3.8, 6.05], cx = c => c * W + W / 2, RUN = 60, PATH = [[15, 1], [16, 1], [16, 0], [17, 0], [18, 0], [18, 1], [19, 1], [19, 2], [20, 2], [21, 2], [21, 1], [22, 1]], CR = [[2, 0], [4, 2], [6, 1], [9, 1], [11, 0], [12, 2], [14, 1]].concat(PATH).map(([c, r], n) => add(g, { kind: 'cross19', flat: 1, n, x: cx(c), y: Y[r], w: W, h: H, on: 0, state: 'lies' })), P = CR.slice(7), PL = [], OUT = [];
      const LA = add(g, { kind: 'ladder19', x: L - 3.2, y: 0.9, state: 'waits' }); let pull = 5, pulls = 0, home = 0, front = null, wait = 0, miss = 0, caught = 0, drops = 0, cool = 0, bad = 0, doneAt = 0; quiet(g, S, { x: 31.2, y: 1.6, what: 'chalk19', gift: { health: 0.12, ult: 10 } });
      const inside = (q, x, y, m) => abs(x - q.x) < q.w / 2 + (m || 0) && abs(y - q.y) < q.h / 2 + (m || 0), safe = (x, y, m) => CR.find(q => inside(q, x, y, m)), at = (x, y) => ({ x: cx(Math.floor(clamp(x, 0, L - 0.1) / W)), y: Y[y < 2.68 ? 0 : y < 4.93 ? 1 : 2] });
      const ring = (x, y, dur) => { const p = at(x, y); if (PL.some(q => !q.gone && q.x === p.x && q.y === p.y) || safe(p.x, p.y)) return null; const q = add(g, { kind: 'plate19', flat: 1, x: p.x, y: p.y, w: W, h: H, k: 0, dur, rang: 0, state: 'rings' }); PL.push(q); return q; };
      /* the nets of the Loosed hang below. They throw everybody back up */
      const fall = q => { drops++; g.ev({ k: 'plate19', how: 'falls', n: drops, x: T.x, y: T.y }); const A = up(g), L2 = A.filter(h => inside(q, h.x, h.y, 0.4)).slice(0, max(0, min(2, A.length - 1))); if (!L2.length && A.length > 1) L2.push(A[A.length - 1]); if (A.length < 2) bruise(g, A[0], 0.12); for (const h of L2) { bruise(g, h, 0.1); away(g, h); OUT.push({ h, t: 1.9 }); } S.say('the net catches us'); };
      const next = () => { const i = P.map((q, n) => inside(q, T.x, T.y, 0.1) ? n : -1).reduce((a, b) => max(a, b), -1); return i >= 0 ? P[min(P.length - 1, i + 1)] : P.find(q => q.x > T.x - 1) || P[P.length - 1]; };
      const R = { goal: null, wake(q, i) { g.say(i ? 'the plates again' : 'the floor rings'); },
        hold() { if (g.wave < g.waves) return false; if (home) return home < 4; home = 1; open(g, P[0].x, P[0].y); g.say('the floor goes'); return true; },
        step(dt) {
          R.goal = home ? { kind: 'cross19', n: miss, max: 0, one: 1 } : { kind: 'plate19', n: drops, max: 0, one: 1 }; if (home === 3) { if (g.t - doneAt > 1.8) { home = 4; finish(g); } return; } if (g.cut) return; cool -= dt;
          for (const o of OUT) if (o.h) { o.t -= dt; if (o.t <= 0) { back(g, o.h, T.x + (g.rnd() - 0.5) * 1.6, T.y + (g.rnd() - 0.5) * 1.2, 1); g.ev({ k: 'plate19', how: 'net', n: drops, x: T.x, y: T.y }); o.h = null; } } for (let i = OUT.length - 1; i >= 0; i--) if (!OUT[i].h) OUT.splice(i, 1);
          const c0 = safe(T.x, T.y); for (const q of CR) q.on = q === c0 ? 1 : 0;
          for (const q of PL) {
            if (q.state === 'rings') { q.k = min(1, q.t / q.dur); if (q.rang < 2 && q.t >= q.rang * q.dur * 0.48) { q.rang++; g.ev({ k: 'plate19', how: 'rings', n: q.rang, x: q.x, y: q.y }); } if (q.t >= q.dur) { put(q, 'gone'); g.ev({ k: 'plate19', how: 'drops', n: pulls, x: q.x, y: q.y }); if (cool <= 0 && inside(q, T.x, T.y, 0.05)) { cool = 2.2; fall(q); } for (const e of living(g)) if (!e.enter && e.d.kind === 'normal' && !(e.z > 1) && inside(q, e.x, e.y, 0)) { calm(g, e); g._leave(e); g._points(1); g.ev({ k: 'plate19', how: 'net', n: 0, x: e.x, y: e.y }); S.say('the net has it'); } } }
            else if (q.state === 'gone') { if (!home && cool <= 0 && q.t > 0.3 && inside(q, T.x, T.y, -0.35)) { cool = 2.6; fall(q); } if (!home && q.t > 3.6) { put(q, 'back'); g.ev({ k: 'plate19', how: 'back', n: pulls, x: q.x, y: q.y }); } } else if (q.t > 0.6) q.gone = true;
          }
          for (let i = PL.length - 1; i >= 0; i--) if (PL[i].gone) PL.splice(i, 1);
          if (!home) { if (g.phase !== 'fight' && g.phase !== 'walk') return; pull -= dt; if (pull <= 0) { pull = g.phase === 'fight' ? 6.2 : 7; pulls++; g.ev({ k: 'chain19', n: pulls, x: T.x, y: 0.5 }); S.say('the great chain pulls'); ring(T.x, T.y, 1.9); const G = g.ground, e = living(g).filter(z => !z.enter && !(z.z > 1)).sort((a, b) => hyp(b.x - T.x, b.y - T.y) - hyp(a.x - T.x, a.y - T.y))[0]; if (e) ring(e.x, e.y, 1.9); else ring(clamp(T.x + 6 + 5 * g.rnd(), G.x0 + 1, G.x1 - 1), 7 * g.rnd(), 1.9); } return; }
          /* the last part */
          const n = next(); g.nextAt = T.x > P[P.length - 1].x - 1.6 ? { x: L - 3.4, y: 3.7, exact: true } : { x: n.x, y: n.y, exact: true };
          if (home === 1 && T.x > RUN - 6) { home = 2; wait = 1.6; front = add(g, { kind: 'gap19', flat: 1, x: 40, x0: 0, x1: RUN - 14, y: 3.8, state: 'goes' }); g.ev({ k: 'run19', how: 'starts', x: T.x, y: T.y }); g.say('from cross to cross'); }
          if (home !== 2) return; if (wait > 0) wait -= dt; else front.x1 = min(L - 6, front.x1 + 2.7 * dt); front.x = front.x1;
          if (T.x < L - 5 && T.x > RUN && !safe(T.x, T.y, 0.3)) { bad += dt; if (bad > 0.12) { const q = ring(T.x, T.y, 0.95); if (q) { miss++; S.say('no cross here'); } } } else bad = 0;
          if (front.x1 > T.x - 0.7) { caught++; miss++; const q = P.find(z => z.x > T.x + 2.5) || P[P.length - 1]; for (const h of up(g)) bruise(g, h, 0.13); stop(g); carry(g, S, q.x - T.x, q.y - T.y); wait = 2.6; g.ev({ k: 'run19', how: 'caught', x: T.x, y: T.y }); g.say('a net throws us on'); }
          if (T.x > L - 5.4) { home = 3; doneAt = g.t; stop(g); g.nextAt = null; put(LA, 'on'); g.ev({ k: 'run19', how: 'there', x: T.x, y: T.y }); g.say('the ladder'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !miss ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-3 The Grinding Floor: the wheel must drink. A tub that is kicked over makes ice, and on the ice the wheel falls */
  '19-3': {
    teach: ['wheel19', 'tub19'],
    attach: g => tower(g, S => {
      const T = g.team, C = g.stage.groups[1].x, TU = [[-9.6, 1.6], [-3.4, 5.9], [3.4, 1.6], [9.6, 5.9]].map(([x, y], n) => add(g, { kind: 'tub19', n, x: C + x, y, k: 0, near: 0, state: 'full', tap: 1 })), IC = [];
      let K = null, ph = 1, heat = 0.1, act = null, next = 4.4, more = 0, kicked = 0, falls = 0, drinks = 0, rolls = 0, down9 = 0, want = -1; quiet(g, S, { x: 28, y: 1.5, what: 'knife19', gift: { health: 0.15, points: 1 } });
      const full = () => TU.filter(t => t.state === 'full'), beside = t => ({ x: t.x + (t.x < C ? 1.5 : -1.5), y: clamp(t.y + (t.y < 3.7 ? 0.7 : -0.6), 1.3, 6.3) });
      const kick = t => { put(t, 'spilled'); t.tap = 0; want = -1; kicked++; const d = t.x < C ? 1 : -1; IC.push(add(g, { kind: 'ice19', flat: 1, n: t.n, x: t.x + d * 3.1, y: 3.75 + (t.y - 3.75) * 0.3, rx: 3.5, ry: 2.1, left: 20, state: 'new' })); g._points(1); g.ev({ k: 'tub19', how: 'kick', n: kicked, x: t.x, y: t.y }); g.say(kicked === 1 ? 'water on the floor' : kicked === 2 ? 'two tubs are over' : 'another tub'); };
      const fall = () => { falls++; act = null; heat = 0.2; more = 0; down9 = 5; letgo(K); dizzy(g, K, 5); K.pose = 'fallen'; g._move(K, 'fallen'); K.mt = 0; g._points(2); g.ev({ k: 'wheel19', how: 'falls', n: falls, x: K.x, y: K.y }); g.say(falls > 1 ? 'it lies on the ice again' : 'it slides and falls'); };
      const aim = dur => { const G = g.ground, a = Math.atan2(T.y - K.y, T.x - K.x), c = Math.cos(a), s = Math.sin(a); let len = 24; const lim = (v, d, lo, hi) => d > 0.01 ? (hi - v) / d : d < -0.01 ? (lo - v) / d : 99; len = max(3, min(len, lim(K.x, c, G.x0 + 1.3, G.x1 - 1.3), lim(K.y, s, 0.9, 6.7))); act = { what: 'aims', t: 0, dur, len, a }; calm(g, K); red(g, K, AT(K, 'Edge On'), { shape: 'line', x: K.x, y: K.y, dir: a, len, w: 1.7, dur }); hold(K); g._look(K, T.x); K.pose = 'thin'; g._move(K, 'windup_roll'); K.mt = 0; g.ev({ k: 'wheel19', how: 'aims', n: rolls, x: K.x, y: K.y }); S.say('it turns its thin side'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('sparks everywhere'); return; } K = g.enemies.find(e => e.kind === 'thin_wheel'); g.say('it corrects your sword'); },
        tap(o) { if (o.type !== 'go' || !K || K.dead) return false; const t = full().find(z => hyp(o.x - z.x, o.y - z.y + 0.3) < 1.4); if (!t) { want = -1; return false; } T.focus = null; want = t.n; const p = beside(t); g._walk(p.x, p.y, 'go'); return true; },
        walk(e) { return e === K && !!act; },
        damage(h, e, n) { return e !== K ? n : n * (down9 > 0 ? 1.85 : act && act.what === 'drinks' ? 1.5 : heat >= 1 ? 1.15 : 0.86); },
        hurt(h, e, n) { return e === K && heat >= 1 ? n * 1.12 : n; },
        red(q) { if (q.e !== K || !q.a || q.a.name !== 'Edge On' || !act) return; rolls++; act = { what: 'rolls', t: 0, x: K.x + Math.cos(act.a) * act.len, y: K.y + Math.sin(act.a) * act.len }; K.pose = 'rolls'; g._move(K, 'rolls'); K.mt = 0; g.ev({ k: 'wheel19', how: 'rolls', n: rolls, x: K.x, y: K.y }); },
        die(e) { if (e === K) { g.ev({ k: 'wheel19', how: 'wall', n: 0, x: K.x, y: K.y }); g.say('small as a plate'); } },
        step(dt) {
          R.goal = { kind: 'tub19', n: min(2, kicked), max: 2 }; if (g.cut) return; ice(g, S, IC, dt); if (!K || K.dead || K.enter) return; K.thin19 = K.hp / K.hpMax; K.heat19 = heat;
          for (const t of TU) { t.near = t.state === 'full' && (want === t.n || act && act.tub === t) ? 1 : 0; if (t.state === 'full' && want === t.n) { const p = beside(t); if (hyp(T.x - p.x, T.y - p.y) < 0.9) { const k = act && act.tub === t && act.what === 'drinks'; kick(t); if (k) { fall(); return; } } } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star && down9 <= 0) { ph = K.phase = 2; own(K, { speed: 3.3 }); heat = 1; next = 1.2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('it does not drink any more'); }
          if (down9 > 0) { down9 -= dt; if (down9 <= 0 || !(K.stumble > 0)) { down9 = 0; K.pose = null; next = ph > 1 ? 1.8 : 2.4; } return; }
          if (ph > 1) heat = 1; else heat = min(1, heat + dt * 0.022); if (heat >= 1 && !K.hot19) { K.hot19 = 1; g.ev({ k: 'wheel19', how: 'hot', n: rolls, x: K.x, y: K.y }); } else if (heat < 0.9) K.hot19 = 0; if (heat >= 1 && K.hp > K.hpMax * 0.08) K.hp -= K.hpMax * 0.0022 * dt;
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.6); K.vx = K.vy = 0;
            if (act.what === 'aims') { if (act.t > act.dur + 0.4) { act = null; letgo(K); K.pose = null; } return; }
            if (act.what === 'rolls') {
              const dx = act.x - K.x, dy = act.y - K.y, d = hyp(dx, dy), v = 15 * dt; K.face = dx >= 0 ? 1 : -1; g._move(K, 'rolls'); if (IC.some(q => !q.gone && hyp((K.x - q.x) / q.rx, (K.y - q.y) / (q.ry + 0.4)) < 0.8)) { fall(); return; }
              if (d > v && act.t < 2.2) { K.x += dx / d * v; K.y += dy / d * v; return; } K.x = act.x; K.y = act.y; act = null; letgo(K); K.pose = null; K.rest = 0.7; heat = min(1, heat + 0.34); g.ev({ k: 'wheel19', how: 'wall', n: rolls, x: K.x, y: K.y }); if (ph > 1 && more < 1) { more++; aim(1.25); return; } more = 0; next = ph > 1 ? 3.6 : 4.4; return;
            }
            const t = act.tub; if (act.what === 'goes') { if (t.state !== 'full') { act = null; letgo(K); K.pose = null; next = 1.5; return; } const p = { x: t.x + (t.x < C ? 1.4 : -1.4), y: clamp(t.y, 1.2, 6.4) }, dx = p.x - K.x, dy = p.y - K.y, d = hyp(dx, dy), v = 5.4 * dt; K.face = dx >= 0 ? 1 : -1; if (d > v) { K.x += dx / d * v; K.y += dy / d * v; g._move(K, 'rolls'); return; } K.x = p.x; K.y = p.y; K.face = t.x > K.x ? 1 : -1; act = { what: 'drinks', t: 0, tub: t }; drinks++; K.pose = 'drinks'; g._move(K, 'drinks'); K.mt = 0; g.ev({ k: 'wheel19', how: 'drinks', n: drinks, x: K.x, y: K.y }); S.say('it drinks'); return; }
            /* drinks */
            heat = max(0.05, heat - dt / 3); if (act.t > 3) { act = null; letgo(K); K.pose = null; next = 1.6; } return;
          }
          if (K.star || K.wind || K.stumble > 0 || K.hop) return; next -= dt;
          if (ph < 2 && heat >= 1 && full().length) { const t = full().sort((a, b) => hyp(a.x - K.x, a.y - K.y) - hyp(b.x - K.x, b.y - K.y))[0]; calm(g, K); hold(K); act = { what: 'goes', t: 0, tub: t }; K.pose = 'rolls'; S.say('it must drink'); return; }
          if (next <= 0) aim(ph > 1 ? 1.45 : 1.65);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && kicked >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-4 Fair Weight: three tubs on the scale. A gauge says that two are enough */
  '19-4': {
    teach: ['scale19', 'lie19'],
    attach: g => tower(g, S => {
      const T = g.team, Q = g.stage.groups[1], C = Q.x, X1 = C + (Q.w || 24) / 2, SC = add(g, { kind: 'scale19', x: C + 6.4, y: 0.9, n: 0, k: 0, state: 'empty' }), BR = add(g, { kind: 'bridge19', x: X1 + 3, x0: X1 - 0.4, x1: X1 + 6.6, y: 3.75, k: 0, lie: 0, state: 'up' }), LD = []; let on = 0, done = 0, doneAt = 0, more = 3, fell = 0, cool = 0, side = 1; quiet(g, S, { x: 30.5, y: 1.5, what: 'weight19', gift: { health: 0.12, points: 1 } });
      const load = e => { calm(g, e); e.pose = null; g._leave(e); LD.push(add(g, { kind: 'load19', n: SC.n, x: SC.x, y: SC.y, fx: e.x, fy: e.y, dur: 0.9, state: 'slides' })); SC.n++; put(SC, 'loaded'); g._points(1); g.ev({ k: 'scale19', how: 'load', n: SC.n, x: SC.x, y: SC.y }); g.say(SC.n === 1 ? 'one tub on the scale' : SC.n === 2 ? 'two tubs on the scale' : 'three tubs on the scale'); };
      const R = { goal: null, wake(q, i) { if (i) { on = 1; g.say('an empty scale'); } else g.say('tubs on rails'); }, hold: () => on && done < 3,
        /* nobody breaks a tub that the scale needs */
        damage(h, e, n) { return on && !done && e.kind === 'tiptub' ? e.tub === 'tipped' ? 0 : n * 0.3 : n; },
        step(dt) {
          SC.k += (SC.n / 3 - SC.k) * min(1, dt * 2.5); const lie = on && !done && g.lie17 && SC.n === 2 ? 1 : 0; R.goal = { kind: 'scale19', n: on && !done && g.lie17 ? min(3, SC.n + 1) : SC.n, max: 3 }; if (!on || g.cut) return; cool -= dt;
          if (lie && !BR.lie) { BR.lie = 1; g.ev({ k: 'bridge19', how: 'lies', n: fell, x: BR.x, y: BR.y }); g.say('the bridge is down'); } else if (!lie && BR.lie) { BR.lie = 0; if (!done) { g.ev({ k: 'bridge19', how: 'truth', n: fell, x: BR.x, y: BR.y }); S.say('the bridge is still up'); } }
          if (done) { BR.k = min(1, BR.k + dt / 1.5); if (done === 1 && g.t - doneAt > 1.9) { for (const e of g.enemies) if (!e.dead) { calm(g, e); g._leave(e); } done = 2; open(g, g.stage.len - 3.6, 3.7); g.reds.length = 0; g.say('over the bridge'); } if (done === 2 && T.x > g.stage.len - 5.6) { done = 3; stop(g); g.nextAt = null; finish(g); } return; }
          /* the team pushes a tub that lies on its side */
          for (const e of living(g)) if (e.kind === 'tiptub') { const near = e.tub === 'tipped' && e.stumble > 0 && hyp(T.x - e.x, T.y - e.y) < 2.3; if (near && !e.push19) { g.ev({ k: 'scale19', how: 'push', n: SC.n, x: e.x, y: e.y }); S.say('push it on the scale'); } e.push19 = near ? (e.push19 || 0) + dt : 0; if (e.push19 > 0.75) { load(e); break; } }
          if (SC.n >= 3) { done = 1; doneAt = g.t; BR.lie = 0; put(BR, 'down'); over(g); stop(g); g.ev({ k: 'bridge19', how: 'down', n: fell, x: BR.x, y: BR.y }); return; }
          if (!living(g).some(e => e.kind === 'tiptub') && !g.enemies.some(e => !e.dead && e.kind === 'tiptub')) { more -= dt; if (more <= 0) { more = 3; const q = g.stage.groups[0]; side = -side; g._enter('tiptub', side, { hp: q.hp * 0.8, attack: q.attack * 0.9 }, 0); if (SC.n > 0) g._enter('tiptub', -side, { hp: q.hp * 0.8, attack: q.attack * 0.9 }, 1); if (living(g).length < 2) g._enter('burner', side, { hp: q.hp * 0.8, attack: q.attack * 0.9 }, 0.8); g.ev({ k: 'more', from: 'both' }); } }
          /* a bridge that is not there */
          if (T.x > X1 - 2.7 && cool <= 0 && SC.n === 2 && BR.lie) { cool = 4; fell++; stop(g); for (const h of up(g)) bruise(g, h, 0.12); carry(g, S, -4.6, 0); g.ev({ k: 'bridge19', how: 'falls', n: fell, x: X1, y: T.y }); g.say('there is no bridge'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !fell ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-5 Fourteen Tin Plates: they lie everywhere, and the wind moves them. Five wooden isles swing on wires */
  '19-5': {
    teach: ['tin19', 'isle19'],
    attach: g => tower(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 5, TI = [[7, 1.5], [11.4, 5.9], [15.6, 2.3], [20.4, 6.1], [24.8, 1.4], [29.4, 4.4], [34, 5.9], [38.6, 1.6], [43.2, 4.7], [47.8, 1.9], [52.4, 6.2], [57, 1.5], [62, 5.3], [66.5, 2.6]].map(([x, y], n) => add(g, { kind: 'tin19', n, x, y, tx: x, state: 'lies', tap: 1 }));
      const IS = [[13, 1.9, 3.3, 3.9], [27, 5.6, 3.6, 4.5], [41, 2.2, 3.2, 3.7], [54, 5.3, 3.7, 4.6], [65, 3.7, 2.8, 5.2]].map(([x, y, amp, per], n) => add(g, { kind: 'isle19', n, x, y, x0: x, amp, per, v: 0, cool: 0, state: 'swings' })), DO = add(g, { kind: 'door19', x: L - 2.4, y: 0.4, k: 0, state: 'shut' }); let got = 0, home = 0, doneAt = 0, wind = 7, gusts = 0, bumps = 0; quiet(g, S, { x: 33.6, y: 1.4, what: 'glue19', gift: { health: 0.12, points: 1 } });
      const lies = () => TI.filter(t => t.state === 'lies');
      const R = { goal: null, wake(q, i) { g.say(i ? 'the lowest isle' : 'her workroom'); },
        tap(o) { if (o.type !== 'go') return false; const t = lies().find(z => hyp(o.x - z.x, o.y - z.y) < 1.1); if (!t || t.x < g.ground.x0 || t.x > g.ground.x1) return false; T.focus = null; g._walk(t.x, clamp(t.y, 1.2, 6.4), 'go'); return true; },
        hold() { if (g.wave < g.waves) return false; if (home) return home < 3; home = 1; open(g, HOME, 3.7); put(DO, 'open'); g.say('the wind is gone'); return true; },
        step(dt) {
          R.goal = { kind: 'tin19', n: got, max: 14 }; DO.k = min(1, DO.k + (DO.state === 'open' ? dt : 0)); if (home === 2) { if (g.t - doneAt > 1.7) { home = 3; finish(g); } return; } if (g.cut) return;
          for (const t of TI) if (t.state === 'lies') { if (abs(t.tx - t.x) > 0.02) t.x += (t.tx - t.x) * min(1, dt * 3.2); if (hyp(T.x - t.x, T.y - t.y) < 1.35) { put(t, 'taken'); t.tap = 0; got++; if (got % 3 === 0) g._points(1); g.ev({ k: 'tin19', how: 'take', n: got, x: t.x, y: t.y }); if (got === 1) g.say('numbers in tin'); else if (got === 7) g.say('seven plates'); else if (got === 14) g.say('all fourteen'); } } else if (t.state === 'taken' && t.t > 0.9) t.gone = true;
          /* the small isles */
          for (const q of IS) {
            const w = 2 * PI / q.per, a = g.t * w + q.n * 1.7; q.x = q.x0 + q.amp * Math.sin(a); q.v = q.amp * w * Math.cos(a); q.cool -= dt; if (abs(q.v) < 1.2) continue;
            if (q.cool <= 0 && abs(q.x - T.x) < 1.15 && abs(q.y - T.y) < 0.95) { q.cool = 2.4; bumps++; stop(g); carry(g, S, sign(q.v) * 1.7, 0); for (const h of up(g)) if (abs(h.x - q.x) < 2.2) bruise(g, h, 0.045); g.ev({ k: 'isle19', n: q.n, x: q.x, y: q.y }); S.say('a small isle'); }
            for (const e of living(g)) if (!e.enter && e.d.kind === 'normal' && !(e.isle19 > g.t) && abs(q.x - e.x) < 1.1 && abs(q.y - e.y) < 0.8) { e.isle19 = g.t + 2.5; e.x = clamp(e.x + sign(q.v) * 1.3, g.ground.x0 + 0.6, g.ground.x1 - 0.6); knock(g, e, e.hpMax * 0.14); if (!e.dead && free(e)) dizzy(g, e, 1.2); g.ev({ k: 'isle19', n: q.n, x: q.x, y: q.y }); }
          }
          /* the wind through the broken window */
          if (!home) { wind -= dt; if (wind <= 0) { wind = 8.5; gusts++; const d = gusts % 2 ? 1 : -1; for (const t of lies()) if (abs(t.x - T.x) < 13) t.tx = clamp(t.tx + d * 2, max(4, g.ground.x0 + 1.4), min(HOME - 2, g.phase === 'fight' ? g.ground.x1 - 1.4 : HOME - 2)); g.ev({ k: 'tin19', how: 'wind', n: gusts, x: T.x, y: 3.7 }); S.say('the wind takes the plates'); } }
          const nx = g.stage.groups[g.wave]; if (g.phase === 'walk') { const F = lies().filter(z => !nx || z.x < nx.x - 9).sort((a, b) => a.x - b.x)[0]; g.nextAt = F ? { x: F.x, y: clamp(F.y, 1.2, 6.4), exact: true } : nx ? g.nextAt && !g.nextAt.exact ? g.nextAt : { x: nx.x, y: 3.7 } : { x: HOME, y: 3.7, exact: true }; }
          if (home === 1 && T.x > HOME - 1.8) { home = 2; doneAt = g.t; stop(g); g.nextAt = null; g.ev({ k: 'tin19', how: 'all', n: got, x: DO.x, y: 1 }); g.say(got > 13 ? 'the sums are complete' : 'some plates are missing'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && got >= 14 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-6 The Left Hand: six steel wedges. A blow on one of them sends a crack to the others. With an empty belt she must collect them */
  '19-6': {
    teach: ['wedge19', 'belt19'],
    attach: g => tower(g, S => {
      const T = g.team, C = g.stage.groups[1].x, DO = add(g, { kind: 'door19', x: C + 11.6, y: 0.4, k: 0, state: 'shut' }), WE = [], CR = []; let K = null, ph = 1, act = null, next = 1.6, belt = 6, empty = 0, sets = 0, RO = null, spoon = 5, spoons = 0, cracks = 0; quiet(g, S, { x: 28, y: 1.5, what: 'mitten19', gift: { health: 0.15, points: 1 } });
      const go = (x, y, v, dt) => { const dx = x - K.x, dy = y - K.y, d = hyp(dx, dy); if (d <= v * dt + 0.05) return true; K.x += dx / d * v * dt; K.y += dy / d * v * dt; K.face = dx >= 0 ? 1 : -1; K.vx = K.vy = 0; g._move(K, 'walk'); return false; };
      const spot = () => { const G = g.ground, s = K.x > T.x ? 1 : -1; let best = null, bd = -1; for (let i = 0; i < 9; i++) { const a = g.rnd() * 6.28, x = clamp(T.x + s * 0.9 + Math.cos(a) * 2.6, G.x0 + 1.2, G.x1 - 1.2), y = clamp(T.y + Math.sin(a) * 1.9, 1.1, 6.5), d = WE.reduce((m, w) => min(m, hyp(w.x - x, w.y - y)), 9); if (d > bd) { bd = d; best = { x, y }; } if (d > 2.4) break; } return best; };
      const lines = dur => { const A = WE[WE.length - 1], L = WE.slice(0, -1).sort((a, b) => hyp(a.x - A.x, a.y - A.y) - hyp(b.x - A.x, b.y - A.y)).slice(0, ph > 1 ? 3 : 2); act.L = L; if (!L.length) red(g, K, AT(K, 'Drive It In'), { shape: 'circle', x: A.x, y: A.y, r: 1.7, dur }); for (const w of L) red(g, K, AT(K, 'Drive It In'), { shape: 'line', x: A.x, y: A.y, dir: Math.atan2(w.y - A.y, w.x - A.x), len: hyp(w.x - A.x, w.y - A.y) + 0.4, w: 1.35, dur }); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('four on the landing'); return; } K = g.enemies.find(e => e.kind === 'reidun_stithe'); K.belt19 = belt; g.say('nobody goes in'); },
        walk(e) { return e === K && !!act; },
        damage(h, e, n) { return e !== K ? n : n * (act && act.what === 'collects' ? 1.7 : 0.84); },
        red(q) { if (q.e !== K || !q.a || !act) return; if (q.a.name === 'Drive It In' && act.what === 'hits') act.done = 1; else if (q.a.name === 'All Six') act.done = 1; },
        die(e) { if (e !== K) return; put(DO, 'open'); for (const w of WE) w.gone = true; g.ev({ k: 'wedge19', how: 'takes', n: 0, x: K.x, y: K.y }); g.say('the door was open'); },
        step(dt) {
          R.goal = { kind: 'wedge19', n: empty ? 6 : 6 - belt, max: 6 }; for (const c of CR) { c.left -= dt; if (c.left <= 0) c.gone = true; } for (let i = CR.length - 1; i >= 0; i--) if (CR[i].gone) CR.splice(i, 1); if (DO.state === 'open') DO.k = min(1, DO.k + dt); if (!K || K.dead || K.enter || g.cut) return;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star) { ph = K.phase = 2; own(K, { speed: 3.3 }); RO = add(g, { kind: 'roald19', x: g.ground.x0 + 1.4, y: 1.5, face: 1, state: 'taps' }); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('a spoon against a pot'); }
          if (RO && !act) { spoon -= dt; if (spoon <= 0 && free(K) && !K.star) { spoon = 11; spoons++; dizzy(g, K, 1.8); K.pose = 'listens'; g._move(K, 'listens'); K.mt = 0; K.ear19 = 1; g.ev({ k: 'spoon19', n: spoons, x: RO.x, y: RO.y }); S.say('she hears the spoon'); } } if (K.ear19 && !(K.stumble > 0)) { K.ear19 = 0; K.pose = null; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.6);
            if (act.what === 'goes') { if (go(act.x + (K.x > act.x ? 0.9 : -0.9), act.y, 5.6, dt) || act.t > 2.4) { const w = add(g, { kind: 'wedge19', n: WE.length, x: act.x, y: act.y, k: 0, state: 'stands' }); WE.push(w); belt--; sets++; K.belt19 = belt; g.ev({ k: 'wedge19', how: 'sets', n: sets, x: w.x, y: w.y }); if (sets === 1) g.say('a steel wedge'); act = { what: 'hits', t: 0, dur: ph > 1 ? 1.45 : 1.6, w }; g._look(K, w.x); K.pose = 'raises'; g._move(K, 'windup_drive'); K.mt = 0; lines(act.dur); S.say('she drives it in'); } return; }
            if (act.what === 'hits') { if (!act.done && act.t < act.dur + 0.4) return; const w = act.w; cracks++; K.pose = 'drives'; g._move(K, 'drives'); K.mt = 0; put(w, 'hit'); for (const z of act.L || []) { CR.push(add(g, { kind: 'crack19', flat: 1, x: w.x, y: w.y, x1: z.x, y1: z.y, left: 7, state: 'open' })); put(z, 'hit'); } g.ev({ k: 'wedge19', how: 'crack', n: cracks, x: w.x, y: w.y }); act = { what: 'after', t: 0 }; return; }
            if (act.what === 'after') { if (act.t < 0.5) return; K.pose = null; letgo(K); if (!belt) { empty++; act = { what: 'collects', t: 0, dur: 4.4 }; hold(K); g.ev({ k: 'wedge19', how: 'empty', n: empty, x: K.x, y: K.y }); g.say(empty > 1 ? 'her belt is empty again' : 'her belt is empty'); } else { act = null; next = ph > 1 ? 1.1 : 1.4; } return; }
            if (act.what === 'field') { if (!act.done && act.t < act.dur + 0.4) return; K.pose = 'drives'; g._move(K, 'drives'); K.mt = 0; for (const w of WE) put(w, 'hit'); for (let i = 0; i < WE.length; i++) { const z = WE[(i + 1) % WE.length]; CR.push(add(g, { kind: 'crack19', flat: 1, x: WE[i].x, y: WE[i].y, x1: z.x, y1: z.y, left: 7, state: 'open' })); } g.ev({ k: 'wedge19', how: 'crack', n: 9, x: K.x, y: K.y }); belt = 0; K.belt19 = 0; act = { what: 'after', t: 0 }; return; }
            /* she walks round and picks them up */
            K.vx = K.vy = 0; const w = WE.filter(z => z.state !== 'taken').sort((a, b) => hyp(a.x - K.x, a.y - K.y) - hyp(b.x - K.x, b.y - K.y))[0];
            if (w && go(w.x, w.y, 4.6, dt)) { put(w, 'taken'); w.gone = true; WE.splice(WE.indexOf(w), 1); K.pose = 'takes'; g._move(K, 'takes'); K.mt = 0; g.ev({ k: 'wedge19', how: 'takes', n: 6 - WE.length, x: w.x, y: w.y }); }
            if (!WE.length && act.t > act.dur) { act = null; letgo(K); K.pose = null; belt = 6; K.belt19 = 6; next = ph > 1 ? 1.8 : 2.6; } else if (!WE.length) { K.pose = 'takes'; g._move(K, 'takes'); } return;
          }
          if (K.star || K.wind || K.stumble > 0 || K.hop) return; next -= dt; if (next > 0) return;
          if (ph > 1 && WE.length >= 4 && WE.length < 6) { const x = WE.reduce((s, w) => s + w.x, 0) / WE.length, y = clamp(WE.reduce((s, w) => s + w.y, 0) / WE.length, 2.4, 5.2); calm(g, K); hold(K); act = { what: 'field', t: 0, dur: 2.3 }; red(g, K, AT(K, 'All Six'), { shape: 'circle', x, y, r: 4.4, dur: 2.3 }); g._look(K, x); K.pose = 'raises'; g._move(K, 'windup_drive'); K.mt = 0; g.say('all six at once'); return; }
          const p = spot(); calm(g, K); hold(K); act = { what: 'goes', t: 0, x: p.x, y: p.y }; K.pose = null;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && empty ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-7 Eight Reins: chains from the floor to the blades. Four of them are rusty and can break, two in each place. When a blade moves, the whole floor leans, and who holds a chain does not slide */
  '19-7': {
    teach: ['rein19', 'lean19'],
    attach: g => tower(g, S => {
      const T = g.team, RE = [], LE = add(g, { kind: 'lean19', flat: 1, x: 0, x0: 0, x1: g.stage.len, dir: 1, k: 0, state: 'level' }); g.stage.groups.forEach((q, i) => [-8.8, -3, 3, 8.8].forEach((x, n) => RE.push(add(g, { kind: 'rein19', n: i * 4 + n, place: i, x: q.x + x, y: n % 2 ? 5.7 : 1.6, k: 0, hold: 0, rust: (i ? n === 0 || n === 2 : n === 1 || n === 3) ? 1 : 0, state: 'tight', tap: 1 })))); let broken = 0, during = 0, next = 6, leans = 0, hit = {}, last = 0; quiet(g, S, { x: 32.6, y: 3.8, what: 'oil19', gift: { health: 0.12, points: 1 } });
      const side = r => ({ x: r.x + (T.x > r.x ? 1 : -1), y: clamp(r.y + (r.y < 3.7 ? 0.8 : -0.7), 1.3, 6.3) }), at = () => RE.filter(r => r.state === 'tight' && hyp(T.x - r.x, T.y - r.y) < 2).sort((a, b) => hyp(T.x - a.x, T.y - a.y) - hyp(T.x - b.x, T.y - b.y))[0];
      const R = { goal: null, wake(q, i) { g.say(i ? 'four more reins' : 'eight chains'); }, hold: () => broken < 4 && g.wave >= g.waves,
        tap(o) { if (o.type !== 'go') return false; const r = RE.find(z => z.state === 'tight' && hyp(o.x - z.x, (o.y - z.y) * 0.7) < 1.2); if (!r || r.x < g.ground.x0 || r.x > g.ground.x1) return false; T.focus = null; const p = side(r); g._walk(p.x, p.y, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'rein19', n: min(4, broken), max: 4 }; if (g.cut || g.phase !== 'fight') { if (LE.state !== 'level') put(LE, 'level'); LE.k = 0; return; } const G = g.ground, r = at(); LE.x0 = G.x0; LE.x1 = G.x1; LE.x = (G.x0 + G.x1) / 2;
          for (const z of RE) z.hold = z === r ? 1 : 0;
          if (LE.state === 'level') { next -= dt; LE.k = max(0, LE.k - dt * 2); if (next <= 0) { next = 9.5; LE.dir = leans % 2 ? -1 : 1; leans++; hit = {}; put(LE, 'warns'); g.ev({ k: 'lean19', how: 'warns', n: leans, x: LE.x, y: 3.7 }); S.say('a blade moves above us'); } }
          else if (LE.state === 'warns') { if (LE.t > 1.6) { put(LE, 'leans'); g.ev({ k: 'lean19', how: 'leans', n: leans, x: LE.x, y: 3.7 }); g.say('the floor leans', LE.dir); } }
          else { LE.k = min(1, LE.t / 0.35); lean(g, S, LE.dir, 2.7 * dt * LE.k, !!r, hit); if (r) S.say('hold on to the chain'); if (LE.t > 3) { put(LE, 'level'); g.ev({ k: 'lean19', how: 'level', n: leans, x: LE.x, y: 3.7 }); } }
          if (r && r.rust) { const was = r.k; r.k = min(1, r.k + dt / (LE.state === 'leans' ? 1.5 : 3.8)); if (Math.floor(r.k * 4) > Math.floor(was * 4) && r.k < 1) g.ev({ k: 'rein19', how: 'strains', n: broken, x: r.x, y: r.y }); if (r.k >= 1) { put(r, 'broken'); r.tap = 0; broken++; if (LE.state === 'leans') during++; g._points(2); g.ev({ k: 'rein19', how: 'breaks', n: broken, x: r.x, y: r.y }); g.say(broken === 1 ? 'one rein' : broken === 2 ? 'two reins' : broken === 3 ? 'three reins' : 'four reins'); } }
          /* no enemies left and too few reins broken: the blades do not wait */
          if (g.wave >= g.waves && broken < 4 && !living(g).length && !g.enemies.some(e => !e.dead)) { last -= dt; if (last <= 0) { last = 7; const q = g.stage.groups[0]; g._enter('burner', leans % 2 ? 1 : -1, { hp: q.hp * 0.75, attack: q.attack * 0.9 }, 0); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && during ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-8 Ten Notches: beds left and right. A skill beside a bed wakes two sleepers, and so does a step too near */
  '19-8': {
    teach: ['bed19', 'loud19'],
    attach: g => tower(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 4.5, BE = [6.5, 11, 15.5, 20, 24.5, 29.5, 35, 40.5, 45, 49.5, 54, 58.5, 63.5, 68, 72, 76].map((x, n) => add(g, { kind: 'bed19', n, x, y: n % 2 ? 6.85 : 0.75, k: 0, state: 'sleeps' })), LA = add(g, { kind: 'ladder19', x: L - 2.4, y: 0.9, state: 'waits' }), A = ambush(g); let woken = 0, was = 0, home = 0, doneAt = 0; quiet(g, S, { x: 33, y: 1.4, what: 'notches19', gift: { health: 0.15, points: 1 } });
      const rouse = b => { if (b.state === 'up') return; put(b, 'up'); woken++; g.ev({ k: 'bed19', how: 'wakes', n: woken, x: b.x, y: b.y }); g.say(woken === 1 ? 'somebody wakes up' : 'one more is awake'); const q = g.stage.groups[0], y = clamp(b.y, 1.1, 6.3), o = { hp: q.hp * 0.85, attack: q.attack * 0.9 }; if (g.phase === 'fight') { const e = g._add('burner', clamp(b.x, g.ground.x0 + 1, g.ground.x1 - 1), y, o, false); e.rest = 1.2; } else if (g.phase === 'walk' && A.start(['burner'], o)) { const e = g.enemies[g.enemies.length - 1]; e.enter = 0; e.x = b.x; e.y = y; e.rest = 1.2; } };
      const noise = (h, r) => { BE.filter(b => b.state !== 'up' && hyp(b.x - h.x, b.y - h.y) < r).sort((a, b) => hyp(a.x - h.x, a.y - h.y) - hyp(b.x - h.x, b.y - h.y)).slice(0, 2).forEach(rouse); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'quiet now' : 'they sleep here'); }, skill(h) { noise(h, 2.75); },
        hold() { if (g.wave < g.waves) return false; if (home) return home < 3; home = 1; open(g, HOME, 3.7); g.say('the last beds'); return true; },
        step(dt) {
          R.goal = { kind: 'bed19', n: woken, max: 0, one: 1 }; if (home === 2) { if (g.t - doneAt > 1.8) { home = 3; finish(g); } return; } const c = g.cut ? 1 : 0; if (c && !was) noise(g.heroes[g.cut.hero], 3.6); was = c; if (c) return; A.step(dt);
          for (const b of BE) if (b.state !== 'up') { const d = hyp((T.x - b.x) * 0.8, T.y - b.y); if (d < 1.5) { b.k += dt / 1.1; if (b.state !== 'stirs') { put(b, 'stirs'); g.ev({ k: 'bed19', how: 'stirs', n: woken, x: b.x, y: b.y }); S.say('not so near'); } if (b.k >= 1) rouse(b); } else { b.k = max(0, b.k - dt * 0.8); if (b.k <= 0 && b.state === 'stirs') put(b, 'sleeps'); } }
          if (home === 1 && T.x > HOME - 1.8 && !A.on() && g.phase === 'walk') { home = 2; doneAt = g.t; stop(g); g.nextAt = null; put(LA, 'on'); g.ev({ k: 'run19', how: 'there', x: T.x, y: T.y }); g.say(woken ? 'the last stair' : 'nobody woke up'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !woken ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 19-9 Two Sisters: she draws each cut in chalk. A blade that has fallen is a wall: on her side you can hit her, on the far side you can rest. At the end the blades do not listen to her any more, and the bar is theirs */
  '19-9': {
    teach: ['chalk19', 'side19', 'bolt19'],
    attach: g => tower(g, S => {
      const T = g.team, C = g.stage.groups[0].x, BL = add(g, { kind: 'blades19', x: C, y: 0.2, k: 0, state: 'open' }), BO = add(g, { kind: 'bolt19', x: C, y: 0.75, k: 0, state: 'quiet' }), LE = add(g, { kind: 'lean19', flat: 1, x: C, x0: C - 13.5, x1: C + 13.5, dir: 1, k: 0, state: 'level' }), CH = [], WA = [], SEQ = { 1: ['chalk', 'twice', 'plates', 'chalk', 'twice'], 2: ['chalk2', 'letgo', 'lean', 'chalk2', 'letgo', 'twice'], 3: ['close', 'cut3', 'lean', 'close', 'cut3'] };
      let K = null, IS = null, BR = null, ph = 1, act = null, next = 3.6, turn = 0, rang = 0, open9 = 0, stood = 0, cuts = 0, held = 0, last = 0, lastAt = 0, tick = 0, hit = {}, beat = 0, good = 0, shift = 0; quiet(g, S, { x: 5.6, y: 1.5, what: 'carrots19', gift: { health: 0.15, points: 2 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (dur && K.star) { K.star.dur = dur; if (K.wind) K.wind.dur = dur; } rang = 0; }, wall = () => WA.find(w => w.state === 'stands'), sideOf = (x, w) => x < w.x ? -1 : 1, apart = () => { const w = wall(); return !!w && !!K && sideOf(T.x, w) !== sideOf(K.x, w); };
      const chalk = (x, draw, dur) => { const q = add(g, { kind: 'chalk19', flat: 1, x: clamp(x, g.ground.x0 + 2.4, g.ground.x1 - 2.4), y: 3.7, k: 0, draw, dur: draw + dur, red: 0, any: 0, state: draw ? 'draws' : 'red' }); CH.push(q); return q; };
      const DO9 = {
        /* one line in chalk, then the blade */
        chalk() { act = { what: 'chalk', t: 0, L: [chalk(T.x + (K.x > T.x ? 0.3 : -0.3), 0.8, 1.7)] }; calm(g, K); hold(K); g._look(K, act.L[0].x); K.pose = 'draws'; g._move(K, 'draws'); K.mt = 0; g.ev({ k: 'blade19', how: 'draws', n: cuts, x: act.L[0].x, y: 3.7 }); S.say('a line of chalk'); },
        chalk2() { const s = T.x > C ? -1 : 1; act = { what: 'chalk', t: 0, L: [chalk(T.x, 0.7, 1.6), chalk(T.x + s * 5.6, 0.7, 1.6)] }; calm(g, K); hold(K); K.pose = 'reins'; g._move(K, 'reins'); K.mt = 0; g.ev({ k: 'blade19', how: 'draws', n: cuts, x: T.x, y: 3.7 }); S.say('two lines of chalk'); },
        cut3() { act = { what: 'chalk', t: 0, L: [chalk(T.x, 0, 1.75)] }; g.ev({ k: 'blade19', how: 'draws', n: cuts, x: T.x, y: 3.7 }); S.say('nobody draws the line now'); },
        twice() { beat = 2; good = 0; DO9.beat(); S.say('two cuts the same'); }, beat() { beat--; star('Clean Cut, Twice', 'beat', beat ? 1.3 : 0.95); g._move(K, 'windup'); K.mt = 0; },
        plates() { star('Fourteen Plates', 'plates', 1.4); K.pose = null; g._move(K, 'windup_throw'); K.mt = 0; S.say('fourteen plates'); },
        letgo() { star('Let Go', 'letgo', 1.35); g._move(K, 'windup_letgo'); K.mt = 0; S.say('she lets a chain go'); },
        close() { star('They Close', 'close', 1.7); put(BO, 'shines'); put(BL, 'close'); g.say(held ? 'hold them open again' : 'turn to the great bolt'); },
        lean() { act = { what: 'lean', t: 0, dur: 2 }; const G = g.ground; LE.dir = T.x > C ? 1 : -1; hit = {}; put(LE, 'warns'); if (ph < 3) { calm(g, K); hold(K); K.pose = 'reins'; g._move(K, 'reins'); K.mt = 0; } const a = LE.dir > 0 ? C + 0.4 : G.x0 + 0.3, b = LE.dir > 0 ? G.x1 - 0.3 : C - 0.4; red(g, K, AT(K, 'The Floor Leans'), { shape: 'line', x: a, y: 3.75, dir: 0, len: b - a, w: 7.2, dur: 2 }); g.ev({ k: 'lean19', how: 'warns', n: LE.dir, x: C + LE.dir * 6, y: 3.7 }); S.say('go to the high side'); }
      };
      const third = () => { if (K.phase < 3) g.ev({ k: 'phase', enemy: K.id, n: 3 }); ph = K.phase = 3; turn = 0; next = 2.2; act = null; calm(g, K); letgo(K); for (const w of WA) put(w, 'lifts'); IS = add(g, { kind: 'isaura19', x: K.x, y: K.y, face: -1, state: 'walks' }); K.unseen = 1; K.pose = null; K.x = C; K.y = 1.35; K.r = 1.25; K.vx = K.vy = 0; own(K, { speed: 0 }); put(BL, 'close'); g.ev({ k: 'shears19', how: 'closes', n: 0, x: C, y: 1 }); g.say('it does not stop'); T.focus = null; };
      const end9 = () => { last = 1; lastAt = g.t; act = null; calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; open9 = 0; K.stumble = 0; K.awake = false; stop(g); for (const q of CH.concat(WA)) q.gone = true; if (LE.state !== 'level') put(LE, 'level'); LE.k = 0; put(BL, 'held'); put(BO, 'quiet'); for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; h.grey19 = 0; } BR = add(g, { kind: 'rudder19', x: C, y: 1.2, k: 0, state: 'holds' }); if (!IS) IS = add(g, { kind: 'isaura19', x: C - 9, y: 2.2, face: 1, state: 'hangs' }); g.ev({ k: 'last19', how: 'rudder', x: C, y: 1.2 }); g.say('rudder iron'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'isaura_great_shears'); K.x = C + 5; K.y = 3.6; K.face = -1; g.say('you took the left stair'); }, walk: (e, dt) => e === K && (ph > 2 || !!act || !!last), hold: () => !!last && last < 4, tap: () => !!last,
        block: (h, e, how) => e === K && how !== 'byRed' && ph < 3 && !!wall() && apart(),
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; if (ph < 3 && apart()) { S.say('the blade is a wall'); return 0; } n *= open9 > 0 ? (ph > 2 ? 1.9 : 1.6) : ph < 3 && wall() ? 1.3 : 0.85; if (ph < 3 && n >= K.hp - K.hpMax * 0.27) n = max(0, K.hp - K.hpMax * 0.27); if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        red(q, any) { if (q.e !== K || !q.a || q.a.name !== 'Cut Once') return; const c = CH.find(z => z.q === q); if (c) c.any = any ? 1 : 0; },
        step(dt) {
          R.goal = ph > 2 ? { kind: 'bolt19', n: held, max: 0, one: 1 } : { kind: 'chalk19', n: stood, max: 0, one: 1 }; for (const L of [CH, WA]) for (let i = L.length - 1; i >= 0; i--) if (L[i].gone) L.splice(i, 1); if (!K || K.enter) return; const G = g.ground;
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const t = g.t - lastAt; BR.k = min(1, BR.k + dt * 2); BL.k = min(0.86, BL.k + dt * 1.6);
            if (last === 1 && t > 3) { last = 2; lastAt = g.t; put(IS, 'walks'); g.say('who has a rudder'); }
            else if (last === 2) { const x = C - 2.4, d = x - IS.x; if (abs(d) > 0.2) { IS.x += sign(d) * min(abs(d), 4.2 * dt); IS.y += (2.4 - IS.y) * min(1, dt * 2); IS.face = d > 0 ? 1 : -1; lastAt = g.t; } else { if (IS.state !== 'stands') { put(IS, 'stands'); IS.face = 1; g.ev({ k: 'last19', how: 'checked', x: IS.x, y: IS.y }); g.say('you checked'); } if (t > 3.4) { last = 3; lastAt = g.t; g.ev({ k: 'last19', how: 'morning', x: C, y: 1 }); g.say('until morning'); } } }
            else if (last === 3 && t > 2.6) { last = 4; finish(g); } return;
          }
          if (g.cut) return; tick -= dt; shift = max(0, shift - dt);
          /* the lines and the blades */
          for (const c of CH) { if (c.state === 'draws') { c.k = min(1, c.t / c.draw); if (c.t >= c.draw) put(c, 'red'); } if (c.state === 'red' && !c.q) { c.q = red(g, K, AT(K, 'Cut Once'), { shape: 'line', x: c.x, y: 0.2, dir: PI / 2, len: 7.2, w: 1.8, dur: c.dur - c.draw }); c.q = c.q || g.reds[g.reds.length - 1]; c.end = g.t + c.dur - c.draw; }
            if (c.state === 'red' && g.t >= c.end + 0.03) { c.gone = true; cuts++; if (c.any) { stood++; g.say(stood === 1 ? 'nobody should stand there' : 'on the line again'); } const w = add(g, { kind: 'wall19', n: cuts, x: c.x, y: 3.75, k: 0, left: ph > 1 ? 4.4 : 5.4, state: 'falls' }); WA.push(w); g.ev({ k: 'blade19', how: 'falls', n: cuts, x: c.x, y: 3.7 }); } }
          let first = true; for (const w of WA) { if (w.state === 'falls') { w.k = min(1, w.t / 0.14); if (w.t > 0.14) { put(w, 'stands'); for (const h of g.heroes) h.side19 = h.x < w.x ? -1 : 1; w.team = T.x < w.x ? -1 : 1; if (ph < 3) { w.her = K.x < w.x ? -1 : 1; g.ev({ k: 'blade19', how: 'stands', n: w.team === w.her ? 1 : 0, x: w.x, y: 3.7 }); S.say(w.team === w.her ? 'on her side' : 'on the far side'); } } }
            else if (w.state === 'stands') { w.left -= dt; w.k = 1; const m = 0.95; if (T.x * w.team < w.x * w.team + m) { T.x = clamp(w.x + w.team * m, G.x0 + 0.6, G.x1 - 0.6); } for (const h of up(g)) { const s = w.team; if (h.x * s < w.x * s + 0.55) h.x = clamp(w.x + s * 0.6, G.x0 + 0.5, G.x1 - 0.5); } if (ph < 3 && w.her && K.x * w.her < w.x * w.her + 0.8) K.x = w.x + w.her * 0.85; if (w.left <= 0) { put(w, 'lifts'); g.ev({ k: 'blade19', how: 'lifts', n: cuts, x: w.x, y: 3.7 }); } if (first && ph < 3 && apart() && tick <= 0) { first = false; for (const h of up(g)) if (h.hp < h.hpMax) g._heal(h, h.hpMax * 0.022, h); g._gain && up(g).forEach(h => g._gain(h, 0.8)); S.say('rest behind the blade'); } }
            else if (w.state === 'lifts') { w.k = max(0, 1 - w.t / 0.5); if (w.t > 0.5) w.gone = true; } }
          if (tick <= 0) tick = 0.5;
          /* the floor */
          if (LE.state === 'leans') { LE.k = min(1, LE.t / 0.35); lean(g, S, LE.dir, 2.3 * dt * LE.k, false, hit); if (LE.t > 2.6) { put(LE, 'level'); g.ev({ k: 'lean19', how: 'level', n: 0, x: C, y: 3.7 }); } } else if (LE.state === 'level') LE.k = max(0, LE.k - dt * 2);
          BL.k = ph > 2 ? (open9 > 0 ? max(0.25, BL.k - dt * 0.6) : min(0.8, BL.k + dt * 0.05)) : 0; BO.k = open9 > 0 && ph > 2 ? 1 : 0;
          if (IS && IS.state === 'walks') { const x = G.x0 + 1.5, d = x - IS.x; IS.face = d > 0 ? 1 : -1; if (abs(d) > 0.2) IS.x += sign(d) * min(abs(d), 9 * dt); else { put(IS, 'hangs'); IS.face = 1; } IS.y += (2 - IS.y) * min(1, dt * 2); }
          const s = K.hp / K.hpMax; if (ph === 1 && s <= 0.65 && !act && !K.star && open9 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.6; g.say('show me the mistake'); } else if (ph === 2 && s <= 0.3 && !act && !K.star && open9 <= 0) { third(); return; }
          if (open9 > 0) { open9 -= dt; if (ph < 3 && !(K.stumble > 0)) open9 = min(open9, 0); if (open9 <= 0) { open9 = 0; K.pose = null; if (ph > 2) { put(BO, 'quiet'); K.stumble = 0; } next = max(next, ph > 2 ? 1.2 : 1.6); } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'chalk') { if (act.L.some(c => !c.gone)) return; act = null; letgo(K); const w = WA[WA.length - 1]; if (ph === 1 && w) { hold(K); K.pose = 'pulls'; g._move(K, 'pulls'); K.mt = 0; act = { what: 'pulls', t: 0, dur: 3 }; } else { K.pose = null; next = ph > 2 ? 1.5 : 1.8; } return; }
            if (act.what === 'pulls') { if (act.t < act.dur && wall()) return; act = null; letgo(K); K.pose = null; next = 0.9; return; }
            if (act.what === 'lean') { if (act.t < act.dur + 0.05) return; act = null; letgo(K); K.pose = null; put(LE, 'leans'); g.ev({ k: 'lean19', how: 'leans', n: LE.dir, x: C, y: 3.7 }); next = ph > 2 ? 2.6 : 2.4; return; }
            /* the white stars */
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const w = act.what, ok = rang; rang = 0; act = null;
            if (w === 'beat') { good += ok; g._move(K, 'hit'); K.mt = 0; g.ev({ k: 'shears19', how: 'twice', n: good, x: K.x, y: K.y }); if (beat > 0) { K.stumble = 0; letgo(K); DO9.beat(); return; } if (good > 1) { open9 = 3.4; dizzy(g, K, 3.4); K.pose = 'rests'; g._points(1); S.say('both cuts stopped'); } else { K.stumble = 0; next = 1.6; } return; }
            if (w === 'plates') { for (let i = 0; i < 5; i++) add(g, { kind: 'tins19', n: i, x: T.x + (i - 2) * 0.25, y: T.y + (i % 2 ? 0.3 : -0.3), fx: K.x, fy: K.y, dur: 0.3 + i * 0.12, state: ok ? 'read' : 'hits' }); g._move(K, 'throws'); K.mt = 0; g.ev({ k: 'shears19', how: 'bow', n: ok, x: T.x, y: T.y }); if (ok) { g._points(2); S.say('the bow reads the numbers'); } K.stumble = 0; next = 1.7; return; }
            if (w === 'letgo') { add(g, { kind: 'whip19', x: T.x, y: T.y, fx: K.x, fy: K.y, dur: 0.35, state: ok ? 'stopped' : 'hits' }); g._move(K, 'letgo'); K.mt = 0; g.ev({ k: 'shears19', how: 'whip', n: ok, x: K.x, y: K.y }); if (ok) { open9 = 2.4; dizzy(g, K, 2.4); K.pose = 'rests'; } else { K.stumble = 0; carry(g, S, sign(T.x - K.x) * 1.6, 0); next = 1.8; } return; }
            /* they close */
            put(BL, 'open'); if (ok && abs(T.x - C) < 5) { held++; open9 = 7.5; put(BO, 'open'); K.stumble = 7.5; g._warnT = max(g._warnT, 7.8); g._points(2); g.ev({ k: 'shears19', how: 'open', n: held, x: C, y: 1 }); g.say(held === 1 ? 'the bow holds them open' : 'they are open again'); } else { put(BO, 'quiet'); K.stumble = 0; g.ev({ k: 'shears19', how: 'closes', n: held, x: C, y: 1 }); S.say(ok ? 'stand between the blades' : 'one long note'); next = 1.7; } return;
          }
          if (K.star || K.wind || K.stumble > 0) return; if (LE.state === 'leans') return; next -= dt; if (next > 0) return; const Q = SEQ[ph]; let w = Q[turn % Q.length]; if ((w === 'twice' || w === 'plates' || w === 'letgo') && ph < 3 && apart()) { next = 0.5; return; } if ((w === 'chalk' || w === 'chalk2' || w === 'cut3') && WA.length) { next = 0.4; return; } if (w === 'twice' && hyp(T.x - K.x, T.y - K.y) > 5.5) { next = 0.3; if (shift <= 0) { shift = 4; } g._go(K, T.x + (K.x > T.x ? 2 : -2), T.y, K.d.speed * 1.9, dt, 0.12, false); if (shift < 1.2) { turn++; shift = 0; } return; } turn++; DO9[w]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !stood ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR19 = { tower, ice, lean };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
