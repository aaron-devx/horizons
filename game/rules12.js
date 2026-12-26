/* Horizons: the small rules of the nine stages of chapter 12 "The Mast Forest". No drawing, no DOM. Loaded after rules11.js, takes the helpers HZR4 to HZR11 and adds '12-1' to '12-9' to HZRULES.
 * forest() puts the enemies of this chapter together: the topman who is too tall until he bends down to throw, the ram that must be in front of the team, the boom that hits its own friends, the cutters who fight in pairs and never cut near somebody who has fallen.
 * Things (g.things) that are new: block12 {left}, helm12 {side,k,state: still|creaks|slips}, track12 {state: on|off}, log12 {side,k}, trim12 {n,pos,k,state}, wind12 {side}, bridge12 {k,state: swings|still}, cabin12, hush12 {k,state: off|bows|silence|wipes}, luck12, mast12 {n,state: dark|lit}, ray12 {x,w,state: on|off}, lamp12 {n,k,state: dark|star|green}, sway12 {side,k}, fire12 {r,left}.
 * Events that are new: bent12 {n,x,y,enemy}, block12 {x,y}, ram12 {x,y,enemy,n}, boom12 {n,x,y}, pair12 {how:'lost'|'quick'|'slow',n,x,y}, spares12 {x,y}, helm12 {how:'creaks'|'slips'|'held'|'late',side,n,x,y}, wheel12 {how:'warn'|'rolls'|'wall'|'turns'|'jump'|'flat',n,x,y}, log12 {how:'turn'|'slip',side,x,y}, race12 {how:'first'|'lost'|'waits',x,y},
 *   trim12 {how:'turn'|'set',n,x,y}, bridge12 {how:'throws'|'still',x,y}, hush12 {how:'bows'|'silence'|'rude'|'thanks'|'missed',n,x,y}, ray12 {how:'found'|'passed',n,x,y}, lamp12 {how:'star'|'follow'|'missed',n,x,y}, sway12 {side}, beam12 {n,x}, fire12 {x,y}, low12 {how:'low'|'high'}, ambush12 {how:'comes'|'over',n,x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules11.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, inRed, stage, quiet } = K4, { near, still } = K6, { waves, finish } = K7, { faces, carry, over } = K11;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal';
const TALL = { near: 0.3, far: 0.8, skill: 0.75, bent: 1.35, sec: 1.1 }, PAIR = { near: 0.7, alone: 1.2, lost: 1.5, sec: 6 };
/* an enemy that comes in while nobody fights: _enter needs a place */
const come = (g, id, side, o, back) => { const p = g.place; if (!p) g.place = { x: g.team.x, w: 24 }; const e = g._enter(id, side, o, back); g.place = p; return e; };
/* a small fight on the way: enemies come in from both sides, the walk goes on when they are gone. Works between two groups and after the last one */
function ambush(g) {
  let A = null; const D = { on: () => !!A, start(ids, q) {
    if (A || g.phase === 'fight' || g.result) return false; const T = g.team, G = g.ground, w = 11.5, x = clamp(T.x, w, g.stage.len - w); A = { x0: G.x0, x1: G.x1, place: g.place, next: g.nextAt, awake: g._awake, L: [], t: 0 };
    g._awake = true; g.phase = 'fight'; g.nextAt = null; g._second = null; g.place = { x, w: w * 2 }; G.x0 = max(G.x0, x - w); G.x1 = min(G.x1, x + w); g._warnT = max(g._warnT, 1.6); ids.forEach((id, i) => A.L.push(g._enter(id, i % 2 ? -1 : 1, q, (i >> 1) * 1.2))); g.ev({ k: 'ambush12', how: 'comes', n: ids.length, x: T.x, y: T.y }); return true; },
    step(dt) { if (!A || g.result) return; A.t += dt; if (A.L.some(e => !e.dead)) return; const G = g.ground, a = A; A = null; G.x0 = a.x0; G.x1 = a.x1; g.place = a.place; g._awake = a.awake; g.phase = 'walk'; g.nextAt = a.next; g.reds.length = 0; g.team.focus = null; g.team.approach = false; g.ev({ k: 'ambush12', how: 'over', n: 0, x: g.team.x, y: g.team.y }); } };
  return D;
}
/* the team loses its way for a moment */
const stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };

