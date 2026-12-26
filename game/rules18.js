/* Horizons: the small rules of the nine stages of chapter 18 "The Long Shift". No drawing, no DOM. Loaded after rules17.js, takes the helpers HZR4 to HZR17 and adds '18-1' to '18-9' to HZRULES.
 * forge() puts the enemies of this chapter together: the brick that gets hotter while nobody hits it (one skill makes it dull again, snow too), the stove that takes a weak friend into her oven (two skills, and the guest falls out asleep), the tongs whose rivet flies back
 * from the front of the team, and the clock that whistles when the team stands still beside it. The voting mittens and the kitchen on wheels (chapter 16) and the gauge (chapter 17) come with seam() of rules17.js.
 * On an enemy: heat18 0..1, white18, oven18 {id,t,hits} (a guest is inside), takes18, warm18 (came out of the oven), caught18, watch18 0..1 (the clock counts), run18 (until this time it runs).
 * Things (g.things) that are new: bed18 {n,x,y,left,state: empty|comes|warm|used|burnt,fx,fy}, door18 {n,x,k,state: open|shut}, gate18 {n,state: shut|open}, lock18 {n,x,y,k,state: shut|broken}, snow18 {flat,x0,x1,y}, channel18 {flat,n,x0,x1,y,k,state: cold|glows|runs}, mould18 {flat,n,x,y,on}, bar18 {n,x,y,side,state: falls|lies},
 *   stove18 {n,x,y,k,near,state: cold|lit}, rivet18 {x,y,fx,fy,dur}, bridge18 {k,state: stuck|moves}, ida18 {x,y,face,state: walks|waits|turns|shouts}, clock18 {k,state: lies|turns|true}, counter18 {x,y,on,state: shut|paid}, pay18 {n,x,y,state: falls|lies|held|back|eaten,hero}, pot18 {k,n,state: steams|empty}, sitter18 {n,x,y,state: works|sits|spilled|full},
 *   press18 {n,x,k,state: works|quiet}, belt18 {flat,n,x0,x1,y0,y1,dir,state: runs|stops}, hatch18 {n,x,y,state: shut|out}, anvils18 {n,x,k,state: works|quiet}, hammer18 {x,y,dur,state: hangs|falls|rings}, bigdoor18 {n,k,state: shut|pulled|open}, glow18 {flat,x,y,r,left,state: glows}, crowd18 {k,state: works|walks}.
 * Events that are new: brick18 {how:'white'|'dull'|'bed'|'burns',n,x,y}, oven18 {how:'in'|'warm'|'freed',n,x,y}, toss18 {how:'back'|'stove'|'drops',n,x,y}, stamp18 {how:'whistle'|'counts',n,x,y}, door18 {how:'opens'|'shut',n,x,y}, lock18 {n,x,y}, bar18 {how:'off'|'bare'|'counts'|'runs',n,side,x,y}, stove18 {n,x,y}, bridge18 {x,y},
 *   ida18 {how:'turns'|'stops'|'friday'|'shouts',n,x,y}, pay18 {how:'falls'|'taken'|'back'|'eaten'|'wall'|'signs',n,x,y}, bowl18 {how:'sits'|'spills'|'all',n,x,y}, press18 {n,x,y}, belt18 {how:'out'|'stops',n,x,y}, anvil18 {how:'rings'|'quiet'|'all',n,x,y}, hold18 {how:'door'|'grabs'|'misses',n,x,y}, last18 {how:'sinks'|'tomorrow'|'people'|'whistle',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules17.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K12 = root.HZR12, K17 = root.HZR17;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet } = K4, { still } = K6, { waves, finish } = K7, { carry, over } = K11, { ambush } = K12, { seam, facing } = K17, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
const lead = g => g.heroes.find(h => !h.down && h.place === 'bow') || g.heroes.find(h => !h.down) || g.heroes[0], up = g => g.heroes.filter(h => !h.down);
const HEAT = { up: 9, calm: 0.9, low: 0.72, high: 1.42 }, OVEN = { first: 3, every: 6.5, time: 6.8, reach: 6, heal: 0.4, strong: 1.28, sleep: 4.5, open: 2.4, more: 1.5 }, TOSS = { stand: 2.3 }, STAMP = { r: 2.7, wait: 2.3, cool: 9, run: 4.5, fast: 1.75 };
/* a red floor that belongs to the hall and not to an enemy: any living enemy stands for it */
const HALL = (name, factor, effect) => ({ name, factor, shape: 'circle', red: 'circle', size: 1.9, answer: 'walk', effect: effect || null, phases: null });

