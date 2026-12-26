/* Horizons: the small rules of the nine stages of chapter 16 "The Cold Road". No drawing, no DOM. Loaded after rules15.js, takes the helpers HZR4 to HZR15 and adds '16-1' to '16-9' to HZRULES.
 * road() puts the enemies of this chapter together: the snow heaps that walk in the steps of the team (lead them over a red floor), the mittens that vote (an odd number strikes together, an even number argues), the icicles that listen (a skill brings one down on the hero who used it; then it sticks in the floor),
 * and the field kitchen that feeds everybody (bowl one heals, bowl two makes strong and slow, bowl three sends to sleep).
 * Things (g.things) that are new: steps16 {p:[{x,y,dir,side,t,cold}]}, sign16, stove16 {n,state: cold|burns}, lamp16 {k,state: burns|out}, log16 {n,state: lies|held|in,hero}, pole16 {n,state: stands|broken|rises}, drift16 {x,y,r,left}, folk16 {n,state: marches|waits|sits,go,face}, ice16 {n,state: hangs|shakes|fallen}, hut16 {state: cold|warm}, pot16 {k,full,state: cooks|ready|empty},
 *   roadside16 {x}, noise16 {k,state}, shelf16 {k}, stripe16 {x,dur,state: drawn|lands}, niche16 {n,on}, plough16 {x,k,state: away|comes|drives}, chocks16 {state: hangs|taken|under}, gate16 {state: shut|open}, lane16 {y0,y1}.
 * Events that are new: slip16 {n,x,y}, boots16 {x,y}, trap16 {n,x,y}, vote16 {how:'argue'|'ask'|'no',n,x,y}, ear16 {how:'hears'|'lands'|'climbs',n,x,y,hero}, bowl16 {how:'fills'|'heals'|'strong'|'sleeps',n,x,y}, log16 {how:'taken'|'in',n,x,y}, stove16 {x,y}, lamp16 {how:'low'|'out',x,y}, seat16 {how:'sits'|'up',n,x,y}, nine16 {how:'runs'|'misses',x,y}, pole16 {how:'breaks'|'again',n,x,y},
 *   ice16 {how:'shakes'|'falls',n,x,y}, patrol16 {how:'hit'|'there',n,x,y}, pot16 {how:'eats'|'low'|'ready',n,x,y}, bank16 {how:'looks'|'caught'|'away'|'turns',n,x,y}, noise16 {how:'half'|'full',n}, stripe16 {n}, plough16 {how:'horn'|'drives'|'pushes'|'team',n,x,y}, chock16 {how:'taken'|'under'|'hangs',n,x,y}, drive16 {how:'lamp'|'drives'|'brakes',n,x,y}, one16 {how:'lamp'|'one'|'seven',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules15.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K15 = root.HZR15;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet } = K4, { still } = K6, { waves, finish } = K7, { faces, carry, over } = K11, { tail } = K15, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
const lead = g => g.heroes.find(h => !h.down && h.place === 'bow') || g.heroes.find(h => !h.down) || g.heroes[0];
const come = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.12) return true; const k = min(1, v * dt / d); q.x += dx * k; q.y += dy * k; if (abs(dx) > 0.3) q.face = dx > 0 ? 1 : -1; return false; };
const VOTE = { first: 3.4, every: 6.2, argue: 3.2, more: 1.4 }, EAR = { up: 5.4, wait: 4, calm: 9, down: 5.6, more: 1.5, r: 1.5, warn: 1.6 }, BOWL = { first: 3.6, every: 6, strong: 1.35, sleep: 7 }, FOOT = { first: 5, every: 9.5, hurt: 0.36 };

/* the four kinds of enemies of the road */
function crowd(g, S) {
  const T = g.team, TA = tail(g), D = { TA, evens: 0, traps: 0, drops: 0, bowls: 0, slept: 0, vote: VOTE.first, arg: 0, n: 0, foot: FOOT.first, lone: 0 }, of = k => g.enemies.filter(e => !e.dead && e.kind === k);
  /* an icicle hangs under the roof: nobody can hit it there */
  const hang = (e, i) => { e.ear = 'up'; e.earT = 0; e.enter = 0; e.awake = false; const G = g.ground, w = G.x1 - G.x0; e.x = clamp(G.x0 + w * (0.3 + 0.21 * (i % 4)) + g.rnd() * 1.4, G.x0 + 1.5, G.x1 - 1.5); e.y = 1.6 + (i * 1.9) % 4.4; e.z = EAR.up; g._move(e, 'hangs'); e.pose = 'hangs'; };
  D.call = h => {
    if (!h || g.phase !== 'fight' || g.cut || g.result) return false; const L = of('eavesdrop').filter(e => e.ear === 'up' && e.earT > 0.5).sort((a, b) => abs(a.x - h.x) - abs(b.x - h.x)); if (!L.length) return false; const e = L[0], G = g.ground, x = clamp(h.x, G.x0 + 1, G.x1 - 1), y = clamp(h.y, 1, 6.6);
    e.ear = 'aims'; e.earT = 0; e.toX = x; e.toY = y; red(g, e, AT(e, 'Point of Order'), { shape: 'circle', x, y, r: EAR.r, dur: EAR.warn }); g.ev({ k: 'ear16', how: 'hears', n: D.drops, x, y, hero: h.i }); S.say('it heard that'); return true;
  };
  D.skill = h => { D.lone = 0; D.call(h); };
  D.red = q => {
    const e = q.e; if (e && e.kind === 'eavesdrop' && e.ear === 'aims' && q.a && q.a.name === 'Point of Order') { e.ear = 'down'; e.earT = 0; e.x = q.x; e.y = q.y; e.z = 0; e.awake = true; e.pose = 'sticks'; e.rest = 1.6; g._move(e, 'sticks'); e.mt = 0; D.drops++; g.ev({ k: 'ear16', how: 'lands', n: D.drops, x: e.x, y: e.y, hero: -1 }); S.say('it sticks'); }
    if (S.noTrap) return; for (const f of of('followfoot')) if (!f.enter && f.awake && !(f.trap16 > g.t) && inRed(q, f.x, f.y, 0.1)) { f.trap16 = g.t + 1.5; D.traps++; knock(g, f, f.hpMax * FOOT.hurt); if (!f.dead) dizzy(g, f, 1.5); g.ev({ k: 'trap16', n: D.traps, x: f.x, y: f.y }); S.say('right into it'); }
  };
  D.turned = e => { if (e.kind !== 'committen') return; for (const q of of('committen')) if (q !== e && !q.enter) dizzy(g, q, 1.7); g.ev({ k: 'vote16', how: 'no', n: D.n, x: e.x, y: e.y }); S.say('the vote is no'); };
  D.hurt = (h, e, n, how) => !e ? n : e.kind === 'committen' && how === 'byStar' ? n * (0.55 + 0.2 * min(7, D.n)) : e.strong16 ? n * BOWL.strong : n;
  D.damage = (h, e, n) => e.kind === 'eavesdrop' && e.ear === 'down' ? n * EAR.more : e.kind === 'committen' && D.arg > 0 ? n * VOTE.more : n;
  const bowl = (e, q) => {
    q.bowl16 = (q.bowl16 || 0) + 1; D.bowls++; let how = 'heals'; if (q.bowl16 === 1) q.hp = min(q.hpMax, q.hp + q.hpMax * 0.4); else if (q.bowl16 === 2) { how = 'strong'; q.strong16 = 1; own(q, { speed: q.d.speed * 0.62 }); } else { how = 'sleeps'; q.strong16 = 0; q.nap16 = BOWL.sleep; dizzy(g, q, BOWL.sleep); q.pose = 'sleep'; D.slept++; }
    g.ev({ k: 'bowl16', how, n: D.bowls, x: q.x, y: q.y }); S.say(how === 'heals' ? 'bowl one' : how === 'strong' ? 'bowl two' : 'bowl three');
  };
  D.step = dt => {
    TA.step(); const F = g.phase === 'fight' && !g.cut;
    /* the listeners */
    let up = 0; of('eavesdrop').forEach((e, i) => {
      if (!e.ear) hang(e, i + (g.wave || 0)); e.earT += dt;
      if (e.ear === 'aims') { e.x += (e.toX - e.x) * min(1, dt * 7); e.y += (e.toY - e.y) * min(1, dt * 7); e.z = EAR.up + 0.25 * Math.sin(e.earT * 30) * min(1, e.earT); if (e.earT > EAR.warn + 1) { e.ear = 'up'; e.earT = 0; } }
      else if (e.ear === 'up') { up++; e.z = min(EAR.up, (e.z || 0) + dt * 11); }
      else { e.z = 0; if (e.earT > EAR.down && free(e)) { calm(g, e); e.ear = 'up'; e.earT = 0; e.awake = false; e.pose = 'hangs'; e.y = clamp(e.y, 1.6, 6); for (const h of g.heroes) if (h.target === e.id) h.target = null; if (T.focus === e.id) { T.focus = null; T.approach = false; } g.ev({ k: 'ear16', how: 'climbs', n: D.drops, x: e.x, y: e.y, hero: -1 }); } }
      if (e.ear !== 'down') e.vx = e.vy = 0;
    });
    if (F && up) { D.lone += dt; if (D.lone > (living(g).length ? EAR.calm : EAR.wait)) { D.lone = 0; D.call(lead(g)); } }
    /* the meeting */
    const M = of('committen').filter(e => !e.enter && e.awake); if (M.length !== D.n) { const less = M.length < D.n; D.n = M.length; for (const e of M) { if (e.wind && !e.star) letgo(e); e.pose = null; } if (D.n && D.n % 2 === 0) { D.arg = VOTE.argue; if (less) D.evens++; for (const e of M) { calm(g, e); hold(e); e.pose = 'argue'; e.look16 = 1; } g.ev({ k: 'vote16', how: 'argue', n: D.n, x: M[0].x, y: M[0].y }); S.say('two against two'); } else { D.arg = 0; D.vote = max(D.vote, 1.8); } }
    if (D.arg > 0) { D.arg -= dt; for (const e of M) { e.vx = e.vy = 0; if (D.arg <= 0) { letgo(e); e.pose = null; e.rest = 0.6; } } }
    if (F && D.n % 2 && D.n > 2 && !(D.arg > 0)) { D.vote -= dt; if (D.vote <= 0) { const e = M.filter(free).sort((a, b) => hyp(a.x - T.x, a.y - T.y) - hyp(b.x - T.x, b.y - T.y))[0], h = e && g._near(e); if (!e || !h || g.enemies.some(q => q.star) || hyp(h.x - e.x, h.y - e.y) - e.r - h.r > 2.4) D.vote = 0.3; else { D.vote = VOTE.every; g._warn(e, AT(e, 'All in Favour'), true); for (const q of M) if (q !== e && free(q)) { g._move(q, 'windup'); q.mt = 0; q.rest = max(q.rest, 1.5); } g.ev({ k: 'vote16', how: 'ask', n: D.n, x: e.x, y: e.y }); S.say('all in favour'); } } }
    /* the kitchen */
    for (const e of g.enemies) { if (e.dead) continue; if (e.nap16 > 0) { e.nap16 -= dt; if (e.nap16 <= 0 || !(e.stumble > 0)) { e.nap16 = 0; e.bowl16 = 0; e.pose = null; own(e, { speed: g.stage.mobs[e.kind] ? g.stage.mobs[e.kind].speed : e.d.speed }); } } }
    for (const e of of('brimful')) {
      if (e.enter || !e.awake) continue; if (e.pour16 > 0) { e.pour16 -= dt; const q = g.enemies.find(z => z.id === e.guest); if (e.stumble > 0) { e.pour16 = 0; continue; } if (e.pour16 <= 0) { letgo(e); e.rest = max(e.rest, 0.6); if (q && !q.dead) bowl(e, q); } continue; }
      if (e.feed === undefined) e.feed = BOWL.first; if (F) e.feed -= dt; if (e.feed > 0 || !free(e)) continue; const q = living(g).filter(z => z !== e && z.kind !== 'brimful' && !z.boss && !z.enter && !(z.nap16 > 0) && hyp(z.x - e.x, z.y - e.y) < 9).sort((a, b) => (b.bowl16 || 0) - (a.bowl16 || 0) || a.hp / a.hpMax - b.hp / b.hpMax)[0]; if (!q) { e.feed = 1.5; continue; }
      e.feed = BOWL.every; e.pour16 = 0.85; e.guest = q.id; hold(e); g._look(e, q.x); g._move(e, 'pour'); e.mt = 0; g.ev({ k: 'bowl16', how: 'fills', n: D.bowls, x: e.x, y: e.y });
    }
    /* the last steps of the team */
    if (F && !S.noBoots) { D.foot -= dt; if (D.foot <= 0) { const e = of('followfoot').find(free); if (!e || g.reds.length > 2) D.foot = 0.6; else { D.foot = FOOT.every; e.rest = max(e.rest, 1.8); g._move(e, 'windup'); e.mt = 0; for (const d of [0, 1.7, 3.4]) { const p = TA.at(d); red(g, e, AT(e, 'Same Boots'), { shape: 'circle', x: p.x, y: p.y, r: 0.85, dur: 1.7 }); } g.ev({ k: 'boots16', x: T.x, y: T.y }); S.say('your last steps'); } } }
  };
  /* while the team walks, the heaps walk behind it, exactly in its steps */
  D.walk = (e, dt) => {
    if (e.kind !== 'followfoot' || !free(e) || !S.walk.go || S.eats && S.eats(e)) return false; const i = of('followfoot').indexOf(e), p = TA.at((S.back || 2.5) + i * 0.95); if (hyp(e.x - p.x, e.y - p.y) > 6.5) return false; g._go(e, p.x, p.y, e.d.speed * 1.6 * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, T.x); return true;
  };
  return D;
}
function road(g, make, force) {
  return stage(g, S => {
    const D = S.C = crowd(g, S), R = make(S), q = Object.assign({}, R);
    R.step = dt => { D.step(dt); if (q.step && !g.result) q.step(dt); }; R.skill = (h, slot, c) => { D.skill(h); if (q.skill) q.skill(h, slot, c); }; R.red = (z, any) => { D.red(z); if (q.red) q.red(z, any); }; R.turned = (e, a) => { D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!(q.walk && q.walk(e, dt, gap)) || D.walk(e, dt); R.hurt = (h, e, n, how) => { n = D.hurt(h, e, n, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; };
    return R;
  }, force || FORCE);
}
const RULES = {
  /* =================================================================== 16-1 Nobody's Footprints: the team's own steps freeze behind it. Clean snow is safe */
  '16-1': {
    teach: ['steps16', 'boots16'],
    attach: g => road(g, S => {
      const T = g.team, P = [], TR = add(g, { kind: 'steps16', flat: 1, x: T.x, y: T.y, p: P, state: 'on' }); let last = null, side = 1, back = 0, cool = 1; add(g, { kind: 'sign16', x: 7.4, y: 0.5, state: 'stands' }); quiet(g, S, { x: 34, y: 1.5, what: 'cocoa16', gift: { health: 0.12, points: 1 } });
      const OLDSTEP = 2.7, GONE = 11;
      const R = { goal: null, wake(q, i) { g.say(i ? 'six caps' : 'nobody is in the boots'); },
        step(dt) {
          R.goal = { kind: 'steps16', n: back, max: 0, one: 1 }; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; p.cold = p.t > OLDSTEP ? 1 : p.t / OLDSTEP; if (p.t > GONE || g.phase === 'fight' && p.t > 6.5) P.splice(i, 1); }
          if (!last || hyp(T.x - last.x, T.y - last.y) > 0.62) { const dir = last ? Math.atan2(T.y - last.y, T.x - last.x) : 0; side = -side; last = { x: T.x, y: T.y, dir, side, t: 0, cold: 0 }; if (hyp(S.walk.x, S.walk.y) > 0) P.push(last); }
          TR.x = T.x; cool -= dt; if (cool > 0 || !S.walk.go || T.mode === 'focus' || g.cut) return; const c = P.find(p => p.cold >= 1 && hyp(T.x - p.x, T.y - p.y) < 0.5); if (!c) return;
          back++; cool = 2.6; const s = sign(S.walk.x) || 1; stop(g); carry(g, S, s * 1.7, 0); for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.5); bruise(g, h, 0.03); } for (const p of P) if (hyp(p.x - c.x, p.y - c.y) < 2.2) p.t = max(p.t, GONE - 1); g.ev({ k: 'slip16', n: back, x: T.x, y: T.y }); S.say('your own ice'); },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !back ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-2 Hands in the Snow: six dry logs, one stove, and a meeting that never ended */
  '16-2': {
    teach: ['log16', 'vote16'],
    attach: g => road(g, S => {
      const T = g.team, SX = 32.4, SEC = 130, ST = add(g, { kind: 'stove16', x: SX, y: 1.0, n: 0, state: 'cold', tap: 0 }), LA = add(g, { kind: 'lamp16', x: SX - 3.4, y: 0.3, k: 1, state: 'burns' }), LO = [[8.4, 2.2], [14.5, 5.8], [25.6, 2.0], [39.5, 5.7], [50.5, 2.1], [57, 5.4]].map(([x, y], n) => add(g, { kind: 'log16', n, x, y, state: 'lies', tap: 1, hero: -1 })); let left = SEC, n = 0, done = 0, doneAt = 0, bite = 2, low = 0, bare = 0;
      const have = () => LO.filter(q => q.state === 'held'), lies = () => LO.filter(q => q.state === 'lies');
      const R = { goal: null, wake(q, i) { g.say(i ? 'the meeting goes on' : 'forty mittens'); },
        tap(o) { if (o.type !== 'go' || g.phase === 'clear') return false; if (have().length && g.phase === 'walk' && hyp(o.x - SX, o.y - 1.2) < 1.8) { T.focus = null; g._walk(SX, 2.3, 'go'); return true; } const q = lies().find(z => hyp(o.x - z.x, o.y - z.y) < 1.15); if (!q || q.x < g.ground.x0 || q.x > g.ground.x1) return false; T.focus = null; g._walk(q.x, clamp(q.y + 0.2, 1, 6.6), 'go'); return true; },
        hold() { if (done || g.wave < g.waves) return false; open(g, SX, 2.3); return true; },
        step(dt) {
          R.goal = { kind: 'log16', n, max: 6 }; if (done) { if (done === 1 && g.t - doneAt > 2.2) { done = 2; finish(g); } return; }
          if (!g.cut) left = max(0, left - dt); LA.k = left / SEC; if (left < 35 && !low) { low = 1; g.ev({ k: 'lamp16', how: 'low', x: LA.x, y: LA.y }); g.say('the lamp is low'); } if (left <= 0) { if (LA.state !== 'out') { put(LA, 'out'); g.ev({ k: 'lamp16', how: 'out', x: LA.x, y: LA.y }); g.say('the lamp is out'); } bite -= dt; if (bite <= 0 && !g.cut) { bite = 2.6; for (const h of g.heroes) bruise(g, h, 0.022); } }
          if (S.C.evens >= 1 && S.C.evens !== bare) { bare = S.C.evens; if (bare === 2) S.say('twice even'); }
          const H = have(); for (const q of H) { const h = g.heroes[q.hero]; if (h.down) { put(q, 'lies'); q.tap = 1; q.x = h.x; q.y = clamp(h.y, 1, 6.6); continue; } q.x = h.x; q.y = h.y + 0.03; q.face = h.face; }
          if (H.length < 4) { const q = lies().find(z => hyp(T.x - z.x, T.y - z.y) < 1.15), h = q && g.heroes.find(z => !z.down && !H.some(o => o.hero === z.i)); if (h) { put(q, 'held'); q.hero = h.i; q.tap = 0; g.ev({ k: 'log16', how: 'taken', n: n + H.length + 1, x: q.x, y: q.y }); S.say('dry wood'); } }
          ST.tap = H.length && g.phase === 'walk' ? 1 : 0;
          if (g.phase !== 'walk') return; if (H.length && hyp(T.x - SX, T.y - 2.3) < 1.5) { for (const q of H) { put(q, 'in'); q.gone = true; n++; } ST.n = n; g._points(1); g.ev({ k: 'log16', how: 'in', n, x: SX, y: 1.4 }); if (n < 6) g.say(n === 3 ? 'three logs' : 'more wood'); if (n >= 6) { done = 1; doneAt = g.t; put(ST, 'burns'); put(LA, 'burns'); LA.k = 1; stop(g); g.ev({ k: 'stove16', x: SX, y: 1.2 }); g.say('the stove burns'); return; } }
          const nx = g.stage.groups[g.wave], F = lies().filter(z => !nx || z.x < nx.x - 9).sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x)); if (H.length && (H.length > 3 || !F.length)) g.nextAt = { x: SX, y: 2.3, exact: true }; else if (F.length) g.nextAt = { x: F[0].x, y: clamp(F[0].y, 1, 6.6), exact: true }; else if (nx) g.nextAt = { x: nx.x, y: 3.8 };
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && S.C.evens >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-3 Quench, Nine Miles: chase it, and it walks away. Stand still, and it offers its seat */
  '16-3': {
    teach: ['seat16', 'pole16'],
    attach: g => road(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PO = [-10.4, -5.3, 0.1, 5.5, 10.6].map((dx, n) => add(g, { kind: 'pole16', n, x: C + dx, y: n % 2 ? 5.7 : 1.6, state: 'stands' })), WL = []; let K = null, ph = 1, broke = 0, act = null, next = 5, calmT = 0, seats = 0; quiet(g, S, { x: 28.5, what: 'boot16', gift: { health: 0.15 } });
      const charge = () => { const dir = Math.atan2(T.y - K.y, T.x - K.x); act = { what: 'aims', t: 0, dir }; calm(g, K); red(g, K, AT(K, 'Only Nine More'), { shape: 'line', x: K.x, y: K.y, dir, len: 13, w: 1.7, dur: ph > 1 ? 1.65 : 1.85 }); hold(K); K.face = Math.cos(dir) > 0 ? 1 : -1; g._move(K, 'windup_run'); K.mt = 0; S.say('only nine more'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'still_nine'); g.say('quench nine'); },
        damage(h, e, n) { if (e !== K) return n; return n * (K.stumble > 0 ? 1.7 : act && act.what === 'sits' ? 2.1 : ph > 1 ? 0.8 : 0.62); },
        red(q) { if (K && q.e === K && q.a && q.a.name === 'Only Nine More' && act && act.what === 'aims') { act = { what: 'runs', t: 0, dir: q.dir, left: 12.4 }; g._move(K, 'run'); K.mt = 0; g.ev({ k: 'nine16', how: 'runs', x: K.x, y: K.y }); } },
        turned(e, a) { if (e === K && a.name === 'Long Way Round') S.say('no snow for you'); },
        hurt(h, e, n, how) { if (e === K && how === 'byStar' && K.last === 'Long Way Round' && !(K.drift > g.t)) { K.drift = g.t + 2; WL.push(add(g, { kind: 'drift16', flat: 1, x: clamp(T.x, C - 11, C + 11), y: clamp(T.y, 1.4, 6.2), r: 1.9, left: 7, state: 'lies' })); } return n; },
        walk(e, dt) {
          if (e !== K || K.dead || K.stumble > 0) return false; if (act) return true; if (!free(K)) return false; const dx = K.x - T.x, d = hyp(dx, K.y - T.y), G = g.ground;
          /* it walks away from people who chase it */
          if (ph < 2 && S.walk.go && d < 7.5 && S.walk.x * dx > 0) { const s = dx > 0 ? 1 : -1, room = s > 0 ? G.x1 - 1.5 - K.x : K.x - G.x0 - 1.5; if (room > 0.3) { K.x += s * min(room, 5 * dt); K.face = s; g._move(K, 'walk'); S.say('it walks away'); return true; } }
          if (still(g, S) && d > 2.5) { g._go(K, T.x + (dx > 0 ? 2.1 : -2.1), T.y, 3 * (K.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(K, 'walk'); g._look(K, T.x); return true; } return ph < 2;
        },
        step(dt) {
          for (const w of WL) if (!w.gone) { w.left -= dt; if (w.left <= 0) { w.gone = true; continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - w.x, h.y - w.y) < w.r) h.fx.slow = max(h.fx.slow, 0.3); }
          for (const p of PO) if (p.state === 'broken' && p.t > 13) { put(p, 'rises'); g.ev({ k: 'pole16', how: 'again', n: broke, x: p.x, y: p.y }); S.say('the same pole'); } else if (p.state === 'rises' && p.t > 0.8) put(p, 'stands');
          if (!K) return; R.goal = { kind: 'pole16', n: min(2, broke), max: 2 }; if (K.dead || K.enter || g.cut) return; if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star) { ph = K.phase = 2; next = 2.5; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('do not go yet'); }
          if (K.stumble > 0) { act = null; K.pose = null; return; } calmT = still(g, S) && g.phase === 'fight' ? calmT + dt : 0;
          if (act) {
            act.t += dt; K.vx = K.vy = 0; if (act.what === 'aims') { if (act.t > 3) { act = null; letgo(K); } return; }
            if (act.what === 'runs') { const G = g.ground, v = min(act.left, 17 * dt), x = K.x + Math.cos(act.dir) * v, y = K.y + Math.sin(act.dir) * v; act.left -= v; K.x = clamp(x, G.x0 + 1.1, G.x1 - 1.1); K.y = clamp(y, 0.9, 6.8); const p = PO.find(z => z.state === 'stands' && hyp(z.x - K.x, (z.y - K.y) * 0.8) < 1.35); if (p) { put(p, 'broken'); broke++; act = null; letgo(K); g._points(2); dizzy(g, K, 4.2); next = 4; g.ev({ k: 'pole16', how: 'breaks', n: broke, x: p.x, y: p.y }); g.say(broke === 1 ? 'the pole breaks' : broke === 2 ? 'the second pole' : 'one more pole'); return; } if (act.left <= 0 || x !== K.x) { act = null; letgo(K); K.rest = 1.2; next = ph > 1 ? 6.5 : 8; g.ev({ k: 'nine16', how: 'misses', x: K.x, y: K.y }); } return; }
            /* it bends its knees, so that somebody can sit */
            if (act.t > 3.2) { act = null; letgo(K); K.pose = null; K.rest = 0.9; next = min(next, 2.4); g.ev({ k: 'seat16', how: 'up', n: seats, x: K.x, y: K.y }); } return;
          }
          next -= dt; const d = hyp(K.x - T.x, K.y - T.y); if (!free(K)) return;
          if (calmT > 1 && d < 3.6 && !(K.sat > g.t)) { act = { what: 'sits', t: 0 }; seats++; K.sat = g.t + 9; hold(K); K.pose = 'sits'; g._move(K, 'sits'); K.mt = 0; g._warnT = max(g._warnT, 3.2); g.ev({ k: 'seat16', how: 'sits', n: seats, x: K.x, y: K.y }); g.say(seats === 1 ? 'have a seat' : 'sit down again'); return; }
          if (next <= 0 && d > 2.2 && !g.enemies.some(e => e.star)) charge();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && broke >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-4 Left, Right, Left: six people march in the steps of the team. They stop before every icicle that still hangs. A loud hero near them brings one down on their heads */
  '16-4': {
    teach: ['ice16', 'ear16'],
    attach: g => road(g, S => {
      const T = g.team, TA = S.C.TA, HOME = g.stage.len - 5.5, HU = add(g, { kind: 'hut16', x: HOME + 2.4, y: 0.5, state: 'cold' }), IC = [[10.5, 3.3], [16.6, 4.5], [48.6, 3.2], [53.2, 4.6], [82.5, 3.7]].map(([x, y], n) => add(g, { kind: 'ice16', n, x, y, r: 1.45, state: 'hangs' })); let hits = 0, home = 0, homeAt = 0; TA.turn(-14); S.back = 7.6;
      const FO = [0, 1, 2, 3, 4, 5].map(n => { const p = TA.at(2.5 + n * 0.85); return add(g, { kind: 'folk16', n, x: p.x, y: p.y, state: 'waits', go: 0, down: 0, face: 1 }); }); quiet(g, S, { x: 57.5, y: 1.5, what: 'button16', gift: { health: 0.12, points: 1 } });
      const strike = (f, by) => { if (f.down > 0) return; hits++; f.down = 2.6; put(f, 'sits'); g.ev({ k: 'patrol16', how: 'hit', n: hits, x: f.x, y: f.y }); if (hits === 1) g.say('one of them falls'); else S.say('another one falls'); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'the ice listens' : 'icicles'); },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the hut'); return true; },
        red(q) { if (q.a && q.a.name === 'Point of Order') for (const f of FO) if (inRed(q, f.x, f.y, 0.05)) strike(f); },
        step(dt) {
          R.goal = { kind: 'ice16', n: hits, max: 0, one: 1 }; const F = g.phase === 'fight', G = g.ground;
          for (const q of IC) if (q.state === 'hangs') { if (!g.cut && T.x > q.x - 4) { put(q, 'shakes'); g.ev({ k: 'ice16', how: 'shakes', n: q.n, x: q.x, y: q.y }); S.say('ice above'); } } else if (q.state === 'shakes' && q.t > 1.75) { put(q, 'fallen'); g.ev({ k: 'ice16', how: 'falls', n: q.n, x: q.x, y: q.y }); for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) { bruise(g, h, 0.14); dazed(g, h, 0.6); } for (const f of FO) if (hyp(f.x - q.x, f.y - q.y) < q.r) strike(f); }
          for (const f of FO) {
            if (f.down > 0) { f.down -= dt; f.go = 0; if (f.down <= 0) put(f, 'waits'); continue; } let x, y; const i = f.n;
            if (F) { x = G.x0 - 0.35 - (i % 3) * 1.1; y = i < 3 ? 2.1 : 5.7; } else { const p = TA.at(2.5 + i * 0.85); x = p.x; y = p.y; } const I = IC.find(q => q.state !== 'fallen' && q.x > f.x - 0.3 && q.x - 2.3 < x); if (I) x = min(x, I.x - 2.3 - (i % 3) * 0.8);
            const d = hyp(x - f.x, y - f.y), there = d < 0.22 || come(f, x, y, F ? 4.4 : min(6.5, 2.6 + d * 1.1), dt); f.go = there ? 0 : 1; if (there) f.face = 1; if (f.state !== (there ? 'waits' : 'marches')) put(f, there ? 'waits' : 'marches');
          }
          if (home) { if (home === 1 && g.t - homeAt > 1.9) { home = 2; finish(g); } return; }
          if (g.wave >= g.waves && g.phase === 'walk' && hyp(T.x - HOME, T.y - 3.8) < 1.6 && FO.every(f => !(f.down > 0) && f.x > HOME - 8.5)) { home = 1; homeAt = g.t; stop(g); g.nextAt = null; put(HU, 'warm'); g.ev({ k: 'patrol16', how: 'there', n: hits, x: HU.x, y: HU.y }); g.say('they are home'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !hits ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-5 Soup for Six: enemies eat from the pot until somebody hits them. After 88 seconds the soup is ready */
  '16-5': {
    teach: ['pot16', 'bowl16'],
    attach: g => road(g, S => {
      const T = g.team, C = g.stage.groups[0].x, SEC = 88, PO = add(g, { kind: 'pot16', x: C, y: 3.7, k: 1, full: 0, state: 'cooks' }), FO = [[-2.7, 2.4], [-1.3, 1.6], [1.3, 1.6], [2.7, 2.4], [-2.6, 5.5], [2.6, 5.5]].map((p, n) => add(g, { kind: 'folk16', n, x: C + p[0], y: p[1], state: 'sits', go: 0, face: p[0] > 0 ? -1 : 1 })); let left = SEC, on = 0, done = 0, doneAt = 0, bite = 0, low = 0, W = null; quiet(g, S, { x: 6, y: 1.5, what: 'spoon16', gift: { health: 0.1, points: 2 } });
      const L = [[['committen', 3]], [['followfoot', 2], ['committen', 1]], [['brimful', 1], ['committen', 3]], [['followfoot', 3], ['committen', 1]], [['committen', 5]]], hungry = e => !(e.angry16 > g.t) && e.kind !== 'eavesdrop' && !(e.nap16 > 0); S.eats = () => true;
      const R = { goal: null, wake() { if (!on) { on = 1; W = waves(g, L, { every: 15.5 }); g.say('soup for six'); } }, hold: () => on && done < 2,
        damage(h, e, n) { e.angry16 = g.t + 6.5; return n; },
        walk(e, dt) { if (done || !hungry(e) || !free(e)) return false; const a = (e.id * 2.4) % (2 * PI), x = PO.x + Math.cos(a) * 1.25, y = PO.y + Math.sin(a) * 0.75 + 0.1; if (hyp(x - e.x, y - e.y) > 0.3) { g._go(e, x, y, e.d.speed * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, PO.x); } else { e.vx = e.vy = 0; g._look(e, PO.x); g._move(e, 'eat'); } return true; },
        step(dt) {
          R.goal = { kind: 'pot16', n: Math.ceil(left), max: 0, one: 1 }; if (!on) return; if (done) { if (done === 1 && g.t - doneAt > 2.6) { done = 2; finish(g); } return; }
          if (g.cut) return; W.step(dt); left = max(0, left - dt); PO.full = 1 - left / SEC; let n = 0; for (const e of living(g)) if (!e.enter && hungry(e) && !(e.stumble > 0) && hyp(e.x - PO.x, e.y - PO.y) < 1.75) n += e.kind === 'brimful' ? 1.6 : e.kind === 'committen' ? 0.6 : 1;
          if (n) { PO.k = max(0, PO.k - 0.0125 * n * dt); bite -= dt; if (bite <= 0) { bite = 1.3; g.ev({ k: 'pot16', how: 'eats', n: Math.round(PO.k * 100), x: PO.x, y: PO.y }); } S.say('they eat the soup'); } PO.eats = n;
          if (PO.k < 0.67 && low < 1) { low = 1; g.say('one third is gone'); } if (PO.k < 0.3 && low < 2) { low = 2; g.ev({ k: 'pot16', how: 'low', n: 30, x: PO.x, y: PO.y }); g.say('almost empty'); } if (left < 30 && S.half !== 1) { S.half = 1; g.say('thirty more'); }
          if (PO.k <= 0) { put(PO, 'empty'); g._end(false); return; }
          if (left <= 0) { done = 1; doneAt = g.t; put(PO, 'ready'); PO.eats = 0; over(g); stop(g); for (const f of FO) f.happy = 1; g.ev({ k: 'pot16', how: 'ready', n: Math.round(PO.k * 100), x: PO.x, y: PO.y }); g.say('the soup is ready'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && PO.k > 0.667 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-6 Pushed Aside: a snow bank that shows its back and leans on the road. When it looks round, it is open. Each time it is caught, it falls back a little */
  '16-6': {
    teach: ['back16', 'look16'],
    attach: g => road(g, S => {
      const T = g.team; let K = null, ph = 1, look = 0, next = 2.6, caught = 0, seen = 0, tired = 0, push = 0, act = null, cone = 3, X1 = 0; quiet(g, S, { x: 28.6, what: 'shovel16', gift: { health: 0.12, ult: 12 } });
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('narrow'); return; } K = g.enemies.find(e => e.kind === 'cold_shoulder'); X1 = g.ground.x1; K.x = X1 - 2.5; K.y = 3.7; K.pose = 'back'; g.say('it turns its back'); }, walk: e => e === K,
        damage(h, e, n) {
          if (e !== K) return n; if (ph > 1) return tired > 0 ? n * 1.6 : n * 0.8; if (look > 0) { if (!seen) { seen = 1; caught++; push = 1.2; look = max(look, 1.5); g._points(1); g._move(K, 'hurt'); K.mt = 0; g.ev({ k: 'bank16', how: 'caught', n: caught, x: K.x, y: K.y }); if (caught <= 3) g.say('caught ' + caught); } return n * 2.4; } return K.stumble > 0 ? n * 1.5 : n * 0.36;
        },
        step(dt) {
          R.goal = { kind: 'back16', n: min(3, caught), max: 3 }; if (!K || K.dead || K.enter || g.cut) return; const G = g.ground;
          if (ph < 2 && K.hp <= K.hpMax * (caught < 3 ? 0.36 : 0.45) && !K.star && look <= 0) { ph = K.phase = 2; calm(g, K); letgo(K); K.pose = null; g._move(K, 'turn'); K.mt = 0; K.rest = 1.6; cone = 2.6; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.ev({ k: 'bank16', how: 'turns', n: caught, x: K.x, y: K.y }); g.say('it turns round'); }
          /* the road gets narrower */
          const x = push > 0 || ph > 1 ? min(X1, G.x1 + (push > 0 ? 2.3 : 0.7) * dt) : max(X1 - 8, G.x1 - 0.21 * dt); push -= dt; K.x += x - G.x1; G.x1 = x; if (x < X1 - 6.5) S.say('no room'); for (const h of g.heroes) if (!h.down && h.x > K.x - 1.5) h.x = K.x - 1.5; if (T.x > K.x - 1.7) T.x = K.x - 1.7;
          if (tired > 0) { tired -= dt; if (tired <= 0) { K.pose = null; letgo(K); K.rest = 0.6; } }
          if (ph < 2) {
            if (look > 0) { look -= dt; g._warnT = max(g._warnT, 0.5); if (look <= 0) { look = 0; seen = 0; next = 4.5; K.pose = 'back'; letgo(K); K.rest = 0.7; g.ev({ k: 'bank16', how: 'away', n: caught, x: K.x, y: K.y }); } return; }
            if (!free(K)) return; next -= dt; if (next <= 0) { look = hyp(T.x - K.x, T.y - K.y) < 5 ? 2.6 : 1.8; seen = 0; hold(K); K.pose = 'looks'; g._move(K, 'looks'); K.mt = 0; g.ev({ k: 'bank16', how: 'looks', n: caught, x: K.x, y: K.y }); S.say('it looks round'); } return;
          }
          if (act) { act.t += dt; if (act.t >= act.dur) { act = null; g._move(K, 'cone'); K.mt = 0; tired = 2.6; K.pose = 'tired'; g._warnT = max(g._warnT, 2.4); S.say('out of words'); } return; }
          if (tired > 0 || !free(K)) return; cone -= dt; if (cone <= 0) { cone = 6.6; const a = AT(K, 'Thirty Winters'); act = { t: 0, dur: 2 }; red(g, K, a, { shape: 'arc', x: K.x, y: K.y, r: a.size, dir: Math.atan2(T.y - K.y, T.x - K.x), ang: a.ang, dur: act.dur }); hold(K); g._move(K, 'windup_cone'); K.mt = 0; g._warnT = max(g._warnT, 2.2); S.say('and another thing'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && caught >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-7 Whisper Pass: every skill is loud. A full bar brings five stripes of snow down, on friend and enemy */
  '16-7': {
    teach: ['whisper16', 'stripe16'],
    attach: g => road(g, S => {
      const T = g.team, HOME = g.stage.len - 4, NO = add(g, { kind: 'noise16', x: 0, y: 0, k: 0, state: 'quiet' }), SH = add(g, { kind: 'shelf16', x: 0, y: 0, k: 0, state: 'sleeps' }); let fulls = 0, home = 0, half = 0, was = 0, ST = []; quiet(g, S, { x: 46, y: 1.4, what: 'board16', gift: { health: 0.12, ult: 10 } });
      const snow = () => { fulls++; NO.k = 0; half = 0; NO.rest = 3; put(SH, 'moves'); SH.k = 1; const G = g.ground; ST = [0, -5, 5, -10, 10].map((d, n) => T.x + d).filter(x => x > G.x0 - 1 && x < G.x1 + 1).map((x, n) => add(g, { kind: 'stripe16', flat: 1, n, x, y: 3.8, w: 2.5, dur: 2, state: 'drawn' })); g.ev({ k: 'noise16', how: 'full', n: fulls }); g.say(fulls > 1 ? 'the shelf again' : 'the shelf moves'); };
      const loud = n => { if (g.phase === 'clear' || home || NO.rest > 0) return; NO.k = min(1, NO.k + n); if (NO.k > 0.55 && !half) { half = 1; g.ev({ k: 'noise16', how: 'half', n: fulls }); g.say('too loud'); } if (NO.k >= 1) snow(); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'think quietly' : 'please think quietly'); }, skill() { loud(0.2); },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('out of the pass'); return true; },
        step(dt) {
          R.goal = { kind: 'noise16', n: fulls, max: 0, one: 1 }; if (g.cut) { if (!was) { was = 1; loud(0.34); } return; } was = 0; NO.k = max(0, NO.k - 0.05 * dt); if (NO.k < 0.35) half = 0; NO.rest = max(0, (NO.rest || 0) - dt); SH.k = max(0, SH.k - dt * 0.4); if (SH.state === 'moves' && SH.t > 3) put(SH, 'sleeps');
          for (const q of ST) if (q.state === 'drawn' && q.t >= q.dur) { put(q, 'lands'); g.ev({ k: 'stripe16', n: q.n, x: q.x }); for (const h of g.heroes) if (!h.down && abs(h.x - q.x) < q.w / 2) { bruise(g, h, 0.22); dazed(g, h, 0.7); } for (const e of living(g)) if (!e.enter && abs(e.x - q.x) < q.w / 2) { knock(g, e, e.hpMax * 0.3); if (!e.dead) dizzy(g, e, 1.2); } } else if (q.state === 'lands' && q.t > 1.2) q.gone = true; ST = ST.filter(q => !q.gone);
          if (g.wave >= g.waves && g.phase === 'walk' && !home && T.x > HOME - 1.4) { home = 1; finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !fulls ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-8 Make Way: the Plough comes from behind and pushes everybody out of the tunnel who does not stand in a hole in the wall */
  '16-8': {
    teach: ['niche16'],
    attach: g => road(g, S => {
      const T = g.team, HOME = g.stage.len - 4, V = 15, NI = Array.from({ length: 11 }, (_, n) => add(g, { kind: 'niche16', n, x: 7.6 + n * 8.3, y: 0.7, tap: 1, state: 'dark' })), PL = add(g, { kind: 'plough16', x: -30, y: 3.9, k: 0, state: 'away' }); let next = 8, swept = 0, hits = 0, home = 0, met = 0, ridden = 0; quiet(g, S, { x: 53, y: 6.2, what: 'lamp16q', gift: { health: 0.12, points: 1 } });
      const near = x => NI.reduce((a, q) => abs(q.x - x) < abs(a.x - x) ? q : a), G = () => g.ground, hole = () => { const L = NI.filter(q => q.x > G().x0 + 0.4 && q.x < G().x1 - 0.4); return L.length ? L.reduce((a, q) => abs(q.x - T.x) < abs(a.x - T.x) ? q : a) : near(T.x); }, safe = () => { const q = near(T.x); return abs(T.x - q.x) < 1.4 && T.y < 2.4; };
      const R = { goal: null, wake(q, i) { next = max(next, 5); g.say(i ? 'more in the tunnel' : 'they are in the way'); },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the light at the end'); return true; },
        tap(o) { if (o.type !== 'go' || g.phase === 'clear') return false; const q = NI.find(z => abs(o.x - z.x) < 1.25 && o.y < 2.15); if (!q || q.x < G().x0 + 0.3 || q.x > G().x1 - 0.3) return false; T.focus = null; g._walk(q.x, 1.35, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'niche16', n: min(4, swept), max: 4 }; const q = near(T.x); for (const z of NI) if (z.state !== (z === q && safe() ? 'full' : 'dark')) put(z, z === q && safe() ? 'full' : 'dark'); if (g.cut) return;
          if (PL.state === 'away') { if (g.phase === 'clear' || home) return; next -= dt; if (next <= 0) { put(PL, 'comes'); PL.k = 0; g.ev({ k: 'plough16', how: 'horn', n: swept, x: T.x - 12, y: 3.9 }); S.say('road open'); } }
          else if (PL.state === 'comes') { PL.k = min(1, PL.t / 3.5); const h = hole(); PL.at = h.n; if (g.phase === 'walk') g.nextAt = { x: h.x, y: 1.35, exact: true }; if (PL.t >= 3.5) { put(PL, 'drives'); PL.x = T.x - 18; met = 0; g.ev({ k: 'plough16', how: 'drives', n: swept, x: PL.x, y: 3.9 }); } }
          else {
            const a = PL.x; PL.x += V * dt; const f = PL.x + 1.7; for (const e of g.enemies) if (!e.dead && e.awake && !e.enter && !e.boss && e.x > a - 2 && e.x < f && e.y > 1.55) { swept++; g._points(1); knock(g, e, e.hp + 1); g.ev({ k: 'plough16', how: 'pushes', n: swept, x: e.x, y: e.y }); S.say('it pushes them too'); }
            if (!met && f > T.x - 0.7) { met = 1; if (safe()) { S.say('it drives past'); ridden++; } else { hits++; stop(g); carry(g, S, 4.3, 0); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.19); dazed(g, h, 0.9); } g.ev({ k: 'plough16', how: 'team', n: hits, x: T.x, y: T.y }); g.say(hits > 1 ? 'pushed again' : 'pushed'); } }
            if (PL.x > T.x + 22) { put(PL, 'away'); PL.k = 0; next = 13.5; if (g.phase === 'walk' && !home) { const n = g.stage.groups[g.wave]; g.nextAt = n ? { x: n.x, y: 3.8 } : { x: HOME, y: 3.8, exact: true }; } }
          }
          if (g.wave >= g.waves && g.phase === 'walk' && !home && T.x > HOME - 1.4 && PL.state === 'away') { home = 1; finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && swept >= 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 16-9 Road Open: the Plough drives only on the road, and it looks for people who stand there. Four chocks under its wheels hold it. Nobody gives the last blow */
  '16-9': {
    teach: ['road16', 'take16', 'chock16'],
    attach: g => road(g, S => {
      const T = g.team, C = g.stage.groups[0].x, Y = 3.9, HW = 1.5, LA = add(g, { kind: 'lane16', flat: 1, x: C, y: Y, y0: Y - HW, y1: Y + HW, k: 0, state: 'on' }), GA = add(g, { kind: 'gate16', x: C + 4.6, y: 0.25, state: 'shut' }), CH = add(g, { kind: 'chocks16', x: C - 3.4, y: 0.75, state: 'hangs', tap: 1 });
      const SEQ = { 1: ['drive', 'wait', 'drive', 'wait'], 2: ['turning', 'drive', 'ring', 'drive'], 3: ['drive2', 'ring', 'turning', 'drive2'] }; let K = null, ph = 1, act = null, next = 4.5, turn = 0, open9 = 0, under = 0, set = 0, chocked = 0, back = 0, last = 0, lastAt = 0, drives = 0, OT = null; quiet(g, S, { x: 5.4, what: 'hat16', gift: { health: 0.15, points: 2 } });
      const onRoad = () => T.y > LA.y0 - 0.1 && T.y < LA.y1 + 0.1, end = s => C + s * 10.6;
      const lamp = n => { act = { what: 'lamp', t: 0, dur: ph > 2 ? 1.75 : ph > 1 ? 1.95 : 2.2, more: n }; hold(K); K.pose = null; g._move(K, 'windup_drive'); K.mt = 0; const dir = K.x > C ? PI : 0; K.face = K.x > C ? -1 : 1; red(g, K, AT(K, 'Clear Ahead'), { shape: 'line', x: K.x, y: Y, dir, len: 24, w: HW * 2 - 0.1, dur: act.dur }); g.ev({ k: 'drive16', how: 'lamp', n: drives, x: K.x, y: K.y }); S.say('its lamp finds you'); };
      const DO = { drive() { lamp(0); }, drive2() { lamp(1); }, wait() { next = 2.6; },
        turning() { act = { what: 'turning', t: 0, dur: 1.95 }; hold(K); g._move(K, 'windup_turn'); K.mt = 0; red(g, K, AT(K, 'Turning Place'), { shape: 'circle', x: K.x, y: K.y, r: 4, dur: act.dur }); S.say('turning place'); },
        ring() { letgo(K); act = { what: 'ring', t: 0 }; g._warn(K, AT(K, 'A Very Good Morning'), true); S.say('good morning'); } };
      const end9 = () => { last = 1; lastAt = g.t; act = null; calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; under = open9 = 0; K.stumble = 0; K.awake = false; K.pose = 'stops'; g._move(K, 'stops'); K.mt = 0; stop(g); CH.tap = 0; for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } OT = g.heroes.find(h => h.id === 'otta') || lead(g); g.ev({ k: 'one16', how: 'lamp', x: K.x, y: K.y }); g.say('somebody in the light'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'faithful_plough'); K.x = end(1); K.y = Y; K.face = -1; g.say('road open'); }, walk: e => e === K, hold: () => !!last && last < 4,
        tap(o) { if (last) return true; if (o.type !== 'go' || CH.state !== 'hangs' || hyp(o.x - CH.x, o.y - CH.y) > 1.35) return false; T.focus = null; g._walk(CH.x, 1.6, 'go'); return true; },
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= under > 0 ? 2 : open9 > 0 ? 1.5 : 0.9; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e, a) { if (e === K && a.name === 'Blade Down' && CH.state === 'taken') set = 1; },
        step(dt) {
          R.goal = { kind: 'chock16', n: min(2, chocked), max: 2 }; if (!K || K.enter) return;
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const s = K.face, x = K.x + s * 3.1, t = g.t - lastAt; if (last < 4) { K.pose = 'stops'; LA.k = min(1, LA.k + dt); }
            if (last === 1) { const d = hyp(x - OT.x, Y + 0.1 - OT.y); if (d > 0.15) { const k = min(1, 2.6 * dt / d); OT.x += (x - OT.x) * k; OT.y += (Y + 0.1 - OT.y) * k; OT.face = x > OT.x ? 1 : -1; g._move(OT, 'walk'); } else { OT.face = -s; g._move(OT, 'idle'); } if (t > 2.6 && d < 0.3 || t > 6) { last = 2; lastAt = g.t; g.ev({ k: 'one16', how: 'one', x: OT.x, y: OT.y }); g.say('one'); } }
            else if (last === 2) { OT.face = -s; if (t > 3.8) { last = 3; lastAt = g.t; put(GA, 'open'); g.ev({ k: 'one16', how: 'seven', x: K.x, y: K.y }); g.say('seven'); } } else if (last === 3 && t > 3.6) { last = 4; finish(g); } return;
          }
          if (g.cut) return; for (const h of g.heroes) if (!h.down && (h.y < LA.y0 - 0.25 || h.y > LA.y1 + 0.25)) h.fx.slow = max(h.fx.slow, 0.15);
          const s = K.hp / K.hpMax, p = s <= 0.3 ? 3 : s <= 0.65 ? 2 : 1; if (p > ph && !act && !K.star && under <= 0) { ph = K.phase = p; turn = 0; next = 1.6; g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'a big heart' : 'it remembers them'); }
          if (CH.state === 'hangs' && hyp(T.x - CH.x, T.y - 1.6) < 1.5) { put(CH, 'taken'); CH.tap = 0; g._points(1); g.ev({ k: 'chock16', how: 'taken', n: chocked, x: CH.x, y: CH.y }); g.say(chocked ? 'four more' : 'four chocks'); } if (back > 0) { back -= dt; if (back <= 0) { put(CH, 'hangs'); CH.tap = 1; g.ev({ k: 'chock16', how: 'hangs', n: chocked, x: CH.x, y: CH.y }); } }
          if (set) { set = 0; act = null; chocked++; under = 5.2; back = 11; put(CH, 'under'); dizzy(g, K, 5.2); K.pose = 'blocked'; g._points(2); g.ev({ k: 'chock16', how: 'under', n: chocked, x: K.x, y: K.y }); g.say(chocked > 1 ? 'it stands again' : 'it stands'); }
          if (under > 0) { under -= dt; if (under <= 0 || !(K.stumble > 0)) { under = 0; K.pose = null; next = max(next, 1.6); } return; } if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.pose = null; next = max(next, ph > 2 ? 1.6 : 2.4); } return; }
          if (K.stumble > 0) { act = null; return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'lamp') { LA.k = min(1, act.t / act.dur); if (act.t < act.dur) return; act = { what: 'drive', t: 0, x: K.x, to: end(K.x > C ? -1 : 1), more: act.more }; drives++; g._move(K, 'drive'); K.mt = 0; g.ev({ k: 'drive16', how: 'drives', n: drives, x: K.x, y: K.y }); return; }
            if (act.what === 'drive') { LA.k = 0; const d = act.to - K.x, v = 19 * dt; K.face = d > 0 ? 1 : -1; g._move(K, 'drive'); if (abs(d) > v) { K.x += sign(d) * v; return; } K.x = act.to; g.ev({ k: 'drive16', how: 'brakes', n: drives, x: K.x, y: K.y }); const m = act.more; act = null; K.face = K.x > C ? -1 : 1; if (m) { lamp(0); return; } letgo(K); open9 = ph > 2 ? 2.6 : 2.1; dizzy(g, K, open9); K.pose = 'brakes'; S.say('it looks past us'); return; }
            if (act.what === 'turning') { if (act.t < act.dur) return; act = null; letgo(K); open9 = 3.4; dizzy(g, K, 3.4); K.pose = 'dizzy'; g._points(1); S.say('it is dizzy'); return; }
            if (act.what === 'ring') { if (K.star || K.wind || act.t < 0.1) return; act = null; next = 1.8; } return;
          }
          if (K.star || K.wind) return; next -= dt; if (next > 0) return; const Q = SEQ[ph], w = Q[turn % Q.length]; if (w === 'turning' && hyp(T.x - K.x, T.y - K.y) > 6.5) { turn++; next = 0.4; return; } if (w === 'ring' && hyp(T.x - K.x, T.y - K.y) > 12) { turn++; next = 0.4; return; } turn++; next = 1.6; DO[w](); if (w !== 'wait') next = ph > 2 ? 1.6 : ph > 1 ? 2 : 2.6;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && chocked >= 2 ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR16 = { road, crowd };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
