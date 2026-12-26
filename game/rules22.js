/* Horizons: the small rules of the nine stages of chapter 22 "The Old Helm" (the green ruin where the first builders learned to steer). No drawing, no DOM. Loaded after rules21.js, takes the helpers HZR4 to HZR21 and adds '22-1' to '22-9' to HZRULES. HZR22 = { helm } for later chapters.
 * helm(g, S => R) = the three kinds of enemies of the Old Helm, with slack() of rules21.js (and so every older enemy) below it. S.M = { sinks, lies, backs, turns, needles, bare }:
 *   hushmoss: hits on its face sink into the moss, it stands in front of its friends and turns slowly. After Lie Here it lies on the floor for a moment and takes more. Near it the fight has no sound. S.M.bare = seconds in which the moss lets go (22-1).
 *   northling: its needle comes back when the front catches it. hardaport: it can only turn left. Behind its back it takes more damage.
 * Things (g.things) that are new: stone22 {n,x,y,k,state: mossy|clean}, door22 {x,y,k,state: shut|opens}, needle22 {flat,x,y,a,len,fl,v,state: rests|runs|shakes}, corner22 {flat,n,x,y,state: dull|points|safe}, isaura22 {x,y,face,k,n,hurt,state: walks|kneels|turns|calls|hurt|done|steers}, wheel22 {x,y,lean,state: level|left|right}, half22 {n,x,y,state}, ball22 {x,y,r,v,rot,slow,state: lies|rolls|in},
 *   bar22 {flat,n,x,y}, hollow22 {flat,x,y,k,state: lid|open|full}, gear22 {x,y,r,rot,left,state: waits|rolls|sticks}, hatch22 {x,y,k,state: shut|opens}, bench22 {x,y}, spot22 {flat,x,y,r,k,state: dark|shines}, puddle22 {flat,x,y,r,left,state}, cup22 {n,x,y,state: waits|taken}, tray22 {x,y,n,e,state: away|carried}, table22 {x,y,n,state: laid|toast}, butt22 {x,y,state}, old22 {x,y,k,rot,state: stiff|wakes|awake}, post22 {x,y,warm,turn,state: held|burns|cold}, disc22 {x,y,rot,state: flies}. The leaning floor is lean19 of rules19.js.
 * Events that are new: hush22 {how:'on'|'off'}, moss22 {how:'sinks'|'lies'|'bare',n,x,y}, north22 {how:'back',n,x,y}, port22 {how:'turns',n,x,y}, stone22 {how:'rubs'|'clean',n,x,y}, door22 {x,y}, needle22 {how:'starts'|'shakes'|'hits'|'sweeps',n,x,y}, corner22 {how:'points'|'safe'|'lost'|'taps'|'north',n,x,y}, wheel22 {n,x,y}, ball22 {how:'stops'|'over'|'bump'|'rolls'|'in',n,x,y}, gear22 {how:'starts'|'stops'|'on'|'hits',n,x,y}, hatch22 {x,y},
 *   pass22 {how:'asks'|'answer'|'none'|'walks'|'sits'|'moss'|'waits',n,x,y}, cup22 {how:'takes'|'spills'|'fills'|'table'|'toast',n,x,y}, call22 {how:'port'|'star',n,x,y}, isa22 {how:'hit'|'line'|'done',n,x,y}, mate22 {how:'steers'|'pulls'|'asks'|'right'|'wrong'|'writes'|'throws'|'back'|'runs'|'warms',n,x,y}, post22 {how:'turn'|'warm'|'cold',n,x,y}, last22 {how:'long'|'watch'|'wheel'|'moss',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules21.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K11 = root.HZR11, { finish, waves } = root.HZR7, { lean } = root.HZR19, { slack } = root.HZR21;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { carry, over } = K11, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, TAU = PI * 2, D = PI / 180, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, floor = Math.floor, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const AT = (e, n) => e.d.attacks.find(a => a.name === n), up = g => g.heroes.filter(h => !h.down), pose = (g, e, name) => { e.pose = name || null; if (name) { g._move(e, name); e.mt = 0; } };
/* everybody stands up and lets the weapons sink: the last scene of a fight */
const calmDown = (g, K) => { calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; K.stumble = 0; K.awake = false; stop(g); for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } };
const sink = g => { g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } };
const MOSS = { face: 0.45, lie: 2.6, soft: 1.45, lag: 1.5 }, PORT = { rate: 2.4, see: 0.95, back: 1.6 }, NEEDLE = { back: 0.18, sec: 1.4 };
/* a boss walks by himself: true = he is there */
const goes = (g, K, x, y, v, dt) => { const dx = x - K.x, dy = y - K.y, d = hyp(dx, dy), s = min(d, v * dt); if (d < 0.08) return true; K.x += dx / d * s; K.y += dy / d * s; if (d > 0.5) { if (abs(dx) > 0.3) K.face = sign(dx); g._move(K, 'walk'); } return false; };

/* the three kinds of enemies of the Old Helm */
function helm(g, make, force) {
  return slack(g, S => {
    const T = g.team, M = S.M = { sinks: 0, lies: 0, backs: 0, turns: 0, needles: 0, bare: 0 }, R = make(S), q = Object.assign({}, R), of = k => g.enemies.filter(e => !e.dead && e.kind === k), far = e => hyp(e.x - T.x, e.y - T.y), left = (e, t) => ((e.turn22 - t) % TAU + TAU) % TAU;
    let hush = 0, said = 0;
    /* it follows the team with its eyes only to the left */
    const port = (e, dt) => {
      if (e.enter) { e.turn22 = null; return; } const t = Math.atan2(T.y - e.y, T.x - e.x); if (e.turn22 == null) e.turn22 = t; if (e.star || e.wind && e.wind.a || e.stumble > 0 || e.fx.stun > 0) return; const need = left(e, t);
      if (!e.lost22) { if (need > PORT.see && need < TAU - PORT.see) { e.lost22 = 1; hold(e); pose(g, e, 'turns'); M.turns++; g.ev({ k: 'port22', how: 'turns', n: M.turns, x: e.x, y: e.y }); S.say('it can only turn left'); } else if (need <= PORT.see) e.turn22 -= min(need, PORT.rate * dt); return; }
      e.vx = e.vy = 0; e.rest = max(e.rest, 0.3); e.turn22 -= PORT.rate * dt; e.face = Math.cos(e.turn22) < 0 ? -1 : 1; const n = left(e, t); if (n < 0.2 || n > TAU - 0.25) { e.lost22 = 0; letgo(e); pose(g, e, null); g._look(e, T.x); }
    };
    R.step = dt => {
      const F = g.phase === 'fight' && !g.cut;
      if (!g.cut) {
        if (M.bare > 0) M.bare -= dt; const H = F && M.bare <= 0 && !g.result && of('hushmoss').some(e => !e.enter && far(e) < 8) ? 1 : 0; if (H !== hush) { hush = H; g.ev({ k: 'hush22', how: H ? 'on' : 'off', n: 0, x: T.x, y: T.y }); if (H) S.say('the moss swallows every sound'); }
        for (const e of of('hushmoss')) if (e.lie22 > 0) { e.lie22 -= dt; e.vx = e.vy = 0; e.rest = max(e.rest, 0.3); if (e.lie22 <= 0) { letgo(e); e.pose = null; } }
        for (const e of of('hardaport')) port(e, dt); for (const e of of('northling')) if (e.back22) { e.back22 = 0; dizzy(g, e, NEEDLE.sec); }
      }
      if (q.step && !g.result) q.step(dt);
    };
    R.walk = (e, dt, gap) => {
      if (q.walk && q.walk(e, dt, gap)) return true; if (e.kind !== 'hushmoss' || e.enter || !free(e)) return false;
      const n = g._near(e); if (!n) return false; const FR = gap > 1.4 ? living(g).filter(z => z !== e && z.kind !== 'hushmoss' && !z.enter && !z.boss && hyp(z.x - e.x, z.y - e.y) < 8).sort((a, b) => (b.d.far || 0) - (a.d.far || 0) || far(a) - far(b))[0] : null; let x, y;
      if (FR) { const d = far(FR) || 1, s = min(1.7, d * 0.5), u = (e.id % 3 - 1) * 0.7; x = FR.x + (T.x - FR.x) / d * s; y = FR.y + (T.y - FR.y) / d * s + u; } else { x = n.x + (e.x >= n.x ? 1 : -1) * (e.r + n.r + 0.35); y = n.y; }
      y = clamp(y, 0.9, 6.7); const d = hyp(x - e.x, y - e.y); if (d > 0.25) { g._go(e, x, y, e.d.speed * (e.fx.slow > 0 ? 0.6 : 1), dt, 0.12, false); g._move(e, 'walk'); } else { e.vx = e.vy = 0; g._move(e, 'idle'); }
      const f = T.x > e.x ? 1 : -1; if (f !== e.face22) { e.lag22 = (e.lag22 || 0) + dt; if (!e.face22 || e.lag22 > MOSS.lag) { e.face22 = f; e.lag22 = 0; } } else e.lag22 = 0; e.face = e.face22; return true;
    };
    R.damage = (h, e, n, src, crit) => {
      if (e.kind === 'hushmoss') { if (e.lie22 > 0) n *= MOSS.soft; else if ((h.x - e.x) * e.face >= -0.2 && M.bare <= 0 && !(e.stumble > 0)) { n *= MOSS.face; M.sinks++; if (g.t - said > 1.4) { said = g.t; g.ev({ k: 'moss22', how: 'sinks', n: M.sinks, x: e.x, y: e.y }); } if (M.sinks > 6) S.say('hits sink into the moss'); } else M.backs++; }
      else if (e.kind === 'hardaport' && e.turn22 != null && !e.enter && abs(wrap(Math.atan2(h.y - e.y, h.x - e.x) - e.turn22)) > 1.75) { n *= PORT.back; M.backs++; if (e.lost22) S.say('hit it in the back'); }
      return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n;
    };
    R.red = (z, any) => { const e = z.e; if (e && !e.dead && e.kind === 'hushmoss' && (z.a && z.a.name || e.attack) === 'Lie Here') { e.lie22 = MOSS.lie; hold(e); pose(g, e, 'lies'); M.lies++; g.ev({ k: 'moss22', how: 'lies', n: M.lies, x: e.x, y: e.y }); S.say('it lies down for a moment'); } if (q.red) q.red(z, any); };
    R.turned = (e, a) => { if (e.kind === 'northling' && !e.dead && a && a.name === 'Point Made') { M.needles++; g.ev({ k: 'north22', how: 'back', n: M.needles, x: e.x, y: e.y }); S.say('the needle comes back'); e.back22 = 1; knock(g, e, e.hpMax * NEEDLE.back); } if (q.turned) q.turned(e, a); };
    return R;
  }, force);
}
root.HZR22 = { helm, goes };