/* the four kinds of enemies of the forge (and the ones of chapters 16 and 17) */
function shop(g, S) {
  const T = g.team, C = seam(g, S), D = { C, casts: 0, dull: 0, white: 0, guests: 0, warm: 0, freed: 0, back: 0, whistles: 0, heat: null, stove: null, beside: null }, of = k => g.enemies.filter(e => !e.dead && e.kind === k), by = id => g.enemies.find(e => e.id === id);
  /* the guest leaves the oven: warm and strong, or asleep */
  const out = (e, warm) => {
    const o = e.oven18, q = o && by(o.id); e.oven18 = null; e.takes18 = null; e.pose = null; e.wait18 = OVEN.every; if (!q || q.dead) return; const s = T.x < e.x ? -1 : 1, G = g.ground; q.unseen = 0; q.awake = true; q.x = clamp(e.x + s * (e.r + 0.7), G.x0 + 0.7, G.x1 - 0.7); q.y = clamp(e.y + 0.5, 0.8, 6.8); q.vx = q.vy = 0; q.guest18 = 0;
    if (warm) { D.warm++; q.hp = min(q.hpMax, q.hp + q.hpMax * OVEN.heal); q.warm18 = 1; if (q.kind === 'bedbrick') q.heat18 = 1; g.ev({ k: 'oven18', how: 'warm', n: D.warm, x: q.x, y: q.y }); S.say('the guest is warm'); }
    else { D.freed++; dizzy(g, q, OVEN.sleep); q.pose = 'sleep'; g._move(q, 'sleep'); q.mt = 0; q.nap18 = OVEN.sleep; if (q.kind === 'bedbrick') q.heat18 = 0; g.ev({ k: 'oven18', how: 'freed', n: D.freed, x: q.x, y: q.y }); S.say('the guest sleeps'); }
  };
  D.block = (h, e, how) => C.block(h, e, how);
  D.skill = h => { D.casts++; C.skill(h); };
  D.red = q => C.red(q);
  D.turned = (e, a) => { C.turned(e); if (e.kind !== 'tosstong' || !a || a.name !== 'Heads Up') return; if (D.stove && D.stove(e)) return; D.back++; e.caught18 = 1; add(g, { kind: 'rivet18', x: e.x, y: e.y, fx: T.x, fy: T.y, dur: 0.45, state: 'flies' }); g.ev({ k: 'toss18', how: 'back', n: D.back, x: e.x, y: e.y }); S.say('it catches its own rivet'); };
  D.hurt = (h, e, n, how) => { n = C.hurt(h, e, n, how); return !e ? n : e.kind === 'bedbrick' ? n * (HEAT.low + (HEAT.high - HEAT.low) * (e.heat18 || 0)) : e.warm18 ? n * OVEN.strong : n; };
  D.damage = (h, e, n, src) => {
    n = C.damage(h, e, n); if (e.kind === 'bedbrick') { e.hit18 = g.t; if (skill(src) && e.heat18 > 0.22) { if (e.white18) { D.dull++; g.ev({ k: 'brick18', how: 'dull', n: D.dull, x: e.x, y: e.y }); } e.heat18 = 0; e.white18 = 0; } }
    if (e.kind === 'hobmother') { const o = e.oven18; if (o && skill(src) && o.cast !== D.casts) { o.cast = D.casts; o.hits++; } if (e.open18 > 0) n *= OVEN.more; } return n;
  };
  D.die = e => { if (e.kind === 'hobmother' && e.oven18) out(e, false); };
  D.step = dt => {
    C.step(dt); const F = g.phase === 'fight' && !g.cut;
    for (const q of g.things) if (q.kind === 'rivet18' && q.t > q.dur) q.gone = true;
    /* the bricks */
    for (const e of of('bedbrick')) {
      if (e.heat18 === undefined) e.heat18 = 0.12 + 0.3 * g.rnd(); if (e.enter || !e.awake) continue; const k = D.heat ? D.heat(e.x, e.y) : 1; if (k < 0) e.heat18 = max(0, e.heat18 + k * dt * 0.2); else if (F && g.t - (e.hit18 || -9) > HEAT.calm) e.heat18 = min(1, e.heat18 + dt * k / HEAT.up);
      if (!e.white18 && e.heat18 >= 1) { e.white18 = 1; D.white++; g.ev({ k: 'brick18', how: 'white', n: D.white, x: e.x, y: e.y }); S.say('a brick is white hot'); } else if (e.white18 && e.heat18 < 0.8) e.white18 = 0;
    }
    /* the guests that sleep */
    for (const e of g.enemies) if (e.nap18 > 0 && !e.dead) { e.nap18 -= dt; if (e.nap18 <= 0 || !(e.stumble > 0)) { e.nap18 = 0; if (e.pose === 'sleep') e.pose = null; } }
    /* the stove on four legs */
    of('hobmother').forEach((e, i) => {
      if (e.enter || !e.awake) return; if (e.wait18 === undefined) e.wait18 = OVEN.first + i * 2.4; if (e.open18 > 0) { e.open18 -= dt; if (e.open18 <= 0 && e.pose === 'open') e.pose = null; }
      const o = e.oven18;
      if (o) {
        const q = by(o.id); if (!q || q.dead) { e.oven18 = null; e.pose = null; return; } o.t += dt; q.x = e.x; q.y = e.y; q.vx = q.vy = 0; q.awake = false; q.unseen = 1; q.fx.burn = 0;
        if (o.hits >= 2) { out(e, false); dizzy(g, e, OVEN.open); e.open18 = OVEN.open; e.pose = 'open'; g._move(e, 'open'); e.mt = 0; g._points(1); } else if (o.t > OVEN.time) out(e, true); return;
      }
      if (e.takes18) { const q = by(e.takes18.id); e.takes18.t += dt; if (!q || q.dead || e.stumble > 0 || e.takes18.t > 2) { if (q && !q.dead) { letgo(q); q.guest18 = 0; } e.takes18 = null; e.wait18 = 2; return; } const dx = e.x - q.x, dy = e.y - q.y, d = hyp(dx, dy), v = 7.5 * dt; q.vx = q.vy = 0; if (d > e.r + 0.2) { q.x += dx / d * min(v, d); q.y += dy / d * min(v, d); return; }
        letgo(q); calm(g, q); q.unseen = 1; q.awake = false; e.oven18 = { id: q.id, t: 0, hits: 0, cast: D.casts, k: q.kind }; e.takes18 = null; e.pose = 'full'; if (T.focus === q.id) T.focus = null; for (const h of g.heroes) if (h.target === q || h.target === q.id) h.target = null; D.guests++; g.ev({ k: 'oven18', how: 'in', n: D.guests, x: e.x, y: e.y }); S.say('a guest in the oven'); return; }
      if (F) e.wait18 -= dt; if (e.wait18 > 0 || !free(e) || !F) return;
      const q = living(g).filter(z => z !== e && z.d.kind === 'normal' && !z.d.thing && z.kind !== 'hobmother' && z.kind !== 'clockstamp' && z.kind !== 'brimful' && z.kind !== 'fibgauge' && !z.enter && z.awake && !z.guest18 && !z.warm18 && free(z) && !(z.nap18 > 0) && hyp(z.x - e.x, z.y - e.y) < OVEN.reach).sort((a, b) => a.hp / a.hpMax - b.hp / b.hpMax)[0]; if (!q) { e.wait18 = 0.8; return; }
      q.guest18 = 1; hold(q); e.takes18 = { id: q.id, t: 0 }; g._look(e, q.x); g._move(e, 'calls'); e.mt = 0; e.rest = max(e.rest, 1.2);
    });
    /* the tongs that caught their own rivet */
    for (const e of of('tosstong')) if (e.caught18) { if (e.caught18 === 1) { e.caught18 = 2; dizzy(g, e, TOSS.stand); e.pose = 'catches'; g._move(e, 'catches'); e.mt = 0; } else if (!(e.stumble > 0)) { e.caught18 = 0; e.pose = null; } }
    /* the clock that whistles */
    const st = still(g, S);
    for (const e of of('clockstamp')) {
      e.cool18 = max(0, (e.cool18 || 0) - dt); const near = F && !e.enter && e.awake && !(e.stumble > 0) && e.cool18 <= 0 && (st && hyp(T.x - e.x, T.y - e.y) < STAMP.r + e.r * 0.5 || !!(D.beside && D.beside(e))); e.watch18 = clamp((e.watch18 || 0) + (near ? dt / STAMP.wait : -dt * 0.9), 0, 1); if (e.watch18 < 1) continue;
      e.watch18 = 0; e.cool18 = STAMP.cool; D.whistles++; g._move(e, 'whistle'); e.mt = 0; e.rest = max(e.rest, 1.1); for (const q of living(g)) if (!q.enter && q.d.speed > 0 && q.d.kind === 'normal') { if (!q.run18) q.own18 = q.d.speed; q.run18 = g.t + STAMP.run; own(q, { speed: q.own18 * STAMP.fast }); } g.ev({ k: 'stamp18', how: 'whistle', n: D.whistles, x: e.x, y: e.y }); S.say('it whistles');
    }
    for (const q of g.enemies) if (q.run18 && g.t > q.run18) { q.run18 = 0; own(q, { speed: q.own18 }); }
  };
  D.walk = (e, dt, gap) => e.takes18 || e.guest18 ? true : C.walk(e, dt, gap);
  return D;
}
function forge(g, make, force) {
  let D = null, Q = null; const R0 = stage(g, S => {
    D = S.C = shop(g, S); const R = make(S), q = Q = Object.assign({}, R);
    R.step = dt => { for (const z of g.things) if (z.kind === 'stones17' && z.t > z.dur + 2.4) z.gone = true; D.step(dt); if (q.step && !g.result) q.step(dt); }; R.skill = (h, slot, c) => { D.skill(h); if (q.skill) q.skill(h, slot, c); }; R.red = (z, any) => { D.red(z); if (q.red) q.red(z, any); }; R.turned = (e, a) => { D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!(q.walk && q.walk(e, dt, gap)) || D.walk(e, dt, gap); R.hurt = (h, e, n, how) => { n = D.hurt(h, e, n, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n, src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; R.die = e => { D.die(e); if (q.die) q.die(e); };
    return R;
  }, force || FORCE), h0 = R0.hurt; R0.hurt = (h, e, n, how) => D.block(h, e, how) || Q.block && Q.block(h, e, how) ? 0 : h0(h, e, n, how); return R0;
}
const RULES = {
  /* =================================================================== 18-1 Forty Empty Beds: a beaten brick goes to bed. A warm bed heals. A white brick burns the bed */
  '18-1': {
    teach: ['brick18', 'bed18'],
    attach: g => forge(g, S => {
      const T = g.team, L = g.stage.len, BE = []; for (let n = 0; n < 14; n++) BE.push(add(g, { kind: 'bed18', n, x: 5 + (L - 10) * n / 13, y: 0.6, left: 0, state: 'empty' })); let warm = 0, tick = 0, burnt = 0; quiet(g, S, { x: 31, y: 1.5, what: 'blanket18', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'more bricks' : 'all the beds are cold'); },
        die(e) {
          if (e.kind !== 'bedbrick') return; const b = BE.filter(z => z.state === 'empty').sort((a, c) => abs(a.x - e.x) - abs(c.x - e.x))[0]; if (!b) return;
          if (e.white18) { put(b, 'burnt'); burnt++; g.ev({ k: 'brick18', how: 'burns', n: burnt, x: b.x, y: b.y }); g.say(burnt > 1 ? 'one more burnt bed' : 'too hot for a bed'); return; } b.fx = e.x; b.fy = e.y; put(b, 'comes');
        },
        step(dt) {
          R.goal = { kind: 'bed18', n: min(6, warm), max: 6 }; for (const b of BE) if (b.state === 'comes' && b.t > 0.8) { put(b, 'warm'); b.left = 9; warm++; g.ev({ k: 'brick18', how: 'bed', n: warm, x: b.x, y: b.y }); if (warm === 1) g.say('one warm bed'); else if (warm === 6) g.say('six warm beds'); }
          if (g.cut) return; tick -= dt; if (tick > 0) return; tick = 0.5; for (const b of BE) if (b.state === 'warm') { let n = 0; for (const h of up(g)) if (h.hp < h.hpMax && abs(h.x - b.x) < 2.3 && h.y < 4) { g._heal(h, h.hpMax * 0.016, h); n++; } if (n) { S.say('the bed is warm'); b.left -= 0.5; if (b.left <= 0) put(b, 'used'); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && warm >= 6 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-2 Shut That Door: one half of the floor is hot, one half is snow. At the end a gate with three locks */
  '18-2': {
    teach: ['oven18', 'snow18'],
    attach: g => forge(g, S => {
      const T = g.team, L = g.stage.len, EDGE = 3.8, DO = [9, 19.5, 30, 41, 51.5, 62].filter(x => x < L - 9).map((x, n) => add(g, { kind: 'door18', n, x, y: 0.3, k: 0, state: 'open', tap: 1 })), SN = add(g, { kind: 'snow18', flat: 1, x: L / 2, x0: 0, x1: L, y: EDGE, state: 'on' }), HOME = L - 5, GA = add(g, { kind: 'gate18', x: HOME + 1.6, y: 0.3, n: 0, state: 'shut' }), LO = [2.3, 3.7, 5.1].map((y, n) => add(g, { kind: 'lock18', n, x: HOME + 0.9, y, k: 0, state: 'shut' })), A = ambush(g);
      let shut = 0, blast = 3.2, home = 0, done = 0, doneAt = 0, n = 0; S.C.heat = (x, y) => y < EDGE ? 1.9 : -3; quiet(g, S, { x: 35.5, y: 1.4, what: 'thermos18', gift: { health: 0.12, ult: 10 } });
      const near = () => DO.filter(d => d.state === 'open' && d.x > g.ground.x0 + 1 && d.x < g.ground.x1 - 1);
      const R = { goal: null, wake(q, i) { g.say(i ? 'two stoves' : 'come in dear'); },
        tap(o) { if (o.type !== 'go') return false; const d = DO.find(z => z.state === 'open' && hyp(o.x - z.x, o.y - 0.8) < 1.2); if (!d) return false; T.focus = null; g._walk(d.x, 1.5, 'go'); return true; },
        hold() { if (done || g.wave < g.waves) return false; if (!home) { home = 1; open(g, HOME - 0.6, 3.7); g.say('the gate'); } return true; },
        step(dt) {
          R.goal = home ? { kind: 'lock18', n, max: 3 } : { kind: 'oven18', n: S.C.warm, max: 0, one: 1 }; if (done) { if (done === 1 && g.t - doneAt > 2.6) { done = 2; finish(g); } return; } A.step(dt); if (g.cut) return;
          for (const h of up(g)) if (h.y > EDGE + 0.1) h.fx.slow = max(h.fx.slow, 0.2);
          for (const e of living(g)) if (!e.enter && e.y > EDGE && e.kind === 'bedbrick') e.fx.slow = max(e.fx.slow, 0.2);
          /* the team shuts a door by standing at it */
          for (const d of DO) if (d.state === 'open') { const at = abs(T.x - d.x) < 1.7 && T.y < 2.9; d.k = at ? min(1, d.k + dt / 1.1) : max(0, d.k - dt); if (d.k >= 1) { put(d, 'shut'); d.tap = 0; shut++; g._points(1); g.ev({ k: 'door18', how: 'shut', n: shut, x: d.x, y: d.y }); if (shut === 1) g.say('shut that door'); } }
          if (g.phase === 'fight') { blast -= dt; const e = living(g).find(z => !z.enter && z.awake), Q = near(); if (blast <= 0 && e && Q.length && g.reds.length < 3) { blast = 5.6; const d = Q.sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x))[0]; d.blow = g.t + 1.7; red(g, e, HALL('Mind the Door', 1.1, 'burn'), { x: d.x, y: 2.1, r: 1.8, dur: 1.7, shape: 'circle' }); g.ev({ k: 'door18', how: 'opens', n: shut, x: d.x, y: d.y }); S.say('a furnace door'); } }
          if (home === 1 && g.phase === 'walk' && T.x > HOME - 9) { home = 2; A.start(['bedbrick', 'hobmother', 'bedbrick'], { hp: 0.95, attack: 1.3 }); }
          if (home) { const l = LO.find(z => z.state === 'shut'); if (l) { const at = hyp(T.x - l.x, T.y - l.y) < 3.1; if (at) { l.k = min(1, l.k + dt / 2.1); if (l.k >= 1) { put(l, 'broken'); n++; GA.n = n; g._points(1); g.ev({ k: 'lock18', n, x: l.x, y: l.y }); if (n < 3) g.say(n === 1 ? 'one lock' : 'two locks'); } } } else if (!A.on() && g.phase === 'walk') { done = 1; doneAt = g.t; put(GA, 'open'); stop(g); g.nextAt = null; g.ev({ k: 'door18', how: 'gate', n: 3, x: GA.x, y: GA.y }); g.say('the gate is open'); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !S.C.warm ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-3 The Sow of Bed Four: twelve bars, six at each side. The small moulds are safe, the big channels are not */
  '18-3': {
    teach: ['bar18', 'mould18'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, CH = [1.9, 5.8].map((y, n) => add(g, { kind: 'channel18', flat: 1, n, x: C, y, x0: C - 13, x1: C + 13, k: 0, state: 'cold' })), MO = [-9.4, -5.6, -1.9, 1.9, 5.6, 9.4].map((x, n) => add(g, { kind: 'mould18', flat: 1, n, x: C + x, y: 3.85, on: 0, tap: 1, state: 'empty' })), bars = [6, 6], part = [0, 0];
      let K = null, ph = 1, off = 0, next = 5.5, turn = 0, act = null, counts = 0, cool = 0, tick = 0, LIE = null; quiet(g, S, { x: 28, y: 1.5, what: 'spoon18', gift: { health: 0.15, points: 1 } });
      const safe = () => MO.find(m => abs(T.x - m.x) < 1.35 && abs(T.y - m.y) < 1.05), side = h => h.x < K.x ? 0 : 1;
      const drop = s => { if (bars[s] < 1) return; bars[s]--; off++; const d = s ? 1 : -1; add(g, { kind: 'bar18', n: off, side: s, x: clamp(K.x + d * (1.7 + 0.5 * g.rnd()), g.ground.x0 + 1, g.ground.x1 - 1), y: clamp(K.y + (g.rnd() - 0.4) * 2.4, 1, 6.6), state: 'falls' }); g._points(off % 3 ? 0 : 1); g.ev({ k: 'bar18', how: 'off', n: off, side: s, x: K.x, y: K.y }); if (off === 1) g.say('one bar'); else if (off === 12) { g.say('all twelve'); g.ev({ k: 'bar18', how: 'bare', n: 12, side: s, x: K.x, y: K.y }); } else if (!bars[s]) { g.say('this side is bare'); g.ev({ k: 'bar18', how: 'bare', n: off, side: s, x: K.x, y: K.y }); } };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('they come out of the sand'); return; } K = g.enemies.find(e => e.kind === 'sow_of_bed_four'); K.bars18 = bars; g.say('she counts her bars'); },
        block(h, e, how) { return e === K && how === 'byRed' && !!safe(); },
        tap(o) { if (o.type !== 'go' || !K || K.dead) return false; const m = MO.find(z => hyp(o.x - z.x, o.y - z.y) < 1.1); if (!m) return false; T.focus = null; g._walk(m.x, m.y, 'go'); return true; },
        damage(h, e, n, src) { if (e !== K) return n; const s = side(h), had = bars[s]; if (skill(src) && cool <= 0) { cool = 0.3; part[s] = 0; drop(s); } else if (!skill(src)) { part[s] += counts > 0 ? 0.3 : 0.14; if (part[s] >= 1) { part[s] = 0; drop(s); } } return n * (had ? 0.92 - 0.07 * had : 1.12) * (counts > 0 ? 1.5 : 1); },
        step(dt) {
          R.goal = { kind: 'bar18', n: off, max: 12 }; cool -= dt; for (const m of MO) m.on = LIE || CH.some(c => c.state === 'glows') ? 1 : 0; if (!K || K.dead || K.enter) { if (K && K.dead) for (const c of CH) if (c.state !== 'cold') put(c, 'cold'); return; } if (g.cut) return;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star) { ph = K.phase = 2; own(K, { speed: 2.3 }); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('she is lighter now'); }
          /* the iron in the channel */
          tick -= dt; for (const c of CH) { if (c.state === 'glows') c.k = min(1, c.t / 1.8); if (c.state === 'runs') { c.k = 1; if (tick <= 0) for (const h of up(g)) if (abs(h.y - c.y) < 0.85 && !safe()) { bruise(g, h, 0.035); h.fx.burn = max(h.fx.burn, 0.8); } if (c.t > 2.6) { put(c, 'cold'); c.k = 0; } } } if (tick <= 0) tick = 0.5;
          if (counts > 0) { counts -= dt; const n = 12 - Math.floor(counts / 4.2 * 12); if (n !== K.count18) { K.count18 = n; g.ev({ k: 'bar18', how: 'counts', n, side: 0, x: K.x, y: K.y }); } if (counts <= 0 || !(K.stumble > 0)) { counts = 0; K.count18 = 0; K.pose = null; next = ph > 1 ? 3 : 4; } return; }
          if (act) { act.t += dt; g._warnT = max(g._warnT, 0.6); if (act.t < act.dur) return; const w = act.what; act = null; letgo(K); K.pose = null; if (w === 'lies') { LIE = null; counts = 4.2; dizzy(g, K, 4.2); K.pose = 'counts'; g._move(K, 'counts'); K.mt = 0; S.say(safe() ? 'safe in the small mould' : 'she counts to twelve'); } else next = ph > 1 ? 2.6 : 3.6; return; }
          if (K.star || K.wind || K.stumble > 0 || K.hop) return; next -= dt; if (next > 0) return; turn++; const G = g.ground;
          if (turn % 2) { const c = CH.slice().sort((a, b) => abs(a.y - T.y) - abs(b.y - T.y))[0]; act = { what: 'digs', t: 0, dur: 1.85 }; calm(g, K); red(g, K, AT(K, 'Hot Channel'), { shape: 'line', x: G.x0 + 0.5, y: c.y, dir: 0, len: G.x1 - G.x0 - 1, w: 1.7, dur: 1.8 }); hold(K); K.pose = 'digs'; g._move(K, 'digs'); K.mt = 0; put(c, 'glows'); act.c = c; g.ev({ k: 'bar18', how: 'runs', n: c.n, side: 0, x: K.x, y: c.y }); S.say('the big channel'); }
          else if (hyp(T.x - K.x, T.y - K.y) < 6.5) { act = { what: 'lies', t: 0, dur: 2.3 }; calm(g, K); LIE = red(g, K, AT(K, 'Lie Down Now'), { shape: 'circle', x: K.x, y: K.y, r: 4.9, dur: 2.3 }); hold(K); K.pose = 'lies'; g._move(K, 'windup_lies'); K.mt = 0; S.say('into a small mould'); } else { turn--; next = 0.6; }
        },
        red(q) { if (q.e === K && q.a && q.a.name === 'Hot Channel') { const c = CH.find(z => z.state === 'glows'); if (c) put(c, 'runs'); } },
        end: won => [won ? 1 : 0, nobodyFell(g), won && off >= 12 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-4 Catch: three cold stoves. A rivet that is turned back beside a stove jumps into it */
  '18-4': {
    teach: ['toss18', 'stove18'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, ST = [-7.4, 0, 7.4].map((x, n) => add(g, { kind: 'stove18', n, x: C + x, y: 0.7, k: 0, near: 0, state: 'cold', tap: 1 })), BR = add(g, { kind: 'bridge18', x: C + 13.5, y: 0.3, k: 0, state: 'stuck' }); let on = 0, lit = 0, done = 0, doneAt = 0, W = null, wave = 0, best = 0, inWave = 0, more = 0, throws = 1.2; quiet(g, S, { x: 28.5, y: 1.5, what: 'glove18', gift: { health: 0.12, points: 1 } });
      const L = [[['tosstong', 3]], [['tosstong', 2], ['hobmother', 1]], [['tosstong', 2], ['bedbrick', 2]]], cold = () => ST.filter(s => s.state === 'cold').sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x))[0];
      S.C.stove = e => { const s = cold(); if (!on || !s || abs(s.x - T.x) > 3 || T.y > 3.9) return false; lit++; inWave++; best = max(best, inWave); s.tap = 0; put(s, 'lit'); add(g, { kind: 'rivet18', x: s.x, y: s.y, fx: T.x, fy: T.y, dur: 0.4, state: 'flies' }); g._points(2); g.ev({ k: 'stove18', n: lit, x: s.x, y: s.y }); if (lit < 3) g.say(lit === 1 ? 'one stove' : 'two stoves lit'); return true; };
      const R = { goal: null, wake(q, i) { if (!i) { g.say('they throw to you'); return; } on = 1; W = waves(g, L, { every: 27 }); g.say('three cold stoves'); }, hold: () => on && done < 2,
        tap(o) { if (o.type !== 'go' || !on || done) return false; const s = ST.find(z => z.state === 'cold' && hyp(o.x - z.x, o.y - z.y - 0.4) < 1.4); if (!s) return false; T.focus = null; g._walk(s.x, 1.9, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'stove18', n: lit, max: 3 }; if (!on) return; if (done) { BR.k = min(1, BR.k + dt / 2.4); if (done === 1 && g.t - doneAt > 2.8) { done = 2; finish(g); } return; } if (g.cut) return; const w0 = W.left(); W.step(dt); if (W.left() < w0) { wave++; inWave = 0; }
          const c = cold(); for (const s of ST) s.near = s === c && abs(s.x - T.x) < 3 && T.y < 3.9 ? 1 : 0; if (c && c.near) { S.say('wait for the star'); throws -= dt; if (throws <= 0 && !living(g).some(e => e.star) && g.reds.length < 2) { const e = living(g).filter(z => z.kind === 'tosstong' && !z.enter && z.awake && free(z) && !z.guest18 && !z.caught18).sort((a, b) => hyp(a.x - T.x, a.y - T.y) - hyp(b.x - T.x, b.y - T.y))[0]; if (e && hyp(e.x - T.x, e.y - T.y) < 8) { throws = 3.2; g._warn(e, AT(e, 'Heads Up'), true); } } } else throws = max(throws, 0.8);
          /* no tongs left and a stove is still cold: two more come */
          if (lit < 3 && !W.left() && !living(g).some(e => e.kind === 'tosstong')) { more -= dt; if (more <= 0) { more = 3; const q = g.stage.groups[0]; g._enter('tosstong', 1, { hp: q.hp * 0.75, attack: q.attack * 0.85 }, 0); g._enter('tosstong', -1, { hp: q.hp * 0.75, attack: q.attack * 0.85 }, 0); wave++; inWave = 0; g.ev({ k: 'more', from: 'both' }); } }
          if (lit >= 3) { done = 1; doneAt = g.t; put(BR, 'moves'); over(g); stop(g); g.ev({ k: 'bridge18', x: BR.x, y: BR.y }); g.say('the bridge moves'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && best >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-5 Still Monday: Ida and the great clock. Whoever stands still beside a clock hears the whistle */
  '18-5': {
    teach: ['stamp18', 'ida18'],
    attach: g => forge(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 8, ID = add(g, { kind: 'ida18', x: 4.4, y: 4.8, face: 1, go: 0, state: 'waits' }), CL = add(g, { kind: 'clock18', x: HOME + 2.2, y: 0.3, k: 0, state: 'lies' }), A = ambush(g); let home = 0, doneAt = 0, stops = 0, second = 0; quiet(g, S, { x: 36.5, y: 1.5, what: 'ticket18', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'do not stand still' : 'a clock without hands'); },
        hold() { if (home || g.wave < g.waves) return home > 0 && home < 3; home = 1; open(g, HOME, 3.4); g.say('the great clock'); return true; },
        step(dt) {
          R.goal = home ? { kind: 'clock18', n: Math.floor(CL.k * 5 + 0.001), max: 5 } : { kind: 'stamp18', n: S.C.whistles, max: 0, one: 1 }; if (home === 3) return; A.step(dt); if (g.cut) return; const G = g.ground, F = g.phase === 'fight';
          let x, y; if (home === 2) { x = CL.x - 0.2; y = 1.3; }
          else if (F) { const K = living(g).filter(e => e.kind === 'clockstamp' && !e.enter), s = K.length ? sign(T.x - K[0].x) || -1 : -1; x = clamp(T.x + s * 3, G.x0 + 1.2, G.x1 - 1.2); y = clamp(T.y + 1.1, 1.2, 6.4); if (abs(x - T.x) < 1.6) x = clamp(T.x - s * 3, G.x0 + 1.2, G.x1 - 1.2); } else { x = T.x - 2.1; y = clamp(T.y + 0.9, 1.2, 6.2); }
          const dx = x - ID.x, dy = y - ID.y, d = hyp(dx, dy); ID.go = d > 0.4 ? 1 : 0; if (ID.go) { const v = min(d, (d > 4 ? 7.6 : 4.4) * dt); ID.x += dx / d * v; ID.y += dy / d * v; if (abs(dx) > 0.25) ID.face = dx > 0 ? 1 : -1; if (ID.state !== 'walks') put(ID, 'walks'); } else if (ID.state === 'walks') put(ID, 'waits');
          if (home === 1 && T.x > HOME - 2.6) { home = 2; g.nextAt = null; A.start(['clockstamp', 'bedbrick', 'tosstong', 'bedbrick'], { hp: 0.95, attack: 1.3 }); g.ev({ k: 'ida18', how: 'turns', n: 0, x: CL.x, y: 1.3 }); g.say('she turns the clock'); }
          if (home === 2 && !ID.go) {
            const e = living(g).find(z => !z.enter && z.awake && hyp(z.x - ID.x, z.y - ID.y) < 1.7); ID.face = 1; if (e) { if (ID.state === 'turns') { put(ID, 'ducks'); put(CL, 'lies'); stops++; g.ev({ k: 'ida18', how: 'stops', n: stops, x: ID.x, y: ID.y }); S.say('somebody is at ida'); } } else { if (ID.state !== 'turns') { put(ID, 'turns'); put(CL, 'turns'); } CL.k = min(1, CL.k + dt / 13); }
            if (CL.k > 0.45 && !second) { second = 1; const q = g.stage.groups[0]; for (const [id, s] of [['tosstong', 1], ['bedbrick', -1], ['bedbrick', 1]]) if (A.on()) g._enter(id, s, { hp: q.hp * 0.9, attack: q.attack }, 0); if (!A.on()) A.start(['tosstong', 'bedbrick', 'bedbrick'], { hp: 0.95, attack: 1.3 }); }
            if (CL.k >= 1) { home = 3; doneAt = g.t; put(CL, 'true'); put(ID, 'shouts'); over(g); stop(g); g.nextAt = null; g.ev({ k: 'ida18', how: 'friday', n: stops, x: CL.x, y: 1.3 }); g.say('it is friday'); }
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !S.C.whistles ? 1 : 0] }, s0 = R.step; R.step = dt => { s0(dt); if (home === 3 && g.t - doneAt > 2.8) { home = 4; finish(g); } }; return R;
    })
  },
  /* =================================================================== 18-6 All Must Sign: envelopes on the floor. Who carries one is hunted. At the counter you give it back, and the door opens */
  '18-6': {
    teach: ['pay18', 'counter18'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, CO = add(g, { kind: 'counter18', x: C + 9.8, y: 0.8, on: 0, tap: 0, state: 'shut' }), PA = []; let K = null, ph = 1, next = 5, fall = 3, act = null, run = null, open9 = 0, held = null, n = 0, paid = 0, eaten = 0, kept = 0; quiet(g, S, { x: 28, y: 1.5, what: 'button18', gift: { health: 0.15, points: 1 } });
      const lies = () => PA.filter(p => p.state === 'lies'), who = () => { let h = held && g.heroes[held.hero]; if (!h || h.down) h = lead(g); if (held) held.hero = h.i; return h; };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('name please'); return; } K = g.enemies.find(e => e.kind === 'back_pay'); g.say('all must sign'); },
        tap(o) { if (o.type !== 'go' || !held || hyp(o.x - CO.x, o.y - 1.2) > 1.8) return false; T.focus = null; g._walk(CO.x, 2.2, 'go'); return true; },
        walk(e, dt) { if (e !== K) return false; if (run || act) return true; if (held || !free(K) || K.star || K.wind) return false; const p = lies().filter(z => z.t > 2.6).sort((a, b) => hyp(a.x - K.x, a.y - K.y) - hyp(b.x - K.x, b.y - K.y))[0]; if (!p) return false; g._go(K, p.x, p.y, K.d.speed * 1.15 * (K.fx.slow > 0 ? 0.6 : 1), dt, 0.12, false); g._move(K, 'walk'); g._look(K, p.x); if (hyp(K.x - p.x, K.y - p.y) < 1) { put(p, 'eaten'); eaten++; K.hp = min(K.hpMax, K.hp + K.hpMax * 0.035); g.ev({ k: 'pay18', how: 'eaten', n: eaten, x: p.x, y: p.y }); S.say('it puts the money away'); } return true; },
        damage(h, e, n) { return e !== K ? n : n * (open9 > 0 ? 1.9 : K.stumble > 0 ? 1.35 : 0.84); },
        red(q, any) { if (q.e !== K || !q.a) return; if (q.a.name === 'That Is Not Yours') { const G = g.ground, c = Math.cos(q.dir), s = Math.sin(q.dir), k = 9.4; run = { x: clamp(K.x + c * k, G.x0 + 1.3, G.x1 - 1.3), y: clamp(K.y + s * k, 1, 6.6), any: !!any, t: 0 }; act = null; g._move(K, 'run'); K.mt = 0; } else if (q.a.name === 'Interest') { K.x = q.x; K.y = q.y; K.z = 0; act = null; letgo(K); K.pose = null; K.rest = 1; g.ev({ k: 'pay18', how: 'lands', n, x: K.x, y: K.y }); } },
        die(e) { if (e !== K) return; kept = held ? 1 : 0; put(CO, 'paid'); CO.tap = 0; for (const p of PA) if (p.state === 'lies' || p.state === 'falls') put(p, 'back'); g.ev({ k: 'pay18', how: 'signs', n: paid, x: CO.x, y: CO.y }); g.say('otta signs'); },
        step(dt) {
          R.goal = { kind: 'pay18', n: held ? 1 : 0, max: 1 }; for (const p of PA) { if (p.state === 'falls' && p.t > 0.6) put(p, 'lies'); if ((p.state === 'back' || p.state === 'eaten') && p.t > 0.8) p.gone = true; } for (let i = PA.length - 1; i >= 0; i--) if (PA[i].gone) PA.splice(i, 1);
          if (held) { const h = who(); held.x = h.x; held.y = h.y; } if (!K || K.dead || K.enter) return; if (g.cut) return; CO.tap = held ? 1 : 0; CO.on = held ? 1 : 0;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !run && !K.star) { ph = K.phase = 2; own(K, { speed: 2.9 }); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('it comes over the counter'); }
          fall -= dt; if (fall <= 0 && !(open9 > 0)) { if (PA.filter(p => p.state !== 'held').length < 2) { const s = g.rnd() < 0.5 ? 1 : -1, G = g.ground; n++; PA.push(add(g, { kind: 'pay18', n, x: clamp(K.x + s * (2.4 + 1.6 * g.rnd()), G.x0 + 1.2, G.x1 - 1.2), y: clamp(1.4 + 4.8 * g.rnd(), 1.2, 6.4), fx: K.x, fy: K.y, hero: -1, state: 'falls' })); g.ev({ k: 'pay18', how: 'falls', n, x: K.x, y: K.y }); } fall = ph > 1 ? 4.6 : 6.4; }
          if (!held) { const p = lies().find(z => hyp(z.x - T.x, z.y - T.y) < 1.2); if (p) { held = p; put(p, 'held'); p.hero = lead(g).i; next = min(next, 2.6); g._points(1); g.ev({ k: 'pay18', how: 'taken', n: p.n, x: p.x, y: p.y }); g.say(paid ? 'one more envelope' : 'we carry it now'); } }
          else if (abs(T.x - CO.x) < 2 && T.y < 3.3) { put(held, 'back'); held = null; paid++; run = act = null; K.z = 0; open9 = 4.4; dizzy(g, K, 4.4); letgo(K); K.pose = 'open'; g._move(K, 'open'); K.mt = 0; g._points(1); g.ev({ k: 'pay18', how: 'back', n: paid, x: CO.x, y: CO.y }); g.say(paid > 1 ? 'the door is open again' : 'the door is open'); }
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.pose = null; next = max(next, 2); } return; }
          if (run) { run.t += dt; g._warnT = max(g._warnT, 0.6); const dx = run.x - K.x, dy = run.y - K.y, d = hyp(dx, dy), v = 17 * dt; K.vx = K.vy = 0; K.face = dx >= 0 ? 1 : -1; g._move(K, 'run'); if (d > v && run.t < 1.4) { K.x += dx / d * v; K.y += dy / d * v; return; } const hit = run.any; run = null; letgo(K); if (hit) K.rest = 1; else { dizzy(g, K, 2.5); g.ev({ k: 'pay18', how: 'wall', n, x: K.x, y: K.y }); S.say('it runs into the wall'); } next = ph > 1 ? 3.4 : 4.4; return; }
          if (act) { act.t += dt; g._warnT = max(g._warnT, 0.6); if (act.what === 'jumps') K.z = min(4.6, act.t * 9); if (act.t > act.dur + 0.6) { act = null; letgo(K); K.z = 0; K.pose = null; } return; }
          if (K.star || K.wind || K.stumble > 0 || K.hop) return; next -= dt; if (next > 0) return; next = ph > 1 ? 4 : 5;
          if (held) { const h = who(), a = Math.atan2(h.y - K.y, h.x - K.x); act = { what: 'aims', t: 0, dur: 1.55 }; calm(g, K); red(g, K, AT(K, 'That Is Not Yours'), { shape: 'line', x: K.x, y: K.y, dir: a, len: 9.6, w: 1.6, dur: 1.55 }); hold(K); g._look(K, h.x); K.pose = null; g._move(K, 'windup_run'); K.mt = 0; S.say('it wants the envelope'); }
          else { act = { what: 'jumps', t: 0, dur: 1.9 }; calm(g, K); red(g, K, AT(K, 'Interest'), { shape: 'circle', x: T.x, y: T.y, r: 2.6, dur: 1.9 }); hold(K); K.pose = 'jump'; g._move(K, 'jump'); K.mt = 0; S.say('interest'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && kept ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-7 Sit Down: twelve bowls. Each bowl puts one more worker on a helmet, and each three bowls make one steam hammer quiet */
  '18-7': {
    teach: ['bowl18', 'press18'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PO = add(g, { kind: 'pot18', x: C, y: 3.5, k: 0, n: 0, state: 'steams' }), SI = [], PR = [-9.6, -4.4, 4.4, 9.6].map((x, n) => add(g, { kind: 'press18', n, x: C + x, y: 0.4, k: 0, state: 'works' })); for (let n = 0; n < 12; n++) { const a = PI * (n + 0.5) / 6; SI.push(add(g, { kind: 'sitter18', n, x: C + Math.cos(a) * 4.4, y: 3.7 + Math.sin(a) * 2.15, state: 'works' })); }
      let on = 0, done = 0, doneAt = 0, W = null, give = 2.5, full = 0, spills = 0, blow = 5, order = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11]; quiet(g, S, { x: 28.5, y: 1.5, what: 'helmet18', gift: { health: 0.12, points: 1 } });
      const L = [[['tosstong', 2], ['bedbrick', 1]], [['clockstamp', 1], ['bedbrick', 1]], [['hobmother', 1], ['bedbrick', 2]], [['tosstong', 1], ['bedbrick', 2]]];
      const R = { goal: null, wake(q, i) { if (!i) { g.say('who works sits down'); return; } on = 1; W = waves(g, L, { every: 16 }); g.say('there is soup'); }, hold: () => on && done < 2, damage(h, e, n) { e.angry18 = g.t + 6; return n; },
        walk(e, dt) { if (!on || done || e.kind !== 'bedbrick' && e.kind !== 'tosstong' || e.angry18 > g.t || !free(e) || e.guest18) return false; const q = SI.filter(z => z.state === 'sits').sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; if (!q) return false; const d = hyp(q.x - e.x, q.y - e.y); if (d > 0.95) { e.bump18 = 0; g._go(e, q.x, q.y, e.d.speed * 0.8 * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, q.x); return true; } e.vx = e.vy = 0; g._look(e, q.x); e.bump18 = (e.bump18 || 0) + dt; if (e.bump18 > 0.7) { e.bump18 = 0; e.angry18 = g.t + 8; put(q, 'spilled'); spills++; g._move(e, 'hit'); e.mt = 0; g.ev({ k: 'bowl18', how: 'spills', n: spills, x: q.x, y: q.y }); if (spills === 1) g.say('they spill a bowl'); else S.say('one more bowl'); } return true; },
        step(dt) {
          R.goal = { kind: 'bowl18', n: full, max: 12 }; if (!on) return; if (done) { if (done === 1 && g.t - doneAt > 3) { done = 2; finish(g); } return; } if (g.cut) return; W.step(dt);
          for (const q of SI) { if (q.state === 'sits' && q.t > 3.4) { put(q, 'full'); full++; PO.n = full; const p = PR[Math.floor((full - 1) / 3)]; p.k = ((full - 1) % 3 + 1) / 3; g.ev({ k: 'bowl18', how: 'sits', n: full, x: q.x, y: q.y }); if (full % 3 === 0) { put(p, 'quiet'); g._points(1); g.ev({ k: 'press18', n: full / 3, x: p.x, y: p.y }); if (full < 12) g.say(full === 3 ? 'one machine is quiet' : full === 6 ? 'two machines are quiet' : 'three machines are quiet'); } } else if (q.state === 'spilled' && q.t > 3) { put(q, 'works'); } }
          give -= dt; PO.k = clamp(1 - give / 4.3, 0, 1); if (give <= 0) { const n = order.find(i => SI[i].state === 'works'); if (n === undefined) give = 0.6; else { put(SI[n], 'sits'); give = 4.3; } }
          blow -= dt; const Q = PR.filter(p => p.state === 'works'), e = living(g).find(z => !z.enter && z.awake); if (blow <= 0 && Q.length && e && g.reds.length < 3) { blow = 3.4 + (4 - Q.length) * 1.3; const p = Q[Math.floor(g.rnd() * Q.length)]; p.hit = g.t + 1.6; red(g, e, HALL('A Steam Hammer', 0.85), { shape: 'circle', x: clamp(T.x + (g.rnd() - 0.5) * 2, g.ground.x0 + 1.5, g.ground.x1 - 1.5), y: clamp(T.y + (g.rnd() - 0.5) * 1.4, 1.2, 6.4), r: 1.75, dur: 1.6 }); }
          if (full >= 12) { done = 1; doneAt = g.t; put(PO, 'empty'); over(g); stop(g); g.reds.length = 0; g.ev({ k: 'bowl18', how: 'all', n: 12, x: C, y: 3.5 }); g.say('all twelve have eaten'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !spills ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-8 Down Tools: two belts, one to the left and one to the right. Whoever stands on a belt is carried. At its end is the snow */
  '18-8': {
    teach: ['belt18', 'hatch18'],
    attach: g => forge(g, S => {
      const T = g.team, BE = [], HA = []; g.stage.groups.forEach((q, i) => { const a = q.x - (q.w || 24) / 2, b = q.x + (q.w || 24) / 2; [[0.5, 2.85, -1], [4.75, 7.1, 1]].forEach(([y0, y1, dir], n) => { BE.push(add(g, { kind: 'belt18', flat: 1, n: i * 2 + n, x: q.x, y: (y0 + y1) / 2, x0: a, x1: b, y0, y1, dir, place: i, state: 'runs' })); HA.push(add(g, { kind: 'hatch18', n: i * 2 + n, x: dir < 0 ? a + 0.4 : b - 0.4, y: (y0 + y1) / 2, dir, state: 'shut' })); }); });
      let outs = 0, hobs = 0, rode = 0; quiet(g, S, { x: 32.5, y: 3.8, what: 'card18', gift: { health: 0.12, points: 1 } }); const on = (x, y) => BE.find(b => b.state === 'runs' && y > b.y0 && y < b.y1 && x > b.x0 - 0.5 && x < b.x1 + 0.5);
      const R = { goal: null, wake(q, i) { g.say(i ? 'two belts again' : 'nobody stands here now'); },
        clear(i) { for (const b of BE) if (b.place === i && b.state === 'runs') { put(b, 'stops'); if (b.dir < 0) g.ev({ k: 'belt18', how: 'stops', n: i, x: b.x, y: b.y }); } },
        step(dt) {
          R.goal = { kind: 'hatch18', n: min(2, hobs), max: 2 }; if (g.cut || g.phase !== 'fight') return; const G = g.ground;
          for (const e of living(g)) {
            if (e.enter || !e.awake || e.takes18 || e.guest18) continue; const b = on(e.x, e.y); if (!b) { e.edge18 = 0; continue; } const v = (e.kind === 'hobmother' ? 1.3 : 1.5) * b.dir * dt, to = b.dir < 0 ? max(b.x0, G.x0) + 0.95 : min(b.x1, G.x1) - 0.95; e.x = clamp(e.x + v, G.x0 + 0.5, G.x1 - 0.5); if ((e.x - to) * b.dir < 0) { e.edge18 = 0; continue; }
            e.edge18 = (e.edge18 || 0) + dt; if (e.edge18 < 0.35) continue; e.edge18 = -99; outs++; if (e.kind === 'hobmother') { hobs++; S.C.die(e); } const h = HA.find(z => z.n === b.n); put(h, 'out'); h.what = e.kind; calm(g, e); g._leave(e); g._points(1); g.ev({ k: 'belt18', how: 'out', n: outs, x: h.x, y: h.y }); if (e.kind === 'hobmother') g.say(hobs > 1 ? 'another one in the snow' : 'out into the snow'); else S.say('the belt takes it out');
          }
          const b = on(T.x, T.y); if (b && still(g, S)) { rode += dt; carry(g, S, 1.45 * b.dir * dt, 0); if (rode > 1.2) S.say('the belt carries you'); }
          for (const h of HA) if (h.state === 'out' && h.t > 2.2) put(h, 'shut');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && hobs > 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 18-9 Overtime: twelve anvils, a big door, and a whistle in its fist. Nobody gives the last blow */
  '18-9': {
    teach: ['anvil18', 'door18', 'glow18'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[0].x, Y = 3.7, AN = [-7.2, -1, 5.2].map((x, n) => add(g, { kind: 'anvils18', n, x: C + x, y: 0.7, k: 0, state: 'works' })), DO = add(g, { kind: 'bigdoor18', x: C - 12, y: 0.3, n: 0, k: 0, state: 'shut' }), PE = add(g, { kind: 'crowd18', x: C, y: 0.4, k: 0, state: 'works' }), SEQ = { 1: ['piece', 'hold', 'work'], 2: ['piece', 'chairs', 'hold', 'piece', 'work'], 3: ['left', 'chairs', 'piece', 'hold', 'whistle'] };
      let K = null, ph = 1, act = null, next = 4, turn = 0, silent = 0, open9 = 0, stuck = 0, HA = null, rang = 0, beat = 0, good = 0, last = 0, lastAt = 0, pulls = 0, ID = null, stay = null, tick = 0, lastW = ''; const GL = []; quiet(g, S, { x: 5.6, y: 1.5, what: 'lunch18', gift: { health: 0.15, points: 2 } });
      const near = () => AN.find(a => a.state === 'works' && abs(T.x - a.x) < 3), star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (dur && K.star) { K.star.dur = dur; if (K.wind) K.wind.dur = dur; } rang = 0; };
      const DO9 = {
        piece() { star('Next Piece', 'piece'); g._move(K, 'windup_hammer'); K.mt = 0; HA = add(g, { kind: 'hammer18', x: T.x, y: T.y, dur: K.star ? K.star.dur : 1.3, near: 0, state: 'hangs' }); S.say('the hammer'); },
        work() { star('Good Work, Everybody', 'work'); g._move(K, 'windup_laugh'); K.mt = 0; S.say('good work everybody'); },
        whistle() { star('Hold the Whistle', 'whistle'); g._move(K, 'windup_whistle'); K.mt = 0; S.say('it holds the whistle'); },
        left() { beat = 3; good = 0; DO9.beat(); g.say('left right left'); },
        beat() { beat--; star('Left, Right, Left', 'beat', beat === 2 ? 1.3 : 0.95); g._move(K, beat === 1 ? 'windup_right' : 'windup_hammer'); K.mt = 0; },
        hold() { act = { what: 'hold', t: 0, dur: 1.8, door: T.x < DO.x + 6.2 }; calm(g, K); red(g, K, AT(K, 'Hold This'), { shape: 'line', x: K.x - 1.2, y: T.y, dir: PI, len: K.x - 1.2 - (g.ground.x0 + 0.3), w: 1.6, dur: 1.8 }); hold(K); g._move(K, 'windup_tongs'); K.mt = 0; act.y = T.y; S.say(act.door ? 'now to the side' : 'hold this please'); },
        chairs() { act = { what: 'chairs', t: 0, dur: 2 }; calm(g, K); const P = [{ x: T.x, y: T.y }]; if (stay && hyp(stay.x - T.x, stay.y - T.y) > 3) P.push(stay); act.P = P; for (const p of P) red(g, K, AT(K, 'No Chairs'), { shape: 'circle', x: p.x, y: p.y, r: 2.2, dur: 2 }); hold(K); g._move(K, 'windup_fire'); K.mt = 0; S.say('no chairs'); }
      };
      const end9 = () => { last = 1; lastAt = g.t; act = null; calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; stuck = open9 = 0; K.stumble = 0; K.awake = false; K.pose = 'sinks'; g._move(K, 'sinks'); K.mt = 0; stop(g); if (HA) HA.gone = true; HA = null; for (const q of GL) q.gone = true; for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } g.ev({ k: 'last18', how: 'sinks', x: K.x, y: K.y }); g.say('what comes after the shift'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'overtime'); K.x = C + 10.2; K.y = Y; K.face = -1; g.say('welcome'); }, walk: e => e === K, hold: () => !!last && last < 4, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= stuck > 0 ? 1.95 : open9 > 0 ? 1.55 : 0.82 + 0.06 * silent; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        step(dt) {
          R.goal = { kind: 'anvil18', n: silent * 4, max: 12 }; if (!K || K.enter) return;
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const t = g.t - lastAt; if (last < 4) K.pose = last > 2 ? 'whistles' : 'sinks';
            if (last === 1 && t > 2.8) { last = 2; lastAt = g.t; ID = add(g, { kind: 'ida18', x: DO.x + 1.4, y: 2, face: 1, go: 1, state: 'walks' }); put(DO, 'pulled'); }
            else if (last === 2) { const x = clamp(K.x - 6.5, C - 6, C + 5), d = x - ID.x; if (d > 0.2) { ID.x += min(d, 8 * dt); ID.y += (3.2 - ID.y) * min(1, dt * 2); lastAt = g.t; } else { if (ID.state !== 'shouts') { put(ID, 'shouts'); g.ev({ k: 'last18', how: 'tomorrow', x: ID.x, y: ID.y }); g.say('see you tomorrow'); } if (t > 3.2) { last = 3; lastAt = g.t; put(PE, 'walks'); put(DO, 'open'); for (const a of AN) put(a, 'quiet'); K.pose = 'whistles'; g._move(K, 'whistles'); K.mt = 0; g.ev({ k: 'last18', how: 'whistle', x: K.x, y: K.y }); g.say('the whistle blows'); } } }
            else if (last === 3) { PE.k = min(1, PE.k + dt / 3.8); DO.k = min(1, DO.k + dt); if (t > 4.2) { last = 4; finish(g); } } return;
          }
          if (g.cut) return; tick -= dt;
          for (const q of GL) if (!q.gone) { q.left -= dt; if (q.left <= 0) q.gone = true; else if (tick <= 0) for (const h of up(g)) if (hyp(h.x - q.x, h.y - q.y) < q.r) { bruise(g, h, 0.028); h.fx.burn = max(h.fx.burn, 0.8); } } if (tick <= 0) { tick = 0.5; if (still(g, S)) { if (!stay || hyp(stay.x - T.x, stay.y - T.y) > 2) stay = { x: T.x, y: T.y }; } }
          for (let i = GL.length - 1; i >= 0; i--) if (GL[i].gone) GL.splice(i, 1); const a0 = near(); for (const a of AN) a.near = a === a0 ? 1 : 0;
          const s = K.hp / K.hpMax, p = s <= 0.3 ? 3 : s <= 0.65 ? 2 : 1; if (p > ph && !act && !K.star && stuck <= 0) { ph = K.phase = p; turn = 0; next = 1.4; g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'it does all the parts' : 'it is still monday'); }
          if (HA) { if (HA.state === 'hangs') { HA.x = T.x; HA.y = T.y; HA.near = a0 ? 1 : 0; } else if (HA.t > 1.2) { HA.gone = true; HA = null; } }
          if (stuck > 0) { stuck -= dt; DO.k = min(1, DO.k + dt * 2); if (stuck <= 0 || !(K.stumble > 0)) { stuck = 0; K.pose = null; next = max(next, 1.6); put(DO, 'shut'); DO.k = 0; } return; }
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.pose = null; next = max(next, ph > 2 ? 1.2 : 1.8); } if (!act) return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'hold' || act.what === 'chairs') { if (act.t < act.dur + 0.05) return; const w = act; act = null; letgo(K); next = ph > 2 ? 1.5 : 2.2; if (w.what === 'chairs') { for (const q of w.P) GL.push(add(g, { kind: 'glow18', flat: 1, x: q.x, y: q.y, r: 1.9, left: ph > 2 ? 8 : 6.5, state: 'glows' })); return; } if (w.door && !w.any) { pulls++; stuck = 5; dizzy(g, K, 5); K.pose = 'grabs'; g._move(K, 'grabs'); K.mt = 0; put(DO, 'pulled'); DO.n = pulls; g._points(2); g.ev({ k: 'hold18', how: 'door', n: pulls, x: DO.x, y: DO.y }); g.say(pulls > 1 ? 'the door again' : 'it looks at the evening'); } else { g.ev({ k: 'hold18', how: w.any ? 'grabs' : 'misses', n: pulls, x: K.x, y: w.y }); if (!w.any) { open9 = 1.5; dizzy(g, K, 1.5); K.pose = 'misses'; } } return; }
            /* the white stars */
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const w = act.what, ok = rang; rang = 0; act = null;
            if (w === 'piece') { if (HA) put(HA, ok ? 'rings' : 'falls'); if (ok) { g.ev({ k: 'anvil18', how: 'rings', n: silent, x: T.x, y: T.y }); if (a0) { put(a0, 'quiet'); silent++; g._points(1); g.ev({ k: 'anvil18', how: silent > 2 ? 'all' : 'quiet', n: silent * 4, x: a0.x, y: a0.y }); g.say(silent > 2 ? 'only its own hammer' : silent > 1 ? 'eight anvils are quiet' : 'four anvils are quiet'); } open9 = 2; dizzy(g, K, 2); K.pose = 'rests'; } }
            else if (w === 'beat') { good += ok; if (beat > 0) { K.stumble = 0; letgo(K); K.pose = null; DO9.beat(); return; } open9 = good > 2 ? 4.4 : 1.4; dizzy(g, K, open9); K.pose = 'breath'; S.say(good > 2 ? 'it is out of breath' : 'three beats'); }
            next = ph > 2 ? 1.5 : ph > 1 ? 1.9 : 2.4; return;
          }
          /* beside anvils that still work the hammer comes sooner */
          if (K.star || K.wind || K.stumble > 0) return; next -= dt * (a0 ? 1.5 : 1); if (next > 0) return; const Q = SEQ[ph], w = a0 && lastW !== 'piece' ? 'piece' : Q[turn % Q.length]; if (w === Q[turn % Q.length]) turn++; lastW = w; DO9[w]();
        },
        red(q, any) { if (q.e === K && q.a && q.a.name === 'Hold This' && act && act.what === 'hold') act.any = !!any; },
        end: won => [won ? 1 : 0, nobodyFell(g), won && silent >= 3 ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR18 = { forge, shop, HALL };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