function crew(g, S) {
  const T = g.team, D = { taps: 0, pairs: 0, slow: 0, blocks: [] };
  const mates = () => { let o = null; for (const e of g.enemies) if (e.kind === 'loosed_cutter' && !e.dead && !e.mate) { if (o) { o.mate = e.id; e.mate = o.id; o = null; } else o = e; } };
  D.step = dt => {
    mates();
    for (let i = D.blocks.length - 1; i >= 0; i--) { const q = D.blocks[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; D.blocks.splice(i, 1); } }
    for (const e of g.enemies) {
      if (e.dead || !e.awake || e.enter) continue; const a = e.wind && e.wind.a && e.wind.a.name || '', was = e.was12 || ''; e.was12 = a;
      if (e.lost12 !== undefined) e.lostK = max(0, 1 - (g.t - e.lost12) / PAIR.sec);
      if (e.kind === 'long_topman') {
        if (a === 'Mind Below') e.bent12 = TALL.sec; else if (e.stumble > 0 || e.fx.stun > 0) e.bent12 = max(e.bent12 || 0, 0.2); else e.bent12 = max(0, (e.bent12 || 0) - dt); e.pose = e.bent12 > 0 ? 'bent' : null;
        if (e.bent12 > 0) S.say('it bends down'); if (e.bent12 > 0 && T.mode === 'focus' && T.focus === e.id && !e.tap12) { e.tap12 = 1; D.taps++; g._points(1); g.ev({ k: 'bent12', n: D.taps, x: e.x, y: e.y, enemy: e.id }); }
      } else if (e.kind === 'headlong') {
        /* four steps too far, and through its own friends */
        if (was === 'After Me' && !a && !(e.stumble > 0) && !(e.shove > 0)) { e.shove = 0.34; e.sxv = e.face * 13; e.syv = 0; e.rest = max(e.rest, 1.2); let n = 0; for (const o of living(g)) if (o !== e && !o.boss && !o.enter && (o.x - e.x) * e.face > -0.5 && (o.x - e.x) * e.face < 5 && abs(o.y - e.y) < 1.1) { n++; knock(g, o, o.hpMax * 0.12); if (!o.dead) dizzy(g, o, 1); } g.ev({ k: 'ram12', x: e.x, y: e.y, enemy: e.id, n }); if (n) S.say('it runs into its friends'); }
      } else if (e.kind === 'mind_your_head') {
        if (was === 'Swing Round' && !a && !(e.stumble > 0)) { let n = 0; for (const o of living(g)) if (o !== e && !o.boss && !o.enter && hyp(o.x - e.x, o.y - e.y) < 4.2) { n++; knock(g, o, o.hpMax * 0.14); if (!o.dead) dizzy(g, o, 1.2); } g.ev({ k: 'boom12', n, x: e.x, y: e.y }); if (n) S.say('the boom hits a friend'); }
        if (e.down12 > 0) { e.down12 -= dt; e.rest = max(e.rest, 0.2); } e.pose = e.down12 > 0 ? 'low' : null;
      } else if (e.kind === 'loosed_cutter' && e.rest < 0.3 && g.heroes.some(h => h.down && !h.inside && hyp(h.x - e.x, h.y - e.y) < 3)) { calm(g, e); e.rest = 0.6; if (!(e.kind12 > g.t)) { e.kind12 = g.t + 4; g.ev({ k: 'spares12', x: e.x, y: e.y }); S.say('he does not cut'); } }
    }
  };
  /* the ram must be in front of the team, whatever it costs */
  D.walk = (e, dt) => {
    if (e.kind !== 'headlong' || e.enter || !free(e) || e.race) return false; const G = g.ground, x = clamp(T.x + Math.cos(T.dir) * 3.3, G.x0 + 0.8, G.x1 - 0.8), y = clamp(T.y + Math.sin(T.dir) * 2.4, 0.7, 6.9), dx = x - e.x, dy = y - e.y, d = hyp(dx, dy);
    if (d < 0.7) { e.vx = e.vy = 0; if (e.move === 'walk') g._move(e, 'idle'); e.face = T.x > e.x ? 1 : -1; return true; }
    const v = e.d.speed * (e.fx.slow > 0 ? 0.7 : 1) * dt, k = min(1, v / d); e.x += dx * k; e.y += dy * k; e.vx = dx / d; e.vy = dy / d; if (abs(dx) > 0.2) e.face = dx > 0 ? 1 : -1; g._move(e, 'walk'); return true;
  };
  D.red = q => {
    const n = q.a && q.a.name; if (n === 'Mind Below') { const b = add(g, { kind: 'block12', x: q.x, y: clamp(q.y, 0.8, 6.9), left: 5, state: 'lies' }); D.blocks.push(b); if (D.blocks.length > 5) D.blocks[0].left = 0; g.ev({ k: 'block12', x: b.x, y: b.y }); }
    else if (n === 'Boom Down') { const e = q.e; let k = 0; for (const o of living(g)) if (o !== e && !o.boss && !o.enter && inRed(q, o.x, o.y, o.r)) { k++; knock(g, o, o.hpMax * 0.16); if (!o.dead) dizzy(g, o, 1.4); } e.down12 = 2; e.rest = max(e.rest, 2); g.ev({ k: 'boom12', n: k, x: e.x, y: e.y }); if (k) S.say('the boom hits a friend'); }
  };
  D.damage = (h, e, n, src) => {
    if (e.kind === 'long_topman') { const f = hyp(h.x - e.x, h.y - e.y) > 3; if (e.bent12 > 0 || e.stumble > 0) return n * TALL.bent; if (!f && !skill(src)) S.say('too tall'); return n * (skill(src) ? TALL.skill : f ? TALL.far : TALL.near); }
    if (e.kind === 'mind_your_head' && e.down12 > 0) return n * 1.35;
    if (e.kind === 'loosed_cutter' && e.mate) { const m = g.enemies.find(o => o.id === e.mate && !o.dead); if (m && hyp(m.x - e.x, m.y - e.y) < 2.6) { S.say('back to back'); return n * PAIR.near; } return n * (m ? PAIR.alone : PAIR.lost); }
    return n;
  };
  D.hurt = (h, e, n) => e && e.kind === 'long_topman' && D.blocks.some(b => hyp(b.x - h.x, b.y - h.y) < 1.4) ? n * 0.5 : n;
  D.die = e => {
    if (e.kind !== 'loosed_cutter') return; g.ev({ k: 'net12', x: e.x, y: e.y }); S.say('into the net'); if (!e.mate) return; if (e.lost12 === undefined) { const m = g.enemies.find(o => o.id === e.mate && !o.dead); if (m) { m.lost12 = g.t; m.lostK = 1; dizzy(g, m, 0.8); g.ev({ k: 'pair12', how: 'lost', n: D.pairs, x: m.x, y: m.y, enemy: m.id }); } return; }
    if (g.t - e.lost12 <= PAIR.sec) { D.pairs++; g._points(1); g.ev({ k: 'pair12', how: 'quick', n: D.pairs, x: e.x, y: e.y }); } else { D.slow++; g.ev({ k: 'pair12', how: 'slow', n: D.slow, x: e.x, y: e.y }); }
  };
  return D;
}
function forest(g, make, force) {
  return stage(g, S => {
    const D = S.D = crew(g, S), Q = S.amb = ambush(g), R = make(S), q = Object.assign({}, R); R.hold = () => Q.on() || !!(q.hold && q.hold());
    R.step = dt => { D.step(dt); Q.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { D.red(r); if (q.red) q.red(r, any); }; R.die = e => { D.die(e); if (q.die) q.die(e); };
    R.walk = (e, dt, gap) => !!(q.walk && q.walk(e, dt, gap)) || D.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n, src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { n = D.hurt(h, e, n); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
const RULES = {
  /* =================================================================== 12-1 The Easy Masts: a topman is too tall to hit. He bends down when he throws */
  '12-1': {
    teach: ['tall12'],
    attach: g => forest(g, S => { quiet(g, S, { x: 31, y: 1.5, what: 'sign12', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'higher' : 'the easy way'); }, step() { R.goal = { kind: 'bent12', n: min(3, S.D.taps), max: 3 }; }, end: won => [won ? 1 : 0, nobodyFell(g), won && S.D.taps >= 3 ? 1 : 0] }; return R; })
  },
  /* =================================================================== 12-2 One Wheel Too Many: a wheel at each end of the ship. One slips, then the other */
  '12-2': {
    teach: ['helm12', 'boom12'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[0].x, WH = [-1, 1].map((s, n) => add(g, { kind: 'helm12', x: C + s * 9.4, y: 1.1, n, side: s, k: 0, out: 0, state: 'still', tap: 1 })); let time = 70, on = 0, next = 7, sl = null, last = g.rnd() < 0.5 ? 0 : 1, pre = 0, slow = 0, held = 0, done = 0, doneAt = 0; quiet(g, S, { x: 6, what: 'letter12', gift: { points: 2 } });
      const M = waves(g, [[['mind_your_head', 1], ['luffling', 2]], [['long_topman', 2], ['luffling', 1]], [['mind_your_head', 1], ['luffling', 3]], [['long_topman', 1], ['headlong', 2]]], { every: 17 });
      const R = { goal: null, wake() { on = 1; g.say('two wheels'); },
        tap(o) { if (o.type !== 'go') return false; const q = WH.find(z => abs(o.x - z.x) < 1.5 && o.y < 2.6); if (!q) return false; T.focus = null; g._walk(q.x - q.side * 0.6, 2.1, 'go'); return true; },
        hold() { if (done) return false; if (M.left()) M.send(); else g._enter(g.rnd() < 0.5 ? 'long_topman' : 'headlong', T.x > C ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        step(dt) {
          R.goal = { kind: 'helm12', n: max(0, Math.ceil(time)), max: 99 }; if (done) { if (done === 1 && g.t - doneAt > 0.9) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight') return;
          if (!sl) { next -= dt; if (next < 1.8 && !pre) { pre = 1; last = g.rnd() < 0.7 ? 1 - last : last; put(WH[last], 'creaks'); g.ev({ k: 'helm12', how: 'creaks', side: WH[last].side, n: held, x: WH[last].x, y: WH[last].y }); } if (next <= 0) { pre = 0; sl = WH[last]; sl.k = 0; sl.out = 0; put(sl, 'slips'); g.ev({ k: 'helm12', how: 'slips', side: sl.side, n: held, x: sl.x, y: sl.y }); S.say('a wheel slips'); } }
          else {
            sl.out += dt; const q = sl, at = near(T, q.x - q.side * 0.6, 2.1) < 1.7 && still(g, S); q.k = at ? q.k + dt / 0.55 : max(0, q.k - dt); if (q.out > 3 && !q.late) { q.late = 1; slow++; g.ev({ k: 'helm12', how: 'late', side: q.side, n: slow, x: q.x, y: q.y }); g.say(slow > 1 ? 'the ship turns again' : 'the ship turns'); }
            if (q.late) { carry(g, S, -q.side * 0.9 * dt); for (const e of living(g)) if (e.kind === 'mind_your_head') e.rest = min(e.rest, 0.5); }
            if (q.k >= 1) { put(q, 'still'); q.k = 0; q.late = 0; sl = null; held++; next = max(5.2, 7.6 - held * 0.3); g._points(1); g.ev({ k: 'helm12', how: 'held', side: q.side, n: held, x: q.x, y: q.y }); S.say('it holds'); }
          }
          for (const q of WH) q.tap = 1; g.nextAt = sl ? { x: sl.x - sl.side * 0.6, y: 2.1, exact: true } : null; if (!sl && pre) { const q = WH[last]; q.k = near(T, q.x - q.side * 0.6, 2.1) < 1.7 ? 0.5 : 0; } if (!(sl && sl.late)) time -= dt; if (time < 36) S.say('half an argument'); M.step(dt);
          if (time <= 0) { done = 1; doneAt = g.t; g._second = null; g.nextAt = null; if (sl) put(sl, 'still'); g.say('they agree'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !slow ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 12-3 Nobody at the Helm: the big wheel rolls along its worn line. Wait in front of the end wall, leave late, and it hits the wall */
  '12-3': {
    teach: ['wheel12'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[1].x, LN = [3.8, 2.0, 5.6].map((y, n) => add(g, { kind: 'track12', flat: 1, x: C, y, n, state: 'off' })); let K = null, ph = 1, act = null, next = 3, walls = 0, side = 1, line = 0, turn = 0; quiet(g, S, { x: 28, what: 'spokes12', gift: { health: 0.15 } });
      const roll = () => { const G = g.ground, a = AT(K, 'Down the Line'), y = LN[line].y; side = T.x > K.x ? 1 : -1; if (abs(T.x - K.x) < 1.5) side = K.x > C ? -1 : 1; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; K.face = side; const x1 = side > 0 ? G.x1 : G.x0; red(g, K, a, { shape: 'line', x: K.x, y, dir: side > 0 ? 0 : PI, len: abs(x1 - K.x), w: 2.5, dur: ph > 1 ? 1.65 : 1.95 }); act = { what: 'warn', t: 0 }; g.ev({ k: 'wheel12', how: 'warn', n: walls, x: K.x, y }); S.say('it follows the line'); };
      const lean = () => { const a = AT(K, 'Lean'); line = line === 1 ? 2 : line === 2 ? 1 : T.y > 3.8 ? 2 : 1; const G = g.ground, x = clamp(T.x, G.x0 + 3, G.x1 - 3), y = LN[line].y; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; red(g, K, a, { shape: 'circle', x, y, r: a.size, dur: 1.6 }); act = { what: 'jump', t: 0, x0: K.x, y0: K.y, x, y }; g.ev({ k: 'wheel12', how: 'jump', n: walls, x, y }); S.say('it jumps across'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'good_wheel'); put(LN[0], 'on'); g.say('nobody steers'); }, walk: e => e === K && !e.enter,
        damage: (h, e, n) => e !== K ? n : n * (K.stumble > 0 ? 1.6 : act && act.what === 'rolls' ? 0.35 : 0.85),
        red(q) { if (!K || q.e !== K || !q.a) return; if (q.a.name === 'Down the Line') { const G = g.ground, x1 = side > 0 ? G.x1 : G.x0; act = { what: 'rolls', t: 0, lure: abs(x1 - T.x) < 7.5 }; g._move(K, 'walk'); g.ev({ k: 'wheel12', how: 'rolls', n: walls, x: K.x, y: K.y }); } else if (q.a.name === 'Lean') { K.x = q.x; K.y = q.y; K.z = 0; act = null; letgo(K); dizzy(g, K, 2.6); next = 1.2; g.ev({ k: 'wheel12', how: 'flat', n: walls, x: K.x, y: K.y }); S.say('it lies flat'); } },
        step(dt) {
          if (!K) return; R.goal = { kind: 'walls12', n: min(3, walls), max: 3 }; if (K.dead) { for (const q of LN) put(q, 'off'); return; } if (K.enter) return; const G = g.ground;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(K.stumble > 0) && !K.star) { ph = K.phase = 2; next = 0.8; put(LN[0], 'off'); put(LN[1], 'on'); put(LN[2], 'on'); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('what did it do wrong'); for (let i = 0; i < 3; i++) g._enter('luffling', i % 2 ? 1 : -1, { hp: 1.1, attack: 1.4 }, i * 0.5); }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.6); if (act.what === 'jump') { const k = clamp((act.t - 0.5) / 1.1, 0, 1); K.x = act.x0 + (act.x - act.x0) * k; K.y = act.y0 + (act.y - act.y0) * k; K.z = Math.sin(k * PI) * 2; if (act.t > 3) { act = null; K.z = 0; letgo(K); } return; }
            if (act.what === 'warn') { K.y += (LN[line].y - K.y) * min(1, dt * 5); if (act.t > 4) { act = null; letgo(K); } return; }
            const x1 = side > 0 ? G.x1 - K.r - 0.3 : G.x0 + K.r + 0.3; K.x += side * 15 * dt; K.y = LN[line].y; K.spin12 = (K.spin12 || 0) + side * dt * 11; K.face = side; if ((x1 - K.x) * side <= 0) { K.x = x1; letgo(K); if (act.lure) { walls++; act = null; dizzy(g, K, ph > 1 ? 3.6 : 4.2); K.shove = 0; g._points(2); next = 1.4; g.ev({ k: 'wheel12', how: 'wall', n: walls, x: K.x, y: K.y }); g.say(walls === 1 ? 'into the wall' : walls === 3 ? 'three walls' : 'into the wall again'); } else { act = null; next = ph > 1 ? 1.5 : 2.2; g._move(K, 'idle'); g.ev({ k: 'wheel12', how: 'turns', n: walls, x: K.x, y: K.y }); S.say('it turns at the wall'); } } return;
          }
          K.vx = K.vy = 0; if (!K.star && !K.wind && !(K.stumble > 0)) K.y += (LN[line].y - K.y) * min(1, dt * 3); if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0 || g.cut) return; next -= dt; if (next > 0 || g.reds.some(q => q.e === K)) return; if (ph > 1 && turn++ % 2 === 0) lean(); else roll();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && walls >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 12-4 Always in Front: the fallen mast turns under the feet. Walk up to the high side. The rams want to be first */
  '12-4': {
    teach: ['log12', 'race12'],
    attach: g => forest(g, S => {
      const T = g.team, HOME = g.stage.len - 5, LO = add(g, { kind: 'log12', flat: 1, x: 0, y: 3.8, side: 1, k: 0, state: 'turns' }), FL = add(g, { kind: 'flag12', x: HOME + 1.4, y: 0.6, state: 'waits' }); let side = 1, turnT = 6, slips = 0, edge = 0, home = 0, race = null, lost = 0; quiet(g, S, { x: 37, y: 3.8, what: 'hornbox12', gift: { health: 0.12, points: 1 } });
      const run = () => { race = []; for (let i = 0; i < 3; i++) { const e = come(g, 'headlong', -1, { hp: 1.1, attack: 1.3 }, i * 1.4); e.race = 1; e.enter = 0; e.x = T.x - 5.6 - i * 2.2; e.y = 1.6 + i * 2.1; e.n12 = i; race.push(e); } g.say('they run'); };
      const R = { goal: null, wake(q, i) { if (!i) g.say('it turns'); },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('to the end'); return true; },
        walk(e, dt) {
          if (!e.race || !free(e)) return false; const gapx = e.x - T.x, last = T.x > HOME - 17 || e.x > HOME - 12, want = last ? HOME + 3 : T.x + 5 + (e.n12 || 0) * 1.3; if (!last && gapx > 5.5 + (e.n12 || 0) * 1.3) { e.vx = 0; e.face = -1; g._move(e, 'idle'); S.say('it waits for you'); return true; }
          if (want > e.x) { e.x += min(want - e.x, (last ? 4.2 : 5.6) * (e.fx.slow > 0 ? 0.6 : 1) * dt); e.face = 1; g._move(e, 'walk'); } return true;
        },
        step(dt) {
          R.goal = race ? { kind: 'race12', n: max(0, Math.ceil(HOME - T.x)), max: 99 } : { kind: 'log12', n: slips, max: 2 };
          turnT -= dt; if (turnT <= 0) { side = -side; turnT = 6.5 + g.rnd() * 2.5; LO.side = side; g.ev({ k: 'log12', how: 'turn', side, x: T.x, y: 3.8 }); } LO.k += (side * (turnT < 1.2 ? 0.25 : 1) - LO.k) * min(1, dt * 2);
          if (home) { if (home === 1 && FL.t > 1) { home = 2; over(g); finish(g); } return; }
          const v = LO.k * 0.62 * dt; carry(g, S, 0, v); for (const e of living(g)) if (!e.enter && !e.boss) e.y = clamp(e.y + v * 0.8, 0.5, 7.1);
          const at = side > 0 ? T.y > 6.2 : T.y < 1.5; edge = at ? edge + dt : max(0, edge - dt * 2); LO.warn = min(1, edge / 1.3); if (edge > 0.3) S.say('to the high side'); if (edge > 1.3) { edge = 0; slips++; carry(g, S, -1.5, (3.8 - T.y)); stop(g); for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.8); bruise(g, h, 0.06); } g.ev({ k: 'log12', how: 'slip', side, n: slips, x: T.x, y: T.y }); g.say(slips > 1 ? 'slips again' : 'slips'); }
          if (g.phase === 'fight') return; if (!race && g.wave >= g.waves && T.x > g.stage.groups[g.waves - 1].x + 3) run();
          if (race) for (const e of race) if (!e.dead && !lost && e.x >= HOME - 0.4) { lost = 1; g.ev({ k: 'race12', how: 'lost', x: e.x, y: e.y }); S.say('the ram is first'); }
          if (race && T.x > HOME - 1) { home = 1; put(FL, lost ? 'lost' : 'won'); if (!lost) { g._points(2); g.ev({ k: 'race12', how: 'first', x: T.x, y: T.y }); } g.say(lost ? 'second' : 'first'); g.nextAt = null; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !lost ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 12-5 The Cabin Up There: three small sails. A turned sail pulls the next one with it. When all three point with the wind, the bridge lies still */
  '12-5': {
    teach: ['trim12'],
    attach: g => forest(g, S => {
      const T = g.team, HOME = g.stage.len - 5, P0 = g.stage.groups[1].x + 14, TR = [0, 1, 2].map(n => add(g, { kind: 'trim12', x: P0 + n * 5.4, y: 0.9, n, pos: [0, 1, 1][n], k: 0, at: [0, 1, 1][n], state: 'set', tap: 0 })), WI = add(g, { kind: 'wind12', flat: 1, x: P0 + 5.4, y: 3.8, side: 1, state: 'off' }), BR = add(g, { kind: 'bridge12', x: P0 + 17.5, y: 3.8, k: 0, state: 'swings' }), CA = add(g, { kind: 'cabin12', x: HOME + 0.6, y: 0.5, state: 'dark' }); let ask = null, moves = 0, ok = 0, home = 0, warn = 0, guests = 0;
      const all = () => TR.every(q => q.pos === 1), R = { goal: null, wake(q, i) { g.say(i ? 'the curtains' : 'a cabin'); },
        tap(o) { if (o.type !== 'go') { if (o.type === 'focus') ask = null; return false; } if (g.wave < g.waves || ok) return false; ask = TR.find(q => abs(o.x - q.x) < 1.6 && o.y < 2.4) || null; if (!ask) return false; T.focus = null; g._walk(ask.x, 2.1, 'go'); return true; },
        hold() { if (g.wave < g.waves || home) return false; open(g, ok ? HOME : P0, 2.6); put(WI, 'on'); g.say('three sails'); return true; },
        step(dt) {
          R.goal = { kind: 'trim12', n: moves, max: 4 }; for (const q of TR) { q.tap = g.wave >= g.waves && g.phase !== 'fight' && !ok ? 1 : 0; q.at += (q.pos - q.at) * min(1, dt * 6); } if (home) { if (home === 1 && CA.t > 1) { home = 2; finish(g); } return; }
          if (ask && !ok && g.phase !== 'fight') { const q = ask, at = near(T, q.x, 2.1) < 1.3 && still(g, S); q.k = at ? q.k + dt / 0.45 : max(0, q.k - dt); if (q.k >= 1) { q.k = 0; ask = null; moves++; q.pos = 1 - q.pos; const m = TR[q.n + 1]; if (m) m.pos = 1 - m.pos; g.ev({ k: 'trim12', how: 'turn', n: moves, x: q.x, y: q.y }); S.say('it pulls the next one'); 
            if (all()) { ok = 1; put(BR, 'still'); g._points(2); g.nextAt = { x: HOME, y: 3.8, exact: true }; g.ev({ k: 'bridge12', how: 'still', x: BR.x, y: BR.y }); g.say(moves <= 4 ? 'the bridge lies still' : 'at last'); } else if (moves === 2 && !guests) { guests = 1; S.amb.start(['dampling', 'luffling', 'dampling'], { hp: 1.1, attack: 1.4 }); } } }
          if (g.wave >= g.waves && !ok && !home && g.phase !== 'fight') { if (T.x > P0 - 3.5) g.nextAt = null; else if (!g.nextAt) g.nextAt = { x: P0, y: 2.6, exact: true }; }
          BR.k = ok ? BR.k * max(0, 1 - dt * 3) : Math.sin(g.t * 1.7); warn -= dt; if (g.wave >= g.waves && !ok && T.x > BR.x - 3.6) { carry(g, S, -4.2, 0); stop(g); if (warn <= 0) { warn = 3; for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.6); bruise(g, h, 0.04); } g.ev({ k: 'bridge12', how: 'throws', x: T.x, y: T.y }); g.say('the bridge swings'); } }
          if (ok && T.x > HOME - 1) { home = 1; put(CA, 'light'); g.say('a captain bed'); g.nextAt = null; over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && moves <= 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 12-6 A Minute of Silence: turn the front to it when it bows. Then no tap, until its lamps come back */
  '12-6': {
    teach: ['hush12'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[1].x, HU = add(g, { kind: 'hush12', flat: 1, x: C, y: 3.8, k: 0, state: 'off' }); let K = null, ph = 1, act = null, next = 7, rude = 0, kept = 0, SIL = 3; quiet(g, S, { x: 28, what: 'flowers12', gift: { health: 0.15 } });
      const bows = () => { act = { what: 'bows', t: 0, dur: ph > 1 ? 1.8 : 2.2 }; calm(g, K); hold(K); g._move(K, 'bows'); K.mt = 0; put(HU, 'bows'); g.ev({ k: 'hush12', how: 'bows', n: kept, x: K.x, y: K.y }); if (ph > 1) S.say('it cannot speak'); else S.say('it bows'); };
      const quietnow = () => { act = { what: 'silence', t: 0, dur: SIL }; put(HU, 'silence'); g._move(K, 'silence'); g._way.length = 0; T.approach = false; for (const h of g.heroes) { h.atkT = -1; h.cast = null; h.target = null; } g.ev({ k: 'hush12', how: 'silence', n: kept, x: K.x, y: K.y }); S.say('one minute please'); };
      const end = how => { letgo(K); act = null; if (how === 'thanks') { kept++; g._points(2); put(HU, 'wipes'); dizzy(g, K, 3.4); K.wipe12 = 3.4; K.pose = 'thanks'; g.say(kept === 1 ? 'it wipes its lamps' : 'thank you'); } else { put(HU, 'off'); g._move(K, 'hit'); K.mt = 0; for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.6); g._hurtHero(h, K, how === 'rude' ? 0.7 : 0.6, 'byStar'); } if (how === 'rude') { rude++; g.say(rude > 1 ? 'rude again' : 'rude'); } } g.ev({ k: 'hush12', how, n: how === 'thanks' ? kept : rude, x: K.x, y: K.y }); next = how === 'thanks' ? (ph > 1 ? 4.6 : 7.5) : (ph > 1 ? 4 : 5.5); };
      /* only the finger can disturb it: every order in the silence is rude */
      const order0 = g.order; g.order = function (o) { if (act && act.what === 'silence' && act.t > 0.25 && o && o.type !== 'aim' && !g.result) { end('rude'); return { ok: false, why: 'wait' }; } return order0.call(g, o); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'half_mast'); g.say('he was a good boy'); }, walk: e => e === K && !e.enter && !!act,
        damage: (h, e, n) => e !== K ? n : act && act.what === 'silence' ? 0 : n * (K.wipe12 > 0 ? 1.7 : 0.8),
        step(dt) {
          if (!K) return; R.goal = { kind: 'hush12', n: rude, max: 0, one: 1 }; if (K.dead) { put(HU, 'off'); return; } if (K.enter) return; if (K.wipe12 > 0) { K.wipe12 -= dt; if (K.wipe12 <= 0 || !(K.stumble > 0)) { K.wipe12 = 0; K.pose = null; put(HU, 'off'); } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(K.stumble > 0) && !K.star) { ph = K.phase = 2; next = 1.6; SIL = 2.6; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('no more words'); }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.7); HU.k = min(1, act.t / act.dur); K.vx = K.vy = 0;
            if (act.what === 'bows') { if (act.t >= act.dur) { if (faces(T, K.x, K.y) && g._up() > 0) quietnow(); else end('missed'); } return; }
            for (const h of g.heroes) if (!h.down) { h.atkT = -1; h.cast = null; h.target = null; h.retarget = 0.25; for (const s of h.skills) s.cd = max(s.cd, 0.25); } if (act.t >= act.dur) end('thanks'); return;
          }
          if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0 || g.cut || g.reds.some(q => q.e === K)) return; next -= dt; if (next <= 0 && free(K)) bows();
        },
        end: won => { g.order = order0; return [won ? 1 : 0, nobodyFell(g), won && !rude ? 1 : 0]; } }; return R;
    })
  },
  /* =================================================================== 12-7 Three Strangers: they fight in pairs, back to back. Push them apart, and beat both in six seconds */
  '12-7': {
    teach: ['pair12'],
    attach: g => forest(g, S => { add(g, { kind: 'luck12', x: 36, y: 0.2, state: 'marked' }); quiet(g, S, { x: 32, what: 'chalk12', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'more of them' : 'three strangers'); }, step() { R.goal = { kind: 'pair12', n: min(3, S.D.pairs), max: 3 }; if (S.D.pairs === 1) S.say('a pair'); if (S.D.pairs === 3) S.say('three pairs'); }, end: won => [won ? 1 : 0, nobodyFell(g), won && S.D.pairs >= 3 ? 1 : 0] }; return R; })
  },
  /* =================================================================== 12-8 Above the Weather: a white beam walks over the masts. Behind a mast nobody sees the team */
  '12-8': {
    teach: ['ray12'],
    attach: g => forest(g, S => {
      const T = g.team, HOME = g.stage.len - 5, X = [11, 21.5, 44, 54.5, 65, 86, 96.5], MA = X.map((x, n) => add(g, { kind: 'mast12', x, y: 1.4, n, state: 'dark', tap: 1 })), RA = add(g, { kind: 'ray12', flat: 1, x: 20, y: 3.8, w: 1.7, dir: -1, k: 0, state: 'on' }), TO = add(g, { kind: 'top12', x: HOME + 1, y: 0.6, state: 'waits' }); let seen = 0, found = 0, rest = 1.5, pause = 0, home = 0, passed = 0; quiet(g, S, { x: 76, what: 'stars12', gift: { health: 0.12, points: 1 } });
      const hid = () => MA.some(q => abs(T.x - q.x) < 1.35 && T.y < 3.9);
      const R = { goal: null, wake(q, i) { put(RA, 'off'); g.say(i ? 'under the planks again' : 'under the planks'); },
        tap(o) { if (o.type !== 'go' || g.phase === 'fight') return false; const q = MA.find(z => abs(o.x - z.x) < 1.5 && o.y < 3.4); if (!q) return false; T.focus = null; g._walk(q.x, 2.5, 'go'); return true; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the highest mast'); return true; },
        step(dt) {
          R.goal = { kind: 'ray12', n: found, max: 0, one: 1 }; if (home) { if (home === 1 && TO.t > 1) { home = 2; over(g); finish(g); } return; } for (const q of MA) q.tap = g.phase === 'fight' ? 0 : 1; if (g.phase === 'fight') { RA.k = seen = 0; rest = 1.6; return; } put(RA, 'on');
          const v = (5.0 + 0.25 * passed) * dt; if (pause > 0) pause -= dt; else { const x0 = RA.x; RA.x += RA.dir * v; for (const q of MA) if ((x0 - q.x) * (RA.x - q.x) < 0) { pause = 0.5; put(q, 'lit'); } if (RA.dir < 0 && RA.x < T.x - 11 || RA.dir > 0 && RA.x > T.x + 13) RA.dir = RA.dir > 0 ? -1 : 1; if (abs(RA.x - T.x) > 19) RA.x = T.x + 13 * RA.dir * -1; } for (const q of MA) if (q.state === 'lit' && q.t > 1) put(q, 'dark');
          while (passed < X.length && T.x > X[passed] + 1.2) { passed++; g.ev({ k: 'ray12', how: 'passed', n: passed, x: T.x, y: T.y }); if (passed === 3) S.say('he reads numbers'); }
          if (rest > 0) { rest -= dt; seen = 0; RA.k = 0; } else { const on = abs(RA.x - T.x) < RA.w + 0.3, h = hid(); if (on && h) S.say('behind the mast'); seen = on && !h ? seen + dt / 0.3 : max(0, seen - dt * 2); RA.k = min(1, seen); if (seen >= 1) { seen = 0; rest = 5; found++; g.ev({ k: 'ray12', how: 'found', n: found, x: T.x, y: T.y }); g.say(found > 1 ? 'ship ahoy again' : 'ship ahoy'); const s = g.stage.groups[0]; S.amb.start(['headlong', 'luffling', 'luffling'], { hp: s.hp, attack: s.attack }); } }
          if (g.wave >= g.waves && T.x > HOME - 1) { home = 1; put(TO, 'there'); g.nextAt = null; g.say('real stars'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !found ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 12-9 The Last Lookout: it takes the team for a ship. Turn the front to the lamp with the star, and it bends down to wave them in */
  '12-9': {
    teach: ['lamp12', 'beam12', 'sway12'],
    attach: g => forest(g, S => {
      const T = g.team, C = g.stage.groups[0].x, LA = [-10.6, -5.4, 5.4, 10.6].map((x, n) => add(g, { kind: 'lamp12', x: C + x, y: 0.4, n, k: 0, state: 'dark' })), SW = add(g, { kind: 'sway12', flat: 1, x: C, y: 3.8, side: 1, k: 0, state: 'off' }); let K = null, ph = 1, ok = 0, missed = 0, low = 0, act = null, next = 4.2, turn = 0, L = null, sweep = [], sway = 0, swayT = 5; const FI = [];
      const lower = sec => { low = max(low, sec); if (!K.low11) { K.low11 = 1; K.pose = 'low'; g.ev({ k: 'low12', how: 'low', x: K.x, y: K.y }); S.say('it bends to you'); } g._warnT = max(g._warnT, sec * 0.8); };
      const lamp = () => { let q; do q = LA[Math.floor(g.rnd() * 4)]; while (q === L); L = q; act = { what: 'lamp', t: 0, dur: ph > 2 ? 1.8 : 2.2 }; put(L, 'star'); L.k = 0; calm(g, K); hold(K); g._move(K, 'windup'); K.mt = 0; g.ev({ k: 'lamp12', how: 'star', n: ok, x: L.x, y: L.y }); S.say('a lamp with a star'); };
      const answers = () => { const good = faces(T, L.x, L.y) && g._up() > 0; letgo(K); g._move(K, 'hit'); K.mt = 0; act = { what: 'after', t: 0, dur: 0.8 }; if (good) { ok++; put(L, 'green'); g._points(1); g.ev({ k: 'lamp12', how: 'follow', n: ok, x: T.x, y: T.y }); g.say(ok === 5 ? 'five lamps' : 'this way'); lower(5); } else { missed++; put(L, 'dark'); for (const h of g.heroes) if (!h.down) { dazed(g, h, 0.8); g._hurtHero(h, K, 0.6, 'byStar'); } g.ev({ k: 'lamp12', how: 'missed', n: missed, x: T.x, y: T.y }); g.say(missed > 1 ? 'wrong course again' : 'wrong course'); lower(2.2); } };
      const beam = () => { const a = AT(K, 'White Beam'), n = ph > 1 ? 3 : 2; act = { what: 'beam', t: 0, dur: n * 1.15 + 1 }; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; sweep = []; for (let i = 0; i < n; i++) sweep.push({ at: i * 1.15, a }); S.say('the light looks for you'); };
      const coats = () => { act = { what: 'after', t: 0, dur: 1.2 }; g._move(K, 'hit'); K.mt = 0; const a = AT(K, 'Coat Down'); for (let i = 0; i < 3; i++) { const x = clamp(T.x + (i - 1) * 4, g.ground.x0 + 2, g.ground.x1 - 2), y = 2 + (i % 2) * 3.4; red(g, K, a, { shape: 'circle', x, y, r: a.size, dur: 1.5 }); } S.coat = 3; g.say(ph > 2 ? 'more coats' : 'coats come down'); };
      const lamps = () => { const a = AT(K, 'Take My Lamp'), n = 4; act = { what: 'lamps', t: 0, dur: n * 0.5 + 1.4 }; calm(g, K); hold(K, a); g._move(K, 'windup'); K.mt = 0; sweep = []; for (let i = 0; i < n; i++) sweep.push({ at: i * 0.5, a, x: i ? T.x + (g.rnd() - 0.5) * 9 : T.x, y: i ? 1.2 + g.rnd() * 5.2 : T.y }); S.say('it throws its lamps'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'last_lookout'); g.say('a ship'); }, walk: e => e === K && !e.enter,
        damage: (h, e, n) => e === K ? n * (low > 0 ? 1.3 : 0.55) : n,
        red(q) { if (!K || q.e !== K || !q.a) return; if (q.a.name === 'Coat Down') { if (S.coat > 0) { S.coat--; const s = g.stage.groups[0], e = g._enter('night_coat', q.x > C ? 1 : -1, { hp: 1, attack: s.attack * 0.9 }); e.enter = 0; e.x = q.x; e.y = q.y; e.rest = 1; } } else if (q.a.name === 'Take My Lamp') { FI.push(add(g, { kind: 'fire12', flat: 1, x: q.x, y: q.y, r: 1.7, left: 4, state: 'burns' })); g.ev({ k: 'fire12', x: q.x, y: q.y }); } else if (q.a.name === 'White Beam') g.ev({ k: 'beam12', n: 1, x: q.x }); },
        step(dt) {
          if (!K) return; R.goal = { kind: 'lamps12', n: missed, max: 2 }; for (const q of LA) if (q.state === 'green' && q.t > 3) put(q, 'dark');
          for (let i = FI.length - 1; i >= 0; i--) { const q = FI[i]; q.left -= dt; if (q.left <= 0 || K.dead) { q.gone = true; FI.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, (h.y - q.y) * 1.2) < q.r) h.fx.burn = max(h.fx.burn || 0, 0.3); }
          if (K.dead) { put(SW, 'off'); for (const q of LA) put(q, 'dark'); return; } if (K.enter) return; K.x += (C - K.x) * min(1, dt * 4); K.y += (1.4 - K.y) * min(1, dt * 4); K.vx = K.vy = 0; if (low > 0) { low -= dt; if (low <= 0) { K.low11 = 0; K.pose = null; g.ev({ k: 'low12', how: 'high', x: K.x, y: K.y }); } }
          const w = K.hp > K.hpMax * 0.65 ? 1 : K.hp > K.hpMax * 0.3 ? 2 : 3; if (w > ph && (!act || act.what === 'after') && !K.star) { ph = K.phase = w; next = 1.3; turn = 0; g.ev({ k: 'phase', enemy: K.id, n: w }); g.say(w > 2 ? 'sixty lights' : 'all hands aloft'); }
          if (ph > 1) { swayT -= dt; if (swayT <= 0) { if (sway) { sway = 0; put(SW, 'off'); swayT = 5; } else { sway = g.rnd() < 0.5 ? -1 : 1; SW.side = sway; put(SW, 'on'); swayT = 3.6; g.ev({ k: 'sway12', side: sway, x: T.x, y: 3.8 }); S.say('the masts sway'); } } SW.k += (sway - SW.k) * min(1, dt * 2); if (abs(SW.k) > 0.05) { carry(g, S, SW.k * 1.25 * dt); for (const e of living(g)) if (e !== K && !e.enter) e.x = clamp(e.x + SW.k * 1.1 * dt, g.ground.x0 + 0.5, g.ground.x1 - 0.5); } }
          for (let i = sweep.length - 1; i >= 0; i--) { const p = sweep[i]; p.at -= dt; if (p.at <= 0) { if (p.a.name === 'White Beam') red(g, K, p.a, { shape: 'line', x: clamp(T.x, g.ground.x0 + 1.5, g.ground.x1 - 1.5), y: 0, dir: PI / 2, len: 7.6, w: 3.4, dur: ph > 1 ? 1.2 : 1.35 }); else red(g, K, p.a, { shape: 'circle', x: clamp(p.x, g.ground.x0 + 1.5, g.ground.x1 - 1.5), y: p.y, r: p.a.size, dur: 1.4 }); sweep.splice(i, 1); } }
          if (act) { act.t += dt; g._warnT = max(g._warnT, 0.5); if (act.what === 'lamp') { L.k = min(1, act.t / act.dur); if (act.t >= act.dur) answers(); } else if (act.what === 'beam' || act.what === 'lamps') { if (act.t >= act.dur) { letgo(K); g._move(K, 'idle'); act = null; lower(1.6); next = 1.6; } } else if (act.t >= act.dur) { act = null; next = ph > 2 ? 2.4 : ph > 1 ? 3 : 3.8; g._move(K, 'idle'); } return; }
          if (K.star || K.wind || K.stumble > 0 || g.cut || g.reds.some(q => q.e === K)) return; next -= dt; if (next > 0 || low > 0.4) return; const LIST = ph === 1 ? ['lamp', 'beam', 'lamp', 'lamp'] : ph === 2 ? ['coats', 'lamp', 'beam', 'lamp'] : ['lamps', 'lamp', 'beam', 'lamp', 'coats', 'lamp'], m = LIST[turn++ % LIST.length]; ({ lamp, beam, coats, lamps })[m]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && missed <= 2 ? 1 : 0] }; return R;
    }, { small: 1, byStar: 1.05, byRed: 1.05 })
  }
};
root.HZR12 = { forest, crew, come, stop, ambush };
Object.assign(OLD, RULES); root.HZRULES = OLD; if (node) module.exports = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