const RULES = {
  /* =================================================================== 22-1 The Green Door: three stones under the moss. A clean stone hums, and for a moment the moss lets go of everything */
  '22-1': {
    teach: ['moss22', 'stone22'],
    attach: g => helm(g, S => {
      const T = g.team, L = g.stage.len, ST = [[39.5, 1.5], [48, 5.8], [56.5, 1.5]].map(([x, y], n) => add(g, { kind: 'stone22', n, x, y, z: 0.7, k: 0, state: 'mossy', tap: 1 })), DO = add(g, { kind: 'door22', x: L - 3.2, y: 0.4, k: 0, state: 'shut' });
      let clean = 0, during = 0, end1 = 0, endAt = 0, late = 0; quiet(g, S, { x: 30.5, y: 1.5, what: 'note22', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'three steering stones' : 'it is very quiet here'); }, hold: () => g.wave >= g.waves && end1 < 2,
        step(dt) {
          R.goal = { kind: 'stone22', n: clean, max: 3 }; if (g.cut) return; const f = g.phase === 'fight' && g.wave >= g.waves;
          if (end1) { DO.k = min(1, (g.t - endAt) / 1.6); if (end1 === 1 && g.t - endAt > 2.4 && !living(g).length) { end1 = 2; finish(g); } return; }
          if (f && !living(g).length) { late += dt; if (late > 16) { late = 0; const q = g.stage.groups[1]; for (let k = 0; k < 2; k++) g._enter('tussle', k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k); } }
          for (const s of ST) {
            if (s.state === 'clean') continue; const n = up(g).filter(h => hyp(h.x - s.x, h.y - s.y) < 1.75).length, m = living(g).some(e => e.kind === 'hushmoss' && !e.enter && hyp(e.x - s.x, e.y - s.y) < 1.7), was = s.k;
            if (n && f) { s.k = min(1, s.k + dt * (0.34 + 0.15 * n)); if (floor(was * 4) < floor(s.k * 4) && s.k < 1) g.ev({ k: 'stone22', how: 'rubs', n: s.n, x: s.x, y: s.y }); } else s.k = max(0, s.k - dt * (m ? 0.35 : 0.05));
            if (s.k >= 1) { put(s, 'clean'); s.tap = 0; clean++; if (living(g).length) during++; S.M.bare = 6.5; g._points(1); g.ev({ k: 'stone22', how: 'clean', n: clean, x: s.x, y: s.y }); g.ev({ k: 'moss22', how: 'bare', n: clean, x: s.x, y: s.y }); g.say(clean === 1 ? 'one stone hums' : clean === 2 ? 'two stones hum' : 'the green door hears them'); if (clean === 2) { const q = g.stage.groups[1]; for (const [id, n] of g._cut([['tussle', 2]])) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k); g.ev({ k: 'more', from: 'both' }); } if (clean > 2) { end1 = 1; endAt = g.t; put(DO, 'opens'); g.ev({ k: 'door22', x: DO.x, y: DO.y }); } }
          }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && during > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-2 The Chart Room: the needle of the great compass sweeps over the floor like the hand of a clock. It pushes everybody it meets */
  '22-2': {
    teach: ['needle22', 'north22'],
    attach: g => helm(g, S => {
      const T = g.team, Q0 = g.stage.groups[0], C = Q0.x, LEN = 9.4, FLAT = 0.34, NE = add(g, { kind: 'needle22', flat: 1, x: C, y: 3.75, a: -PI / 2, len: LEN, fl: FLAT, v: 0, state: 'rests' }), W = waves(g, [[['northling', 2], ['hushmoss', 2]], [['tussle', 4], ['northling', 2]]], { every: 30 });
      let on = 0, dir = 1, next = 17, touched = 0, sweeps = 0, cool = 1.5, push = 0, px = 0, py = 0; quiet(g, S, { x: 5, y: 1.5, what: 'pencils22', gift: { health: 0.12, points: 1 } });
      const meets = (x, y, r) => { const dx = x - C, dy = (y - 3.75) / FLAT, d = hyp(dx, dy); return d > 1.1 && d < LEN + r && abs(wrap(Math.atan2(dy, dx) - NE.a)) * d < 0.55 + r; };
      const R = { goal: null, wake() { on = 1; put(NE, 'runs'); g.ev({ k: 'needle22', how: 'starts', n: 0, x: C, y: 3.75 }); g.say('the great needle still turns'); }, hold: () => W.left() > 0,
        step(dt) {
          R.goal = { kind: 'needle22', n: sweeps, max: 0 }; if (!on || g.cut) return; W.step(dt); next -= dt; cool -= dt;
          if (NE.state === 'runs' && next <= 0) { put(NE, 'shakes'); g.ev({ k: 'needle22', how: 'shakes', n: 0, x: C, y: 3.75 }); S.say('the needle shakes'); } else if (NE.state === 'shakes' && NE.t > 1.6) { dir = -dir; next = 14 + g.rnd() * 5; put(NE, 'runs'); g.ev({ k: 'needle22', how: 'starts', n: 1, x: C, y: 3.75 }); }
          const want = NE.state === 'runs' ? dir * (W.left() ? 0.46 : 0.56) : 0; NE.v += clamp(want - NE.v, -1.6 * dt, 1.6 * dt); NE.a = wrap(NE.a + NE.v * dt); if (push > 0) { push -= dt; carry(g, S, px * 9 * dt, py * 9 * dt); }
          if (abs(NE.v) < 0.1) return; const s = sign(NE.v), tx = -Math.sin(NE.a) * s, ty = Math.cos(NE.a) * s * FLAT;
          if (cool <= 0) { const H = up(g).filter(h => meets(h.x, h.y, 0.2)); if (H.length) { touched++; cool = 2.6; push = 0.34; px = tx; py = ty; for (const h of H) bruise(g, h, 0.1); g.ev({ k: 'needle22', how: 'hits', n: touched, x: T.x, y: T.y }); if (touched === 1) g.say('swept away'); else S.say('walk behind the needle'); } }
          for (const e of living(g)) { if (e.enter || (e.swept22 || 0) > g.t || !meets(e.x, e.y, e.r * 0.5)) continue; e.swept22 = g.t + 3.2; sweeps++; g.ev({ k: 'needle22', how: 'sweeps', n: sweeps, x: e.x, y: e.y }); if (sweeps === 3) g.say('it sweeps them too'); dizzy(g, e, 1.7); e.shove = 0.34; e.sxv = tx * 9; e.syv = 0; knock(g, e, e.hpMax * 0.2); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && touched < 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-3 Old Contrary: it points at one of the four painted corners and shakes with danger. It lies. That corner is the only safe one */
  '22-3': {
    teach: ['corner22', 'glass22'],
    attach: g => helm(g, S => {
      const T = g.team, C = g.stage.groups[1].x, SX = [-1, 1, 1, -1], SY = [-1, -1, 1, 1], CO = SX.map((s, n) => add(g, { kind: 'corner22', flat: 1, n, x: C + s * 7.4, y: 3.75 + SY[n] * 1.65, state: 'dull' })), SEQ = { 1: ['that', 'work', 'that', 'lost'], 2: ['every', 'that', 'work', 'that', 'lost'] };
      let K = null, ph = 1, act = null, next = 2.6, turn = 0, rang = 0, safe = 0, open3 = 0, gain = 1, last = 0, lastAt = 0, IS = null, tap3 = 0; quiet(g, S, { x: 28, y: 1.6, what: 'drawer22', gift: { health: 0.15, points: 1 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, opens = (sec, k, p) => { act = null; open3 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); }, dull = () => { for (const q of CO) put(q, 'dull'); };
      const mine = () => T.x < C ? T.y < 3.75 ? 0 : 3 : T.y < 3.75 ? 1 : 2, pick = not => { let c = 0; do c = floor(g.rnd() * 4) % 4; while (c === not || c === mine()); return c; };
      const point = c => { act.c = c; act.t = 0; dull(); put(CO[c], 'points'); K.corner22 = c; K.face = SX[c]; pose(g, K, 'points'); g.ev({ k: 'corner22', how: 'points', n: c, x: CO[c].x, y: CO[c].y }); };
      const lies = c => { const G = g.ground, m = 0.3; act.step = 'red'; act.t = 0; act.any = 0; act.dur = ph > 1 ? 1.95 : 2.4; pose(g, K, 'shakes'); for (let n = 0; n < 4; n++) if (n !== c) { const a = SX[n] < 0 ? G.x0 + 0.2 : C + m, b = SX[n] < 0 ? C - m : G.x1 - 0.2; red(g, K, AT(K, 'That Way'), { shape: 'line', x: a, y: SY[n] < 0 ? 2.1 : 5.4, dir: 0, len: b - a, w: 3, dur: act.dur }); } };
      const DO3 = {
        that() { calm(g, K); hold(K); act = { what: 'that', step: 'points', left: ph > 1 ? 2 : 0, t: 0 }; point(pick(-1)); S.say('danger that way'); },
        work() { act = null; tap3 = 0; star('Needle Work', 'work', 1.3); act.i = 0; pose(g, K, 'windup'); S.say('three stabs in a row'); },
        lost() { star('Lost Your Way', 'lost', 1.5); pose(g, K, 'flash'); S.say('the dial flashes'); },
        every() { star('Every Way at Once', 'every', 1.6); act.i = 0; pose(g, K, 'spins'); S.say('two full rounds'); }
      };
      const end3 = () => { last = 1; lastAt = g.t; open3 = 0; act = null; dull(); calmDown(g, K); K.x = clamp(K.x, C - 2, C + 2); pose(g, K, 'label'); IS = add(g, { kind: 'isaura22', x: C + 15, y: 2.3, face: -1, k: 0, n: 0, hurt: 0, state: 'walks' }); g.say('one small tin label'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('ten thousand small drawers'); return; } K = g.enemies.find(e => e.kind === 'old_contrary'); K.x = C; K.y = 3.2; K.face = -1; g.say('it says danger'); }, walk: e => e === K, hold: () => !!last && last < 4, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end3(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open3 > 0 ? gain : 0.72; if (n >= K.hp - 1) { end3(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; }, red(q, any) { if (q.e === K && act && any) act.any = 1; },
        step(dt) {
          R.goal = { kind: 'corner22', n: min(3, safe), max: 3 }; if (!K || K.enter) return; K.vx = K.vy = 0;
          if (last) { sink(g); const t = g.t - lastAt; if (last === 1) { const d = K.x + 1.9 - IS.x; IS.x += sign(d) * min(abs(d), 4.2 * dt); if (abs(d) > 0.05) { lastAt = g.t; return; } last = 2; lastAt = g.t; put(IS, 'kneels'); g.say('it was spring'); } else if (last === 2 && t > 3) { last = 3; lastAt = g.t; pose(g, K, 'north'); g.ev({ k: 'corner22', how: 'north', n: safe, x: K.x, y: K.y }); g.say('true north'); } else if (last === 3 && t > 3) { last = 4; finish(g); } return; }
          if (g.cut) return; if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star && open3 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.4; g.say('only the last one counts'); }
          if (open3 > 0) { open3 -= dt; if (open3 <= 0 || !(K.stumble > 0)) { open3 = 0; K.stumble = 0; dull(); pose(g, K, null); next = 1.4; } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'that') {
              if (act.step === 'points') { if (act.t < (ph > 1 ? 0.62 : 1.1)) return; if (act.left > 0) { act.left--; point(pick(act.c)); return; } lies(act.c); return; }
              if (act.t < act.dur + 0.06) return; const c = act.c, ok = mine() === c && !act.any; act = null; dull(); letgo(K);
              if (ok) { safe++; put(CO[c], 'safe'); g._points(1); g.ev({ k: 'corner22', how: 'safe', n: safe, x: CO[c].x, y: CO[c].y }); if (safe === 1) g.say('the only safe corner'); else if (safe === 3) g.say('it knows that you know'); else S.say('it taps its own glass'); opens(3.2, 1.75, 'angry'); } else { S.say('it lies about the corner'); pose(g, K, null); next = 1.4; } return;
            }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; K.stumble = 0;
            if (w === 'work' && act.i < 2) { const i = act.i + 1; if (ok) tap3++; star('Needle Work', 'work', 0.95); act.i = i; g._move(K, 'windup'); K.mt = 0; return; }
            if (w === 'every' && act.i < 1) { if (ok) tap3 = 1; else tap3 = 0; star('Every Way at Once', 'every', 1.05); act.i = 1; pose(g, K, 'spins'); return; }
            act = null; if (w === 'work' && ok) tap3++;
            if (w === 'lost' && !ok) { T.dir = wrap(T.dir + PI); for (const h of up(g)) { h.face = -h.face; h.fx.slow = max(h.fx.slow, 1); } g.ev({ k: 'corner22', how: 'lost', n: 0, x: T.x, y: T.y }); S.say('the bow looks the wrong way'); }
            if (ok && (w === 'lost' || w === 'work' && tap3 > 2 || w === 'every' && tap3)) { S.say('the needle is bent'); opens(w === 'work' ? 2.6 : 2, 1.35, 'hurt'); } else { pose(g, K, null); next = ph > 1 ? 1.3 : 1.7; } return;
          }
          if (K.star || K.wind || K.stumble > 0) return; const hx = C + (T.x < C ? 1.3 : -1.3); goes(g, K, hx, 3.2, 1.8, dt); g._look(K, T.x); if (abs(K.x - hx) < 0.3) g._move(K, 'idle'); next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO3[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && safe > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-4 Steering Lesson: the small wheel leans the whole deck. The ball needs a long run to get over the two bars. A team in formation does not slide */
  '22-4': {
    teach: ['wheel22', 'port22'],
    attach: g => helm(g, S => {
      const T = g.team, Q0 = g.stage.groups[0], C = Q0.x, HW = Q0.w / 2, A = C - HW, B = C + HW, HOLE = B - 3.2, NEED = 4.6, WH = add(g, { kind: 'wheel22', x: C, y: 0.7, lean: 0, state: 'level' }), HF = [-1, 1].map(n => add(g, { kind: 'half22', n, x: C + n * 1.85, y: 0.7, z: 1.4, state: 'waits', tap: 1 })), LE = add(g, { kind: 'lean19', flat: 1, x: C, x0: A, x1: B, dir: 1, k: 0, state: 'level' }), BA = add(g, { kind: 'ball22', x: A + 7.5, y: 3.75, r: 0.95, v: 0, rot: 0, state: 'lies' }), BR = [C - 6, C + 7].map((x, n) => add(g, { kind: 'bar22', flat: 1, n, x, y: 3.75, state: 'lies' })), HO = add(g, { kind: 'hollow22', flat: 1, x: HOLE, y: 3.75, k: 0, state: 'lid' });
      let on = 0, secs = 0, hit = {}, rolled = 0, over22 = 0, cool = 0, second = 0, done = 0, doneAt = 0, late = 0; quiet(g, S, { x: 2.6, y: 1.5, what: 'chalkboard22', gift: { health: 0.12, points: 1 } });
      const tilt = n => { secs = 4.2; if (LE.state === 'leans' && LE.dir === n) return; LE.dir = n; hit = {}; put(LE, 'leans'); WH.lean = n; put(WH, n < 0 ? 'left' : 'right'); g.ev({ k: 'wheel22', n, x: WH.x, y: WH.y }); g.ev({ k: 'lean19', how: 'leans', n, x: C, y: 3.7 }); S.say('the deck leans'); };
      const R = { goal: null, wake() { on = 1; g.say('a small wheel for small hands'); }, hold: () => done < 2,
        tap(o) { if (done) return true; if (o.type !== 'go') return false; const h = HF.find(q => abs(o.x - q.x) < 0.4 && abs(o.y - q.y) < 0.4); if (!h) return false; tilt(h.n); return true; },
        step(dt) {
          R.goal = { kind: 'ball22', n: BA.state === 'in' ? 3 : over22, max: 3 }; if (!on || g.cut) return;
          if (done) { sink(g); if (done === 1 && g.t - doneAt > 2.8) { done = 2; finish(g); } return; }
          if (LE.state === 'leans') { LE.k = min(1, LE.t / 0.4); secs -= dt; lean(g, S, LE.dir, 1.9 * dt * LE.k, T.mode === 'hull' && !g._way.length, hit); if (secs <= 0) { put(LE, 'level'); put(WH, 'level'); WH.lean = 0; g.ev({ k: 'lean19', how: 'level', n: 0, x: C, y: 3.7 }); } } else LE.k = max(0, LE.k - dt * 2);
          /* the ball */
          const a = LE.state === 'leans' ? LE.dir * LE.k * 1.65 : 0; BA.v = clamp(BA.v + a * dt, -7.5, 7.5); BA.v -= sign(BA.v) * min(abs(BA.v), (a ? 0.1 : 0.55) * dt); let x = BA.x + BA.v * dt; cool -= dt;
          for (const b of BR) { const e = b.x - 1, w = b.x + 1; if (BA.x <= e && x > e) { if (BA.v >= NEED) { BA.v *= 0.88; if (over22 <= b.n) { over22 = b.n + 1; g._points(1); g.say(b.n ? 'over the second bar' : 'over the first bar'); } g.ev({ k: 'ball22', how: 'over', n: b.n, x: b.x, y: 3.75 }); } else { if (BA.v > 0.8) { g.ev({ k: 'ball22', how: 'stops', n: b.n, x: b.x, y: 3.75 }); S.say('the ball needs a longer run'); BA.slow = g.t; } x = e; BA.v = -0.3 * BA.v; } } else if (BA.x >= w && x < w) { if (BA.v < -0.8) g.ev({ k: 'ball22', how: 'bump', n: b.n, x: b.x, y: 3.75 }); x = w; BA.v = 0; } }
          if (x < A + 1.05 || x > B - 1.05) { if (abs(BA.v) > 0.8) g.ev({ k: 'ball22', how: 'bump', n: 9, x, y: 3.75 }); x = clamp(x, A + 1.05, B - 1.05); BA.v = 0; } BA.rot += (x - BA.x) / BA.r; BA.x = x; if (abs(BA.v) > 0.25) put(BA, 'rolls'); else put(BA, 'lies');
          if (HO.state === 'open' && abs(x - HOLE) < 0.75) { BA.x = HOLE; BA.v = 0; put(BA, 'in'); put(HO, 'full'); put(LE, 'level'); put(WH, 'level'); done = 1; doneAt = g.t; g._points(2); g.ev({ k: 'ball22', how: 'in', n: rolled, x: HOLE, y: 3.75 }); g.say('the ball lies in the hollow'); over(g); return; }
          if (abs(BA.v) > 1.3) {
            for (const e of living(g)) { if (e.enter || (e.roll22 || 0) > g.t || abs(e.x - x) > BA.r + e.r * 0.7 || abs(e.y - 3.75) > BA.r + e.r * 0.7) continue; e.roll22 = g.t + 2.2; rolled++; BA.v *= 0.92; g.ev({ k: 'ball22', how: 'rolls', n: rolled, x: e.x, y: e.y }); if (rolled === 1) g.say('the ball does not say sorry'); dizzy(g, e, 2); knock(g, e, e.hpMax * (e.kind === 'hardaport' ? 0.35 : 0.65)); }
            if (cool <= 0) { const H = up(g).filter(h => abs(h.x - x) < BA.r + 0.35 && abs(h.y - 3.75) < BA.r + 0.35); if (H.length) { cool = 2.4; BA.v *= 0.6; for (const h of H) { bruise(g, h, 0.1); dazed(g, h, 0.6); } g.ev({ k: 'ball22', how: 'rolls', n: 0, x, y: 3.75 }); S.say('out of the way of the ball'); } }
          }
          /* the second class */
          if (living(g).length || g.enemies.some(e => !e.dead)) { late = 0; return; }
          const send = L => { for (const [id, n] of g._cut(L)) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? -1 : 1, { hp: Q0.hp, attack: Q0.attack }, k); g.ev({ k: 'more', from: 'both' }); };
          if (!second) { second = 1; g.say('the second class'); send([['hardaport', 2], ['tussle', 2]]); } else if (second < 2) { second = 2; put(HO, 'open'); g.say('the hollow is open'); send([['tussle', 3]]); } else { late += dt; if (late > 18) { late = 0; send([['tussle', 3]]); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && rolled > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-5 The Long Gear: a gear as high as a house rolls behind the team. When it rolls over an enemy, it stands still for six seconds */
  '22-5': {
    teach: ['gear22', 'back22'],
    attach: g => helm(g, S => {
      const T = g.team, L = g.stage.len, R5 = 2.7, GE = add(g, { kind: 'gear22', x: -5, y: 3.5, r: R5, rot: 0, left: 0, state: 'waits' }), HA = add(g, { kind: 'hatch22', x: L - 3.4, y: 0.5, k: 0, state: 'shut' }); let stops = 0, hits = 0, cool = 0, home = 0, wait = 3.4; quiet(g, S, { x: 46, y: 1.5, what: 'lunch22', gift: { health: 0.15, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'the gear is coming too' : 'fight with an ear to the rear'); },
        hold() { if (g.wave < g.waves) return false; if (!home) { home = 1; open(g, L - 4.6, 3.6); put(HA, 'opens'); g.ev({ k: 'hatch22', x: HA.x, y: HA.y }); g.say('the hatch is open'); } return home < 2; },
        step(dt) {
          const edge = GE.x + R5; R.goal = { kind: 'gear22', n: max(0, Math.round(T.x - edge)), max: 0 }; if (g.cut) return; if (HA.state === 'opens') HA.k = min(1, HA.k + dt); if (home === 1 && T.x > L - 6) { home = 2; finish(g); return; }
          if (GE.state === 'waits') { wait -= dt; if (wait <= 0) { put(GE, 'rolls'); g.ev({ k: 'gear22', how: 'starts', n: 0, x: GE.x, y: GE.y }); g.say('something rolls'); } return; }
          if (GE.state === 'sticks') { GE.left -= dt; if (GE.left <= 0) { put(GE, 'rolls'); g.ev({ k: 'gear22', how: 'on', n: stops, x: GE.x, y: GE.y }); } return; }
          cool -= dt; const d = T.x - edge, f = g.phase === 'fight', v = f ? clamp(0.85 + 0.09 * d, 0.95, 2.4) : clamp(0.8 + 0.16 * d, 1.2, 3.7); GE.x += v * dt; GE.rot += v * dt / R5;
          const e = living(g).find(z => !z.enter && z.x - z.r * 0.7 < edge); if (e) { stops++; if (e.kind === 'driftjack') e.form21 = 2; e.hp = min(e.hp, 2); put(GE, 'sticks'); GE.left = 6; g._points(1); g.ev({ k: 'gear22', how: 'stops', n: stops, x: e.x, y: e.y }); if (stops === 1) g.say('something is stuck in the gear'); else if (stops === 2) g.say('stuck again'); else S.say('six seconds'); knock(g, e, 9); return; }
          if (d < 1 && cool <= 0) { cool = 3; hits++; put(GE, 'sticks'); GE.left = 2.2; stop(g); carry(g, S, 3.4, 0); for (const h of up(g)) { bruise(g, h, 0.2); dazed(g, h, 0.5); } g.ev({ k: 'gear22', how: 'hits', n: hits, x: T.x, y: T.y }); if (hits === 1) g.say('the gear bites'); else S.say('away from the gear'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && stops > 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-6 Are We There Yet: when he asks, one spot on the floor shines. Stand there with the front to him, and he has his answer */
  '22-6': {
    teach: ['spot22', 'coat22'],
    attach: g => helm(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PL = [[-8.2, 5.4], [8.2, 5.4], [-4.6, 5.8], [4.6, 5.8], [-8.6, 2.1], [8.6, 2.1]], BE = add(g, { kind: 'bench22', x: C, y: 0.55, state: 'stands' }), SP = add(g, { kind: 'spot22', flat: 1, x: C, y: 5, r: 1.9, k: 0, state: 'dark' }), SEQ = { 1: ['ask', 'suit', 'walk', 'suit'], 2: ['ask', 'sit', 'suit', 'ask', 'walk', 'sit'] }, PU = [];
      let K = null, ph = 1, act = null, next = 2.4, turn = 0, rang = 0, asked = 0, answers = 0, open6 = 0, gain = 1, last = 0, lastAt = 0, soak = 0; quiet(g, S, { x: 28, y: 1.6, what: 'lost22', gift: { health: 0.15, points: 1 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, opens = (sec, k, p) => { act = null; open6 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); }, begin = (what, dur, p) => { act = { what, t: 0, dur, x0: K.x, y0: K.y }; calm(g, K); hold(K); pose(g, K, p); };
      const moss = (x, y) => { const G = g.ground; PU.push(add(g, { kind: 'puddle22', flat: 1, x: clamp(x, G.x0 + 1.4, G.x1 - 1.4), y: clamp(y, 1.6, 6), r: 1.6, left: 9, state: 'lies' })); g.ev({ k: 'pass22', how: 'moss', n: PU.length, x, y }); };
      const DO6 = {
        ask() { const Q = PL.map(([a, b]) => [C + a, b]).filter(([a, b]) => { const d = hyp(a - T.x, b - T.y); return d > 3.6 && d < 11 && hyp(a - K.x, b - K.y) > 3.2; }), p = Q.length ? Q[floor(g.rnd() * Q.length) % Q.length] : [C + (T.x > C ? -8.2 : 8.2), 5.4]; SP.x = p[0]; SP.y = p[1]; put(SP, 'shines'); asked++; star('Are We There Yet', 'ask', ph > 1 ? 3.3 : 3.9); pose(g, K, 'asks'); g.ev({ k: 'pass22', how: 'asks', n: asked, x: SP.x, y: SP.y }); if (asked === 1) g.say('are we there yet'); else S.say('he asks again'); },
        suit() { star('Suitcase', 'suit', 1.35); pose(g, K, 'windup'); S.say('it is packed for every weather'); },
        walk() { const G = g.ground, a = Math.atan2(T.y - K.y, T.x - K.x); begin('walk', 1.9, 'lifts'); act.a = a; act.len = min(13, max(6, hyp(T.x - K.x, T.y - K.y) + 3)); act.x1 = clamp(K.x + Math.cos(a) * act.len, G.x0 + 1.4, G.x1 - 1.4); act.y1 = clamp(K.y + Math.sin(a) * act.len, 1.4, 6.2); red(g, K, AT(K, 'Excuse Me'), { shape: 'line', x: K.x, y: K.y, dir: a, len: act.len, w: 2.3, dur: 1.9 }); g.ev({ k: 'pass22', how: 'walks', n: 0, x: K.x, y: K.y }); S.say('he wants to see the window'); },
        sit() { begin('sit', 2.1, 'lifts'); act.x1 = T.x; act.y1 = clamp(T.y, 1.4, 6.2); red(g, K, AT(K, 'Next Bench'), { shape: 'circle', x: act.x1, y: act.y1, r: 3, dur: 2.1 }); S.say('he sits down where you stand'); }
      };
      const end6 = () => { last = 1; lastAt = g.t; open6 = 0; act = null; put(SP, 'dark'); calmDown(g, K); for (const p of PU) p.left = min(p.left, 0.5); pose(g, K, 'ticket'); g.say('he shows his ticket'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('please take a seat'); return; } K = g.enemies.find(e => e.kind === 'first_passenger'); K.x = C + 3; K.y = 1.9; K.face = -1; g.say('he has been told it would only be a moment'); }, walk: e => e === K, hold: () => !!last && last < 4, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end6(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open6 > 0 ? gain : min(1, 0.58 + 0.1 * answers); if (open6 <= 0 && answers < 2) S.say('hits sink into his coat'); if (n >= K.hp - 1) { end6(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        step(dt) {
          R.goal = { kind: 'spot22', n: answers, max: 0 }; for (const p of PU) { if (p.gone) continue; p.left -= dt; if (p.left <= 0) p.gone = true; } if (!K || K.enter) return; K.vx = K.vy = 0;
          if (last) { sink(g); const t = g.t - lastAt; if (last === 1 && t > 3) { last = 2; lastAt = g.t; g.say('next stop the sea'); } else if (last === 2 && t > 1.4) { if (!goes(g, K, C + 0.4, 1.0, 2.2, dt) && t < 5.4) return; last = 3; lastAt = g.t; pose(g, K, 'waits'); g.ev({ k: 'pass22', how: 'waits', n: answers, x: K.x, y: K.y }); g.say('now he can wait'); } else if (last === 3 && t > 3) { last = 4; finish(g); } return; }
          if (g.cut) return; soak -= dt; if (soak <= 0) { soak = 0.4; for (const p of PU) if (!p.gone) { for (const h of up(g)) if (hyp(h.x - p.x, h.y - p.y) < p.r) { h.fx.slow = max(h.fx.slow, 0.6); S.say('three hundred years of moss'); } } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star && open6 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.4; g.say('the suitcase falls open'); moss(K.x - 2, K.y + 1.6); moss(K.x + 2.4, K.y + 2.2); }
          if (open6 > 0) { open6 -= dt; if (open6 <= 0 || !(K.stumble > 0)) { open6 = 0; K.stumble = 0; pose(g, K, null); next = 1.5; } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'ask') SP.k = hyp(T.x - SP.x, T.y - SP.y) < SP.r ? min(1, SP.k + dt * 3) : max(0, SP.k - dt * 3);
            if (w === 'walk' || w === 'sit') {
              const z = w === 'sit' ? 0.3 : 0; if (act.t < act.dur - z) return; const k = clamp((act.t - act.dur + z) / (w === 'sit' ? 0.3 : 0.55), 0, 1), s = k * k * (3 - 2 * k); K.x = act.x0 + (act.x1 - act.x0) * s; K.y = act.y0 + (act.y1 - act.y0) * s; if (w === 'walk' && K.pose !== 'runs') { pose(g, K, 'runs'); K.face = act.x1 > act.x0 ? 1 : -1; } if (k < 1 || act.t < act.dur + 0.1) return;
              if (w === 'sit') { g.ev({ k: 'pass22', how: 'sits', n: 0, x: K.x, y: K.y }); letgo(K); S.say('all of him sits down'); opens(2.4, 1.25, 'sits'); if (ph > 1) moss(K.x + (g.rnd() < 0.5 ? -3 : 3), K.y); return; } act = null; letgo(K); pose(g, K, null); next = 1.5; return;
            }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; K.stumble = 0;
            if (w === 'ask') { const on = hyp(T.x - SP.x, T.y - SP.y) < SP.r + 0.3; put(SP, 'dark'); SP.k = 0; if (ok && on) { answers++; g._points(2); g.ev({ k: 'pass22', how: 'answer', n: answers, x: T.x, y: T.y }); if (answers === 1) g.say('almost there sir'); else S.say('that is an answer'); K.side22 = answers; opens(3.8, 1.9, 'looks'); } else { g.ev({ k: 'pass22', how: 'none', n: asked - answers, x: K.x, y: K.y }); S.say('nobody gave him an answer'); pose(g, K, null); next = 1.4; } return; }
            if (ok) { S.say('the suitcase is heavy'); opens(1.7, 1.25, 'hurt'); } else { pose(g, K, null); next = ph > 1 ? 1.3 : 1.7; if (ph > 1) moss(K.x + (T.x - K.x) * 0.6, T.y); } return;
          }
          if (K.star || K.wind || K.stumble > 0) return; const s = T.x < K.x ? 1 : -1; if (abs(T.x - K.x) > 4.6 || abs(T.x - K.x) < 1.6 && abs(T.y - K.y) < 1.2) goes(g, K, clamp(T.x + s * 3.6, g.ground.x0 + 1.4, g.ground.x1 - 1.4), clamp(T.y - 0.4, 1.4, 5.6), 2.1, dt); else { g._move(K, 'idle'); g._look(K, T.x); } next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO6[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && answers > 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-7 The Toast That Never Came: five cups of rain for the long table. The hero at the stern carries the tray. A hit spills one, and rain fills it again */
  '22-7': {
    teach: ['cup22', 'table22'],
    attach: g => helm(g, S => {
      const T = g.team, CX = g.stage.groups[1].x, TA = add(g, { kind: 'table22', x: CX + 1, y: 0.55, n: 0, state: 'laid' }), CU = [[9, 5.5], [21, 1.5], [32.5, 5.4], [43, 5.7], [60, 5.6]].map(([x, y], n) => add(g, { kind: 'cup22', n, x, y, z: 0.5, state: 'waits', tap: 1 })), BU = add(g, { kind: 'butt22', x: 38.6, y: 0.9, z: 0.8, state: 'full', tap: 1 }), TR = add(g, { kind: 'tray22', x: -9, y: 3, n: 0, e: 0, state: 'away' });
      let spilled = 0, cool = 0, fill = 0, lay = 0, toastAt = 0, home = 0, who = null; quiet(g, S, { x: 33, y: 1.5, what: 'speech22', gift: { health: 0.12, points: 1 } }); const near = () => abs(T.x - TA.x) < 4.6 && T.y < 3.4;
      const R = { goal: null, wake(q, i) { g.say(i ? 'a table for a party of forty' : 'five cups of rain'); },
        hold() { if (g.wave < g.waves) return false; if (TA.n < 5) { if (!home) { home = 1; const c = CU.find(z => z.state === 'waits'); if (c) { open(g, c.x, c.y); g.say('one cup is still missing'); } } else { const c = CU.find(z => z.state === 'waits'); g.nextAt = c ? { x: c.x, y: c.y, exact: true } : TR.n ? { x: TA.x, y: 2.4, exact: true } : TR.e ? { x: BU.x, y: 2, exact: true } : null; } return true; } if (toastAt && g.t - toastAt > 3) finish(g); return true; },
        hurt(h, e, n) { if (n > 0 && h === who && TR.n > 0 && cool <= 0) { TR.n--; TR.e++; spilled++; cool = 2.6; g.ev({ k: 'cup22', how: 'spills', n: spilled, x: h.x, y: h.y }); if (spilled === 1) g.say('one cup is spilled'); else S.say('keep the tray behind the bow'); } return n; },
        step(dt) {
          R.goal = { kind: 'cup22', n: TA.n, max: 5 }; if (home && g.phase !== 'fight') R.hold(); if (g.cut) return; cool -= dt; const U = up(g), c = Math.cos(T.dir), s = Math.sin(T.dir); who = U.find(h => h.place === 'stern') || U.slice().sort((a, b) => a.x * c + a.y * s - b.x * c - b.y * s)[0] || null;
          for (const q of CU) if (q.state === 'waits' && U.some(h => hyp(h.x - q.x, h.y - q.y) < 1.25)) { put(q, 'taken'); q.tap = 0; q.gone = true; TR.n++; g.ev({ k: 'cup22', how: 'takes', n: TR.n + TR.e + TA.n, x: q.x, y: q.y }); if (TR.n + TR.e + TA.n === 1) g.say('the stern carries the tray'); else S.say('one more cup'); }
          if (who && TR.n + TR.e > 0) { TR.x = who.x; TR.y = who.y + 0.02; TR.face = who.face; put(TR, 'carried'); } else put(TR, 'away');
          if (TR.e > 0) { const z = S.W.rain, rain = z && z.state === 'rains' && who && hyp(z.x - who.x, z.y - who.y) < z.r + 0.3 || living(g).some(e => e.kind === 'mizzle' && !e.enter && who && hyp(e.x - who.x, e.y - who.y) < 1.7) || hyp(T.x - BU.x, T.y - BU.y - 0.8) < 1.7; fill = rain ? fill + dt : 0; if (fill > 0.7) { fill = 0; TR.e--; TR.n++; g.ev({ k: 'cup22', how: 'fills', n: TR.n, x: TR.x, y: TR.y }); S.say('the rain fills it again'); } }
          if (TR.n > 0 && TA.n < 5 && near()) { lay += dt; if (lay > 0.4) { lay = 0; TR.n--; TA.n++; g._points(1); g.ev({ k: 'cup22', how: 'table', n: TA.n, x: TA.x - 3 + TA.n, y: TA.y }); if (TA.n === 1) g.say('one place is set'); else if (TA.n === 4) g.say('one place is empty'); if (TA.n > 4) { toastAt = g.t; put(TA, 'toast'); for (const h of U) { g._heal(h, h.hpMax * 0.5, h); g._gain(h, 40); } g._points(3); for (const e of living(g)) if (!e.enter) dizzy(g, e, 3); g.ev({ k: 'cup22', how: 'toast', n: 5, x: TA.x, y: TA.y }); g.say('to spring'); } } } else lay = 0;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && spilled < 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-8 Keep Her Steady: Isaura calls port or starboard, and two seconds later the room leans that way. Whoever stands on the other side holds on to the rail */
  '22-8': {
    teach: ['isa22', 'call22'],
    attach: g => helm(g, S => {
      const T = g.team, Q0 = g.stage.groups[0], C = Q0.x, HW = Q0.w / 2, TIME = 70, OL = add(g, { kind: 'old22', x: C, y: 0.55, k: 0, rot: 0, state: 'stiff' }), IS = add(g, { kind: 'isaura22', x: C, y: 1.6, face: 1, k: 0, n: 0, hurt: 0, state: 'turns' }), LE = add(g, { kind: 'lean19', flat: 1, x: C, x0: C - HW, x1: C + HW, dir: 1, k: 0, state: 'level' }), W = waves(g, [[['northling', 2], ['shoo', 2]], [['hardaport', 1], ['shoo', 2]], [['hushmoss', 2], ['northling', 2]], [['driftjack', 2], ['hardaport', 1]]], { every: 15.5 });
      let on = 0, near = 0, hits = 0, next = 7, calls = 0, hit = {}, done = 0, doneAt = 0, late = 0; quiet(g, S, { x: 4.6, y: 1.6, what: 'cap22', gift: { health: 0.15, points: 2 } });
      const R = { goal: null, wake() { on = 1; for (const e of g.enemies) if (!e.dead && abs(e.x - IS.x) < 5.5) e.x = e.gx = IS.x + (e.x < IS.x ? -1 : 1) * (5.5 + g.rnd() * 3); g.say('seventy seconds she says'); }, hold: () => done < 2,
        walk(e, dt) { if (done || e.boss || e.enter || !free(e) || e.id % 3 || e.kind === 'northling' || e.kind === 'hushmoss' || LE.state === 'leans') return false; const d = hyp(e.x - IS.x, e.y - IS.y); if (up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.3)) return false; if (d < e.r + 0.95) { e.vx = e.vy = 0; g._look(e, IS.x); g._move(e, 'idle'); return true; } g._go(e, IS.x + sign(e.x - IS.x || 1) * 0.7, IS.y + 0.4, e.d.speed, dt, 0.12, false); g._look(e, IS.x); g._move(e, 'walk'); return true; },
        step(dt) {
          R.goal = { kind: 'isaura22', n: Math.round(100 * IS.k), max: 100 }; if (!on || g.cut) return;
          if (done) { sink(g); OL.rot += dt * 1.6; if (done === 1 && g.t - doneAt > 3) { done = 2; finish(g); } return; }
          W.step(dt); if (!W.left() && !living(g).length) { late += dt; if (late > 1.6) { late = 0; for (const [id, n] of g._cut([['driftjack', 1], ['shoo', 2]])) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? 1 : -1, { hp: Q0.hp, attack: Q0.attack }, k); g.ev({ k: 'more', from: 'both' }); } }
          /* the room leans */
          if (LE.state === 'level') { LE.k = max(0, LE.k - dt * 2); next -= dt; if (next <= 0 && IS.hurt <= 0) { next = 8.4; calls++; LE.dir = g.rnd() < 0.5 ? -1 : 1; if (calls === 1) LE.dir = T.x < C ? -1 : 1; hit = {}; put(LE, 'warns'); put(IS, 'calls'); IS.face = LE.dir; g.ev({ k: 'call22', how: LE.dir < 0 ? 'port' : 'star', n: calls, x: IS.x, y: IS.y }); g.ev({ k: 'lean19', how: 'warns', n: calls, x: C, y: 3.7 }); g.say(LE.dir < 0 ? 'port' : 'starboard'); } }
          else if (LE.state === 'warns') { if (LE.t > 2.2) { put(LE, 'leans'); g.ev({ k: 'lean19', how: 'leans', n: calls, x: C, y: 3.7 }); } }
          else { LE.k = min(1, LE.t / 0.35); const at = (T.x - C) * LE.dir < -4.2; lean(g, S, LE.dir, 3 * dt * LE.k, at, hit); if (at) S.say('hold on to the rail'); if (LE.t > 2.8) { put(LE, 'level'); if (IS.state === 'calls') put(IS, 'turns'); g.ev({ k: 'lean19', how: 'level', n: calls, x: C, y: 3.7 }); } }
          if (IS.hurt > 0) { IS.hurt -= dt; if (IS.state !== 'hurt') put(IS, 'hurt'); if (IS.hurt <= 0) put(IS, 'turns'); return; } if (IS.state === 'calls' && LE.state !== 'warns') put(IS, 'turns');
          const b = living(g).find(e => !e.enter && !(e.stumble > 0) && hyp(e.x - IS.x, e.y - IS.y) < e.r + 1.2 && !up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.35)); near = b ? near + dt : max(0, near - dt); if (near > 1.7) { near = 0; hits++; IS.hurt = 1.2; g._move(b, 'hit'); b.mt = 0; g.ev({ k: 'isa22', how: 'hit', n: hits, x: IS.x, y: IS.y }); if (hits === 1) g.say('isaura is hit'); else S.say('stay close to isaura'); return; }
          IS.k = min(1, IS.k + dt / TIME); OL.k = IS.k; OL.rot += dt * IS.k * 1.2; put(OL, IS.k > 0.3 ? 'wakes' : 'stiff'); const n = floor(IS.k * 4 + 1e-6); if (n > IS.n) { IS.n = n; g._points(1); g.ev({ k: 'isa22', how: 'line', n, x: IS.x, y: IS.y }); if (n < 4) g.say(['', 'the rust lets go', 'half a turn', 'the whole room listens'][n]); }
          if (IS.k >= 1) { done = 1; doneAt = g.t; put(LE, 'level'); put(IS, 'done'); put(OL, 'awake'); g.ev({ k: 'isa22', how: 'done', n: 4, x: IS.x, y: IS.y }); g.say('the old helm is awake'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && hits < 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 22-9 The Wheel Is Warm: he steers, and the deck leans. Then he takes the wheel off its post. In the end the empty post gets cold: stand beside it and turn the front once round, like the spokes of a wheel */
  '22-9': {
    teach: ['orders22', 'log22', 'post22'],
    attach: g => helm(g, S => {
      const T = g.team, C = g.stage.groups[0].x, PX = C, PY = 1.5, HX = C, HY = 2.4, PO = add(g, { kind: 'post22', x: PX, y: PY, z: 1.2, warm: 1, turn: 0, state: 'held' }), LE = add(g, { kind: 'lean19', flat: 1, x: C, x0: C - 13.5, x1: C + 13.5, dir: 1, k: 0, state: 'level' }), SEQ = { 1: ['hard', 'spoke', 'bearing', 'log', 'hard', 'spoke'], 2: ['orders', 'fly', 'spoke', 'hands', 'fly', 'bearing'], 3: ['bearing', 'cold', 'fly', 'cold', 'spoke', 'hands'] };
      let K = null, ph = 1, act = null, next = 3, turn = 0, rang = 0, open9 = 0, gain = 1, last = 0, lastAt = 0, IS = null, hit = {}, good = 0, colds = 0, circles = 0, d0 = null, gone = 0, kind9 = 0, DI = null, push = 0, px = 0, py = 0, far9 = 0; quiet(g, S, { x: 5.6, y: 1.5, what: 'boots22', gift: { health: 0.15, points: 2 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur + kind9; if (K.wind) K.wind.dur = dur + kind9; rang = 0; }, begin = (what, dur, p) => { act = { what, t: 0, dur, any: 0, x0: K.x, y0: K.y }; calm(g, K); hold(K); pose(g, K, p); }, opens = (sec, k, p) => { act = null; open9 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); };
      const atPost = () => hyp(T.x - PX, T.y - PY - 1.2) < 2.4;
      const DO9 = {
        hard() { const G = g.ground; begin('hard', 2.1, 'steers'); LE.dir = T.x > C ? 1 : -1; hit = {}; put(LE, 'warns'); const a = LE.dir > 0 ? C + 0.4 : G.x0 + 0.3, b = LE.dir > 0 ? G.x1 - 0.3 : C - 0.4; red(g, K, AT(K, 'Hard Over'), { shape: 'line', x: a, y: 3.75, dir: 0, len: b - a, w: 7.2, dur: 2.1 }); g.ev({ k: 'lean19', how: 'warns', n: LE.dir, x: C + LE.dir * 6, y: 3.7 }); g.ev({ k: 'mate22', how: 'steers', n: LE.dir, x: K.x, y: K.y }); S.say('go to the high side'); },
        call() { begin('call', 1.5, 'steers'); LE.dir = T.x < K.x ? 1 : -1; hit = {}; put(LE, 'warns'); g.ev({ k: 'lean19', how: 'warns', n: LE.dir, x: C, y: 3.7 }); g.ev({ k: 'mate22', how: 'steers', n: LE.dir, x: K.x, y: K.y }); S.say('he leans the deck to him'); },
        spoke() { good = 0; star('Spoke Swing', 'spoke', 1.35); act.i = 0; pose(g, K, 'windup'); S.say('one spoke after the other'); },
        bearing() { star('Take a Bearing', 'bearing', 1.45); pose(g, K, 'bearing'); S.say('the needle in his face points at you'); },
        log() { begin('log', 3.6, 'writes'); open9 = 3.6; gain = 1.65; act = null; K.stumble = 3.6; pose(g, K, 'writes'); g.ev({ k: 'mate22', how: 'writes', n: 0, x: K.x, y: K.y }); S.say('he writes it into the log'); },
        orders() { begin('orders', 3, 'asks'); act.move = 0; g.ev({ k: 'mate22', how: 'asks', n: 0, x: K.x, y: K.y }); g.say('are you the captain'); },
        hands() { star('Off the Wheel', 'hands', 1.45); pose(g, K, 'hands'); S.say('hands off the wheel'); },
        fly() { begin('fly', 1.95, 'throws'); act.tx = T.x; act.ty = clamp(T.y, 1.5, 6); red(g, K, AT(K, 'The Wheel Flies'), { shape: 'circle', x: act.tx, y: act.ty, r: 3.3, dur: 1.95 }); g.ev({ k: 'mate22', how: 'throws', n: 0, x: K.x, y: K.y }); S.say('the wheel comes back'); },
        cold() { const a = Math.atan2(HY - K.y, PX - K.x), l = hyp(PX - K.x, HY - K.y); if (l < 2.5) { begin('warms', 1.3, 'warms'); return; } begin('cold', 1.75, 'worries'); act.a = a; red(g, K, AT(K, 'Out of My Way'), { shape: 'line', x: K.x, y: K.y, dir: a, len: l + 0.6, w: 2.5, dur: 1.75 }); g.ev({ k: 'mate22', how: 'runs', n: 0, x: K.x, y: K.y }); S.say('he runs back to the post'); }
      };
      const end9 = () => { last = 1; lastAt = g.t; open9 = 0; act = null; if (DI) { DI.gone = true; DI = null; } put(LE, 'level'); PO.tap = 0; calmDown(g, K); pose(g, K, 'asks'); for (const e of living(g)) { calm(g, e); g._leave(e); } g.ev({ k: 'last22', how: 'long', x: K.x, y: K.y }); g.say('was i long'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'first_mate'); K.x = HX; K.y = HY; K.face = -1; g.say('the captain will be here in a minute'); }, walk: e => e === K, hold: () => !!last && last < 6, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open9 > 0 ? gain : 0.8; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; }, red(q, any) { if (q.e === K && act && any) act.any = 1; },
        step(dt) {
          R.goal = { kind: 'post22', n: ph > 2 ? Math.round(100 * PO.warm) : circles, max: ph > 2 ? 100 : 0 }; if (ph < 3) R.goal = null; if (!K || K.enter) return; K.vx = K.vy = 0; if (DI) DI.rot += dt * 14;
          if (last) {
            sink(g); LE.k = max(0, LE.k - dt * 2); const t = g.t - lastAt; if (last === 1 && t > 1.2) { if (!goes(g, K, HX, HY, 2.6, dt)) return; if (K.pose !== 'asks') pose(g, K, 'asks'); if (t < 3.4) return; last = 2; lastAt = g.t; g.ev({ k: 'last22', how: 'watch', x: T.x, y: T.y }); g.say('i have the watch'); }
            else if (last === 2 && t > 3.2) { last = 3; lastAt = g.t; IS = add(g, { kind: 'isaura22', x: C + 15, y: 2.5, face: -1, k: 0, n: 0, hurt: 0, state: 'walks' }); pose(g, K, 'gives'); g.say('the captain calls'); } else if (last === 3) { const d = C + 2.1 - IS.x; IS.x += sign(d) * min(abs(d), 4.4 * dt); if (abs(d) > 0.05) { lastAt = g.t; return; } last = 4; lastAt = g.t; put(IS, 'steers'); put(PO, 'held'); g.ev({ k: 'last22', how: 'wheel', x: IS.x, y: IS.y }); g.say('another hand steers'); }
            else if (last === 4 && t > 3.2) { if (!goes(g, K, C - 2.6, 1.9, 1.7, dt)) return; last = 5; lastAt = g.t; pose(g, K, 'rests'); g.ev({ k: 'last22', how: 'moss', x: K.x, y: K.y }); g.say('relieved'); } else if (last === 5 && t > 3.2) { last = 6; finish(g); } return;
          }
          if (g.cut) return; const s = K.hp / K.hpMax; if (push > 0) { push -= dt; carry(g, S, px * 9 * dt, py * 6 * dt); }
          if (!act && !K.star && open9 <= 0) { if (ph === 1 && s <= 0.65) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 0.6; begin('pulls', 1.6, 'pulls'); put(PO, 'burns'); g.ev({ k: 'mate22', how: 'pulls', n: 0, x: K.x, y: K.y }); g.say('he takes the wheel along'); } else if (ph === 2 && s <= 0.3) { if (K.phase < 3) g.ev({ k: 'phase', enemy: K.id, n: 3 }); ph = K.phase = 3; turn = 0; next = 1.4; PO.tap = 1; PO.warm = 0.8; g.say('it is getting cold'); } }
          if (LE.state === 'leans') { LE.k = min(1, LE.t / 0.35); lean(g, S, LE.dir, 2.5 * dt * LE.k, false, hit); if (LE.t > 2.4) { put(LE, 'level'); g.ev({ k: 'lean19', how: 'level', n: 0, x: C, y: 3.7 }); } } else if (LE.state === 'level') LE.k = max(0, LE.k - dt * 2);
          /* the empty post */
          if (ph > 2) {
            if (open9 <= 0) PO.warm = max(0, PO.warm - dt / 17); const a = atPost(), m = T.mode === 'hull'; if (a && m) { if (d0 !== null) { const w = min(0.7, abs(wrap(T.dir - d0))), was = floor(PO.turn / TAU * 4); PO.turn += w; PO.warm = min(1, PO.warm + w * 0.03); if (floor(PO.turn / TAU * 4) > was && PO.turn < TAU * 0.94) g.ev({ k: 'post22', how: 'turn', n: was + 1, x: PX, y: PY }); } d0 = T.dir; } else { d0 = a ? T.dir : null; PO.turn = max(0, PO.turn - dt * (a ? 0.25 : 1.2)); }
            if (PO.warm > 0) { if (PO.state !== 'burns') put(PO, 'burns'); gone = 0; } else if (!gone) { gone = 1; colds++; put(PO, 'cold'); g.ev({ k: 'post22', how: 'cold', n: colds, x: PX, y: PY }); if (colds === 1) g.say('the post is cold'); else S.say('cold again'); if (!act && !K.star) { act = null; next = 0; turn = 1; } }
            if (PO.turn >= TAU * 0.94 && open9 <= 0) { PO.turn = 0; PO.warm = 1; circles++; kind9 = 0.35; if (act && act.what === 'fly' && DI) { DI.gone = true; DI = null; } calm(g, K); letgo(K); g._points(2); g.ev({ k: 'post22', how: 'warm', n: circles, x: PX, y: PY }); if (circles === 1) g.say('somebody keeps it warm'); else S.say('warm again'); opens(5, 1.9, 'warm'); return; }
          }
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.stumble = 0; pose(g, K, null); next = 1.4; } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'orders') { if (act.t > 0.9 && !still(g, S)) act.move += dt; if (act.move > 0.4) { act = null; letgo(K); for (const h of up(g)) { bruise(g, h, 0.1); h.fx.weak = max(h.fx.weak || 0, 3); } g.ev({ k: 'mate22', how: 'wrong', n: 0, x: K.x, y: K.y }); S.say('wrong answer'); pose(g, K, 'hit'); next = 1.8; return; } if (act.t < act.dur) return; act = null; letgo(K); g._points(2); g.ev({ k: 'mate22', how: 'right', n: 1, x: K.x, y: K.y }); g.say('a crew that stands in line'); opens(4, 1.6, 'salutes'); return; }
            if (w === 'fly') {
              if (act.t < act.dur - 0.45) return; if (!DI) { DI = add(g, { kind: 'disc22', x: K.x, y: K.y, z: 1.2, rot: 0, state: 'flies' }); pose(g, K, 'empty'); } const f = clamp((act.t - act.dur + 0.45) / 0.45, 0, 1), b = clamp((act.t - act.dur) / 1.3, 0, 1); if (b <= 0) { DI.x = act.x0 + (act.tx - act.x0) * f; DI.y = act.y0 + (act.ty - act.y0) * f; } else { const e = b * b * (3 - 2 * b); DI.x = act.tx + (K.x - act.tx) * e; DI.y = act.ty + (K.y - act.ty) * e - Math.sin(PI * b) * 1.4; }
              if (act.t < act.dur + 0.06) return; if (!act.on) { act.on = 1; letgo(K); K.stumble = 1.35; pose(g, K, 'empty'); S.say('his hands are empty'); } if (b < 1) return; DI.gone = true; DI = null; g.ev({ k: 'mate22', how: 'back', n: 0, x: K.x, y: K.y }); act = null; K.stumble = 0; pose(g, K, null); next = 1.5; return;
            }
            if (w === 'cold') { if (act.t < act.dur) return; const k = clamp((act.t - act.dur) / 0.5, 0, 1), z = k * k * (3 - 2 * k); if (K.pose !== 'runs') pose(g, K, 'runs'); K.face = PX > act.x0 ? 1 : -1; K.x = act.x0 + (PX - act.x0) * z; K.y = act.y0 + (HY - act.y0) * z; if (k < 1) return; begin('warms', 1.5, 'warms'); return; }
            if (act.dur) { if (w === 'warms' && ph > 2) PO.warm = min(1, PO.warm + dt * 0.2); if (act.t < act.dur + 0.06) return; act = null; letgo(K); pose(g, K, null); if (w === 'hard' || w === 'call') { put(LE, 'leans'); g.ev({ k: 'lean19', how: 'leans', n: LE.dir, x: C, y: 3.7 }); next = 2.7; } else { if (w === 'warms') g.ev({ k: 'mate22', how: 'warms', n: 0, x: K.x, y: K.y }); next = w === 'pulls' ? 0.8 : 1.3; } return; }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; K.stumble = 0;
            if (w === 'spoke') { if (ok) good++; if (act.i < 2) { const i = act.i + 1; star('Spoke Swing', 'spoke', 0.95); act.i = i; g._move(K, 'windup'); K.mt = 0; return; } }
            act = null; if (w === 'hands' && !ok) { const d = hyp(T.x - K.x, T.y - K.y) || 1; push = 0.5; px = (T.x - K.x) / d; py = (T.y - K.y) / d; S.say('away from the wheel'); }
            if (ok && (w !== 'spoke' || good > 2)) { S.say('it slides off the bow'); opens(w === 'spoke' ? 2.8 : 2, 1.3, 'hurt'); } else { pose(g, K, null); next = ph > 1 ? 1.4 : 1.8; } return;
          }
          if (K.star || K.wind || K.stumble > 0) return;
          if (ph < 2) { if (goes(g, K, HX, HY, 3, dt)) g._move(K, 'idle'); } else { const e = T.x < K.x ? 1 : -1; if (abs(T.x - K.x) > 4.4 || abs(T.x - K.x) < 1.8 && abs(T.y - K.y) < 1.4) goes(g, K, clamp(T.x + e * 3.5, g.ground.x0 + 1.5, g.ground.x1 - 1.5), clamp(T.y - 0.5, 1.4, 5.4), 2.3, dt); else g._move(K, 'idle'); }
          g._look(K, T.x); if (LE.state === 'leans') return; far9 = abs(T.x - K.x) > 7.5 && !g._way.length ? far9 + dt : 0; next -= dt; if (next > 0) return; if (far9 > 2) { far9 = 0; DO9.call(); return; } const Q = SEQ[ph]; DO9[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !colds ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES);
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
