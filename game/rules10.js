/* Horizons: the small rules of the nine stages of chapter 10 "The Struck Name", the end of world 2. No drawing, no DOM. Loaded after rules9.js, takes the helpers HZR4 to HZR9 and adds '10-1' to '10-9' to HZRULES.
 * registry() puts the parts of the chapters 6 to 9 together (paper, moths, drawers and candles, and for the roofs also umbrellas, pipes and rain), because all of them live in this house.
 * Things (g.things) that are new: perpetua10 {n = steps from 0 to 10, state: walks|waits|listens|turns|plate|leaves|gone}, hidden10 {state: shut|open}, door10 {side,state: open|shut}, hobart10 {state: reads|calls|silent}, names10 {rx,ry,k}, strip10 {x,y,z,name,state: lifts|hovers|taken|swept|sinks},
 *   name10 {e,k,state: off|on}, word10 {text,e}, forms10 {n,at,state: hangs|torn}, box10 {n,k,want,state: stands|pulled|fallen}, stream10 {x0,y0,x1,y1,k,state: aims|runs|stopped}, quenby10, can10, wax10 {r,left}, slide10 {x0,x1,y,state: off|warn|runs}, chimney10, tiles10 {n,lane,x0,x1,y0,y1,good,k,state: lies|shakes|gone}, window10 {state},
 *   pipe10 {n,e,state: whole|cracks|sprays|empty}, spray10 {x,w,k,left}, chalk10, line10 {x0,y0,x1,y1,left,state: wet|dry}, desk10, hook10 {hero,k}, white10 {x,y,r}, fair10 {x,y,k}.
 * Events that are new: step10 {n,x,y}, listen10 {x,y}, heard10 {n,x,y}, plate10 {x,y}, call10 {n,x,y}, strip10 {how:'taken'|'swept'|'sinks',n,x,y}, trod10 {n,x,y}, borrow10 {how:'fails'|'takes'|'back'|'bored',n,x,y}, looks10 {x,y}, form10 {n,x,y}, all10 {x,y}, jet10 {how:'aims'|'runs'|'stopped',n,x,y}, box10 {how:'pushed'|'pulled'|'falls',n,x,y},
 *   wax10 {x,y}, slide10 {how:'warn'|'runs'|'ends',x,y}, stuck10 {n,x,y}, tile10 {how:'shakes'|'slides',n,x,y}, roof10 {n,x,y}, pipe10 {how:'hit'|'breaks'|'empty',n,x,y}, spray10 {n,x,y}, line10 {how:'wet'|'dry'|'crossed',n,x,y}, corner10 {x,y}, dips10 {x,y}, hook10 {how:'in'|'out'|'late',hero,n,x,y}, fair10 {how:'warn'|'done',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules9.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K8 = root.HZR8, K9 = root.HZR9;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet, comes } = K4, { office, near, still } = K6, { wood, waves, finish } = K7, { rain, floor } = K8, { archive } = K9;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), hurtless = (g, e) => e.hurtT <= 0 || e.move !== 'hurt';

/* the helpers of the chapters 4, 6, 7 and 9, with wet = 1 those of chapter 8 too, and the own hooks of the stage */
function registry(g, make, wet, force) {
  return stage(g, S => {
    const N = S.N = office(g, S), W = S.W = wood(g, S), D = S.D = archive(g, S), U = S.U = wet ? rain(g, S) : null, R = make(S), q = Object.assign({}, R), look0 = g._look;
    if (U) g._look = function (e, x) { if (e.guard) { e.face = e.guard; return; } look0.call(this, e, x); };
    R.step = dt => { N.step(dt); W.step(dt); D.step(dt); if (U) U.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { N.red(r); D.red(r); if (U) U.red(r); if (q.red) q.red(r, any); };
    R.die = e => { N.die(e); W.die(e); D.die(e); if (U) U.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { N.turned(e, a); W.turned(e, a); D.turned(e, a); if (U) U.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!e.roll7 || q.walk && q.walk(e, dt, gap) || D.walk(e, dt) || U && U.walk(e, dt) || W.walk(e, dt) || N.walk(e, dt);
    R.damage = (h, e, n, src, crit) => { n = W.damage(h, e, N.damage(h, e, n)); if (U) n = U.damage(h, e, n); n = D.damage(h, e, n, src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; };
    R.hurt = (h, e, n, how) => { N.hurt(h, e, how); W.hurt(h, e, how); if (U) U.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
/* while when() is true the heroes do not look at the enemy e by themselves. A tap on e changes that */
const unseen = (g, who, when) => { for (const f of ['_target', '_best', '_aimed']) { const old = g[f]; g[f] = function (...a) { const e = who(); if (!e || e.dead || !when() || this.team.focus === e.id) return old.apply(this, a); const w = e.awake; e.awake = false; const r = old.apply(this, a); e.awake = w; return r; }; } };
/* on which side of the line q is this point */
const side = (q, x, y) => (q.x1 - q.x0) * (y - q.y0) - (q.y1 - q.y0) * (x - q.x0);
const over = g => { for (const e of living(g)) { if (e.enter) g._leave(e); else dizzy(g, e, 4.5); } };
const WRONG = ['ANNA VOSS?', 'TOMAS REEL?', 'I. PELL?', 'ODD BERGAN?', 'MRS. LUND?', 'KASPAR?', 'NOBODY?', 'B. STAVE?'];
const RULES = {
  /* =================================================================== 10-1 Bread at Nine: she counts her steps. At ten she stops and listens, and then nobody walks */
  '10-1': {
    teach: ['steps10'],
    attach: g => registry(g, S => {
      const T = g.team, HOME = g.stage.len - 4, STEP = 1.3, V = 2.7, PE = add(g, { kind: 'perpetua10', x: 13, y: 2.5, n: 0, k: 0, face: 1, state: 'walks' }), HD = add(g, { kind: 'hidden10', x: HOME + 0.8, y: 0.6, state: 'shut' });
      g.stage.groups.forEach((q, i) => add(g, { kind: 'door10', x: q.x, y: 0.25, n: i, state: 'open' })); let heard = 0, more = 0, last = 0, home = 0; quiet(g, S, { x: 46, y: 6.2, what: 'crumbs10', gift: { health: 0.12, points: 1 } });
      const hears = how => { heard++; more = min(3, more + 1); put(PE, 'turns'); PE.face = -1; g._way.length = 0; T.approach = false; g.ev({ k: 'heard10', n: heard, x: PE.x, y: PE.y }); S.say(how); };
      const R = { goal: null,
        wake(q) { if (PE.state !== 'gone') put(PE, 'away'); const l = more; more = 0; for (let k = 0; k < l; k++) g._enter('nayblock', k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k * 0.9); if (l) S.say('somebody comes to look'); for (const d of g.things) if (d.kind === 'door10' && abs(d.x - q.x) < 2) put(d, 'shut'); },
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the hidden door'); } open(g, HOME, 2.6); return true; },
        step(dt) {
          R.goal = { kind: 'steps10', n: heard, max: 0 }; if (home) { if (home === 1 && HD.t > 0.8) { home = 2; finish(g); } return; } if (g.phase === 'fight') return;
          if (PE.state === 'away') { for (const d of g.things) if (d.kind === 'door10') put(d, 'open'); PE.x = min(HOME - 6, T.x + 8.5); PE.y = 2.5; PE.n = 0; PE.k = 0; PE.face = 1; put(PE, 'waits'); }
          if (last && PE.state === 'gone' && near(T, HOME, 2.6) < 1.7) { home = 1; put(HD, 'open'); g.nextAt = null; g.say('the hidden door'); return; }
          const gap = PE.x - T.x, st = PE.state;
          if (st === 'walks') {
            PE.face = 1; if (gap > 13.5) { put(PE, 'waits'); return; } if (gap < 3.2 && S.walk.go) { hears('too near'); return; }
            PE.k += V * dt / STEP; PE.x += V * dt; if (PE.k >= 1) { PE.k -= 1; PE.n++; g.ev({ k: 'step10', n: PE.n, x: PE.x, y: PE.y }); if (PE.n === 8) S.say('eight nine ten'); if (PE.n >= 10) { put(PE, 'listens'); g.ev({ k: 'listen10', x: PE.x, y: PE.y }); return; } }
            if (PE.x >= HOME - 1.4 && g.wave >= g.waves) { PE.x = HOME - 1.4; put(PE, 'plate'); g.ev({ k: 'plate10', x: PE.x, y: PE.y }); S.say('she puts it down'); }
          } else if (st === 'waits') { PE.face = 1; if (gap < 9.5 && PE.t > 0.6) put(PE, 'walks'); }
          else if (st === 'listens') { if (PE.t > 0.6 && PE.t < 2.4 && S.walk.v > 0.7) hears('she hears a step'); else if (PE.t > 2.5) { PE.n = 0; put(PE, 'walks'); g.ev({ k: 'calm10', x: PE.x, y: PE.y }); S.say('she walks on'); } }
          else if (st === 'turns') { if (PE.t > 2.3) { PE.n = 0; PE.face = 1; put(PE, 'walks'); } }
          else if (st === 'plate') { if (gap < 3 && S.walk.go && PE.t > 0.4) { hears('too near'); PE.back = 1; } else if (PE.t > 3) { put(PE, 'leaves'); PE.y = 2.2; } }
          else if (st === 'leaves') { PE.y = max(0.2, PE.y - dt * 1.3); PE.x += dt * 1.2; if (PE.t > 1.5) { put(PE, 'gone'); S.say('the plate is alone'); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), heard ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 10-2 Names on the Floor: walk on the paths between the names. When somebody steps on them, Hobart is silent */
  '10-2': {
    teach: ['names10'],
    attach: g => registry(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NEED = 7, L9 = [], HO = add(g, { kind: 'hobart10', x: C - 12.3, y: 1.0, state: 'reads', n: 0 });
      const PA = [[-9.2, 2.1, 2.1, 1.05], [-8.6, 5.9, 2.3, 1.0], [-3.6, 4.2, 1.9, 1.15], [0.6, 1.6, 2.2, 0.95], [0.8, 6.3, 2.3, 0.85], [5.0, 4.1, 1.9, 1.15], [9.8, 1.9, 2.0, 1.0], [10.0, 5.9, 2.0, 1.0]].map((p, n) => add(g, { kind: 'names10', flat: 1, x: C + p[0], y: p[1], rx: p[2], ry: p[3], n, k: 0, state: 'lies' }));
      const AT9 = [[-6.4, 1.9, 0], [-5.6, 6.2, 1], [-2.4, 2.4, 2], [3.4, 1.9, 3], [-2.1, 6.1, 4], [3.5, 5.9, 4], [7.3, 2.6, 5], [7.4, 5.4, 7], [1.0, 3.9, 2], [-6.4, 4.1, 2]]; let got = 0, trod = 0, swept = 0, silent = 0, next = 2, n = 0, ask = null, done = 0, on = null, lastAt = -1;
      quiet(g, S, { x: 6, what: 'blanket10', gift: { points: 2 } }); const M = waves(g, [[['slidejaw', 1], ['wordmoth', 1]], [['wellspit', 1], ['slidejaw', 1]], [['slidejaw', 1], ['dripseal', 1]], [['wordmoth', 1], ['slidejaw', 1]], [['wellspit', 1], ['dripseal', 1]]], { every: 19 });
      const up = () => L9.filter(q => q.state === 'hovers' || q.state === 'lifts');
      const call = () => { let i = 0, k = 0; do i = Math.floor(g.rnd() * AT9.length); while (k++ < 12 && (i === lastAt || L9.some(q => hyp(q.x - C - AT9[i][0], q.y - AT9[i][1]) < 3) || near(T, C + AT9[i][0], AT9[i][1]) < 3)); lastAt = i; const p = AT9[i]; L9.push(add(g, { kind: 'strip10', x: C + p[0], y: p[1], z: 0, n: n++, k: 0, state: 'lifts', tap: 0 })); put(HO, 'calls'); HO.n = n % 12; g.ev({ k: 'call10', n: HO.n, x: C + p[0], y: p[1] }); S.say('he calls a name'); };
      const take = q => { put(q, 'taken'); q.tap = 0; if (ask === q) ask = null; got++; g._points(1); g.ev({ k: 'strip10', how: 'taken', n: got, x: q.x, y: q.y }); g.say('name ' + got); };
      const R = { goal: null, wake() { g.say('stay on the paths'); },
        tap(o) { if (o.type !== 'go') return false; const q = up().filter(z => abs(o.x - z.x) < 1.2 && abs(o.y - z.y) < 1.1).sort((a, b) => hyp(a.x - o.x, a.y - o.y) - hyp(b.x - o.x, b.y - o.y))[0]; ask = q || null; if (!q) return false; T.focus = null; g._walk(q.x, q.y, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); return true; },
        walk(e, dt) { if (e.kind !== 'slidejaw' || e.enter || e.wind || e.star || !(g.phase === 'fight')) return false; let q = e.sweep && L9.find(z => z.n === e.sweep - 1 && z.state === 'hovers'); if (!q) { e.sweep = 0; q = L9.filter(z => z.state === 'hovers' && z.t > 2.6 && z !== ask && !living(g).some(o => o.sweep === z.n + 1)).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; if (!q) return false; e.sweep = q.n + 1; } e.small = max(e.small, 0.6); const d = S.W.goTo(e, q.x, clamp(q.y + 0.2, 0.6, 7), 2.9, dt); if (d < 0.35) { q.k += dt / 1.5; if (e.openT === undefined || e.openT < 0.4) e.openT = 0.6; if (q.k >= 1) { put(q, 'swept'); q.tap = 0; e.sweep = 0; swept++; g.ev({ k: 'strip10', how: 'swept', n: swept, x: q.x, y: q.y }); S.say('a drawer sweeps it up'); } } return true; },
        step(dt) {
          R.goal = { kind: 'names10', n: got, max: NEED }; if (HO.state === 'calls' && HO.t > 1.2) put(HO, 'reads'); if (g.phase !== 'fight') return; for (const p of PA) p.k = max(0, p.k - dt);
          for (let i = L9.length - 1; i >= 0; i--) { const q = L9[i]; if (q.state === 'lifts') { q.z = min(1, q.z + dt * 1.6); if (q.z >= 1) { put(q, 'hovers'); q.tap = 1; } } else if (q.state !== 'hovers') { if (q.t > 0.9) { q.gone = true; L9.splice(i, 1); } } else if (near(T, q.x, q.y) < (q === ask ? 1.2 : 0.85) && !done) take(q); }
          if (ask && ask.state !== 'hovers' && ask.state !== 'lifts') ask = null; if (done) { if (done === 1 && g.t - doneAt > 0.9) { done = 2; finish(g); } return; }
          M.step(dt); const p = S.walk.go && T.mode !== 'focus' && !g.reds.length ? PA.find(q => q.rx > 0.7 && hyp((T.x - q.x) / q.rx, (T.y - q.y) / q.ry) < 0.9) : null;
          if (p && on !== p) { trod++; silent = 4.5; p.k = 1; p.rx *= 0.74; p.ry *= 0.74; put(HO, 'silent'); ask = null; for (const q of up()) { put(q, 'sinks'); q.tap = 0; } g.ev({ k: 'trod10', n: trod, x: T.x, y: T.y }); S.say('not on the names'); } on = p || null;
          if (silent > 0) { silent -= dt; if (silent <= 0) { put(HO, 'reads'); next = min(next, 0.8); S.say('he reads on'); } return; } next -= dt; if (next <= 0 && up().length < 2) { next = 3.4; call(); }
          if (got >= NEED) { done = 1; doneAt = g.t; g._second = null; g.say('seven names'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && trod <= 2 ? 1 : 0] }; let doneAt = 0; return R;
    })
  },
  /* =================================================================== 10-3 No Such Person: it takes the name of the leader. The heroes believe it. A tap on it, and they look again */
  '10-3': {
    teach: ['borrow10'],
    attach: g => registry(g, S => {
      const T = g.team, NA = add(g, { kind: 'name10', x: 0, y: 0, z: 0, k: 0, e: 0, state: 'off' }); let K = null, base = null, ph = 1, next = 9, named = 0, hits = 0, late = 0, back = 0, ok = 0, was = null, hitAt = -9, said = 0; quiet(g, S, { x: 28, what: 'mirror10', gift: { health: 0.15 } });
      const says = t => { for (const q of g.things) if (q.kind === 'word10') q.gone = true; add(g, { kind: 'word10', x: K.x, y: K.y, text: t, e: K.id, state: 'floats' }); };
      const returns = how => { const t = named; named = 0; g.nameless = null; put(NA, 'off'); calm(g, K); if (how === 'back') { back++; if (t > 5) late++; g._points(2); dizzy(g, K, 3.6); } else { late++; K.rest = 1; } next = ph > 1 ? 10 : 13; g.ev({ k: 'borrow10', how, n: back, x: K.x, y: K.y }); g.say(how === 'back' ? 'the name comes back' : 'it does not fit'); };
      const takes = () => { named = 0.01; hits = 0; const h = g.heroes.find(o => o.d.id === g.lead && !o.down) || g.heroes.find(o => !o.down); g.nameless = h.i; NA.k = h.i; put(NA, 'on'); T.focus = null; T.approach = false; for (const o of g.heroes) { o.target = null; o.retarget = 0; } g.ev({ k: 'borrow10', how: 'takes', hero: h.i, n: 1, x: K.x, y: K.y }); g.say('it has your name'); K.rest = 0.8; };
      unseen(g, () => K, () => named > 0);
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'no_such_person'); base = comes(g, K, () => ph > 1 ? 3.6 : 3, 4); NA.e = K.id; g.say('is it me'); },
        turned(e, a) { if (e === K && a.name === 'Borrow') ok = 1; },
        damage(h, e, n) { if (e !== K || !(named > 0)) return n; if (g.t - hitAt > 0.18) { hitAt = g.t; hits++; if (hits >= 3) { returns('back'); return n; } } return n * 0.7; },
        die(e) { if (e === K) { named = 0; g.nameless = null; put(NA, 'off'); } },
        step(dt) {
          for (const q of g.things) if (q.kind === 'word10') { if (K && q.e === K.id) { q.x = K.x; q.y = K.y; } if (q.t > 2) q.gone = true; }
          if (!K) return; if (K.dead) { R.goal = null; return; } NA.x = K.x; NA.y = K.y; g._warnT = max(g._warnT, named > 0 ? 0.5 : 0);
          R.goal = named > 0 ? { kind: 'name10', n: max(0, Math.ceil(5 - named)), max: named > 5 ? -1 : 9 } : { kind: 'late10', n: late, max: 0 };
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !K.star && !(named > 0)) { ph = K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('it knows your name'); calm(g, K); K.stumble = 0; if (g._up() > 1) { takes(); return; } }
          if (was && !K.star) { was = null; if (ok) { ok = 0; K.stumble = 0; dizzy(g, K, 5); g.ev({ k: 'borrow10', how: 'fails', n: 0, x: K.x, y: K.y }); g.say('empty hands'); next = ph > 1 ? 10 : 12; } else if (g._up() > 1) takes(); else next = 6; return; }
          if (named > 0) { named += dt; if (named > 5) S.say('the heroes believe it'); if (named > 13) returns('bored'); else base(dt); return; }
          if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0 || g.cut) return; next -= dt; said -= dt; if (said <= 0) { said = 6.5; says(WRONG[Math.floor(g.rnd() * WRONG.length)]); }
          if (next <= 0 && free(K) && !g.reds.some(q => q.e === K) && hyp(T.x - K.x, T.y - K.y) < 7) { ok = 0; calm(g, K); g._warn(K, AT(K, 'Borrow'), true); if (K.star) K.star.dur = K.wind.dur = 1.6; was = 'Borrow'; g.ev({ k: 'looks10', x: K.x, y: K.y }); S.say('it reaches for you'); return; }
          base(dt);
        },
        end: won => { g.nameless = null; return [won ? 1 : 0, nobodyFell(g), won && !late ? 1 : 0]; } }; return R;
    })
  },
  /* =================================================================== 10-4 The Attic of Forms: paper hangs from every beam. Behind it the heroes hit badly. Each skill that hits tears one bundle down */
  '10-4': {
    teach: ['forms10'],
    attach: g => registry(g, S => {
      const T = g.team, FO = []; let torn = 0, tearAt = -9; quiet(g, S, { x: 32, what: 'dove10', gift: { points: 2 } });
      g.stage.groups.forEach((q, i) => [-4.6, 0.2, 5].forEach((d, k) => FO.push(add(g, { kind: 'forms10', x: q.x + d, y: 3.6 + (k % 2 ? 1.4 : -0.6), sy: 7.4, n: FO.length, at: i + 1, state: 'hangs', k: 0 }))));
      const here = () => FO.filter(q => q.at === g.wave && q.state === 'hangs'), behind = e => here().some(q => abs(e.x - q.x) < 2.1);
      const tear = (x, how) => { const q = here().sort((a, b) => abs(a.x - x) - abs(b.x - x))[0]; if (!q || abs(q.x - x) > 6.5) return; tearAt = g.t; put(q, 'torn'); torn++; g.ev({ k: 'form10', n: torn, x: q.x, y: q.y }); S.say(how); if (!here().length) { g.ev({ k: 'all10', x: q.x, y: q.y }); g._points(2); for (const e of living(g)) if (!e.enter && !e.boss) dizzy(g, e, 1.8); g.say('the room is open'); } };
      const R = { goal: null, wake(q, i) { if (!i) g.say('forms everywhere'); },
        damage(h, e, n, src) { if (g.phase !== 'fight') return n; if (src && src !== 'normal') { if (g.t - tearAt > 0.55) tear(e.x, 'a skill tears it'); return n; } if (!behind(e)) return n; S.say('they hit paper'); return n * 0.6; },
        step() { R.goal = { kind: 'forms10', n: torn, max: FO.length }; },
        end: won => [won ? 1 : 0, nobodyFell(g), torn >= FO.length ? 1 : 0] }; void T; return R;
    })
  },
  /* =================================================================== 10-5 The Registrar's Beans: jets push the boxes to the edge. The front of the team stops a jet. Two hands pull a box back, and then nobody fights */
  '10-5': {
    teach: ['beans10', 'pull10'],
    attach: g => registry(g, S => {
      const T = g.team, C = g.stage.groups[0].x, TIME = 60, Y0 = 2.4, Y1 = 6.9, BO = [-8.4, -2.8, 2.8, 8.4].map((d, n) => add(g, { kind: 'box10', x: C + d, y: Y0, n, k: 0, want: 0, p: 0, state: 'stands', tap: 1 })), QU = add(g, { kind: 'quenby10', x: C - 11.4, y: 0.9, to: 0, face: 1, state: 'waters' }), JE = []; add(g, { kind: 'bench10', x: C + 12, y: 0.7, state: 'stands' });
      const M = waves(g, [[['downspout', 1], ['ferrule', 1], ['wordmoth', 1]], [['downspout', 2]], [['ferrule', 1], ['downspout', 1], ['wordmoth', 1]]], { every: 17 }); let time = TIME, on = 0, done = 0, lost = 0, ask = null, pulls = 0, stops = 0, doneAt = 0, out = 0; S.wet = 0.55; quiet(g, S, { x: 6, what: 'pot10', gift: { points: 2 } });
      const stand = () => BO.filter(q => q.state !== 'fallen'), covers = (q, x) => near(T, q.x, q.y + 0.5) < 2.4 && Math.cos(T.dir) * (x > q.x ? 1 : -1) > 0.2 && g._up() > 0, pulling = () => BO.some(q => q.state === 'pulled');
      { const t0 = g._target; g._target = function (h) { return pulling() ? null : t0.call(this, h); }; }
      const push = (q, n) => { q.want = min(1, q.want + n); g.ev({ k: 'box10', how: 'pushed', n: q.n, x: q.x, y: q.y }); if (q.want > 0.6) S.say('a box is near the edge'); };
      const R = { goal: null, wake() { on = 1; g.say('four boxes'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = stand().filter(q => abs(o.x - q.x) < 1.5 && abs(o.y - q.y) < 1.2).sort((a, b) => abs(a.x - o.x) - abs(b.x - o.x))[0] || null; if (!ask) return false; T.focus = null; g._walk(ask.x, min(7, ask.y + 0.9), 'go'); return true; },
        hold() { if (done || out) return false; if (M.left()) M.send(); else g._enter('downspout', T.x > C ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        red(q) { if (q.a && q.a.name === 'Overflow') for (const b of stand()) if (hyp(b.x - q.x, b.y - q.y) < q.r + 0.6) push(b, 0.22); },
        step(dt) {
          R.goal = { kind: 'beans10', n: max(0, Math.ceil(time)), max: 99 }; if (out) { if (out === 1 && g.t - doneAt > 1.1) { out = 2; g._end(false); } return; } if (done) { if (done === 1 && g.t - doneAt > 1) { done = 2; finish(g); } return; }
          { const q = BO[QU.to % 4], x = q.x - 1.3; if (abs(QU.x - x) > 0.1) { QU.face = x > QU.x ? 1 : -1; QU.x += clamp(x - QU.x, -1.3 * dt, 1.3 * dt); put(QU, 'walks'); } else { put(QU, 'waters'); QU.face = 1; if (QU.t > 5) { QU.t = 0; QU.to++; } } } if (!on || g.phase !== 'fight') return; time -= dt; M.step(dt); if (time < 30) S.say('half a minute');
          for (const q of BO) { if (q.state === 'fallen') continue; q.k += (q.want - q.k) * min(1, dt * 4.5); q.y = Y0 + (Y1 - Y0) * q.k; if (q.want >= 1 && q.k > 0.94) { put(q, 'fallen'); q.tap = 0; lost++; if (ask === q) ask = null; g.ev({ k: 'box10', how: 'falls', n: lost, x: q.x, y: q.y }); g.say('box ' + lost); if (lost >= 4) { out = 1; doneAt = g.t; g.say('no beans'); return; } } }
          /* pull it back */
          const at = stand().find(q => q.want > 0.05 && near(T, q.x, min(7, q.y + 0.9)) < 1.35 && (q === ask || q.state === 'pulled') && still(g, S)); for (const q of BO) if (q.state === 'pulled' && q !== at) { put(q, 'stands'); q.p = 0; }
          if (at) { if (at.state !== 'pulled') { put(at, 'pulled'); for (const h of g.heroes) { h.target = null; h.retarget = 0; } S.say('nobody fights now'); } at.p += dt / 1.5; at.want = max(0, at.want - dt * 0.6); if (at.p >= 1) { at.p = 0; at.want = 0; put(at, 'stands'); ask = null; pulls++; g._points(1); g.ev({ k: 'box10', how: 'pulled', n: pulls, x: at.x, y: at.y }); S.say('it is back'); } }
          /* the jets */
          for (const e of living(g)) { if (e.kind !== 'downspout' || e.enter) continue; if (e.jet10 === undefined) e.jet10 = 2.5 + g.rnd() * 2; e.jet10 -= dt; if (e.jet10 > 0 || !free(e) || e.star || JE.length > 1) continue; const q = stand().filter(z => !JE.some(j => j.q === z) && abs(z.x - e.x) > 1.6).sort((a, b) => abs(a.x - e.x) - abs(b.x - e.x))[0]; if (!q) { e.jet10 = 1; continue; } e.jet10 = 8.5; calm(g, e); hold(e); g._look(e, q.x); g._move(e, 'windup'); e.mt = 0; const j = add(g, { kind: 'stream10', flat: 1, x: q.x, y: q.y, x0: e.x, y0: e.y, x1: q.x, y1: q.y, k: 0, state: 'aims' }); j.q = q; j.e = e; JE.push(j); g.ev({ k: 'jet10', how: 'aims', n: q.n, x: e.x, y: e.y }); S.say('it aims at the beans'); }
          for (let i = JE.length - 1; i >= 0; i--) { const j = JE[i], e = j.e, q = j.q; j.x1 = q.x; j.y1 = q.y; if (!e.dead) { j.x0 = e.x; j.y0 = e.y; } if (j.state === 'aims') { if (e.dead || e.stumble > 0 || e.fx.stun > 0 || q.state === 'fallen') { j.gone = true; JE.splice(i, 1); if (!e.dead) letgo(e); continue; } j.k = min(1, j.t / 1.7); if (j.t < 1.7) continue; g._move(e, 'hit'); e.mt = 0; letgo(e); e.rest = max(e.rest, 0.8); if (covers(q, e.x)) { put(j, 'stopped'); stops++; g._points(1); g.ev({ k: 'jet10', how: 'stopped', n: stops, x: T.x, y: T.y }); S.say('the front stops the jet'); } else { put(j, 'runs'); push(q, 0.36); g.ev({ k: 'jet10', how: 'runs', n: q.n, x: q.x, y: q.y }); } } else if (j.t > 0.7) { j.gone = true; JE.splice(i, 1); } }
          const worst = stand().slice().sort((a, b) => b.want - a.want)[0]; g.nextAt = worst && worst.want > 0.6 && worst !== ask ? { x: worst.x, y: min(7, worst.y + 0.9), exact: true } : null;
          if (time <= 0) { done = 1; doneAt = g.t; g._second = null; g.nextAt = null; g.say('the beans stand'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !lost ? 1 : 0] }; return R;
    }, 1)
  },
  /* =================================================================== 10-6 The Wrong Kind of Seal: it stamps hot wax on the roof. Later it slides on its belly, and in its own wax it gets stuck */
  '10-6': {
    teach: ['wax10', 'slide10'],
    attach: g => registry(g, S => {
      const T = g.team, SL = add(g, { kind: 'slide10', flat: 1, x: 0, y: 0, x0: 0, x1: 0, state: 'off' }), PO = []; let K = null, base = null, ph = 1, next = 10, sl = null, stuck = 0, held = 0, runs = 0; S.wet = 0.3; quiet(g, S, { x: 28, what: 'cap10', gift: { health: 0.15 } }); [-6.5, 6.5].forEach((d, n) => add(g, { kind: 'chimney10', x: g.stage.groups[1].x + d, y: 0.3, n, state: 'stands' }));
      const hot = (x, y) => PO.find(q => q.left > 0 && abs(q.x - x) < q.r * 0.8 && abs(q.y - y) < q.r * 0.75), wax = (x, y) => { const G = g.ground, q = add(g, { kind: 'wax10', flat: 1, x: clamp(x, G.x0 + 1.4, G.x1 - 1.4), y: clamp(y, 1, 6.6), r: 1.9, left: 11, state: 'hot' }); PO.push(q); if (PO.length > 3) PO[0].left = 0; g.ev({ k: 'wax10', x: q.x, y: q.y }); S.say('hot wax'); };
      const warn = () => { const G = g.ground, s = T.x > K.x ? 1 : -1, a = AT(K, 'Belly Slide'), far = s > 0 ? G.x1 - 1.6 : G.x0 + 1.6; calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; const y = clamp(T.y, 1.3, 6.2); sl = { s, y0: K.y, y, x1: far, v: 0, had: {}, t: 0 }; hold(K); red(g, K, a, { shape: 'line', x: K.x, y, dir: s > 0 ? 0 : PI, len: abs(far - K.x) + 0.8, w: 2.5, dur: ph > 1 ? 1.5 : 1.8 }); put(SL, 'warn'); SL.x0 = K.x; SL.x1 = far; SL.y = y; g.ev({ k: 'slide10', how: 'warn', x: K.x, y }); S.say('it lies down'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'great_seal'); base = comes(g, K, () => ph > 1 ? 2.1 : 1.7, 2.9); g.say('the wrong seal'); },
        red(q) { if (!K || q.e !== K || !q.a) return; if (q.a.name === 'Stamp') wax(q.x, q.y); else if (q.a.name === 'Belly Slide' && sl) { sl.go = 1; put(SL, 'runs'); runs++; g.ev({ k: 'slide10', how: 'runs', x: K.x, y: K.y }); } },
        damage: (h, e, n) => e === K && held > 0 ? n * 1.6 : n,
        step(dt) {
          for (let i = PO.length - 1; i >= 0; i--) { const q = PO[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; PO.splice(i, 1); continue; } if (q.left < 2.5) put(q, 'cools'); for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, (h.y - q.y) * 1.2) < q.r * 0.85) { h.fx.slow = max(h.fx.slow, 0.15); if (!(h.wax10 > g.t)) { h.wax10 = g.t + 0.9; bruise(g, h, 0.03); } } }
          if (!K) return; R.goal = { kind: 'stuck10', n: min(2, stuck), max: 2 }; if (K.dead) { put(SL, 'off'); return; }
          if (ph < 2 && K.hp <= K.hpMax * 0.55 && !sl && !(held > 0) && !K.star) { ph = K.phase = 2; S.wet = 1; next = min(next, 1.5); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('rain on the roof'); }
          if (held > 0) { held -= dt; K.held10 = max(0, held); g._warnT = max(g._warnT, 0.9); if (hurtless(g, K)) g._move(K, 'stuck'); if (held <= 0) { held = 0; letgo(K); K.rest = 0.8; g._move(K, 'idle'); } return; }
          if (sl) {
            g._warnT = max(g._warnT, 0.6); sl.t += dt; if (!sl.go) { K.y += (sl.y - K.y) * min(1, dt * 3); if (sl.t > 4) { sl = null; put(SL, 'off'); letgo(K); } return; }
            sl.v = min(15, sl.v + dt * 26); K.x += sl.s * sl.v * dt; K.y += (sl.y - K.y) * min(1, dt * 9); g._move(K, 'slide');
            for (const h of g.heroes) if (!h.down && !sl.had[h.i] && abs(h.x - K.x) < 1.5 && abs(h.y - K.y) < 1.45) { sl.had[h.i] = 1; g._hurtHero(h, K, 1.25, 'byRed'); if (!h.down) { h.hurtT = 0.5; g._move(h, 'hurt'); h.mt = 0; } }
            for (const e of living(g)) if (e !== K && !e.enter && !sl.had['e' + e.id] && abs(e.x - K.x) < 1.6 && abs(e.y - K.y) < 1.4) { sl.had['e' + e.id] = 1; knock(g, e, e.hpMax * 0.35); if (!e.dead) dizzy(g, e, 2); }
            const p = hot(K.x, K.y); if (p && sl.t > 0.2) { stuck++; K.x = p.x; sl = null; put(SL, 'off'); letgo(K); held = 4.4; calm(g, K); hold(K); g._move(K, 'stuck'); K.mt = 0; next = ph > 1 ? 6 : 10; p.left = min(p.left, 5); g._points(1); g.ev({ k: 'stuck10', n: stuck, x: K.x, y: K.y }); g.say(stuck > 1 ? 'stuck again' : 'it is stuck'); return; }
            if ((sl.x1 - K.x) * sl.s < 0.3) { K.x = sl.x1; const twice = ph > 1 && !sl.back; sl = null; put(SL, 'off'); letgo(K); g._move(K, 'idle'); K.rest = 0.9; next = twice && g.rnd() < 0.5 ? 1 : ph > 1 ? 6.5 : 11; g.ev({ k: 'slide10', how: 'ends', x: K.x, y: K.y }); } return;
          }
          if (K.stumble > 0 || K.fx.stun > 0 || K.wind || K.star || g.cut) return; next -= dt; if (next <= 0 && free(K) && !g.reds.some(q => q.e === K) && abs(T.x - K.x) > 1.2) { warn(); return; } base(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), stuck >= 2 ? 1 : 0] }; return R;
    }, 1)
  },
  /* =================================================================== 10-7 The North Roof: nine roofs with three rows of tiles. One row is good, and it is a little darker. The others slide */
  '10-7': {
    teach: ['tiles10'],
    attach: g => registry(g, S => {
      const T = g.team, HOME = g.stage.len - 4.5, GR = g.stage.groups, LANE = [[0, 2.7], [2.7, 5.1], [5.1, 7.6]], WI = add(g, { kind: 'window10', x: HOME + 0.8, y: 0.5, state: 'dark' }), RO = [], SAFE = []; let slid = 0, seen = 0, cur = -1, last = 0, home = 0, safe = { x: 5, y: 3.8 }, prev = -1; S.wet = 0.75;
      const ROOFS = [[9, 7], [18.4, 7], [27.8, 7], [54.5, 7], [63.9, 7], [73.3, 7], [100, 7], [109.4, 7], [118.8, 7]];
      ROOFS.forEach(([x, w], n) => { let good; do good = Math.floor(g.rnd() * 3); while (good === prev && g.rnd() < 0.75); prev = good; const L = LANE.map((l, k) => add(g, { kind: 'tiles10', flat: 1, x: x + w / 2, y: (l[0] + l[1]) / 2, n, lane: k, x0: x, x1: x + w, y0: l[0], y1: l[1], good: k === good ? 1 : 0, k: 0, state: 'lies' })); RO.push({ n, x0: x, x1: x + w, L, good }); add(g, { kind: 'chimney10', x: x - 1.2, y: 0.25, n, state: 'stands' }); });
      quiet(g, S, { x: 38 + 11, y: 1.2, what: 'cat10', gift: { health: 0.12, points: 1 } });
      const at = () => RO.find(q => T.x > q.x0 && T.x < q.x1), drop = (q, l) => {
        put(l, 'gone'); slid++; g.ev({ k: 'tile10', how: 'slides', n: slid, x: T.x, y: T.y }); S.say(slid === 1 ? 'the tiles slide' : 'another row slides'); g._way.length = 0; T.approach = false; const x = q.x0 - 1.1, dx = x - T.x; for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.07); h.x = max(g.ground.x0 + h.r, h.x + dx); h.y = clamp(h.y, 0.6, 7); h.hurtT = 0.6; h.atkT = -1; g._move(h, 'hurt'); h.mt = 0; h.home = true; h.homeT = 0; if (h._v) { h._v.x = h.x; h._v.y = h.y; } } T.x = x; S.moved = (S.moved || 0) + dx; };
      const R = { goal: null, wake(q, i) { if (!i) S.say('a flat roof'); },
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the window'); } open(g, HOME, 2.6); return true; },
        step(dt) {
          R.goal = { kind: 'slid10', n: slid, max: 2 }; if (home) { if (home === 1 && WI.t > 0.8) { home = 2; finish(g); } return; } if (g.phase === 'fight') return; const q = at();
          if (!q) { if (cur >= 0 && T.x > RO[cur].x1) { seen = max(seen, cur + 1); g.ev({ k: 'roof10', n: seen, x: T.x, y: T.y }); if (seen === 5) S.say('five roofs'); } cur = -1; safe.x = T.x; if (last && near(T, HOME, 2.6) < 1.7) { home = 1; put(WI, 'open'); g.nextAt = null; g.say('the window'); } return; }
          cur = q.n; const l = q.L.find(z => T.y >= z.y0 && T.y < z.y1) || q.L[1]; for (const z of q.L) if (z !== l && z.state === 'shakes') { z.k = max(0, z.k - dt); if (z.k <= 0) put(z, 'lies'); }
          if (l.good) return; if (l.state === 'gone') { drop(q, l); return; } if (T.x > q.x0 + 0.5) { if (l.state === 'lies') { put(l, 'shakes'); g.ev({ k: 'tile10', how: 'shakes', n: slid, x: T.x, y: T.y }); S.say('this row is loose'); } l.k += dt; if (l.k > 0.62) drop(q, l); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), slid <= 2 ? 1 : 0] }; void GR; void SAFE; return R;
    }, 1)
  },
  /* =================================================================== 10-8 The Red Pipe: a broken pipe sprays for five seconds. It burns everybody who stands in front of it */
  '10-8': {
    teach: ['pipes10'],
    attach: g => registry(g, S => {
      const T = g.team, C = g.stage.groups[0].x, PI9 = [-8.4, 0, 8.4].map((d, n) => { add(g, { kind: 'chalk10', flat: 1, x: C + d, y: 3.8, n, state: 'drawn' }); return add(g, { kind: 'pipe10', x: C + d, y: 0.4, n, e: 3, state: 'whole', tap: 1 }); }), SP = [], HIT = {}; let broken = 0, hit = 0, ask = null, beat = 0, done = 0, doneAt = 0; quiet(g, S, { x: 6, what: 'apron10', gift: { points: 2 } });
      const M = waves(g, [[['red_tape', 1], ['wellspit', 1], ['slidejaw', 1]], [['dripseal', 1], ['half_landing', 1]], [['wellspit', 1], ['red_tape', 1], ['slidejaw', 1]], [['nayblock', 2], ['dripseal', 1]], [['triplicate', 1], ['wellspit', 1]]], { every: 18 });
      const whole = () => PI9.filter(q => q.state === 'whole' || q.state === 'cracks'), count = q => living(g).filter(e => !e.enter && abs(e.x - q.x) < 1.7).length;
      const R = { goal: null, wake() { g.say('three pipes'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = whole().find(q => abs(o.x - q.x) < 1.5 && o.y < 2.1) || null; if (!ask) return false; T.focus = null; g._walk(ask.x, 1.9, 'go'); return true; },
        hold() { if (done) return false; if (broken < 3) { if (M.left()) M.send(); else { const s = g.stage.groups[0]; g._enter('nayblock', 1, { hp: s.hp, attack: s.attack }); g._enter('slidejaw', -1, { hp: s.hp, attack: s.attack }, 0.8); } return true; } return true; },
        step(dt) {
          R.goal = broken < 3 ? { kind: 'pipes10', n: broken, max: 3 } : { kind: 'spray10', n: hit, max: 5 };
          for (let i = SP.length - 1; i >= 0; i--) {
            const s = SP[i]; s.k = min(1, s.t / 0.7); if (s.t < 0.9) continue; s.left -= dt; s.beat -= dt;
            if (s.beat <= 0) { s.beat = 0.5; for (const e of living(g)) if (!e.enter && abs(e.x - s.x) < 1.35 + e.r * 0.4 && e.z < 1.5) { if (!HIT[e.id]) { HIT[e.id] = 1; hit++; g.ev({ k: 'spray10', n: hit, x: e.x, y: e.y }); S.say(hit === 1 ? 'it burns them' : hit === 5 ? 'five in the ink' : 'and another'); } if (e.roll7) { e.roll7 = null; letgo(e); } knock(g, e, e.hpMax * 0.11); } for (const h of g.heroes) if (!h.down && abs(h.x - s.x) < 1.3) { bruise(g, h, 0.05); S.say('out of the ink'); } }
            if (s.left <= 0) { s.gone = true; SP.splice(i, 1); put(s.q, 'empty'); g.ev({ k: 'pipe10', how: 'empty', n: broken, x: s.x, y: 1 }); if (broken >= 3 && !SP.length && !done) { done = 1; doneAt = g.t; g._second = null; g.say('her pen is hungry'); over(g); } }
          }
          if (done) { if (done === 1 && g.t - doneAt > 0.9) { done = 2; finish(g); } return; } if (g.phase !== 'fight') return; if (broken < 3) M.step(dt);
          const at = ask && ask.state !== 'sprays' && ask.state !== 'empty' && near(T, ask.x, 1.9) < 1.3 ? ask : null; if (ask && (ask.state === 'sprays' || ask.state === 'empty')) ask = null;
          if (at) { beat += dt; if (beat > 0.42) { beat = 0; at.e--; put(at, 'cracks'); g.ev({ k: 'pipe10', how: 'hit', n: broken, x: at.x, y: at.y }); if (at.e <= 0) { ask = null; broken++; at.tap = 0; put(at, 'sprays'); const s = add(g, { kind: 'spray10', flat: 1, x: at.x, y: 3.8, w: 2.7, k: 0, left: 5, state: 'runs' }); s.q = at; s.beat = 0; SP.push(s); g._points(1); g.ev({ k: 'pipe10', how: 'breaks', n: broken, x: at.x, y: at.y }); g.say('pipe ' + broken); } } } else beat = 0;
          const L = living(g), best = whole().map(q => [count(q), q]).sort((a, b) => b[0] - a[0])[0]; if (best && best[0] >= 2) S.say('they stand in front of it'); g.nextAt = best && (best[0] >= 2 || !L.length) && ask !== best[1] ? { x: best[1].x, y: 1.9, exact: true } : null;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), hit >= 5 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 10-9 The Red Pen: her wet lines are walls, for the team and for her. On her side of the line she has nowhere to go */
  '10-9': {
    teach: ['lines10', 'hook10', 'fair10'],
    attach: g => registry(g, S => {
      const T = g.team, C = g.stage.groups[0].x, DE = add(g, { kind: 'desk10', x: C + 10.6, y: 0.9, state: 'stands' }), AT0 = { x: C + 9.2, y: 2.6 }, WET = 4.2, LI = [], HOOK = add(g, { kind: 'hook10', x: 0, y: 0, hero: -1, k: 0, state: 'off' }), WH = add(g, { kind: 'white10', flat: 1, x: C, y: 3.8, r: 1.75, state: 'off' }), FA = add(g, { kind: 'fair10', flat: 1, x: C, y: 3.8, k: 0, state: 'off' });
      let K = null, base = null, ph = 1, strike = 5, crossed = 0, corner = 0, dips = 0, HK = null, see = 6, fair = 5, wasFair = 0, nLines = 0, cornered = 0, freed = 0;
      const wet = () => LI.filter(q => q.state === 'wet'), split = () => wet().some(q => side(q, K.x, K.y) * side(q, T.x, T.y) < 0);
      const lines = n => { const G = g.ground, a = AT(K, 'Strike Out'); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; let first = null; const s = K.x > T.x ? 1 : -1, xs = n > 1 ? [T.x, clamp(T.x - s * 4.6, G.x0 + 2, G.x1 - 2)] : [T.x]; xs.forEach((x, i) => { const tilt = (g.rnd() - 0.5) * 0.36, q = red(g, K, a, { shape: 'line', x: x - Math.tan(tilt) * 3.9, y: -0.2, dir: PI / 2 - tilt, len: 8, w: 1.5, dur: ph > 2 ? 1.45 : 1.7 }); q.no10 = ++nLines; if (!i) first = q; }); K.wind = { a, t: 0, dur: first.dur, red: first.id }; g.say(n > 1 ? 'two red lines' : 'strike out'); };
      const out = how => { const h = HK.h; HK = null; put(HOOK, 'off'); h.fx.stun = 0; h.held10 = 0; if (how === 'team') { freed++; g._gain(h, 20); g._points(1); } else if (!h.down) bruise(g, h, 0.16); g.ev({ k: 'hook10', how: how === 'team' ? 'out' : 'late', hero: h.i, n: freed, x: h.x, y: h.y }); S.say(how === 'team' ? 'back in the group' : 'she lets go'); see = 13; };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'perpetua_crail'); base = comes(g, K, () => ph > 2 ? 3.2 : 2.6, 3.8); g.say('please stand still'); },
        tap(o) { if (WH.state !== 'shows' || o.type !== 'go' || hyp(o.x - WH.x, o.y - WH.y) > 2) return false; T.focus = null; g._walk(WH.x, WH.y, 'go'); return true; },
        walk(e, dt) { if (e !== K) return false; if (corner > 0) { if (hurtless(g, K)) g._move(K, 'idle'); g._look(K, T.x); return true; } if (!split()) return false; if (hurtless(g, K)) g._move(K, 'idle'); g._look(K, T.x); void dt; return true; },
        red(q) {
          if (!K || q.e !== K || !q.a) return;
          if (q.a.name === 'Strike Out') { const l = add(g, { kind: 'line10', flat: 1, x: q.x + Math.cos(q.dir) * q.len / 2, y: 3.8, x0: q.x, y0: q.y, x1: q.x + Math.cos(q.dir) * q.len, y1: q.y + Math.sin(q.dir) * q.len, left: WET, n: q.no10, state: 'wet' }); l.fresh = 1; LI.push(l); g.ev({ k: 'line10', how: 'wet', n: LI.length, x: l.x, y: 3.8 }); S.say('the line is wet'); K.rest = max(K.rest, 0.5); }
          else if (q.a.name === 'See Me' && !HK) { const L = g.heroes.filter(h => !h.down && inRed(q, h.x, h.y, 0.15)); if (!L.length || g._up() < 2) { see = 9; return; } const h = L.sort((a, b) => hyp(b.x - K.x, b.y - K.y) - hyp(a.x - K.x, a.y - K.y))[0]; HK = { h, t: 0 }; h.atkT = -1; h.cast = null; h.x = AT0.x; h.y = AT0.y; if (h._v) { h._v.x = h.x; h._v.y = h.y; } put(HOOK, 'holds'); HOOK.hero = h.i; HOOK.x = h.x; HOOK.y = h.y; g.ev({ k: 'hook10', how: 'in', hero: h.i, n: freed, x: h.x, y: h.y }); g.say('see me'); }
        },
        damage: (h, e, n) => e === K && corner > 0 ? n * 1.4 : n,
        die(e) { if (e === K) { if (HK) out('team'); for (const q of LI) { q.left = 0; } put(WH, 'off'); put(FA, 'off'); } },
        step(dt) {
          for (let i = LI.length - 1; i >= 0; i--) { const q = LI[i]; if (q.state === 'wet') { q.left -= dt; if (q.left <= 0) { put(q, 'dry'); g.ev({ k: 'line10', how: 'dry', n: q.n, x: q.x, y: 3.8 }); } } else if (q.t > 2.2) { q.gone = true; LI.splice(i, 1); } }
          if (!K) return; if (K.dead) { R.goal = null; return; } R.goal = HK ? { kind: 'hook10', n: max(0, Math.ceil(9 - HK.t)), max: 0 } : { kind: 'lines10', n: crossed, max: 0 };
          /* does the team walk over a wet line */
          for (const q of wet()) { if (q.fresh) { q.fresh = 0; const same = side(q, K.x, K.y) * side(q, T.x, T.y) > 0; if (same) { corner = 3; cornered++; g.ev({ k: 'corner10', n: cornered, x: K.x, y: K.y }); S.say('nowhere to go'); } else { dips = 1; g.ev({ k: 'dips10', x: K.x, y: K.y }); S.say('she dips her pen'); } } if (q.had || !S.walk.go) continue; if (side(q, S.walk.px, S.walk.py) * side(q, T.x, T.y) < 0) { q.had = 1; crossed++; for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.07); h.fx.weak = max(h.fx.weak, 4); } g.ev({ k: 'line10', how: 'crossed', n: crossed, x: T.x, y: T.y }); S.say('over a wet line'); } }
          if (HK) { const h = HK.h; HK.t += dt; if (h.down) { HK = null; put(HOOK, 'off'); see = 12; } else { h.fx.stun = max(h.fx.stun, 0.25); h.x = AT0.x; h.y = AT0.y; HOOK.k = min(1, HK.t / 9); if (near(T, AT0.x, AT0.y) < 2.3) out('team'); else if (HK.t > 9) out('late'); } }
          g.nextAt = WH.state === 'shows' ? { x: WH.x, y: WH.y, exact: true } : HK ? { x: AT0.x - 1.2, y: 3, exact: true } : null; K.corner10 = max(0, corner); K.dips10 = dips; if (corner > 0) corner -= dt; FA.k = FA.state === 'warn' ? min(1, FA.t / 2.3) : FA.state === 'done' ? max(0, 1 - FA.t / 1.2) : 0; if (FA.state === 'done' && FA.t > 1.2) put(FA, 'off');
          const p = K.hp <= K.hpMax * 0.32 ? 3 : K.hp <= K.hpMax * 0.66 ? 2 : 1; if (p > ph && !K.star && !g.reds.length) { ph = K.phase = p; g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'a clean book' : 'remarks'); K.rest = 0.6; see = min(see, 2.5); if (p > 2) { fair = 2.5; strike = max(strike, 6); } }
          if (wasFair && !g.reds.some(q => q.e === K && q.a && q.a.name === 'Fair Copy')) { wasFair = 0; put(WH, 'off'); put(FA, 'done'); K.wind = null; dizzy(g, K, 5.2); g.ev({ k: 'fair10', how: 'done', x: K.x, y: K.y }); g.say('the pen is dry'); fair = 17; strike = max(strike, 7); return; }
          if (K.stumble > 0 || K.fx.stun > 0 || K.wind || K.star || g.cut) return; strike -= dt; see -= dt; fair -= dt; if (g.reds.some(q => q.e === K) || !free(K)) return;
          if (ph > 2 && fair <= 0 && !HK) { const G = g.ground, a = AT(K, 'Fair Copy'); let x = 0, y = 0, k = 0; do { x = G.x0 + 3 + g.rnd() * (G.x1 - G.x0 - 6); y = 2 + g.rnd() * 3.6; } while (k++ < 14 && (near(T, x, y) < 4.2 || near(T, x, y) > 9)); calm(g, K); K.attack = a.name; g._look(K, x); g._move(K, 'windup'); K.mt = 0; WH.x = FA.x = x; WH.y = FA.y = y; put(WH, 'shows'); put(FA, 'warn'); const q = red(g, K, a, { shape: 'ring', x, y, r: 30, r2: WH.r, dur: 2.5 }); K.wind = { a, t: 0, dur: q.dur, red: q.id }; wasFair = 1; g.ev({ k: 'fair10', how: 'warn', x, y }); g.say('one square is white'); return; }
          if (strike <= 0) { strike = ph > 2 ? 9 : 11; const n = dips || ph > 2 ? 2 : 1; dips = 0; lines(n); return; }
          if (ph > 1 && see <= 0 && !HK && g._up() > 1) { see = 14; const h = g.heroes.filter(o => !o.down).sort((a, b) => hyp(b.x - K.x, b.y - K.y) - hyp(a.x - K.x, a.y - K.y))[0], d = Math.atan2(h.y - K.y, h.x - K.x); if (hyp(h.x - K.x, h.y - K.y) < 8.5) { floor(g, K, 'See Me', { shape: 'line', dir: d, len: 9, w: 1.7, dur: 1.75 }); S.say('the hook'); return; } see = 3; }
          base(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !crossed ? 1 : 0] }; void DE; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZRULES = OLD; root.HZR10 = { registry, unseen, side };
if (node) module.exports = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
