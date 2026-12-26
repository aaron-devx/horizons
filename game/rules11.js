/* Horizons: the small rules of the nine stages of chapter 11 "Town of Sails", the start of world 3. No drawing, no DOM. Loaded after rules10.js, takes the helpers HZR4 to HZR10 and adds '11-1' to '11-9' to HZRULES.
 * town() puts the small enemies of this chapter together: the wind that carries all lufflings one step, the keelover that is hard until it lies on its back, the yellow light of a sternlamp, the puddles of a dampling.
 * Things (g.things) that are new: puddle11 {r,left}, light11 {r,left,e: id of the lamp}, wave11 {x,y,r,to,hit}, beam11 {k = -1..1: which side is low, state: level|leans|steep}, plank11 {side = -1 back, 1 front, state: lies|leans|tips|flat}, mat11 {state: lies|shoots}, shutter11 {n,k,mine: 1 = Enid's lamp,state: lit|closes|dark}, enid11,
 *   esko11 {state: waits|cheers|sad}, cup11 {x,y,z,k,state: rolls|caught|falls}, saved11 {hero,x,y}, bucket11, agda11 {state: walks|works|well|pokes|sews}, fold11 {n,k,two,state: shut|loose|open}, folk11 {n,to}, breath11 {k,state: in|out}, washing11 {k}, gust11 {side,x,y,k,state: warn|blows}, cover11 {x,y,k,L}, seam11 {k}.
 * Events that are new: puddle11 {x,y}, puff11 {n,x,y}, light11 {how:'on'|'off',x,y}, flip11 {n,x,y,enemy}, wave11 {n,x,y}, lifts11 {n,x,y}, beam11 {how:'leans'|'steep'|'level',x,y}, slides11 {n,x,y}, plank11 {how:'warn'|'tips'|'flat',side,x,y}, mat11 {x,y}, slid11 {n,x,y}, shutter11 {how:'touch'|'dark'|'enid',n,x,y},
 *   cup11 {how:'rolls'|'caught'|'falls',n,x,y}, save11 {how:'warn'|'runs'|'takes'|'bucket'|'back'|'thanks',hero,n,x,y}, agda11 {how:'well'|'poke'|'there'|'sews',n,x,y}, breath11 {how:'in'|'out'}, fold11 {how:'pulls'|'shuts'|'open'|'cards',n,x,y}, gust11 {how:'warn'|'firm'|'carried',n,side,x,y}, cover11 {how:'warn'|'down'|'open',n,x,y}, patch11 {n,x,y}, big11 {how:'warn'|'parted'|'hit',x,y}, low11 {how:'low'|'high'}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules10.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, stage, quiet, comes } = K4, { near, still } = K6, { waves, finish } = K7;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), CONE = 52 * PI / 180, skill = src => !!src && src !== 'normal';
const HULL = { shut: 0.42, skill: 0.8, open: 1.4, lies: 4 }, LIGHT = { r: 3.5, on: 7, off: 5, less: 0.7, more: 1.25 }, PUD = { r: 1.75, left: 6 };
/* does the front of the team point to this place */
const faces = (T, x, y) => abs(wrap(Math.atan2(y - T.y, x - T.x) - T.dir)) < CONE;
/* everybody who is still there sits down, and the stage can end */
const over = g => { for (const e of living(g)) { if (e.enter) g._leave(e); else dizzy(g, e, 4.5); } };
/* a hero is out of the fight for a while (the HUD shows "BOX"), and comes back with the same health */
const away = (g, h) => { h.inside = 1; h.atkT = -1; h.cast = null; h.target = null; h.shield = 0; for (const k in h.fx) h.fx[k] = 0; h.down = true; h.downLeft = 60; g._move(h, 'idle'); g._places(); };
const back = (g, h, x, y, share) => { const G = g.ground, hp = h.hp; h.inside = 0; h.x = clamp(x, G.x0 + 0.8, G.x1 - 0.8); h.y = clamp(y, 0.8, 6.9); g._rise(h, 1); h.hp = max(1, hp * (share || 1)); if (h._v) { h._v.x = h.x; h._v.y = h.y; } };
/* the whole team is carried dx, dy by something. S.moved tells the walker that this was no step */
const carry = (g, S, dx, dy) => { const T = g.team, G = g.ground, x = clamp(T.x + dx, G.x0 + 1.5, G.x1 - 1.5), y = clamp(T.y + (dy || 0), 1.2, 6.5), a = x - T.x, b = y - T.y; T.x = x; T.y = y; S.moved = (S.moved || 0) + a; for (const h of g.heroes) if (!h.down) { h.x = clamp(h.x + a, G.x0 + 0.5, G.x1 - 0.5); h.y = clamp(h.y + b, 0.5, 7.1); } return a; };

