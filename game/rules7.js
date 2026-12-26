/* Horizons: the small rules of the nine stages of chapter 7 "Undelivered" (CH7.md). No drawing, no DOM. Loaded after rules6.js, takes the helpers HZR4 and HZR6 and adds '7-1' to '7-9' to HZRULES.
 * wood() = what bark, moths and parcels do, the same in all stages of the chapter: a curlbark rolls in a straight line. Turned to in time, it rolls back the way it came. A tree in its way holds it, open, for two seconds.
 *   A wordmoth that lands its Eat a Word eats the word of one skill (hero.skills[n].blank = id of the moth). The skill comes back when the moth falls. A parcelmite that is beaten opens and gives health; left alone for 20 seconds it runs off.
 * Things (g.things) that are new: tree7 {n,state: stands|hit}, gift7 {n}, warden7 {n,state: swings|calls}, light7 {rx,ry}, shade7 {sx,sy}, gate7 {state: shut|open}, post7 {state: lit|covered|off}, dark7 {k}, word7 {text}, cart7, ilo7 {lamp,state: walks|waits|covers|out|home,go}, bigtree7,
 *   climber7 {k}, letter7 {n,state: falls|lies|taken|eaten}, crank7 {k,n}, bridge7 {n,state: folded|open}, wind7 {dir,left,state: blows|turns}, heap7 {r,left}, seal7, sheet7 {side}, hill7.
 * Events that are new: rolls {back,x,y}, stuck7 {n,x,y}, bowl {x,y}, blank {hero,slot,x,y}, word7 {how:'back',hero,slot,x,y}, parcel {how:'opens'|'runs',n,x,y}, seen7 {n,x,y}, dark {how:'on'|'off'}, gate7 {x,y}, says7 {text,x,y}, reads {x,y}, lamp7 {how:'cover'|'open'|'out'|'on'|'bite',x,y}, ilo {how:'goes'|'home',x,y},
 *   swallow {hero,x,y}, spit {hero,x,y}, boxdown {x,y}, letter {how:'falls'|'taken'|'eaten',n,x,y}, crank {how:'turns'|'part'|'back'|'done',n,x,y}, wind {dir,how:'turns'|'warn'}, gallop {x,y}, edge7 {n,x,y}, folds {n}, places7, unfold {x,y}, passes7 {n,x,y}, stops7 {seal,x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules6.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet, comes } = K4, { office, near, still } = K6;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n);

/* ===================================================================== bark, moths and parcels */
const ROLL = { far: 7, speed: 13, stuck: 2.4 }, BLANK = 15, PARCEL = 20;
function wood(g, S) {
  const T = g.team, W = { trees: [], stuck: 0, bark: 0, caught: 0, off: 0, eaten: 0, light: null, letters: null };
  const fresh = e => { const f = e.move === 'hit' && (e._wm !== 'hit' || e.mt < e._wt); e._wm = e.move; e._wt = e.mt; return f; };
  W.tree = (x, y, o) => { const t = add(g, Object.assign({ kind: 'tree7', x, y, n: W.trees.length, state: 'stands' }, o)); W.trees.push(t); return t; };
  /* a wheel of bark: straight on, until a tree or the edge of the place holds it */
  W.roll = (e, dir, back) => {
    const G = g.ground, dx = Math.cos(dir), dy = Math.sin(dir); let len = ROLL.far, hit = null; for (const t of W.trees) { const a = (t.x - e.x) * dx + (t.y - e.y) * dy, b = abs(-(t.x - e.x) * dy + (t.y - e.y) * dx); if (a > 0.5 && a < ROLL.far + 2.6 && b < 1.7 && (!hit || a < len)) { hit = t; len = a; } }
    const x1 = hit ? hit.x - dx * 0.35 : clamp(e.x + dx * len, G.x0 + 0.7, G.x1 - 0.7), y1 = hit ? hit.y - dy * 0.35 : clamp(e.y + dy * len, 0.6, 7); e.roll7 = { x0: e.x, y0: e.y, x1, y1, t: 0, dur: max(0.22, hyp(x1 - e.x, y1 - e.y) / ROLL.speed), hit, back, had: {} };
    if (!back) { calm(g, e); hold(e); } g.ev({ k: 'rolls', back: back ? 1 : 0, x: e.x, y: e.y }); if (back) S.say('it rolls back');
  };
  const rolls = (e, dt) => {
    const q = e.roll7; q.t += dt; const k = min(1, q.t / q.dur); e.x = q.x0 + (q.x1 - q.x0) * k; e.y = q.y0 + (q.y1 - q.y0) * k; e.face = q.x1 > q.x0 ? 1 : -1; g._move(e, 'roll');
    if (q.back) for (const o of living(g)) if (o !== e && !o.enter && !o.boss && !q.had[o.id] && hyp(o.x - e.x, o.y - e.y) < o.r + 0.75 && o.z < 1) { q.had[o.id] = 1; knock(g, o, o.hpMax * 0.1); if (!o.dead) dizzy(g, o, 1.7); g.ev({ k: 'bowl', x: o.x, y: o.y }); S.say('bowling'); }
    if (k < 1) return; e.roll7 = null; letgo(e); if (q.hit) { W.stuck++; put(q.hit, 'hit'); q.hit.t = 0; dizzy(g, e, ROLL.stuck); e.open7 = ROLL.stuck; g.ev({ k: 'stuck7', n: W.stuck, x: e.x, y: e.y }); S.say('first tree'); if (W.stuck === 3) S.say('third tree'); } else if (q.back) { g._move(e, 'stun'); } else { e.rest = 0.7; g._move(e, 'idle'); }
  };
  /* the word of a skill */
  const back = (h, s, x, y) => { const k = h.skills[s]; if (!k || !k.blank) return; k.blank = 0; g.ev({ k: 'word7', how: 'back', hero: h.i, slot: s, x, y }); };
  W.blank = (h, e) => { if (e.word7) return; const l = h.skills.map((k, i) => [k, i]).filter(q => !q[0].hidden && !q[0].blank); if (!l.length) return; const s = l[Math.floor(g.rnd() * l.length)][1]; h.skills[s].blank = e.id; e.word7 = { h: h.i, s, left: BLANK }; g.ev({ k: 'blank', hero: h.i, slot: s, x: e.x, y: e.y }); S.say('blank'); };
  const goTo = (e, x, y, v, dt) => { const dx = x - e.x, dy = y - e.y, d = hyp(dx, dy); if (d < 0.1) return 0; const m = min(d, v * (e.fx.slow > 0 ? 0.6 : 1) * dt) / d; e.x += dx * m; e.y += dy * m; if (abs(dx) > 0.2) e.face = dx > 0 ? 1 : -1; if (e.hurtT <= 0) g._move(e, 'walk'); return d; }; W.goTo = goTo;
  W.walk = (e, dt) => { if (e.kind !== 'wordmoth' || e.enter) return false; const p = W.lure && W.lure(e, dt); if (!p) return false; e.small = 9; const d = goTo(e, p.x, p.y, p.v || 4.6, dt); if (d < 0.35 && p.at) p.at(dt); return true; };
  W.step = dt => {
    for (const e of g.enemies.slice()) {
      if (e.dead) { if (e.roll7) e.roll7 = null; continue; } if (e.open7 > 0) e.open7 -= dt; if (!e.awake || e.enter) { fresh(e); continue; } const f = fresh(e);
      if (e.roll7) { rolls(e, dt); continue; }
      if (e.kind === 'curlbark') { if (f && e.attack === 'Roll Out' && !(e.stumble > 0)) W.roll(e, e.dir, 0); }
      else if (e.kind === 'wordmoth') { e.shine = e.word7 ? 1 : 0; const q = e.word7; if (q) { q.left -= dt; if (q.left <= 0 || g.heroes[q.h].down) { back(g.heroes[q.h], q.s, e.x, e.y); e.word7 = null; } } }
      else if (e.kind === 'parcelmite' && !e.keeps) { if (e.left7 === undefined) e.left7 = PARCEL; if (g.phase === 'fight') e.left7 -= dt; if (e.left7 < 5) S.say('wants to go'); if (e.left7 <= 0 && !(e.stumble > 0) && !e.star) { const s = e.x > T.x ? 1 : -1; calm(g, e); W.off++; g.ev({ k: 'parcel', how: 'runs', n: W.off, x: e.x, y: e.y }); g._leave(e); e.fled = s; e.keep = true; S.say('runs off'); } }
    }
    for (const q of g.things) if (q.kind === 'gift7' && q.t > 1.5) q.gone = true; else if (q.kind === 'tree7' && q.state === 'hit' && q.t > 1.6) put(q, 'stands');
  };
  W.turned = (e, a) => { if (e.kind === 'curlbark' && a.name === 'Roll Out') W.roll(e, Math.atan2(e.y - T.y, e.x - T.x), 1); };
  W.damage = (h, e, n) => e.open7 > 0 ? n * 1.6 : n;
  W.hurt = (h, e, how) => { if (e && e.kind === 'wordmoth' && how === 'byStar' && e.attack === 'Eat a Word') W.blank(h, e); };
  W.die = e => {
    if (e.word7) { back(g.heroes[e.word7.h], e.word7.s, e.x, e.y); e.word7 = null; S.say('word back'); }
    if (e.kind === 'parcelmite' && !e.left) { W.caught++; add(g, { kind: 'gift7', x: e.x, y: e.y, n: W.caught, state: 'opens' }); for (const h of g.heroes) if (!h.down) g._heal(h, h.hpMax * 0.03, h); g.ev({ k: 'parcel', how: 'opens', n: W.caught, x: e.x, y: e.y }); S.say('first parcel'); if (W.got) W.got(W.caught); }
  };
  return W;
}
/* puts the parts together: the helpers of chapter 4, paper and ink of chapter 6, the wood, and the own hooks of the stage */
function forest(g, make, force) {
  return stage(g, S => {
    const N = S.N = office(g, S), W = S.W = wood(g, S), R = make(S), q = Object.assign({}, R);
    R.step = dt => { N.step(dt); W.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { N.red(r); if (q.red) q.red(r, any); }; R.die = e => { N.die(e); W.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { N.turned(e, a); W.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!e.roll7 || q.walk && q.walk(e, dt, gap) || W.walk(e, dt) || N.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = W.damage(h, e, N.damage(h, e, n)); return q.damage ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { N.hurt(h, e, how); W.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
/* more enemies for a place that is held: L = lists of [id, number] */
function waves(g, L, o) { const q0 = g.stage.groups[0]; let w = 0, age = 0; const M = { left: () => L.length - w, send() { const l = L[w++]; age = 0; let k = 0; for (const [id, n] of g._cut(l)) for (let i = 0; i < n; i++, k++) g._enter(id, o && o.side || (k % 2 ? -1 : 1), { hp: q0.hp, attack: q0.attack * 1.05 }, (k >> 1) * 1.2); g.ev({ k: 'more', from: o && o.side ? 'left' : 'both' }); g.say('wave ' + (w + 1)); }, step(dt) { age += dt; if (w < L.length && (age > (o && o.every || 22) || age > 5 && living(g).length <= 1)) M.send(); } }; return M; }
const finish = g => { g.phase = 'fight'; g.nextAt = null; g._clear(); };
const RULES = {
  /* =================================================================== 7-1 The Wrong Door: three wardens swing their lamps. From one dark place to the next */
  '7-1': {
    teach: ['lamps7'],
    attach: g => forest(g, S => {
      const T = g.team, W = S.W, HOME = g.stage.len - 4, LI = [], SH = [], WA = [], SE = add(g, { kind: 'seen7', state: 'on', k: 0 }), GA = add(g, { kind: 'gate7', x: HOME + 0.8, y: 0.8, state: 'shut' }); let seen = 0, alarm = 0, found = 0, passed = 0, rest = 0, home = 0; quiet(g, S, { x: 51, what: 'bench', gift: { health: 0.12, points: 1 } });
      [[12, 0.95, 0], [43, 0.85, 1.6], [74, 1.12, 0.7]].forEach(([cx, w, ph], n) => { WA.push(add(g, { kind: 'warden7', x: cx, y: 0.7, n, state: 'swings', face: 1 })); LI.push(add(g, { kind: 'light7', flat: 1, cx, w, ph, n, x: cx, y: 3.9, rx: 2.15, ry: 3.5, state: 'on' })); SH.push(add(g, { kind: 'shade7', x: cx + 0.2, y: 2.5, sx: cx + 0.2, sy: 3.5, n: n * 2, state: 'shade', tap: 1 }), add(g, { kind: 'shade7', x: cx - 6.9, y: 2.2, sx: cx - 6.9, sy: 3.2, n: n * 2 + 1, state: 'shade', tap: 1 })); });
      const lit = (x, y) => LI.find(l => l.state === 'on' && hyp((x - l.x) / l.rx, (y - l.y) / l.ry) < 1), dark = () => SH.some(p => hyp(T.x - p.sx, T.y - p.sy) < 1.25);
      const R = { goal: null,
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('to the gate'); return true; },
        wake(q, i) { const n = living(g).length; if (!alarm) { for (const e of g.enemies) if (!e.dead && e.awake) dizzy(g, e, 3.8); g._points(2); g.ev({ k: 'surprise', n, x: T.x + 3, y: 3.8 }); g.say(i ? 'not seen 2' : 'not seen'); } else { g._enter('nayblock', -1, { hp: 1, attack: 1.4 }, 0.4); g.say(i ? 'seen fight 2' : 'seen fight'); } alarm = 0; seen = 0; },
        step(dt) {
          R.goal = { kind: 'lamps', n: passed, max: 3 }; for (const l of LI) { const s = Math.sin(l.w * g.t + l.ph); l.x = l.cx + 4.3 * (l.n === 2 ? s * 0.86 + 0.14 * Math.sin(3 * (l.w * g.t + l.ph)) : s); WA[l.n].swing = (l.x - l.cx) / 4.3; WA[l.n].face = l.x > l.cx ? 1 : -1; if (WA[l.n].state === 'calls' && WA[l.n].t > 2) put(WA[l.n], 'swings'); }
          if (home) { if (home === 1 && GA.t > 1.1) { home = 2; finish(g); } return; } for (const p of SH) p.tap = g.phase === 'fight' ? 0 : 1; if (g.phase === 'fight') { SE.k = seen = 0; return; }
          if (T.x > HOME - 1) { home = 1; put(GA, 'open'); g.ev({ k: 'gate7', x: GA.x, y: GA.y }); g.say('the gate'); return; } while (passed < 3 && T.x > LI[passed].cx + 6.6) { passed++; g._points(1); g.ev({ k: 'passes7', n: passed, x: T.x, y: T.y }); S.say(passed === 3 ? 'three lamps' : 'past a lamp'); } if (T.x > 66) S.say('he hums');
          if (rest > 0) { rest -= dt; SE.k = seen = 0; return; } const l = lit(T.x, T.y), d = dark(); if (d && l) S.say('in the dark'); if (l && !d) seen += dt / 0.42; else seen = max(0, seen - dt / 0.8); SE.x = T.x; SE.y = T.y; SE.k = min(1, seen);
          if (seen >= 1) { seen = 0; rest = 3.4; alarm = 1; found++; const w = WA[l.n]; put(w, 'calls'); g.ev({ k: 'seen7', n: found, x: w.x, y: w.y }); S.say('seen'); S.N.no(T.x, T.y, 0); for (const h of g.heroes) bruise(g, h, 0.05); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), found ? 0 : 1] }; void W; return R;
    })
  },
  /* =================================================================== 7-2 White Trees: turn to the rolling bark, and the tree behind it does the rest */
  '7-2': {
    teach: ['bark'],
    attach: g => forest(g, S => {
      const W = S.W; g.stage.groups.forEach((q, i) => [[-8.5, 1.5], [-8.9, 4.1], [-8.3, 6.7], [-2.6, 0.7], [3.4, 0.7], [8.4, 1.6], [8.9, 4.0], [8.2, 6.6]].forEach((p, n) => W.tree(q.x + p[0] + (i % 2 ? 0.3 : 0), p[1], { look: (n + i * 3) % 4 }))); quiet(g, S, { x: 29, what: 'marks', gift: { health: 0.15 } });
      const R = { goal: null, step() { R.goal = { kind: 'trees', n: min(4, W.stuck), max: 4 }; if (W.stuck >= 4) S.say('four trees'); }, end: won => [won ? 1 : 0, nobodyFell(g), W.stuck >= 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 7-3 Nine Hundred Love Letters: after each big attack comes a P.S. Then she reads her own wing */
  '7-3': {
    teach: ['ps'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[1].x, P = add(g, { kind: 'post7', x: C, y: 0.8, state: 'lit' }), DK = add(g, { kind: 'dark7', flat: 1, state: 'off', k: 0 }); let K = null, base = null, ph = 1, ps = 0, more = 0, hits = 0, lands = 0, said = 0, moths = 0, sat = 0; quiet(g, S, { x: 28, what: 'nest', gift: { ult: 12, points: 1 } });
      const TEXT = [['MY DEAREST', 'THE WEATHER IS FINE', 'I COUNT THE DAYS', 'WRITE SOON'], ['IT IS NOT YOUR FAULT', 'PLEASE SEND BACK MY BOOKS', 'I KEPT YOUR HAT', 'FAREWELL']], says = t => { for (const q of g.things) if (q.kind === 'word7') q.gone = true; add(g, { kind: 'word7', x: K.x, y: K.y, z: 3.6, text: t, e: K.id, state: 'floats' }); g.ev({ k: 'says7', text: t, x: K.x, y: K.y }); };
      const fresh = () => { const f = K.move === 'hit' && (K._m9 !== 'hit' || K.mt < K._t9); K._m9 = K.move; K._t9 = K.mt; return f; }, sits = () => lands > 0;
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'my_dearest'); base = comes(g, K, () => ph > 1 ? 3 : 2.6, 3.6); says('MY DEAREST'); },
        damage: (h, e, n) => e !== K ? n : sits() ? n * 1.5 : n * 0.82,
        hurt: (h, e, n, how) => { if (e === K && how === 'byRed' && K.attack === 'P.S.') { if (g.t - (K.psAt || -9) > 1) { K.psAt = g.t; K.psN = 0; } if (++K.psN === 2) { hits++; S.say('ps hits'); } } return n; },
        red(q) { if (!K || q.e !== K || q.a.name !== 'P.S.') return; if (more) { more = 0; ps = 0.5; return; } lands = ph > 1 ? 2.9 : 3.3; calm(g, K); hold(K); K.hopT = 0; sat = 0; g.ev({ k: 'reads', x: K.x, y: K.y }); S.say('she reads'); },
        step(dt) {
          if (!K) return; R.goal = { kind: 'ps', n: hits, max: 1 }; for (const q of g.things) if (q.kind === 'word7') { if (q.e === K.id) { q.x = K.x; q.y = K.y; } if (q.t > 2.6) q.gone = true; } if (DK.state === 'on') DK.k = min(1, DK.k + dt); else DK.k = max(0, DK.k - dt * 2);
          if (K.dead) { if (P.state === 'covered') { put(P, 'lit'); put(DK, 'off'); g.ev({ k: 'dark', how: 'off' }); } return; } const f = fresh();
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !sits()) { ph = K.phase = 2; put(P, 'covered'); put(DK, 'on'); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.ev({ k: 'dark', how: 'on' }); g.say('she covers the lamp'); }
          if (lands > 0) { lands -= dt; const G = g.ground, s = K.x > P.x ? 1 : -1, tx = clamp(P.x + s * 1.9, G.x0 + 1.5, G.x1 - 1.5); if (!sat && W0(K, tx, 2.5, 7, dt) < 0.3) sat = 1; K.z += ((sat ? 0 : K.d.fly) - K.z) * min(1, dt * 7); if (sat && (K.hurtT <= 0 || K.move !== 'hurt')) g._move(K, 'reads'); g._warnT = max(g._warnT, 0.9); if (lands <= 0) { lands = 0; letgo(K); K.rest = 0.7; g._move(K, 'idle'); } return; }
          if (K.z < K.d.fly && !K.hop && !(K.stumble > 0)) K.z = min(K.d.fly, K.z + dt * 3); if (K.stumble > 0) K.z = max(0.5, K.z - dt * 4);
          if (f && K.attack !== 'small' && K.attack !== 'P.S.') { ps = 0.75; more = ph > 1 ? 1 : 0; }
          if (ps > 0 && !(K.stumble > 0) && !(K.fx.stun > 0) && !K.wind && !K.star) { ps -= dt; g._warnT = max(g._warnT, 0.8); if (ps <= 0) { const a = AT(K, 'P.S.'); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; const dir = Math.atan2(T.y - K.y, T.x - K.x), dur = ph < 2 ? 1.85 : more ? 1.7 : 1.45, q = red(g, K, a, { shape: 'arc', x: K.x, y: K.y, dir, r: 4.7, ang: a.ang, dur }); K.dir = dir; K.wind = { a, t: 0, dur, red: q.id }; says(ph > 1 && !more ? 'P.P.S.' : 'P.S.'); S.say('ps'); } return; }
          if (!K.wind && !K.star && !(K.stumble > 0)) { base(dt); said -= dt; if (said <= 0) { said = g.range([6, 9]); const l = TEXT[ph - 1]; says(l[Math.floor(g.rnd() * l.length)]); } moths -= dt; if (ph > 1 && moths <= 0) { moths = 15; if (living(g).length < 3) g._enter('wordmoth', g.rnd() < 0.5 ? -1 : 1, { hp: 1, attack: 1.4 }, 0); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), hits > 1 ? 0 : 1] }; const W0 = (e, x, y, v, dt) => S.W.goTo(e, x, y, v, dt); return R;
    })
  },
  /* =================================================================== 7-4 This Side Up: catch the parcels before they run off */
  '7-4': {
    teach: ['parcel'],
    attach: g => forest(g, S => {
      const W = S.W; add(g, { kind: 'cart7', x: 41, y: 0.9, state: 'lies' }); let extra = 0; quiet(g, S, { x: 28.5, what: 'socks', gift: { health: 0.15 } }); W.got = n => { if (n === 5) g.say('five parcels'); else if (n === 10) S.say('ten parcels'); };
      const R = { goal: null, hold() { if (g.wave < g.waves || W.caught >= 5 || extra > 5) return false; extra++; g._enter('parcelmite', extra % 2 ? 1 : -1, { hp: 1.2, attack: 1.8 }, 0); S.say('one more parcel'); return true; }, step() { R.goal = W.caught < 5 ? { kind: 'parcels', n: W.caught, max: 5 } : { kind: 'parcels', n: min(10, W.caught), max: 10 }; }, end: won => [won ? 1 : 0, nobodyFell(g), W.caught >= 10 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 7-5 Follow the Thread: Ilo walks in front with a small lamp. The moths want it. A tap on him covers it */
  '7-5': {
    teach: ['ilolamp'],
    attach: g => forest(g, S => {
      const T = g.team, W = S.W, HOME = g.stage.len - 5, I = add(g, { kind: 'ilo7', x: 5, y: 2.6, state: 'walks', face: 1, lamp: 100, go: 0, cover: 0 }); add(g, { kind: 'bigtree7', x: HOME + 2.2, y: 0.6, state: 'stands' }); let last = 0, home = 0, outs = 0, out = 0, bites = 0; quiet(g, S, { x: 43, what: 'kite', gift: { health: 0.12, points: 1 } });
      const step = (x, y, v, dt) => { const dx = x - I.x, dy = y - I.y, d = hyp(dx, dy); if (d < 0.12) { I.go = 0; return d; } const m = min(d, v * dt) / d; I.x += dx * m; I.y += dy * m; I.go = 1; if (abs(dx) > 0.2) I.face = dx > 0 ? 1 : -1; return d; }, cover = on => { I.cover = on ? 1 : 0; I.ct = 0; g.ev({ k: 'lamp7', how: on ? 'cover' : 'open', x: I.x, y: I.y }); if (on) S.say('he covers it'); };
      W.lure = e => { if (I.cover || out > 0 || e.word7 || g.phase !== 'fight' || e.star || e.wind) return null; const a = e.id * 2.4 + g.t * 1.3; return { x: I.x + Math.cos(a) * 0.55, y: clamp(I.y + 0.3 + Math.sin(a) * 0.3, 0.6, 7), v: 3.4, at: dt => { I.lamp = max(0, I.lamp - 7.5 * dt); I.bit = 0.25; bites += dt; if (bites > 1) { bites = 0; g.ev({ k: 'lamp7', how: 'bite', x: I.x, y: I.y }); S.say('they eat the light'); } } }; };
      const R = { goal: null,
        tap(o) { if (home || out > 0 || o.type !== 'go' || abs(o.x - I.x) > 0.95 || o.y > I.y + 0.9 || o.y < I.y - 3.2 || near(T, I.x, I.y) > 14) return false; cover(!I.cover); return true; },
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the big tree'); } if (I.cover) cover(0); open(g, HOME - 0.8, 3.4); return true; },
        damage: (h, e, n) => I.cover || out > 0 ? n * 0.85 : n,
        step(dt) {
          I.dark = I.cover || out > 0 ? 1 : 0; I.ct = (I.ct || 0) + dt; if (I.bit > 0) I.bit -= dt; R.goal = { kind: 'lamp7', n: Math.ceil(I.lamp / 20), max: 5 }; if (home) { if (home === 1 && I.t > 1.3) { home = 2; finish(g); } return; }
          if (out > 0) { out -= dt; if (out <= 0) { I.lamp = 45; put(I, 'walks'); g.ev({ k: 'lamp7', how: 'on', x: I.x, y: I.y }); S.say('it burns again'); } } else if (I.lamp <= 0) { outs++; out = 4; I.cover = 0; I.go = 0; put(I, 'out'); g.ev({ k: 'lamp7', how: 'out', x: I.x, y: I.y }); S.say('the lamp goes out'); } else I.lamp = min(100, I.lamp + dt * (I.cover ? 4 : g.phase === 'fight' ? 0.4 : 5));
          if (I.lamp < 45) S.say('tap ilo');
          if (g.phase === 'fight') { if (out <= 0) put(I, I.cover ? 'covers' : 'waits'); const G = g.ground, p = g.place || g.goal; if (hyp(I.x - T.x, I.y - T.y) > 13 || !p) { I.go = 0; return; } step(clamp(p.x - 2, G.x0 + 1, G.x1 - 1), 2, 3, dt); return; }
          if (out > 0 || I.cover) { I.go = 0; if (I.cover) { put(I, 'covers'); if (I.ct > 5) S.say('nobody can see'); } return; } if (I.state !== 'walks') put(I, 'walks'); if (I.x > HOME - 0.3) { home = 1; put(I, 'home'); I.go = 0; g.ev({ k: 'ilo', how: 'home', x: I.x, y: I.y }); g.say('the big tree'); return; }
          step(last ? HOME : min(HOME, max(I.x, T.x + 2.4)), 2.6, T.x - I.x > 5 ? 4.6 : last && near(T, I.x, I.y) > 7 ? 0 : 3.4, dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), outs ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 7-6 Ten Metres Up: the box is too high, until it has somebody inside */
  '7-6': {
    teach: ['highpost'],
    attach: g => forest(g, S => {
      const T = g.team, B7 = add(g, { kind: 'box7', state: 'high', x: 0, y: 0 }); let K = null, base = null, ph = 1, IN = null, inT = 0, longest = 0, used = 0, down = 0, next = 2, turn = 0, twice = 0, wakes = 0; quiet(g, S, { x: 28, what: 'birds', gift: { health: 0.15 } });
      const swallow = h => { IN = h; inT = 0; used = 0; h.inside = 1; h.atkT = -1; h.cast = null; h.target = null; h.shield = 0; for (const k in h.fx) h.fx[k] = 0; h.down = true; h.downLeft = 60; g._move(h, 'idle'); g._places(); put(B7, 'low'); B7.who = h.id; g.ev({ k: 'swallow', hero: h.i, x: K.x, y: K.y }); g.say('swallowed'); };
      const spit = () => { const h = IN; if (!h) return; IN = null; h.inside = 0; const s = T.x < K.x ? -1 : 1, G = g.ground; h.x = clamp(K.x + s * 2.4, G.x0 + 0.8, G.x1 - 0.8); h.y = clamp(K.y + 0.6, 0.8, 6.8); const hp = h.hp; g._rise(h, 1); h.hp = max(1, hp); if (h._v) { h._v.x = h.x; h._v.y = h.y; } g._gain(h, 22); if (!K.dead) dizzy(g, K, 1.6); put(B7, ph > 1 ? 'low' : 'high'); g.ev({ k: 'spit', hero: h.i, x: h.x, y: h.y }); S.say('spits'); next = max(next, 3); };
      const swing = second => { const a = AT(K, 'Box Swing'), G = g.ground, dir = Math.atan2(clamp(T.y - K.y, -1.4, 1.4), T.x - K.x); void G; calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; K.dir = dir; const q = red(g, K, a, { shape: 'line', x: K.x, y: K.y, dir, len: 6.8, w: 2.3, dur: second ? 1.1 : 1.6 }); K.wind = { a, t: 0, dur: q.dur, red: q.id }; S.say('box swing'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'old_highpost'); base = comes(g, K, () => ph > 1 ? 1.2 : 1.5, 2.9); },
        skill() { if (IN) { used++; if (used >= 3) S.say('three skills'); } },
        damage: (h, e, n) => e !== K ? n : down > 0 ? n * 1.5 : IN || ph > 1 ? n : n * 0.5,
        hurt: (h, e, n, how) => { if (e === K && how === 'byStar' && K.attack === 'Collection' && !IN && !h.down) K.wants = h; return n; },
        red(q) { if (!K || q.e !== K || q.a.name !== 'Box Swing') return; if (ph > 1 && !twice) { twice = 0.5; K.wind = null; hold(K); return; } twice = 0; down = ph > 1 ? 2.8 : 3.4; K.wind = null; hold(K); put(B7, 'lies'); const a = q.dir; B7.dx = Math.cos(a) * 3.2; g.ev({ k: 'boxdown', x: K.x + Math.cos(a) * 3.2, y: clamp(K.y + Math.sin(a) * 3.2, 0.6, 7) }); S.say('the box lies'); },
        step(dt) {
          if (!K) return; g._warnT = max(g._warnT, 1); B7.x = K.x; B7.y = K.y; R.goal = IN ? { kind: 'inbox', n: min(3, used), max: 3 } : { kind: 'boxlong', n: Math.round(longest), max: 8 }; if (K.dead) { if (IN) spit(); put(B7, 'off'); return; }
          /* the first bite comes at once, so that everybody sees what this box does */
          if (wakes < 1.1 && g.phase === 'fight') { wakes += dt; if (wakes >= 1.1) { const U = g.heroes.filter(h => !h.down); if (U.length > 1 && !IN) { calm(g, K); g._look(K, T.x); K.attack = 'Collection'; g._move(K, 'hit'); K.mt = 0; K.rest = 1.6; swallow(U[U.length - 1]); g._points(3); next = 3.2; } } }
          if (K.wants) { const h = K.wants; K.wants = null; if (!h.down && !IN && g._up() > 1) swallow(h); }
          if (IN) { inT += dt; longest = max(longest, inT); B7.t9 = inT; B7.used = used; IN.x = K.x; IN.y = K.y; IN.downLeft = max(1, 12 - inT); if (inT > 8) S.say('eight seconds'); if (used >= 3 || inT > 12) spit(); }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !(down > 0)) { ph = K.phase = 2; if (B7.state === 'high') put(B7, 'low'); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('on its knees'); }
          if (down > 0) { down -= dt; if (K.hurtT <= 0 || K.move !== 'hurt') g._move(K, 'lies'); g._warnT = max(g._warnT, 0.8); if (down <= 0) { down = 0; letgo(K); K.rest = 0.8; put(B7, IN || ph > 1 ? 'low' : 'high'); g._move(K, 'idle'); } return; }
          if (twice > 0) { twice -= dt; g._warnT = max(g._warnT, 0.8); if (twice <= 0) { letgo(K); K.rest = 0; swing(1); twice = -1; } return; }
          base(dt); if (K.wind || K.star || K.stumble > 0 || K.fx.stun > 0 || K.rest > 0.3 || g.reds.length || K.hopT > 0 || K.hop) return; next -= dt; if (next > 0) return;
          const d = near(T, K.x, K.y) - K.r, O = ph > 1 ? ['Box Swing', 'Collection', 'Root Step', 'Box Swing', 'Return Post'] : ['Collection', 'Root Step', 'Box Swing', 'Return Post'], n = O[turn % O.length]; g._warnT = max(g._warnT, 1);
          if (d > (n === 'Return Post' ? 7 : 3.6)) { next = 0.3; return; } turn++; next = ph > 1 ? 1.5 : 1.9; if (n === 'Box Swing') swing(); else if (n === 'Collection') { if (IN) { next = 0.2; return; } g._warn(K, AT(K, n), true); S.say('collection'); } else g._warn(K, AT(K, n), n === 'Root Step');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), longest <= 8 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 7-7 The Letter Tree: letters fall. Pick them up before the moths eat them */
  '7-7': {
    teach: ['letters7'],
    attach: g => forest(g, S => {
      const T = g.team, W = S.W, q0 = g.stage.groups[0], C = q0.x, TIME = 70, I = add(g, { kind: 'climber7', x: C + 0.6, y: 0.9, k: 0, state: 'climbs' }), BT = add(g, { kind: 'bigtree7', x: C + 1.1, y: 0.5, state: 'stands' }), M = waves(g, [[['parcelmite', 2], ['red_tape', 1]], [['wordmoth', 3], ['curlbark', 1]], [['curlbark', 3], ['wordmoth', 2]]], { every: 19 }); void BT; let next = 3, n = 0, got = 0, eaten = 0, done = 0, LT = [], on = 0; quiet(g, S, { x: 6.5, what: 'ladder', gift: { points: 2 } });
      const drop = () => { const G = g.ground, l = add(g, { kind: 'letter7', flat: 1, x: clamp(C + (g.rnd() - 0.5) * 19, G.x0 + 1.4, G.x1 - 1.4), y: 1.7 + g.rnd() * 4.4, n: n++, state: 'falls', eat: 0 }); LT.push(l); g.ev({ k: 'letter', how: 'falls', n, x: l.x, y: l.y }); S.say('a letter falls'); };
      W.lure = (e) => { if (e.star || e.wind || done) return null; let b = null, bd = 1e9; for (const l of LT) if (l.state === 'lies' && (!l.by || l.by === e.id)) { const d = hyp(l.x - e.x, l.y - e.y); if (d < bd) { bd = d; b = l; } } if (!b) return null; b.by = e.id; return { x: b.x, y: b.y, v: 3.1, at: dt => { b.eat += dt / 1.5; g._move(e, 'eat'); if (b.eat >= 1 && b.state === 'lies') { put(b, 'eaten'); b.gone = true; eaten++; e.big7 = (e.big7 || 0) + 1; e.hpMax = Math.round(e.hpMax * 1.35); e.hp = min(e.hpMax, e.hp + e.hpMax * 0.4); e.atk *= 1.25; g.ev({ k: 'letter', how: 'eaten', n: eaten, x: b.x, y: b.y }); S.say('a letter is eaten'); } } }; };
      const R = { goal: null, wake() { on = 1; g.say('ilo climbs'); }, hold() { if (done) return false; if (M.left()) M.send(); return true; },
        step(dt) {
          R.goal = { kind: 'climb', n: Math.max(0, Math.ceil(TIME * (1 - I.k))), max: 0 }; for (const l of LT) { if (l.by && !g.enemies.some(e => e.id === l.by && !e.dead)) { l.by = 0; l.eat = 0; } if (l.state === 'falls' && l.t > 2.1) put(l, 'lies'); if (l.state === 'lies' && (near(T, l.x, l.y) < 1.35 || g.heroes.some(h => !h.down && hyp(h.x - l.x, h.y - l.y) < 0.7))) { put(l, 'taken'); l.gone = true; got++; if (got % 2) g._points(1); for (const h of g.heroes) if (!h.down) g._gain(h, 3); g.ev({ k: 'letter', how: 'taken', n: got, x: l.x, y: l.y }); S.say('a letter is saved'); } } LT = LT.filter(l => !l.gone);
          if (!on || done || g.phase !== 'fight') return; M.step(dt); const foot = living(g).some(e => !e.enter && hyp(e.x - C, (e.y - 1.2) * 1.2) < 1.7); I.shakes = foot ? 1 : 0; I.k = min(1, I.k + dt / TIME * (foot ? 0.35 : 1)); if (foot) S.say('they shake the tree'); if (I.k > 0.5) S.say('half way up');
          next -= dt; if (next <= 0 && LT.length < 4 && I.k < 0.94) { next = g.range([4.4, 6.2]); drop(); }
          if (I.k >= 1) { done = 1; put(I, 'done'); g.say('ilo is done'); g._points(2); g.ev({ k: 'ilo', how: 'home', x: C, y: 1 }); for (const e of living(g)) if (!e.enter) dizzy(g, e, 4); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), eaten ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 7-8 The Folded Bridge: three turns of the crank, and nobody else may touch it */
  '7-8': {
    teach: ['crank7'],
    attach: g => forest(g, S => {
      const T = g.team, W = S.W, X = 33.6, Y = 2.3, A = 37.3, Z7 = 46.7, HOME = g.stage.len - 5, CR = add(g, { kind: 'crank7', x: X, y: Y, k: 0, n: 0, state: 'stands', tap: 1 }), BR = add(g, { kind: 'bridge7', flat: 1, x: (A + Z7) / 2, y: 3.8, x0: A, x1: Z7, n: 0, k: 0, state: 'folded' }), M = waves(g, [[['wellspit', 1], ['wordmoth', 2], ['curlbark', 1]], [['curlbark', 3], ['red_tape', 1]], [['nayblock', 2], ['wordmoth', 2]], [['curlbark', 2], ['parcelmite', 2]]], { side: -1, every: 26 }); let back = 0, done = 0, home = 0, run = null, next = 6, quietT = 0; quiet(g, S, { x: 55, what: 'well', gift: { health: 0.15, points: 1 } });
      const off = () => { if (run) { run.e.job = 0; letgo(run.e); run = null; } next = g.range([4.6, 6.6]); }, part = () => { CR.n++; CR.k = 0; put(BR, 'moves'); BR.n = CR.n; g._points(1); g.ev({ k: 'crank', how: 'part', n: CR.n, x: X, y: Y }); if (CR.n >= 3) { done = 1; CR.tap = 0; off(); put(CR, 'done'); g.say('the bridge is open'); g._second = null; for (const e of living(g)) { if (e.enter) { g._leave(e); continue; } dizzy(g, e, 4); } } else g.say('part ' + CR.n); };
      const R = { goal: null,
        hold() { if (home) return false; if (!done) { if (M.left()) M.send(); return true; } open(g, HOME, 3.8); return true; },
        walk(e, dt) { if (!run || run.e !== e || run.st !== 'runs') return false; if (W.goTo(e, X - 0.7, Y + 0.35, 4.4, dt) > 0.4) return true; run.st = 'folds'; run.t = 0; hold(e, e.d.attacks[0]); e.face = 1; g._move(e, 'windup'); e.mt = 0; return true; },
        step(dt) {
          R.goal = { kind: 'crank', n: CR.n, max: 3 }; BR.k += (BR.n - BR.k) * min(1, dt * 3.2);
          if (home) { if (home === 1 && BR.t9 === undefined) BR.t9 = 0; BR.t9 += dt; if (home === 1 && BR.t9 > 0.6) { home = 2; finish(g); } return; }
          if (g.phase !== 'fight') { if (done) { if (T.x > A - 1.6 && T.x < Z7 + 1.6) { T.y = clamp(T.y, 2.6, 5); for (const w of g._way) w.y = clamp(w.y, 2.6, 5); for (const h of g.heroes) if (h.x > A - 0.4 && h.x < Z7 + 0.4) h.y = clamp(h.y, 2, 5.5); S.say('on the bridge'); } if (T.x > HOME - 1.2) { home = 1; g.say('across'); } } return; } if (done) return; M.step(dt); const calm9 = !M.left() && !living(g).length; g.nextAt = calm9 ? { x: X - 0.9, y: Y + 0.9, exact: true } : null; if (calm9) { quietT += dt; if (quietT > 4) S.say('turn the crank'); }
          const at = near(T, X - 0.9, Y + 0.9) < 1.75; CR.near = at ? 1 : 0; if (at && still(g, S) && !run_at()) { if (CR.state !== 'turns') { put(CR, 'turns'); g.ev({ k: 'crank', how: 'turns', n: CR.n, x: X, y: Y }); } CR.k += dt / 7.4; if (CR.k >= 1) { part(); if (done) return; } } else { if (CR.state === 'turns') put(CR, 'stands'); CR.k = max(0, CR.k - dt * 0.05); }
          if (run) {
            const e = run.e; run.t += dt; if (e.dead || e.stumble > 0 || e.fx.stun > 0 || run.t > 9 || e.hp < run.hp - e.hpMax * 0.14) { if (!e.dead && e.hp < run.hp - e.hpMax * 0.14) S.say('kept off'); off(); return; }
            if (run.st === 'runs' && near(T, e.x, e.y) < 2.5 && abs(wrap(Math.atan2(e.y - T.y, e.x - T.x) - T.dir)) < 0.9 && hyp(e.x - X, e.y - Y) < 5) { g._points(1); g.ev({ k: 'block', hero: 0, enemy: e.id, inTime: true, x: e.x, y: e.y }); S.say('kept off'); const q = e; off(); dizzy(g, q, 2); return; }
            if (run.st === 'folds' && run.t > 1) { letgo(e); g._move(e, 'hit'); e.mt = 0; e.rest = 0.9; if (CR.n > 0 || CR.k > 0.25) { if (CR.n > 0) CR.n--; CR.k = 0; back++; BR.n = CR.n; put(BR, 'moves'); g.ev({ k: 'crank', how: 'back', n: CR.n, x: X, y: Y }); S.say('it folds back'); } off(); } return;
          }
          next -= dt; if (next > 0) return; const l = living(g).filter(e => free(e) && !e.roll7 && !e.dry && e.kind !== 'wordmoth' && e.kind !== 'wellspit'); if (!l.length) { next = 1.2; return; } const e = l[Math.floor(g.rnd() * l.length)]; run = { e, st: 'runs', t: 0, hp: e.hp }; e.job = 1; calm(g, e); S.say('at the crank');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), back ? 0 : 1] }; const run_at = () => run && run.st === 'folds'; return R;
    })
  },
  /* =================================================================== 7-9 I Hope This Finds You: it runs with the wind. Then it is four, and one of them has the seal. Then it opens over half of the hill */
  '7-9': {
    teach: ['wind7', 'seal7'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[0].x, WI = add(g, { kind: 'wind7', dir: 1, left: 15, x: C, y: 0, state: 'blows' }), Q4 = [[-5.2, -1.7], [5.2, -1.5], [-4.9, 1.8], [5, 1.7]]; add(g, { kind: 'smalllamp7', x: C, y: 0.7, state: 'burns' });
      let K = null, base = null, ph = 1, st = '', t = 0, next = 1.6, edge = 0, run = null, turn = 0, blocked = 0, four = [], order4 = [0, 1, 2, 3], zone = null, side = 1, twice = 0, cyc = 0, warned = 0, spot = null;
      const go = s => { st = s; t = 0; }, G = () => g.ground, seal = () => four.find(e => e.seal), blow = () => { for (const q of g.things) if (q.kind === 'heap7' && q.state === 'lies') { put(q, 'blown'); q.dir = WI.dir; q.gone = false; } };
      const trot = (x, y, v, dt) => { const d = S.W.goTo(K, clamp(x, G().x0 + 1.2, G().x1 - 1.2), clamp(y, 0.9, 6.7), v, dt); if (d > 0.3 && K.hurtT <= 0) g._move(K, 'run'); return d; };
      const starts = () => { hold(K); spot = null; go('trots'); }, races = (e, len) => { const x1 = clamp(e.x + WI.dir * len, G().x0 + 0.8, G().x1 - 0.8); run = { x0: e.x, y0: e.y, x1, y1: clamp(e.y + (T.y - e.y) * 0.6, 0.9, 6.8), t: 0, dur: max(0.35, abs(x1 - e.x) / 14), end: WI.dir > 0 ? x1 > G().x1 - 1 : x1 < G().x0 + 1 }; calm(g, e); hold(e); blow(); g.ev({ k: 'gallop', x: e.x, y: e.y }); };
      const rain = () => { const a = AT(K, 'Rain of Paper'), U = g.heroes.filter(h => !h.down); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; let id = 0, dur = 0; U.forEach((h, i) => { const q = red(g, K, a, { shape: 'circle', x: clamp(h.x + (g.rnd() - 0.5) * 1.6, G().x0 + 1, G().x1 - 1), y: clamp(h.y + (g.rnd() - 0.5) * 1.4, 0.9, 6.8), r: 1.55, dur: 1.55 + i * 0.12 }); q.heap = 1; id = q.id; dur = q.dur; }); K.wind = { a, t: 0, dur, red: id }; S.say('rain of paper'); };
      const cone = e => { const a = AT(K, 'Return to Sender'); calm(g, e); letgo(e); e.attack = a.name; g._look(e, T.x); g._move(e, 'windup'); e.mt = 0; const dir = Math.atan2(T.y - e.y, T.x - e.x); e.dir = dir; const q = red(g, e, a, { shape: 'arc', x: e.x, y: e.y, dir, r: 6, ang: a.ang, dur: 1.6 }); e.wind = { a, t: 0, dur: 1.6, red: q.id }; S.say('return to sender'); };
      const place4 = (e, i) => { const p = Q4[i]; return [clamp(T.x + p[0], G().x0 + 1, G().x1 - 1), clamp(T.y + p[1], 0.9, 6.8)]; };
      const folds = () => { calm(g, K); letgo(K); K.stumble = 0; K.awake = false; K.unseen = 1; K.hopT = 0; const s9 = Math.floor(g.rnd() * 4); four = Q4.map((p, i) => { const e = g._add('small_stag', clamp(K.x + (i % 2 ? 1 : -1) * 0.8, G().x0 + 1, G().x1 - 1), clamp(K.y + (i > 1 ? 0.8 : -0.8), 0.9, 6.8), { hp: 4, attack: 1 }, false); e.atk = K.atk; e.four = i; e.seal = i === s9 ? 1 : 0; e.shine = e.seal; hold(e); return e; }); order4 = [0, 1, 2, 3]; g.ev({ k: 'folds', n: 4, x: K.x, y: K.y }); g.say('phase2'); go('gathers'); cyc = 0; };
      const joins = () => { const e = seal() || four[0]; for (const q of four) { calm(g, q); letgo(q); g._leave(q); q.papers = 1; } K.x = e.x; K.y = e.y; K.unseen = 0; K.awake = true; four = []; letgo(K); g.ev({ k: 'folds', n: 1, x: K.x, y: K.y }); g.say('phase3'); K.rest = 1; next = 1.2; turn = 0; go('stands'); };
      const opens = () => { hold(K); spot = [C + (T.x > C ? -0.6 : 0.6), 3.9]; go('middle'); };
      const R = { goal: null,
        wake() { K = g.enemies.find(e => e.kind === 'dead_letter'); base = comes(g, K, () => 3.1, 4.6); g.say('stag start'); go('stands'); },
        turned(e) { if (e === K && st === 'aims' || e.seal) { blocked = 1; g.ev({ k: 'stops7', seal: e.seal ? 1 : 0, x: e.x, y: e.y }); } },
        damage: (h, e, n) => { if (e.four !== undefined) { if (!e.seal) return max(1, n * 0.06); const m = n * (e.stumble > 0 ? 1.55 : 1.1), low = K.hpMax * 0.35; K.hp = max(low, K.hp - m); return m; } return e !== K ? n : st === 'flat' ? n * 1.45 : K.stumble > 0 ? n * 1.3 : n * 0.9; },
        red(q) { if (q.heap) { const h = add(g, { kind: 'heap7', flat: 1, x: q.x, y: q.y, r: 1, state: 'lies', left: 13 }); void h; } if (q === zone) { zone = null; if (st === 'opens') { K.wind = null; hold(K); go('flat'); g.ev({ k: 'unfold', x: K.x, y: K.y }); S.say('it lies open'); } } if (q.a && q.a.name === 'Return to Sender' && q.e.four !== undefined) { hold(q.e); go('gathers'); } },
        walk(e, dt) { if (e.four !== undefined) return true; if (e !== K || st === 'stands') return false; return true; },
        step(dt) {
          if (!K) return; t += dt; R.goal = { kind: 'edge7', n: edge, max: 0 };
          for (const q of g.things) if (q.kind === 'heap7') { if (q.state === 'lies') { q.left -= dt; if (q.left <= 0) q.gone = true; for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) h.fx.slow = max(h.fx.slow, 0.12); } else if (q.t > 0.8) q.gone = true; }
          if (K.dead) { WI.state = 'calm'; for (const e of four) if (!e.dead) g._leave(e); four = []; return; }
          WI.left -= dt; if (WI.left < 2.6 && !warned && st !== 'runs' && st !== 'aims') { warned = 1; put(WI, 'turns'); g.ev({ k: 'wind', how: 'warn', dir: -WI.dir }); S.say('the wind turns'); } if (WI.left <= 0 && st !== 'runs' && st !== 'aims' && st !== 'runs4') { WI.dir = -WI.dir; WI.left = 15; warned = 0; put(WI, 'blows'); blow(); g.ev({ k: 'wind', how: 'turns', dir: WI.dir }); }
          g._warnT = max(g._warnT, 1); K.hopT = 0; const want = K.hp <= K.hpMax * 0.35 + 0.5 ? 3 : K.hp <= K.hpMax * 0.65 ? 2 : 1;
          /* ---- four small stags */
          if (four.length) {
            const Z = seal(); K.x = Z.x; K.y = Z.y; K.awake = false; for (const e of four) { e.hp = e.hpMax; e.small = 9; e.smallT = -1; e.hopT = 0; } if (want > 2) { ph = K.phase = 3; g.ev({ k: 'phase', enemy: K.id, n: 3 }); joins(); return; }
            if (st === 'gathers') { let far = 0; four.forEach((e, i) => { if (e.wind && e.wind.red !== -7) return; if (e.stumble > 0) { far = 9; return; } hold(e); const p = place4(e, order4[i]), d = S.W.goTo(e, p[0], p[1], 6.2, dt); if (d > 0.25) g._move(e, 'run'); else { e.face = T.x > e.x ? 1 : -1; g._move(e, 'idle'); } far = max(far, d); }); if (t > 1.1 && far < 0.3 || t > 3 && far < 9) { if (cyc % 3 === 2 && t < 2.9) { cyc++; cone(Z); go('cone'); } else { cyc++; letgo(Z); g._warn(Z, Z.d.attacks[0], true); if (Z.star) Z.star.dur = Z.wind.dur = 1.35; for (const e of four) if (e !== Z) { g._look(e, T.x); g._move(e, 'windup'); e.mt = 0; } S.say('four at once'); go('aims4'); } } return; }
            if (st === 'cone') { if (t > 2.6) go('gathers'); return; }
            if (st === 'aims4') { if (Z.star || Z.wind && Z.wind.red !== -7) return; for (const e of four) { if (e === Z && blocked) continue; hold(e); const s = e.x < T.x ? 1 : -1; e.run9 = { x0: e.x, y0: e.y, x1: clamp(T.x + s * 5.4, G().x0 + 0.9, G().x1 - 0.9), y1: clamp(T.y + (e.y - T.y) * -0.8, 0.9, 6.8) }; g._move(e, 'run'); } g.ev({ k: 'gallop', x: T.x, y: T.y }); if (blocked) { blocked = 0; Z.stumble = 3.6; S.say('the seal'); } blow(); go('runs4'); return; }
            if (st === 'runs4') { const k = min(1, t / 0.75); for (const e of four) if (e.run9) { const q = e.run9; e.x = q.x0 + (q.x1 - q.x0) * k; e.y = q.y0 + (q.y1 - q.y0) * k; e.face = q.x1 > q.x0 ? 1 : -1; if (k >= 1) { e.run9 = null; g._move(e, 'idle'); } else g._move(e, 'run'); if (!e.seal && k > 0.35 && k < 0.7) for (const h of g.heroes) if (!h.down && hyp(h.x - e.x, h.y - e.y) < 0.9) h.fx.slow = max(h.fx.slow, 0.3); } if (k >= 1 && !(Z.stumble > 0)) { order4 = order4.map((v, i) => [v, g.rnd(), i]).sort((a, b) => a[1] - b[1]).map(v => v[0]); g.ev({ k: 'places7' }); go('gathers'); } return; }
            return;
          }
          if (ph < 2 && want > 1 && (st === 'stands' || st === 'stopped') && !K.wind && !K.star) { ph = K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); folds(); return; } if (ph === 1 && want > 1 && st === 'stopped' && K.stumble < 0.4) { K.stumble = 0; }
          if (st === 'trots') { if (!spot) spot = [T.x - WI.dir * 5.6, T.y]; if (K.stumble > 0) { letgo(K); go('stopped'); return; } const d = trot(spot[0], spot[1], 7.4, dt); if (d < 0.35 || t > 2.2) { letgo(K); g._warn(K, AT(K, 'Dear'), true); if (K.star) K.star.dur = K.wind.dur = ph > 2 ? 1.2 : 1.35; blocked = 0; go('aims'); S.say('with the wind'); } return; }
          if (st === 'aims') { if (K.star || K.wind && K.wind.red !== -7) return; if (blocked) { blocked = 0; K.stumble = 3.6; S.say('it stops'); go('stopped'); return; } races(K, ph > 2 ? 12.5 : 10); go('runs'); return; }
          if (st === 'runs') { run.t += dt; const k = min(1, run.t / run.dur); K.x = run.x0 + (run.x1 - run.x0) * k; K.y = run.y0 + (run.y1 - run.y0) * k; K.face = run.x1 > run.x0 ? 1 : -1; g._move(K, 'run'); if (k >= 1) { const e = run.end; run = null; letgo(K); K.rest = 0.9; g._move(K, 'idle'); if (e) { edge++; g.ev({ k: 'edge7', n: edge, x: K.x, y: K.y }); g.say('edge ' + min(3, edge)); for (const h of g.heroes) bruise(g, h, 0.03); } next = 1.4; go('stands'); } return; }
          if (st === 'stopped') { if (!(K.stumble > 0)) { next = max(next, 1); go('stands'); } return; }
          if (st === 'middle') { if (K.stumble > 0) { letgo(K); go('stopped'); return; } const d = trot(spot[0], spot[1], 7.4, dt); if (d < 0.35 || t > 2.4) { const a = AT(K, 'Unfold'); side = T.x >= K.x ? 1 : -1; calm(g, K); K.attack = a.name; K.face = side; g._move(K, 'unfold'); K.mt = 0; zone = red(g, K, a, { shape: 'line', x: K.x, y: 3.8, dir: side > 0 ? 0 : PI, len: 15, w: 8.6, dur: 2.5 }); K.wind = { a, t: 0, dur: 2.5, red: zone.id }; K.side7 = side; S.say('it unfolds'); go('opens'); } return; }
          if (st === 'opens') { if (t > 3) go('stands'); return; }
          if (st === 'flat') { if (K.hurtT <= 0 || K.move !== 'hurt') g._move(K, 'flat'); if (t > 3.4) { letgo(K); K.rest = 0.6; g._move(K, 'idle'); next = 1.5; go('stands'); } return; }
          if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0) return; base(dt); next -= dt; if (next > 0 || g.reds.length || K.move === 'hit' && K.mt < 0.4) return;
          const O = ph > 2 ? ['open', 'run', 'cone', 'run', 'crease'] : ['run', 'crease', 'rain'], n = O[turn++ % O.length]; next = ph > 2 ? 1.5 : 2;
          if (n === 'run') starts(); else if (n === 'rain') rain(); else if (n === 'open') opens(); else if (n === 'cone') cone(K); else if (near(T, K.x, K.y) < 4.6) { g._warn(K, AT(K, 'Sharp Crease'), true); S.say('sharp crease'); } else { next = 0.5; if (twice++ % 4 === 3) turn++; else turn--; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), edge ? 0 : 1] }; return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  }
};
if (OLD) for (const k in RULES) OLD[k] = RULES[k];
root.HZR7 = { wood, waves, finish };      // rules8.js takes them
root.HZRULES7 = RULES; if (node) module.exports = OLD || RULES;
})(typeof window !== 'undefined' ? window : globalThis);