/* the four small enemies of the chapter */
function deck(g, S) {
  const D = { puddles: [], flipped: 0 };
  D.puddle = (x, y, r) => { const G = g.ground, q = add(g, { kind: 'puddle11', flat: 1, x: clamp(x, G.x0 + 1, G.x1 - 1), y: clamp(y, 0.9, 6.9), r: r || PUD.r, left: PUD.left, state: 'wet' }); D.puddles.push(q); if (D.puddles.length > 5) D.puddles[0].left = 0; g.ev({ k: 'puddle11', x: q.x, y: q.y }); S.say('a puddle'); return q; };
  /* the wind carries all lufflings one step */
  D.wind = (dir, v) => { let n = 0, X = 0; for (const e of living(g)) if (e.kind === 'luffling' && !e.enter && !(e.up11 > 0)) { calm(g, e); e.shove = 0.34; e.sxv = dir * (v || 9); e.syv = 0; e.face = dir; n++; X += e.x; } if (n) { g.ev({ k: 'puff11', n, side: dir, x: X / n, y: 3.8 }); S.say('the wind takes them'); } return n; };
  D.lift = (e, sec) => { if (e.boss || e.dead || e.enter) return false; calm(g, e); e.up11 = sec; e.upT = 0; dizzy(g, e, sec + 0.5); return true; };
  D.flip = (e, sec) => { e.over11 = sec || HULL.lies; dizzy(g, e, e.over11); D.flipped++; g.ev({ k: 'flip11', n: D.flipped, x: e.x, y: e.y, enemy: e.id }); S.say('it lies on its back'); };
  const lamp = (e, dt) => {
    if (e.lampT === undefined) e.lampT = 1.4 + g.rnd() * 1.6; const q = e.light11;
    if (q) { q.x = e.x; q.y = e.y; q.left -= dt; if (q.left <= 0 || e.stumble > 0 || e.fx.stun > 0) { put(q, 'off'); q.gone = true; e.light11 = null; e.lampT = LIGHT.off; g.ev({ k: 'light11', how: 'off', x: e.x, y: e.y }); } return; }
    if (g.phase !== 'fight') return; e.lampT -= dt; if (e.lampT > 0 || !free(e) || living(g).length < 2) return;
    e.rest = max(e.rest, 0.9); g._move(e, 'windup'); e.mt = 0; e.light11 = add(g, { kind: 'light11', flat: 1, x: e.x, y: e.y, r: LIGHT.r, left: LIGHT.on, e: e.id, state: 'on' }); g.ev({ k: 'light11', how: 'on', x: e.x, y: e.y }); S.say('a strict lamp');
  };
  D.lit = e => !e.boss && (D.place && D.place(e) || g.enemies.some(o => o.light11 && !o.dead && o !== e && hyp(o.x - e.x, (o.y - e.y) * 1.1) < LIGHT.r));
  D.step = dt => {
    for (const e of g.enemies) {
      if (e.up11 > 0) { e.upT += dt; const k = min(1, e.upT / e.up11); e.z = Math.sin(k * PI) * 1.5; if (k >= 1 || e.dead) { e.up11 = 0; e.z = 0; } }
      if (e.dead) continue; if (e.flip11) { e.flip11 = 0; D.flip(e); } if (e.over11 > 0) { e.over11 -= dt; if (!(e.stumble > 0)) e.over11 = 0; } e.pose = e.over11 > 0 ? 'back' : e.proud11 > 0 ? 'proud' : e.low11 ? 'low' : null;
      if (!e.awake || e.enter) continue; if (e.kind === 'dampling') e.grey11 = 1 - e.hp / e.hpMax; else if (e.kind === 'sternlamp') lamp(e, dt);
    }
    for (let i = D.puddles.length - 1; i >= 0; i--) { const q = D.puddles[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; D.puddles.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, (h.y - q.y) * 1.2) < q.r) h.fx.slow = max(h.fx.slow, 0.15); for (const e of living(g)) if (!e.boss && e.kind !== 'dampling' && hyp(e.x - q.x, (e.y - q.y) * 1.2) < q.r) e.fx.slow = max(e.fx.slow, 0.15); }
  };
  D.damage = (h, e, n, src) => {
    if (e.kind === 'keelover') { if (e.stumble > 0 || e.fx.stun > 0) n *= HULL.open; else { n *= skill(src) ? HULL.skill : HULL.shut; if (!skill(src)) S.say('the hull is hard'); } }
    else if (e.kind === 'dampling' && !e.wept && e.hp < e.hpMax * 0.5) { e.wept = 1; D.puddle(e.x, e.y + 0.2); }
    return D.lit(e) ? n * LIGHT.less : n;
  };
  D.hurt = (h, e, n) => e && e.d && D.lit(e) ? n * LIGHT.more : n;
  D.turned = (e, a) => { if (e.kind === 'keelover' && a.name === 'Oar Poke') e.flip11 = 1; };
  D.red = q => { if (q.a && q.a.name === 'Cry') D.puddle(q.x, q.y); };
  D.die = e => { if (e.kind === 'dampling') D.puddle(e.x, e.y); if (e.light11) { put(e.light11, 'off'); e.light11.gone = true; e.light11 = null; } };
  return D;
}
function town(g, make, force) {
  return stage(g, S => {
    const D = S.D = deck(g, S), R = make(S), q = Object.assign({}, R);
    R.step = dt => { D.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { D.red(r); if (q.red) q.red(r, any); }; R.die = e => { D.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => e.up11 > 0 || !!(q.walk && q.walk(e, dt, gap)); R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n, src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { n = D.hurt(h, e, n); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
const WEIGHT = { keelover: 1.7, sternlamp: 0.8, dampling: 0.5, luffling: 0.3 };
const RULES = {
  /* =================================================================== 11-1 You Are on Our Roof: the floor is a sail. Each skill that hits makes a wave in it, and the wave lifts everybody */
  '11-1': {
    teach: ['canvas11'],
    attach: g => town(g, S => {
      const W = []; let waveAt = -9, best = 0, n = 0, wind = 7, side = 1; quiet(g, S, { x: 31, y: 1.5, what: 'chimney11', gift: { health: 0.12, points: 1 } });
      const wave = (x, y, big) => { waveAt = g.t; n++; W.push(add(g, { kind: 'wave11', flat: 1, x, y, r: 0.3, to: big ? 5.6 : 4.3, n, hit: 0, had: {}, state: 'runs' })); g.ev({ k: 'wave11', n, x, y }); S.say('the roof moves'); };
      const R = { goal: null, wake(q, i) { if (!i) g.say('on our roof'); },
        damage(h, e, k, src) { if (skill(src) && g.t - waveAt > 0.8) wave(e.x, e.y, src === 'ult'); return k; },
        step(dt) {
          R.goal = { kind: 'lift11', n: min(best, 5), max: 5 };
          for (let i = W.length - 1; i >= 0; i--) { const q = W[i]; q.r += dt * 7.5; for (const e of living(g)) if (!q.had[e.id] && !e.enter && !e.boss && hyp(e.x - q.x, (e.y - q.y) * 1.15) < q.r) { q.had[e.id] = 1; if (S.D.lift(e, 0.95)) q.hit++; } for (const h of g.heroes) if (!h.down && !q.had['h' + h.i] && hyp(h.x - q.x, (h.y - q.y) * 1.15) < q.r) { q.had['h' + h.i] = 1; h.hop11 = g.t; } if (q.hit > best) { best = q.hit; if (best > 2) g.ev({ k: 'lifts11', n: best, x: q.x, y: q.y }); if (best >= 5) S.say('five in the air'); } if (q.r >= q.to) { q.gone = true; W.splice(i, 1); } }
          if (g.phase === 'fight') { wind -= dt; if (wind <= 0) { wind = 9 + g.rnd() * 3; side = g.rnd() < 0.5 ? 1 : -1; S.D.wind(side); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), best >= 5 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-2 The Weight of a Vote: the beam sinks where most fighters stand. On a steep beam everybody slides, and a keelover slides off */
  '11-2': {
    teach: ['tilt11', 'hull11'],
    attach: g => town(g, S => {
      const T = g.team, C = g.stage.groups[0].x, TIME = 60, HALF = 11, BE = add(g, { kind: 'beam11', x: C, y: 0.3, k: 0, state: 'level' }); let time = TIME, on = 0, k = 0, off = 0, done = 0, doneAt = 0; quiet(g, S, { x: 6, what: 'ballot11', gift: { points: 2 } });
      const M = waves(g, [[['keelover', 1], ['luffling', 2]], [['luffling', 4]], [['keelover', 1], ['dampling', 1]], [['luffling', 3], ['keelover', 1]]], { every: 15 });
      const R = { goal: null, wake() { on = 1; g.say('the beam'); },
        hold() { if (done) return false; if (M.left()) M.send(); else g._enter('keelover', T.x > C ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        step(dt) {
          R.goal = { kind: 'vote11', n: max(0, Math.ceil(time)), max: 99 }; if (done) { k += (0 - k) * min(1, dt * 3); BE.k = k; g.roll = k; if (done === 1 && g.t - doneAt > 0.9) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight') return; const G = g.ground;
          let m = 0; for (const h of g.heroes) if (!h.down) m += (h.x - C) / HALF; for (const e of living(g)) if (!e.enter) m += (WEIGHT[e.kind] || 0.6) * (e.x - C) / HALF; const want = clamp(m / 2.7, -1, 1); k += clamp(want - k, -0.55 * dt, 0.55 * dt); BE.k = k; g.roll = k;
          const a = abs(k), s = k > 0 ? 1 : -1, now = a > 0.64 ? 'steep' : a > 0.33 ? 'leans' : 'level'; if (now !== BE.state) { put(BE, now); g.ev({ k: 'beam11', how: now, side: s, x: T.x, y: T.y }); if (now === 'steep') S.say('the beam is steep'); }
          if (a > 0.36) { const v = (a - 0.36) * 4.4 * s * dt; carry(g, S, v * 0.7); for (const e of living(g)) if (!e.enter && !e.hop) e.x = clamp(e.x + v * (e.kind === 'keelover' ? 1.6 : 1), G.x0 + 0.5, G.x1 - 0.5); }
          if (a > 0.6) for (const e of living(g)) if (e.kind === 'keelover' && !e.enter && (s > 0 ? e.x > G.x1 - 1.3 : e.x < G.x0 + 1.3)) { calm(g, e); g._leave(e); e.fled = s; e.keep = true; off++; g._points(2); g.ev({ k: 'slides11', n: off, x: e.x, y: e.y }); g.say(off === 1 ? 'one slides off' : 'another slides off'); }
          if (a < 0.64) time -= dt; if (time < 30) S.say('half the votes'); M.step(dt); g.nextAt = a > 0.5 ? { x: C - s * 4.5, y: 3.8, exact: true } : null;
          if (time <= 0) { done = 1; doneAt = g.t; g._second = null; g.nextAt = null; g.say('the town has voted'); over(g); }
        },
        end: won => { g.roll = 0; return [won ? 1 : 0, nobodyFell(g), won && off >= 2 ? 1 : 0]; } }; return R;
    })
  },
  /* =================================================================== 11-3 Shoes, Please: the plank is the enemy and the floor. The brass knob leans to the side that tips next */
  '11-3': {
    teach: ['plank11'],
    attach: g => town(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PL = add(g, { kind: 'plank11', flat: 1, x: C, y: 3.8, side: 0, k: 0, state: 'lies' }), MAT = add(g, { kind: 'mat11', flat: 1, x: C - 2, y: 3.8, k: 0, state: 'lies' }); let K = null, ph = 1, next = 4.2, mat = 9, tips = 0, slid = 0, flat = 0, ti = null, said = 0; quiet(g, S, { x: 28, what: 'boots11', gift: { health: 0.15 } });
      const tip = () => { const G = g.ground, a = AT(K, 'After You'), side = ti && ti.again ? -ti.side : T.y > 3.8 ? 1 : -1; calm(g, K); K.lean11 = side; g._move(K, 'windup'); K.mt = 0; hold(K, a); ti = { side, again: 0, go: 0, t: 0 }; red(g, K, a, { shape: 'line', x: G.x0 - 0.5, y: side > 0 ? 5.75 : 1.85, dir: 0, len: G.x1 - G.x0 + 1, w: 3.8, dur: ph > 1 ? 1.45 : 1.9 }); put(PL, 'leans'); PL.side = side; g.ev({ k: 'plank11', how: 'warn', side, x: K.x, y: side > 0 ? 6 : 1.6 }); S.say('after you'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'old_gangway'); g.say('shoes please'); },
        walk: e => e === K && !e.enter,
        red(q) {
          if (!K || q.e !== K || !q.a) return; if (q.a.name === 'Wipe Your Feet') { put(MAT, 'lies'); return; } if (q.a.name !== 'After You' || !ti) return; ti.go = 1; ti.t = 0; tips++; put(PL, 'tips'); g.ev({ k: 'plank11', how: 'tips', side: ti.side, x: C, y: 3.8 });
          if ((T.y - 3.8) * ti.side > 0.15) { slid++; for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.7); bruise(g, h, 0.07); } carry(g, S, -4.5, -ti.side * 2.6); g._way.length = 0; T.approach = false; T.focus = null; g.ev({ k: 'slid11', n: slid, x: T.x, y: T.y }); g.say(slid > 1 ? 'off the plank again' : 'off the plank'); } else { g._points(1); S.say('they stay on it'); }
        },
        damage: (h, e, n) => e === K && flat > 0 ? n * 1.7 : n,
        step(dt) {
          if (!K) return; R.goal = { kind: 'slid11', n: slid, max: 1 }; PL.k = ti && ti.go ? min(1, ti.t / 0.35) * (ti.t > 0.75 ? max(0, 1 - (ti.t - 0.75) / 0.4) : 1) : 0; g.roll = 0; if (K.dead) { put(PL, 'lies'); return; } if (K.enter) return; K.x += (C + 8.7 - K.x) * min(1, dt * 4); K.y += (3.7 - K.y) * min(1, dt * 4); K.face = -1;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !ti && !(flat > 0) && !K.star) { ph = K.phase = 2; next = 1.2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('those boots'); g._enter('luffling', -1, { hp: 1.2, attack: 1.6 }); g._enter('luffling', -1, { hp: 1.2, attack: 1.6 }, 0.6); g._enter('luffling', -1, { hp: 1.2, attack: 1.6 }, 1.2); }
          if (flat > 0) { flat -= dt; g._warnT = max(g._warnT, 0.8); if (flat <= 0) { put(PL, 'lies'); K.lean11 = 0; next = ph > 1 ? 3.6 : 5; g._move(K, 'idle'); } return; }
          if (ti) { g._warnT = max(g._warnT, 0.6); ti.t += dt; if (!ti.go) { if (ti.t > 4) { ti = null; letgo(K); put(PL, 'lies'); } return; } if (ti.t < 1.15) return; letgo(K); K.lean11 = 0; g._move(K, 'idle'); if (tips % 2) { if (ph > 1) { ti.again = 1; tip(); } else { ti = null; next = 3.4; put(PL, 'lies'); } return; } ti = null; flat = 3.4; put(PL, 'flat'); dizzy(g, K, 3.4); g.ev({ k: 'plank11', how: 'flat', side: 0, x: K.x, y: K.y }); S.say('the knob lies flat'); return; }
          said -= dt; if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0 || g.cut) return; next -= dt; mat -= dt; if (next <= 0 && free(K) && !g.reds.some(q => q.e === K)) { tip(); return; }
          if (mat <= 0 && free(K)) { mat = ph > 1 ? 7 : 10; const a = AT(K, 'Wipe Your Feet'); MAT.x = T.x; MAT.y = T.y; put(MAT, 'shoots'); red(g, K, a, { shape: 'circle', x: T.x, y: T.y, r: a.size, dur: 1.7 }); g.ev({ k: 'mat11', x: T.x, y: T.y }); S.say('the doormat'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && slid <= 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-4 Lamp Lane: enemies in the light are stronger. A tap on a shutter closes the lamp. The lamp in the last window belongs to Enid */
  '11-4': {
    teach: ['light11', 'shutter11'],
    attach: g => town(g, S => {
      const T = g.team, GR = g.stage.groups, LA = GR.map((q, n) => add(g, { kind: 'shutter11', x: q.x + [2.5, -3, -3.5][n], y: 0.35, r: 5, n, at: n + 1, k: 0, mine: 0, state: 'lit', tap: 1 })); LA.push(add(g, { kind: 'shutter11', x: GR[2].x + 6.5, y: 0.35, r: 3.6, n: 3, at: 3, k: 0, mine: 1, state: 'lit', tap: 1 })); add(g, { kind: 'enid11', x: GR[2].x + 7.9, y: 0.4, state: 'waits' });
      let ask = null, shut = 0, enid = 0; quiet(g, S, { x: 58, what: 'tea11', gift: { health: 0.15, points: 1 } });
      const lit = q => q.state !== 'dark'; S.D.place = e => LA.some(q => !q.mine && lit(q) && hyp(e.x - q.x, (e.y - 3.2) * 1.1) < q.r);
      const R = { goal: null, wake(q, i) { if (!i) g.say('too much light'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = LA.find(q => lit(q) && abs(o.x - q.x) < 1.4 && o.y < 1.9) || null; if (!ask) return false; T.focus = null; g._walk(ask.x, 1.7, 'go'); return true; },
        hold(w) { const q = LA.find(z => z.at === g.wave && !z.mine && lit(z)); if (!q) return false; g.nextAt = { x: q.x, y: 1.7, exact: true }; S.say('close the lamp first'); return true; },
        step(dt) {
          R.goal = { kind: 'shutters11', n: shut, max: 3 }; for (const q of LA) { const at = ask === q && lit(q) && near(T, q.x, 1.7) < 1.25; if (!at) { if (q.k > 0 && lit(q)) { q.k = max(0, q.k - dt); if (q.k <= 0) put(q, 'lit'); } continue; } if (q.state === 'lit') { put(q, 'closes'); g.ev({ k: 'shutter11', how: 'touch', n: q.n, x: q.x, y: q.y }); if (q.mine) g.say('not that lamp'); } q.k += dt / (q.mine ? 1.6 : 0.8); if (q.k >= 1) { q.k = 1; put(q, 'dark'); q.tap = 0; ask = null; if (q.mine) { enid = 1; g.ev({ k: 'shutter11', how: 'enid', n: 0, x: q.x, y: q.y }); } else { shut++; g._points(1); g.ev({ k: 'shutter11', how: 'dark', n: shut, x: q.x, y: q.y }); g.say(shut >= 3 ? 'dark enough' : 'lamp ' + shut); for (const e of living(g)) if (!e.enter && !e.boss && abs(e.x - q.x) < q.r) dizzy(g, e, 1.8); g.nextAt = null; } } }
        },
        end: won => [won && shut >= 3 ? 1 : 0, nobodyFell(g), won && !enid ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-5 Esko's Tray: cups roll down the deck, faster where it is wet. The team runs ahead of a cup and catches it */
  '11-5': {
    teach: ['cups11'],
    attach: g => town(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NEED = 8, CU = [], ES = add(g, { kind: 'esko11', x: C - 12.4, y: 0.9, state: 'waits' }); let got = 0, lost = 0, next = 1.6, n = 0, ask = null, done = 0, doneAt = 0, on = 0; quiet(g, S, { x: 6, what: 'kettle11', gift: { points: 2 } });
      const M = waves(g, [[['dampling', 1], ['luffling', 3]], [['dampling', 2]], [['luffling', 3], ['sternlamp', 1]], [['dampling', 2], ['luffling', 2]], [['keelover', 1], ['dampling', 1]]], { every: 16 });
      const ahead = q => { const G = g.ground, v = 4.6; let t = 0.2; for (let i = 0; i < 6; i++) { const x = min(G.x1 - 1, q.x + q.v * t), y = q.y + q.vy * t; t = hyp(x - T.x, y - T.y) / v; } return { x: clamp(q.x + q.v * (t + 0.15), G.x0 + 1.5, G.x1 - 1.4), y: clamp(q.y + q.vy * t, 1.1, 6.6) }; };
      const R = { goal: null, wake() { on = 1; g.say('cups'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = CU.filter(q => q.state === 'rolls' && hyp(o.x - q.x, (o.y - q.y) * 1.2) < 1.7).sort((a, b) => hyp(a.x - o.x, a.y - o.y) - hyp(b.x - o.x, b.y - o.y))[0] || null; if (!ask) return false; T.focus = null; const p = ahead(ask); g._walk(p.x, p.y, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); return true; },
        step(dt) {
          R.goal = { kind: 'cups11', n: got, max: NEED }; if (done) { if (done === 1 && g.t - doneAt > 1) { done = 2; finish(g); } return; } if (ES.state !== 'waits' && ES.t > 1.6) put(ES, 'waits'); if (!on || g.phase !== 'fight') return; const G = g.ground; M.step(dt); next -= dt;
          if (next <= 0 && CU.filter(q => q.state === 'rolls').length < 2) { next = 5.4 - min(1.4, n * 0.12); const y = 1.3 + g.rnd() * 2, q = add(g, { kind: 'cup11', x: G.x0 + 1.4, y, z: 0, n: n++, k: 0, state: 'rolls', tap: 1 }); q.v = 1.5; q.vy = (2.2 + g.rnd() * 4.2 - y) / 7; CU.push(q); g.ev({ k: 'cup11', how: 'rolls', n, x: q.x, y: q.y }); S.say('a cup rolls'); }
          for (let i = CU.length - 1; i >= 0; i--) { const q = CU[i]; if (q.state !== 'rolls') { if (q.t > 0.9) { q.gone = true; CU.splice(i, 1); } continue; } const wet = S.D.puddles.some(p => hyp(q.x - p.x, (q.y - p.y) * 1.2) < p.r); q.v = min(wet ? 5.4 : 3.6, q.v + dt * (wet ? 2.6 : 0.34)); q.x += q.v * dt; q.y = clamp(q.y + q.vy * dt, 0.8, 7); q.k += q.v * dt;
            if (hyp(T.x - q.x, (T.y - q.y) * 1.1) < (q === ask ? 1.35 : 1.05) || g.heroes.some(h => !h.down && hyp(h.x - q.x, h.y - q.y) < 0.6)) { put(q, 'caught'); q.tap = 0; if (ask === q) ask = null; got++; g._points(1); put(ES, 'cheers'); g.ev({ k: 'cup11', how: 'caught', n: got, x: q.x, y: q.y }); g.say('cup ' + got); if (got >= NEED) { done = 1; doneAt = g.t; g._second = null; over(g); } continue; }
            if (q.x > G.x1 - 0.5) { put(q, 'falls'); q.tap = 0; if (ask === q) ask = null; lost++; put(ES, 'sad'); g.ev({ k: 'cup11', how: 'falls', n: lost, x: q.x, y: q.y }); S.say('a cup is gone'); } }
          if (ask && ask.state === 'rolls' && !(T.mode === 'focus')) { ask.again = (ask.again || 0) - dt; if (ask.again <= 0) { ask.again = 0.35; const p = ahead(ask); g._walk(p.x, p.y, 'go'); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && lost <= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-6 The Sixty-First Ship: she carries one hero to safety, which is the far corner. Then she waits for a thank you */
  '11-6': {
    teach: ['rescue11'],
    attach: g => town(g, S => {
      const T = g.team; let K = null, base = null, ph = 1, next = 7, run = null, took = 0, proud = 0, SV = null; quiet(g, S, { x: 28, what: 'rings11', gift: { health: 0.15 } });
      const fetch = how => { const h = SV.h, q = SV.q; SV = null; q.gone = true; back(g, h, q.x, q.y + 1); if (how === 'team') { g._gain(h, 18); g._points(1); } g.ev({ k: 'save11', how: how === 'team' ? 'thanks' : 'back', hero: h.i, n: took, x: h.x, y: h.y }); S.say(how === 'team' ? 'the hero is back' : 'back alone'); };
      const warn = () => { const G = g.ground, a = AT(K, 'I Have You!'), h = g.heroes.filter(o => !o.down).sort((p, q) => p.hp / p.hpMax - q.hp / q.hpMax)[0], s = h.x > K.x ? 1 : -1; calm(g, K); K.attack = a.name; g._look(K, h.x); g._move(K, 'windup'); K.mt = 0; hold(K, a); const y = clamp(h.y, 1.1, 6.4), x1 = s > 0 ? G.x1 - 1.4 : G.x0 + 1.4; run = { s, y, x1, v: 0, go: 0, t: 0, h: null }; red(g, K, Object.assign({}, a, { factor: 0 }), { shape: 'line', x: K.x, y, dir: s > 0 ? 0 : PI, len: abs(x1 - K.x) + 0.6, w: 2.1, dur: ph > 1 ? 1.3 : 1.65 }); g.ev({ k: 'save11', how: 'warn', hero: h.i, n: took, x: K.x, y }); S.say('she sees somebody'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'spare'); base = comes(g, K, () => ph > 1 ? 4.4 : 3.4, 5); g.say('the lifeboat'); },
        red(q) { if (K && q.e === K && q.a && q.a.name === 'I Have You!' && run) { run.go = 1; run.t = 0; g.ev({ k: 'save11', how: 'runs', hero: -1, n: took, x: K.x, y: K.y }); } },
        damage: (h, e, n) => e === K && proud > 0 ? n * 1.7 : n,
        step(dt) {
          if (SV) { SV.t += dt; if (near(T, SV.q.x, SV.q.y + 0.8) < 1.7) fetch('team'); else if (SV.t > 13) fetch('late'); }
          if (!K) return; R.goal = { kind: 'saved11', n: took, max: 1 }; if (K.dead) { if (SV) fetch('team'); return; }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !run && !(proud > 0) && !K.star) { ph = K.phase = 2; next = min(next, 1.2); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('a real emergency'); }
          if (proud > 0) { proud -= dt; K.proud11 = max(0, proud); g._warnT = max(g._warnT, 0.9); if (K.hurtT <= 0) g._move(K, 'stun'); if (proud <= 0) { letgo(K); K.rest = 0.6; g._move(K, 'idle'); next = ph > 1 ? 5.5 : 9; } return; }
          if (run) {
            g._warnT = max(g._warnT, 0.6); run.t += dt; if (!run.go) { K.y += (run.y - K.y) * min(1, dt * 4); if (run.t > 4) { run = null; letgo(K); } return; }
            run.v = min(15, run.v + dt * 30); K.x += run.s * run.v * dt; K.y += (run.y - K.y) * min(1, dt * 9); g._move(K, 'dash'); K.face = run.s;
            if (!run.h && g._up() > 1 && !SV) { const h = g.heroes.filter(o => !o.down && abs(o.x - K.x) < 1.35 && abs(o.y - K.y) < 1.25).sort((a, b) => a.hp / a.hpMax - b.hp / b.hpMax)[0]; if (h) { run.h = h; took++; away(g, h); g.ev({ k: 'save11', how: 'takes', hero: h.i, n: took, x: K.x, y: K.y }); g.say(took > 1 ? 'rescued again' : 'rescued'); } }
            if (run.h) { run.h.x = K.x; run.h.y = K.y; } if ((run.x1 - K.x) * run.s > 0.3) return; K.x = run.x1; const h = run.h; run = null; letgo(K); calm(g, K); hold(K); proud = h ? 3.4 : 2.8; K.proud11 = proud; g._move(K, 'stun'); K.mt = 0;
            if (h) { SV = { h, t: 0, q: add(g, { kind: 'saved11', x: K.x, y: 1.1, hero: h.i, state: 'waits' }) }; } else { add(g, { kind: 'bucket11', x: K.x - 1.2, y: K.y + 0.3, state: 'saved' }); g._points(1); g.ev({ k: 'save11', how: 'bucket', hero: -1, n: took, x: K.x, y: K.y }); g.say('a bucket'); } return;
          }
          g.nextAt = SV ? { x: SV.q.x, y: 1.9, exact: true } : null; if (K.stumble > 0 || K.fx.stun > 0 || K.wind || K.star || g.cut) return; next -= dt; if (next <= 0 && free(K) && !g.reds.some(q => q.e === K) && !SV) { warn(); return; } base(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && took <= 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-7 Agda Goes to Work: she is 81 and she does not wait. When she is through before the team is, she says "Well?" */
  '11-7': {
    teach: ['agda11'],
    attach: g => town(g, S => {
      const T = g.team, HOME = g.stage.len - 5, AG = add(g, { kind: 'agda11', x: 1.4, y: 2.7, face: 1, n: 0, k: 0, state: 'walks' }), CO = add(g, { kind: 'corner11', x: HOME + 1, y: 1.4, k: 0, state: 'loose' }); let wells = 0, at = -1, home = 0, last = 0, wind = 6; quiet(g, S, { x: 40, what: 'thimble11', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { at = -1; if (!i) g.say('agda goes first'); },
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the corner'); } open(g, HOME, 2.7); return true; },
        step(dt) {
          R.goal = { kind: 'wells11', n: wells, max: 0 }; const G = g.ground;
          if (home) { if (home === 1) { AG.x += clamp(HOME - 0.4 - AG.x, -3 * dt, 3 * dt); if (abs(AG.x - HOME + 0.4) < 0.1) { home = 2; put(AG, 'sews'); g.ev({ k: 'agda11', how: 'sews', n: 0, x: AG.x, y: AG.y }); } } else if (AG.t > 2 && home === 2) { home = 3; put(CO, 'sewn'); finish(g); } else CO.k = min(1, AG.t / 1.8); return; }
          if (AG.state === 'pokes' && AG.t > 0.5) put(AG, 'works'); if (g.phase !== 'fight') { put(AG, 'walks'); at = -1; const to = T.x - 1.6; AG.face = to >= AG.x ? 1 : -1; if (abs(to - AG.x) > 0.3) { const v = abs(to - AG.x) > 4 ? 5.4 : 3.2; AG.x += clamp(to - AG.x, -v * dt, v * dt); AG.k += dt * v; } AG.y += (2.7 - AG.y) * min(1, dt * 2); if (last && near(T, HOME, 2.7) < 2) { home = 1; g.nextAt = null; g.say('at the corner'); } return; }
          /* in a fight she walks straight on through it. 26 seconds are enough for everybody, she thinks */
          const x1 = G.x1 - 2.2, L = living(g); if (at < 0) { at = 0; AG.v = max(0.2, (x1 - max(AG.x, G.x0 + 1)) / 27); AG.x = max(AG.x, G.x0 + 1); put(AG, 'works'); }
          if (AG.x >= x1 - 0.05) { if (AG.state !== 'well') { put(AG, 'well'); if (!at) { at = 1; wells++; g.ev({ k: 'agda11', how: 'well', n: wells, x: AG.x, y: AG.y }); g.say(wells > 1 ? 'well again' : 'well'); } } return; }
          const b = L.find(e => !e.enter && !(e.stumble > 0) && e.x > AG.x - 0.2 && e.x < AG.x + 1.5 && abs(e.y - AG.y) < 1.1); if (b && AG.state !== 'pokes' && !(AG.wait > g.t)) { AG.wait = g.t + 3.4; put(AG, 'pokes'); AG.n++; knock(g, b, b.hpMax * 0.06); if (!b.dead) dizzy(g, b, 1.8); g.ev({ k: 'agda11', how: 'poke', n: AG.n, x: b.x, y: b.y }); S.say('she has a needle'); }
          if (AG.state === 'works') { AG.x = min(x1, AG.x + AG.v * dt); AG.k += dt * 1.4; } wind -= dt; if (wind <= 0) { wind = 10; S.D.wind(-1); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !wells ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-8 Twelve Too Few: a fold opens only while the sail breathes out */
  '11-8': {
    teach: ['folds11'],
    attach: g => town(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NEED = 6, IN = 2.4, OUT = 3.6, FO = [-11.2, -6.7, -2.2, 2.3, 6.8, 11.3].map((d, n) => add(g, { kind: 'fold11', x: C + d, y: 0.4, n, k: 0, two: 0, state: 'shut', tap: 1 })), BR = add(g, { kind: 'breath11', x: C, y: 0, k: 0, state: 'in' }), cards = 1 + Math.floor(g.rnd() * 4);
      let opened = 0, ask = null, again = 0, on = 0, t = 0, done = 0, doneAt = 0, side = 1, inside = 12; quiet(g, S, { x: 7, what: 'cards11', gift: { points: 2 } });
      const M = waves(g, [[['luffling', 3], ['dampling', 1]], [['keelover', 1], ['luffling', 2]], [['dampling', 2], ['sternlamp', 1]], [['luffling', 4]], [['keelover', 1], ['dampling', 1]]], { every: 16 });
      const shut = () => FO.filter(q => q.state !== 'open'), out = () => BR.state === 'out';
      const R = { goal: null, wake() { on = 1; g.say('the sail breathes'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } ask = shut().find(q => abs(o.x - q.x) < 1.6 && o.y < 2.1) || null; if (!ask) return false; T.focus = null; g._walk(ask.x, 1.7, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); else if (opened < NEED) { const s = g.stage.groups[0]; g._enter('luffling', 1, { hp: s.hp, attack: s.attack }); g._enter('luffling', -1, { hp: s.hp, attack: s.attack }, 0.5); } return true; },
        step(dt) {
          R.goal = { kind: 'inside11', n: inside, max: 0 }; if (done) { if (done === 1 && g.t - doneAt > 1.6) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight') return; M.step(dt); t += dt; const len = out() ? OUT : IN; BR.k = min(1, t / len);
          if (t >= len) { t = 0; put(BR, out() ? 'in' : 'out'); g.ev({ k: 'breath11', how: BR.state, x: T.x, y: 1 }); if (out()) { side = -side; S.D.wind(side, 7); S.say('now it breathes out'); for (const q of shut()) if (!(q.nap > g.t)) put(q, 'loose'); } else for (const q of shut()) { if (q.k > 0.3) { q.k = 0; again++; g.ev({ k: 'fold11', how: 'shuts', n: again, x: q.x, y: q.y }); S.say('it closes again'); } put(q, 'shut'); } }
          const at = ask && ask.state === 'loose' && near(T, ask.x, 1.7) < 1.3 ? ask : null; if (ask && ask.state === 'open') ask = null; for (const q of shut()) if (q !== at && q.state === 'loose' && q.k > 0) q.k = max(0, q.k - dt * 0.4);
          if (at) { if (!at.k) g.ev({ k: 'fold11', how: 'pulls', n: at.n, x: at.x, y: at.y }); at.k += dt / 1.15; if (at.k >= 1) {
            if (at.n === cards && !at.cards) { at.cards = 1; at.k = 0; at.nap = g.t + 7; put(at, 'shut'); ask = null; g.ev({ k: 'fold11', how: 'cards', n: at.n, x: at.x, y: at.y }); g.say('after this round'); }
            else { at.k = 1; at.tap = 0; put(at, 'open'); opened++; inside -= 2; ask = null; g._points(1); for (let i = 0; i < 2; i++) add(g, { kind: 'folk11', x: at.x - 0.3 + i * 0.8, y: 1.1 + i * 0.4, n: opened * 2 - 2 + i, to: at.x < C ? -1 : 1, state: 'walks' }); g.ev({ k: 'fold11', how: 'open', n: opened, x: at.x, y: at.y }); g.say('fold ' + opened); if (opened >= NEED) { done = 1; doneAt = g.t; g._second = null; g.nextAt = null; over(g); return; } } } }
          for (const q of g.things) if (q.kind === 'folk11') { q.x += q.to * dt * 1.5; if (q.t > 9) q.gone = true; } const b = shut().filter(q => !(q.nap > g.t)).sort((a, c) => abs(a.x - T.x) - abs(c.x - T.x))[0]; g.nextAt = b && b !== ask && living(g).length < 3 ? { x: b.x, y: 1.7, exact: true } : null;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !again ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 11-9 The Mainsail: the washing blows the way of the next gust. The front of the team in the gust, and the sail shows its stitches */
  '11-9': {
    teach: ['gust11', 'seam11', 'wave11'],
    attach: g => town(g, S => {
      const T = g.team, C = g.stage.groups[0].x, WA = add(g, { kind: 'washing11', x: C, y: 0.2, k: 0, state: 'hangs' }), GU = add(g, { kind: 'gust11', x: 0, y: 0, side: 1, k: 0, state: 'off' }), SE = add(g, { kind: 'seam11', x: C, y: 1.2, k: 0, state: 'high' }), BIG = add(g, { kind: 'big11', flat: 1, x: C, y: 3.8, k: 0, state: 'off' });
      let K = null, ph = 1, firm = 0, flew = 0, low = 0, act = null, next = 4.4, turn = 0, side = 1, CV = null, patch = [];
      const lower = sec => { low = max(low, sec); K.low11 = 1; if (SE.state !== 'low') { put(SE, 'low'); g.ev({ k: 'low11', how: 'low', x: K.x, y: K.y }); S.say('the stitches are open'); } g._warnT = max(g._warnT, sec * 0.8); };
      const gust = () => { const G = g.ground; side = g.rnd() < 0.62 ? -side : side; act = { what: 'gust', t: 0, dur: ph > 2 ? 1.7 : 2.1 }; GU.side = side; GU.x = side > 0 ? G.x1 - 0.9 : G.x0 + 0.9; GU.y = g.rnd() < 0.5 ? 1.6 : 5.9; GU.k = 0; put(GU, 'warn'); put(WA, 'blows'); WA.k = side; calm(g, K); hold(K); g._move(K, 'windup'); K.mt = 0; g.ev({ k: 'gust11', how: 'warn', n: firm, side, x: GU.x, y: GU.y }); S.say('the washing blows'); };
      const blows = () => { const ok = faces(T, GU.x, GU.y) && g._up() > 0; put(GU, 'blows'); act = { what: 'after', t: 0, dur: 0.9 }; letgo(K); g._move(K, 'hit'); K.mt = 0; S.D.wind(-side, 12);
        if (ok) { firm++; g._points(1); g.ev({ k: 'gust11', how: 'firm', n: firm, side, x: T.x, y: T.y }); g.say(firm === 4 ? 'four gusts' : 'firm'); lower(5.2); }
        else { flew++; carry(g, S, -side * 5.5, (3.8 - T.y) * 0.4); g._way.length = 0; T.approach = false; T.focus = null; for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.9); g._hurtHero(h, K, 0.55, 'byStar'); } g.ev({ k: 'gust11', how: 'carried', n: flew, side, x: T.x, y: T.y }); g.say(flew > 1 ? 'carried again' : 'carried'); lower(2.4); } };
      /* a fold comes down. Who is under it sits inside, until the others cut the seam */
      const cover = () => { const a = AT(K, 'Fold'); act = { what: 'cover', t: 0, dur: 1.75 }; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; red(g, K, a, { shape: 'circle', x: T.x, y: T.y, r: a.size, dur: 1.75 }); g.ev({ k: 'cover11', how: 'warn', n: 0, x: T.x, y: T.y }); S.say('a fold comes down'); };
      const shutIn = q => { const L = g.heroes.filter(h => !h.down && hyp(h.x - q.x, h.y - q.y) < q.r); if (!L.length) { lower(4.2); g.ev({ k: 'cover11', how: 'down', n: 0, x: q.x, y: q.y }); S.say('an empty fold'); return; } const all = L.length >= g._up(), M1 = all ? L.slice(1) : L; for (const h of M1) away(g, h); CV = { L: M1, k: 0, t: 0, all, q: add(g, { kind: 'cover11', x: q.x, y: clamp(q.y, 1.4, 6.2), k: 0, L: M1.map(h => h.i), state: 'shut' }) }; g.ev({ k: 'cover11', how: 'down', n: M1.length, x: q.x, y: q.y }); g.say(M1.length > 1 ? 'inside the fold' : 'one is inside'); if (!M1.length) { CV.q.gone = true; CV = null; } };
      const opens = how => { const q = CV.q, L = CV.L; CV = null; put(q, 'open'); q.gone = true; L.forEach((h, i) => { back(g, h, q.x + (i - 1) * 0.8, q.y + 0.4, how === 'cut' ? 1 : 0.88); if (how === 'cut') g._gain(h, 12); }); g.ev({ k: 'cover11', how: 'open', n: L.length, x: q.x, y: q.y }); S.say(how === 'cut' ? 'the seam is cut' : 'it counts them'); };
      const patches = () => { const a = AT(K, 'Sixty Patches'), G = g.ground, n = ph > 2 ? 6 : 5, s = T.x > C ? -1 : 1; act = { what: 'patches', t: 0, dur: 0.5 * n + 1.5 }; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; patch = []; for (let i = 0; i < n; i++) patch.push({ at: 0.45 * i, x: clamp(T.x + s * i * 2.5 - s * 1.2, G.x0 + 1.5, G.x1 - 1.5), y: clamp(T.y + (i % 2 ? 1.5 : -1.1) * (i ? 1 : 0), 1.2, 6.4), a }); S.say('sixty patches'); };
      const big = () => { act = { what: 'big', t: 0, dur: 1.9 }; calm(g, K); hold(K); g._move(K, 'windup'); K.mt = 0; BIG.k = 0; put(BIG, 'warn'); g.ev({ k: 'big11', how: 'warn', x: C, y: 3.8 }); S.say('a wave from the middle'); };
      const wave = () => { put(BIG, 'runs'); letgo(K); g._move(K, 'hit'); K.mt = 0; const ok = hyp(T.x - C, T.y - 3.8) < 1.4 || faces(T, C, 3.8); act = { what: 'after', t: 0, dur: 1 }; if (ok) { g._points(1); g.ev({ k: 'big11', how: 'parted', x: T.x, y: T.y }); g.say('the wave parts'); lower(4); } else { carry(g, S, (T.x > C ? 1 : -1) * 3.5, 0); g._way.length = 0; T.approach = false; T.focus = null; for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.8); g._hurtHero(h, K, 0.8, 'byStar'); } g.ev({ k: 'big11', how: 'hit', x: T.x, y: T.y }); S.say('the wave takes them'); lower(1.6); } };
      const all = () => { const a = AT(K, 'All of You'); act = { what: 'all', t: 0, dur: 2.5 }; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; red(g, K, a, { shape: 'circle', x: C, y: 3.8, r: a.size, dur: 2.5 }); g.say('all of you'); };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'mainsail'); g.say('hush'); }, walk: e => e === K && !e.enter,
        damage: (h, e, n) => e === K ? n * (low > 0 ? 1.3 : 0.55) : n,
        red(q) { if (!K || q.e !== K || !q.a) return; if (q.a.name === 'Fold') { act = { what: 'after', t: 0, dur: 0.8 }; letgo(K); shutIn(q); } else if (q.a.name === 'All of You') { act = { what: 'after', t: 0, dur: 1 }; letgo(K); lower(5.5); S.say('it feels around'); } else if (q.a.name === 'Sixty Patches') g.ev({ k: 'patch11', n: 1, x: q.x, y: q.y }); },
        step(dt) {
          if (!K) return; R.goal = { kind: 'firm11', n: min(4, firm), max: 4 }; if (WA.state === 'blows' && WA.t > 3) put(WA, 'hangs'); if (GU.state === 'blows' && GU.t > 1) put(GU, 'off'); if (BIG.state === 'runs' && BIG.t > 1.1) put(BIG, 'off');
          if (CV) { CV.t += dt; const at = near(T, CV.q.x, CV.q.y) < 1.9 && g._up() > 0; CV.k = at ? CV.k + dt / 1.1 : max(0, CV.k - dt * 0.4); CV.q.k = min(1, CV.k); if (CV.k >= 1 || K.dead) opens('cut'); else if (CV.t > (CV.all ? 3 : 8)) opens('late'); }
          if (K.dead) { put(GU, 'off'); put(BIG, 'off'); return; } if (K.enter) return; K.x += (C - K.x) * min(1, dt * 4); K.y += (1.5 - K.y) * min(1, dt * 4); K.vx = K.vy = 0;
          if (low > 0) { low -= dt; if (low <= 0) { K.low11 = 0; put(SE, 'high'); g.ev({ k: 'low11', how: 'high', x: K.x, y: K.y }); } } SE.k += ((low > 0 ? 1 : 0) - SE.k) * min(1, dt * 5);
          const w = K.hp > K.hpMax * 0.65 ? 1 : K.hp > K.hpMax * 0.3 ? 2 : 3; if (w > ph && (!act || act.what === 'after') && !K.star) { ph = K.phase = w; next = 1.4; turn = 0; g.ev({ k: 'phase', enemy: K.id, n: w }); g.say(w > 2 ? 'who is falling' : 'so many'); const s = g.stage.groups[0]; for (let i = 0; i < 3; i++) g._enter('luffling', i % 2 ? 1 : -1, { hp: 1, attack: s.attack * 0.9 }, i * 0.5); }
          for (let i = patch.length - 1; i >= 0; i--) { const p = patch[i]; p.at -= dt; if (p.at <= 0) { red(g, K, p.a, { shape: 'circle', x: p.x, y: p.y, r: p.a.size, dur: 1.25 }); patch.splice(i, 1); } }
          if (act) { act.t += dt; g._warnT = max(g._warnT, 0.5); GU.k = act.what === 'gust' ? min(1, act.t / act.dur) : GU.k; BIG.k = act.what === 'big' ? min(1, act.t / act.dur) : BIG.k; if (act.what === 'gust' && act.t >= act.dur) blows(); else if (act.what === 'big' && act.t >= act.dur) wave(); else if (act.what === 'patches' && act.t >= act.dur) { letgo(K); act = null; next = 2.2; } else if (act.what === 'after' && act.t >= act.dur) { act = null; next = ph > 2 ? 2.6 : ph > 1 ? 3.2 : 4; g._move(K, 'idle'); } else if (act.t > 5) { act = null; letgo(K); next = 2; } return; }
          if (K.star || K.wind || K.stumble > 0 || g.cut || g.reds.some(q => q.e === K)) return; next -= dt; if (next > 0 || low > 0.4) return; const LIST = ph === 1 ? ['gust', 'cover', 'gust', 'gust', 'cover'] : ph === 2 ? ['big', 'gust', 'patches', 'gust', 'cover'] : ['all', 'gust', 'big', 'patches', 'gust', 'cover'], m = LIST[turn++ % LIST.length]; if (m === 'cover' && (CV || g._up() < 2)) { gust(); return; } ({ gust, cover, big, patches, all })[m]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && firm >= 4 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.05, byRed: 1.05 })
  }
};
root.HZR11 = { town, deck, faces, away, back, carry, over };
Object.assign(OLD, RULES); root.HZRULES = OLD; if (node) module.exports = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
