/* Horizons: the small rules of the nine stages of chapter 17 "Coldlink Mine". No drawing, no DOM. Loaded after rules16.js, takes the helpers HZR4 to HZR16 and adds '17-1' to '17-9' to HZRULES.
 * mine() puts the enemies of this chapter together: the picks whose third peck sticks in the floor, the ore tubs that race along a rail (walk off it, and they hit their friends; turn the front to them, and they tip over), the gauge with the painted smile
 * (while it stands, g.lie17 is 1 and all health bars lie; its green field makes enemies strong), and the icicles that listen (from chapter 16).
 * Things (g.things) that are new: rail17 {flat,x0,x1,y,k}, tub17 {n,x,y,dir,load,state: shines|runs|tipped}, field17 {flat,x,y,r,left}, crank17 {k,on,state: stands|turns|done}, lift17 {k,state: down|up}, board17 {n}, ring17 {flat,x,y,a,b,k}, train17 {x,y,a,b,th,state: runs|brakes}, squeeze17 {flat,a,b,a1,b1,dur},
 *   pipe17 {n,k,state: painted|burst}, water17 {flat,x0,x1,k}, pumps17 {state: dry|runs}, isak17 {x,y,face,state: walks|reads|waits|ducks,line}, dark17 {k,x,y,r}, line17 {n,k}, stull17 (his marks) mark17 {n,on}, jack17 {n,state: lies|held|stands,hero}, stones17 {x,y,r}, lump17 {n,state: lies|held|in,hero}, cart17 {n}, rubble17 {x}, notes17 {state}, stripe17 {x,w,dur,state: drawn|lands},
 *   cage17 {k,state: open|full|waits}, echo17 {x,y,dur}, hooks17 {}.
 * Events that are new: peck17 {how:'sticks'|'pecks',n,x,y}, tub17 {how:'shines'|'runs'|'tips'|'rams'|'hits'|'loose',n,x,y}, gauge17 {how:'news'|'truth',n,x,y}, crank17 {how:'turn'|'back'|'done',n,x,y}, pin17 {how:'hit'|'opens'|'squeeze'|'small'|'bumps',n,x,y}, pipe17 {how:'bursts',n,x,y}, pumps17 {x,y}, isak17 {how:'reads'|'hit'|'there',n,x,y},
 *   jack17 {how:'taken'|'stands'|'drops',n,x,y}, stull17 {how:'shifts'|'holds'|'both',n,x,y}, lump17 {how:'taken'|'in'|'tub',n,x,y}, notes17 {n,x}, stripe17 {n,x}, stone17 {n,x,y}, cage17 {how:'inside'|'counts'|'again',n,x,y}, echo17 {how:'asks'|'answered'|'missed',n,x,y}, bird17 {how:'lands'|'runs'|'leg',n,x,y}, tag17 {how:'stops'|'reads'|'out',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules16.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K16 = root.HZR16;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet } = K4, { still } = K6, { waves, finish } = K7, { carry, over } = K11, { crowd } = K16, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
const lead = g => g.heroes.find(h => !h.down && h.place === 'bow') || g.heroes.find(h => !h.down) || g.heroes[0], up = g => g.heroes.filter(h => !h.down);
const PECK = { stick: 2.1, more: 1.45 }, TUB = { wait: 2.5, warn: 1.5, speed: 17, gap: 1.7, tip: 3.2, more: 1.6, ram: 0.3, w: 1.4 }, GAUGE = { first: 4, every: 10.5, left: 6.5, r: 2.6, strong: 1.3 }, LANES = [2.0, 3.85, 5.7];
/* does the front of the team look at this side? */
const facing = (g, x) => { const s = sign(x - g.team.x) || 1; return Math.cos(g.team.dir) * s > 0.34; };

/* the three kinds of enemies of the mine (and the listeners of chapter 16) */
function seam(g, S) {
  const T = g.team, C = crowd(g, S), D = { C, stuck: 0, tips: 0, rams: 0, runs: 0, truth: 0, gauges: 0, cool: 1.4, fields: [], safe: null }, of = k => g.enemies.filter(e => !e.dead && e.kind === k);
  /* a tub that finds the front of the team tips over */
  D.block = (h, e, how) => { if (!e || e.kind !== 'tiptub' || how !== 'byRed' || !facing(g, e.x)) return false; D.safe = e.id; return true; };
  D.tip = e => { e.tub = 'tipped'; e.tubT = 0; calm(g, e); dizzy(g, e, TUB.tip); e.pose = 'tipped'; g._move(e, 'tipped'); e.mt = 0; D.tips++; g._points(1); g.ev({ k: 'tub17', how: 'tips', n: D.tips, x: e.x, y: e.y }); g.say(D.tips === 1 ? 'it tips over' : D.tips === 3 ? 'three tubs' : 'another tub'); };
  D.skill = h => C.skill(h);
  D.red = q => {
    C.red(q); const e = q.e; if (!e || e.dead || !q.a) return;
    if (e.kind === 'peckaxe' && q.a.name === 'And Three') { D.stuck++; dizzy(g, e, PECK.stick); e.stuck17 = 1; e.pose = 'sticks'; g._move(e, 'sticks'); e.mt = 0; g.ev({ k: 'peck17', how: 'sticks', n: D.stuck, x: e.x, y: e.y }); S.say('the third one sticks'); }
    if (e.kind === 'tiptub' && e.tub === 'aims') { e.tub = 'runs'; e.tubT = 0; e.hit17 = {}; e.stopAt = D.safe === e.id ? T.x + sign(e.x - T.x) * 1.5 : null; D.safe = null; D.runs++; g._move(e, 'run'); e.mt = 0; g.ev({ k: 'tub17', how: 'runs', n: D.runs, x: e.x, y: e.y }); if (e.stopAt === null && up(g).some(h => abs(h.y - e.lane) < TUB.w / 2 + 0.1)) { carry(g, S, -e.side * 2.6, 0); for (const h of up(g)) dazed(g, h, 0.45); g.ev({ k: 'tub17', how: 'hits', n: D.runs, x: T.x, y: T.y }); S.say('it takes us along'); } }
  };
  D.turned = e => C.turned(e);
  D.hurt = (h, e, n, how) => { n = C.hurt(h, e, n, how); return e && D.fields.some(f => !f.gone && hyp(e.x - f.x, e.y - f.y) < f.r) ? n * GAUGE.strong : n; };
  D.damage = (h, e, n) => { n = C.damage(h, e, n); return e.stuck17 || e.tub === 'tipped' ? n * (e.stuck17 ? PECK.more : TUB.more) : n; };
  D.step = dt => {
    C.step(dt); const F = g.phase === 'fight' && !g.cut, G = g.ground; for (const e of of('peckaxe')) if (e.stuck17 && !(e.stumble > 0)) { e.stuck17 = 0; e.pose = null; e.rest = max(e.rest, 0.7); }
    /* the tubs */
    const W = of('tiptub'); D.cool -= dt;
    for (const e of W) {
      if (e.enter || !e.awake) continue; e.tubT = (e.tubT || 0) + dt;
      if (!e.tub) { const L = S.lanes || LANES, n = y => W.filter(q => q !== e && q.lane === y).length; e.lane = L.slice().sort((a, b) => n(a) - n(b) || abs(a - e.y) - abs(b - e.y))[0]; e.side = e.x > (G.x0 + G.x1) / 2 ? 1 : -1; e.tub = 'rolls'; e.tubT = 0; }
      if (e.tub === 'tipped') { if (e.stumble > 0) continue; e.pose = null; letgo(e); e.tub = 'rolls'; e.tubT = 0; e.side = e.x > (G.x0 + G.x1) / 2 ? 1 : -1; }
      if (e.stumble > 0) { if (e.tub === 'aims' || e.tub === 'runs') { calm(g, e); letgo(e); e.tub = 'rolls'; } continue; }
      if (e.tub === 'aims') { e.vx = e.vy = 0; if (e.tubT > TUB.warn + 0.6) { letgo(e); e.tub = 'rolls'; e.tubT = 0; } }
      else if (e.tub === 'waits') { e.vx = e.vy = 0; if (F && e.tubT > TUB.wait && D.cool <= 0 && free(e) && !W.some(q => q.tub === 'aims' || q.tub === 'runs') && g.reds.length < 3) { e.tub = 'aims'; e.tubT = 0; D.cool = TUB.warn + TUB.gap; calm(g, e); red(g, e, AT(e, 'Mind Your Back'), { shape: 'line', x: e.x, y: e.lane, dir: e.side > 0 ? PI : 0, len: G.x1 - G.x0 - 2.2, w: TUB.w, dur: TUB.warn }); hold(e); e.face = -e.side; g._move(e, 'windup_run'); e.mt = 0; g.ev({ k: 'tub17', how: 'shines', n: D.runs, x: e.x, y: e.lane }); S.say('a rail shines'); } }
      else if (e.tub === 'runs') {
        const end = e.side > 0 ? G.x0 + 1.3 : G.x1 - 1.3, to = e.stopAt === null ? end : e.stopAt, d = to - e.x, v = TUB.speed * dt; e.vx = e.vy = 0; e.face = -e.side;
        for (const f of living(g)) if (f !== e && !f.enter && !e.hit17[f.id] && f.kind !== 'tiptub' && abs(f.y - e.y) < 0.95 && abs(f.x - e.x) < 1.1) { e.hit17[f.id] = 1; D.rams++; knock(g, f, f.hpMax * (f.d.kind === 'normal' ? TUB.ram : 0.03)); if (!f.dead && f.d.kind === 'normal') dizzy(g, f, 1.4); g.ev({ k: 'tub17', how: 'rams', n: D.rams, x: f.x, y: f.y }); S.say('it hits its friends'); }
        if (abs(d) > v && e.stopAt === null || abs(d) > v && sign(d) === -e.side) e.x += sign(d) * v; else { e.x = e.stopAt === null ? end : e.x; if (e.stopAt !== null) { D.tip(e); continue; } e.side = -e.side; e.tub = 'waits'; e.tubT = 0; letgo(e); e.rest = 0.8; e.face = -e.side; g._move(e, 'idle'); }
      }
    }
    /* the gauge */
    const B = of('fibgauge').filter(e => !e.enter), was = g.lie17; g.lie17 = B.length ? 1 : 0; if (was && !g.lie17) { D.truth++; g.ev({ k: 'gauge17', how: 'truth', n: D.truth, x: T.x, y: T.y }); S.say('the bars are true again'); }
    for (const f of D.fields) if (!f.gone) { f.left -= dt; if (f.left <= 0) f.gone = true; }
    B.forEach((e, i) => { if (e.news === undefined) e.news = GAUGE.first + i * 3.4; if (F) e.news -= dt; if (e.news > 0 || !free(e)) return; const q = living(g).filter(z => z !== e && !z.enter && z.kind !== 'fibgauge' && z.awake && z.kind !== 'tiptub').sort((a, b) => hyp(a.x - T.x, a.y - T.y) - hyp(b.x - T.x, b.y - T.y))[0]; if (!q) { e.news = 1.5; return; } e.news = GAUGE.every; const f = add(g, { kind: 'field17', flat: 1, x: clamp((q.x + T.x) / 2, G.x0 + 2, G.x1 - 2), y: clamp((q.y + T.y) / 2, 2, 5.8), r: GAUGE.r, left: GAUGE.left, state: 'on' }); D.fields.push(f); e.rest = max(e.rest, 1.4); g._look(e, f.x); g._move(e, 'news'); e.mt = 0; D.gauges++; g.ev({ k: 'gauge17', how: 'news', n: D.gauges, x: f.x, y: f.y }); S.say('all is well here'); });
  };
  D.walk = (e, dt, gap) => {
    if (C.walk(e, dt)) return true; if (e.kind !== 'tiptub') return false; if (e.tub !== 'rolls' || !free(e)) return true; const G = g.ground, X = e.side > 0 ? G.x1 - 1.3 : G.x0 + 1.3;
    if (hyp(X - e.x, e.lane - e.y) > 0.25) { g._go(e, X, e.lane, e.d.speed * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, X); } else { e.vx = e.vy = 0; e.tub = 'waits'; e.tubT = 0; e.face = -e.side; g._move(e, 'idle'); } return true;
  };
  return D;
}
function mine(g, make, force) {
  let D = null; const R0 = stage(g, S => {
    D = S.C = seam(g, S); const R = make(S), q = Object.assign({}, R);
    R.step = dt => { for (const z of g.things) if (z.kind === 'stones17' && z.t > z.dur + 2.4) z.gone = true; D.step(dt); if (q.step && !g.result) q.step(dt); }; R.skill = (h, slot, c) => { D.skill(h); if (q.skill) q.skill(h, slot, c); }; R.red = (z, any) => { D.red(z); if (q.red) q.red(z, any); }; R.turned = (e, a) => { D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!(q.walk && q.walk(e, dt, gap)) || D.walk(e, dt, gap); R.hurt = (h, e, n, how) => { n = D.hurt(h, e, n, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; };
    return R;
  }, force || FORCE), h0 = R0.hurt; R0.hurt = (h, e, n, how) => D.block(h, e, how) ? 0 : h0(h, e, n, how); return R0;
}
/* rails on the floor of a place */
const rails = (g, x0, x1, L) => (L || LANES).map(y => add(g, { kind: 'rail17', flat: 1, x: (x0 + x1) / 2, x0, x1, y, k: 0, state: 'on' }));
/* tubs without a driver: they are no enemies. One comes along the rail o.y every o.every seconds, always over the whole picture */
function loose(g, S, o) {
  const T = g.team, D = { t: o.first, n: 0, tips: 0, hits: 0, L: [] };
  D.step = dt => {
    if (g.cut) return; if (!o.on || o.on()) D.t -= dt;
    if (D.t <= 0) { D.t = o.every; const dir = o.dir ? o.dir() : D.n % 2 ? 1 : -1, q = add(g, { kind: 'tub17', n: D.n, x: T.x - dir * 14, y: o.y, dir, load: 0, had: {}, state: 'shines' }); D.n++; D.L.push(q); if (o.rail) { o.rail.k = 1; } g.ev({ k: 'tub17', how: 'loose', n: D.n, x: T.x, y: o.y }); S.say('a tub comes'); }
    for (let i = D.L.length - 1; i >= 0; i--) {
      const q = D.L[i]; if (q.gone) { D.L.splice(i, 1); continue; } if (q.state === 'shines') { q.x = T.x - q.dir * 14; if (q.t > (o.warn || 1.7)) { put(q, 'runs'); if (o.rail) o.rail.k = 0; g.ev({ k: 'tub17', how: 'runs', n: D.n, x: q.x, y: q.y }); } continue; }
      if (q.state === 'tipped') { if (q.t > 2.6) q.gone = true; continue; } q.x += q.dir * (o.speed || 11) * dt; if (o.pass) o.pass(q); if (abs(q.x - T.x) > 17) { q.gone = true; continue; }
      for (const h of up(g)) if (!q.had[h.i] && abs(h.x - q.x) < 0.95 && abs(h.y - q.y) < 0.75) { q.had[h.i] = 1; if (facing(g, q.x - q.dir)) { put(q, 'tipped'); D.tips++; g._points(1); g.ev({ k: 'tub17', how: 'tips', n: D.tips, x: q.x, y: q.y }); S.say('it tips over'); break; } D.hits++; bruise(g, h, 0.12); dazed(g, h, 0.6); g.ev({ k: 'tub17', how: 'hits', n: D.hits, x: h.x, y: h.y }); S.say('it takes us along'); }
      if (q.state === 'runs') for (const f of living(g)) if (!f.enter && !q.had['e' + f.id] && abs(f.x - q.x) < 1.05 && abs(f.y - q.y) < 0.9 && f.d.kind === 'normal') { q.had['e' + f.id] = 1; knock(g, f, f.hpMax * TUB.ram); if (!f.dead) dizzy(g, f, 1.3); g.ev({ k: 'tub17', how: 'rams', n: D.n, x: f.x, y: f.y }); }
    }
  }; return D;
}
const RULES = {
  /* =================================================================== 17-1 Going Down: one crank, three turns. It turns back when nobody stands at it */
  '17-1': {
    teach: ['peck17', 'crank17'],
    attach: g => mine(g, S => {
      const T = g.team, C = g.stage.groups[1].x, CR = add(g, { kind: 'crank17', x: C, y: 2.6, k: 0, on: 0, state: 'stands', tap: 0 }), LI = add(g, { kind: 'lift17', x: C + 4.6, y: 0.2, k: 0, state: 'down' }); let on = 0, done = 0, doneAt = 0, back = 0, most = 0, W = null; quiet(g, S, { x: 29, what: 'lunch17', gift: { health: 0.12, points: 1 } });
      const L = [[['peckaxe', 3]], [['tiptub', 1], ['peckaxe', 1]], [['peckaxe', 3]], [['tiptub', 1], ['peckaxe', 2]], [['peckaxe', 3]], [['peckaxe', 4]]];
      const R = { goal: null, wake(q, i) { if (!i) { g.say('one two three'); return; } on = 1; CR.tap = 1; W = waves(g, L, { every: 12.5 }); g.say('the crank'); }, hold: () => on && done < 2,
        tap(o) { if (o.type !== 'go' || !on || done || hyp(o.x - CR.x, o.y - CR.y) > 1.4) return false; T.focus = null; g._walk(CR.x, 3.5, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'crank17', n: Math.floor(CR.k + 0.001), max: 3 }; if (!on) return; if (done) { if (done === 1 && g.t - doneAt > 2.6) { done = 2; finish(g); } return; } if (g.cut) return; W.step(dt);
          const near = up(g).filter(h => hyp(h.x - CR.x, h.y - 3.2) < 2.1).length, at = hyp(T.x - CR.x, T.y - 3.3) < 1.75 && near > 0, k0 = CR.k; CR.on = at ? 1 : 0; if (at) { CR.k = min(3, CR.k + dt / 9.5 * (0.7 + 0.1 * near)); if (CR.state !== 'turns') put(CR, 'turns'); } else { CR.k = max(0, CR.k - dt / 12); if (CR.state !== 'stands') put(CR, 'stands'); }
          most = max(most, CR.k); LI.k = CR.k / 3; if (Math.floor(CR.k) > Math.floor(k0) && CR.k < 3) { g.ev({ k: 'crank17', how: 'turn', n: Math.floor(CR.k), x: CR.x, y: CR.y }); g.say(CR.k < 2 ? 'one turn' : 'two turns'); } if (!at && k0 > 0 && CR.k <= 0 && most > 0.2) { back++; most = 0; g.ev({ k: 'crank17', how: 'back', n: back, x: CR.x, y: CR.y }); g.say('it turned back'); } else if (!at && CR.k > 0.3) S.say('it turns back');
          if (CR.k >= 3) { done = 1; doneAt = g.t; put(CR, 'done'); CR.tap = 0; put(LI, 'up'); LI.k = 1; over(g); stop(g); g.ev({ k: 'crank17', how: 'done', n: 3, x: LI.x, y: LI.y }); g.say('the lift is up'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !back ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-2 Tubs on the Loose: the board says 0 days. Three tubs that tip over make it 1 */
  '17-2': {
    teach: ['rail17', 'tip17'],
    attach: g => mine(g, S => {
      const Q = g.stage.groups, BO = add(g, { kind: 'board17', x: 8.4, y: 0.2, n: 0, state: 'hangs' }); for (const q of Q) rails(g, q.x - (q.w || 24) / 2 + 0.6, q.x + (q.w || 24) / 2 - 0.6); quiet(g, S, { x: 31.5, y: 1.5, what: 'chalk17', gift: { health: 0.12, ult: 10 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'more tubs' : 'zero days'); }, step() { const n = S.C.tips; R.goal = { kind: 'tub17', n: min(3, n), max: 3 }; if (BO.n !== (n >= 3 ? 1 : 0)) { BO.n = 1; BO.t = 0; } }, end: won => [won ? 1 : 0, nobodyFell(g), won && S.C.tips >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-3 Round Trip: the fight is inside the ring. Each lap pulls it smaller. Three good hits on the red pin open it again */
  '17-3': {
    teach: ['ring17', 'pin17'],
    attach: g => mine(g, S => {
      const T = g.team, C = g.stage.groups[1].x, Y = 3.85, A0 = 10.6, A1 = 4.7, bOf = a => 1.7 + (a - A1) / (A0 - A1) * 1.15, RI = add(g, { kind: 'ring17', flat: 1, x: C, y: Y, a: A0, b: bOf(A0), k: 0, state: 'on' }), TR = add(g, { kind: 'train17', x: C, y: Y - 9, cy: Y, a: A0, b: bOf(A0), th: 0, pins: 0, state: 'away' }); rails(g, g.stage.groups[0].x - 11.4, g.stage.groups[0].x + 11.4);
      let K = null, ph = 1, a = A0, to = A0, th = 0, lap = 0, pins = 0, pinT = -9, gaps = 0, small = 0, brake = 0, SQ = null, bump = 0; quiet(g, S, { x: 28.4, what: 'receipt17', gift: { health: 0.15 } });
      const put9 = () => { K.x = C + Math.cos(th) * a; K.y = Y + Math.sin(th) * bOf(a); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('mind the rails'); return; } K = g.enemies.find(e => e.kind === 'round_trip'); th = -0.35; put9(); put(TR, 'runs'); g.say('nearly there'); }, walk: e => e === K,
        damage(h, e, n, src) { if (e !== K) return n; if (brake > 0) return n * 1.9; if (skill(src) && g.t - pinT > 0.45) { pinT = g.t; pins++; g.ev({ k: 'pin17', how: 'hit', n: pins, x: K.x, y: K.y }); if (pins < 3) S.say('the pin'); } return n * 0.78; },
        step(dt) {
          R.goal = { kind: 'ring17', n: gaps, max: 0, one: 1 }; if (!K || K.dead) { if (K && TR.state !== 'stops') put(TR, 'stops'); return; } if (K.enter || g.cut) return;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !K.star) { ph = K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('faster'); }
          if (pins >= 3 && !(brake > 0)) { pins = 0; gaps++; brake = 4.2; calm(g, K); letgo(K); dizzy(g, K, 4.2); K.pose = 'brakes'; g._move(K, 'brakes'); K.mt = 0; to = min(A0, a + 3.6); if (SQ) { SQ.gone = true; SQ = null; } put(TR, 'brakes'); g._points(2); g.ev({ k: 'pin17', how: 'opens', n: gaps, x: K.x, y: K.y }); g.say(gaps === 1 ? 'the pin holds and opens' : 'the ring opens again'); }
          a += clamp(to - a, -5 * dt, 3.2 * dt); if (brake > 0) { brake -= dt; if (brake <= 0 || !(K.stumble > 0)) { brake = 0; K.pose = null; put(TR, 'runs'); } }
          else { const b = bOf(a), v = (ph > 1 ? 4.5 : 3.5) * (K.star || K.wind ? 0.45 : 1) * (K.fx.slow > 0 ? 0.75 : 1), d = v * dt / max(0.8, hyp(a * Math.sin(th), b * Math.cos(th))); th += d; lap += d; if (!(K.stumble > 0)) g._move(K, 'walk'); }
          put9(); const q = Math.sin(th); K.face = q > 0 ? -1 : 1;
          /* each lap the ring jumps inwards */
          if (lap > 2 * PI && !(brake > 0) && !SQ) { lap = 0; const n = max(A1, a - (ph > 1 ? 1.45 : 1.25)); if (n < a - 0.05) { SQ = add(g, { kind: 'squeeze17', flat: 1, x: C, y: Y, a, b: bOf(a), a1: n, b1: bOf(n), dur: 2, state: 'drawn' }); g.ev({ k: 'pin17', how: 'squeeze', n: gaps, x: C, y: Y }); S.say('to the middle'); } }
          if (SQ && SQ.t > SQ.dur) { const f = AT(K, 'Pull Together'); for (const h of up(g)) if (hyp((h.x - C) / (SQ.a1 - 0.7), (h.y - Y) / (SQ.b1 - 0.35)) > 1) { g._hurtHero(h, K, f.factor * 0.8, 'byRed'); if (!h.down) dazed(g, h, 0.5); } to = SQ.a1; SQ.gone = true; SQ = null; if (to <= A1 + 0.05 && !small) { small = 1; g.ev({ k: 'pin17', how: 'small', n: gaps, x: C, y: Y }); g.say('the ring is small'); } }
          /* nobody gets out of the ring */
          RI.a = TR.a = a; RI.b = TR.b = bOf(a); TR.th = th; TR.pins = pins; TR.brake = brake > 0 ? 1 : 0; bump -= dt; const ax = a - 1.35, by = bOf(a) - 0.55, k = hyp((T.x - C) / ax, (T.y - Y) / by); if (k > 1) { T.x = C + (T.x - C) / k; T.y = Y + (T.y - Y) / k; }
          for (const h of g.heroes) if (!h.down) { const z = hyp((h.x - C) / (ax + 0.3), (h.y - Y) / (by + 0.25)); if (z > 1) { h.x = C + (h.x - C) / z; h.y = Y + (h.y - Y) / z; } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && gaps && !small ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-4 Twelve Dry Gauges: four painted pipes, water on the floor, and a smile that lies about every health bar */
  '17-4': {
    teach: ['gauge17', 'pipe17'],
    attach: g => mine(g, S => {
      const T = g.team, PI4 = [8.6, 33.5, 41, 68.5].map((x, n) => add(g, { kind: 'pipe17', n, x, y: 0.35, k: 0, state: 'painted', tap: 1 })), WA = add(g, { kind: 'water17', flat: 1, x: g.stage.len / 2, y: 3.8, x0: 0, x1: g.stage.len, k: 1, state: 'high' }), PU = add(g, { kind: 'pumps17', x: 37.2, y: 0.2, n: 0, state: 'dry' }); let n = 0, late = 0, dead = 0, done = 0, doneAt = 0; quiet(g, S, { x: 28.6, y: 1.5, what: 'boots17', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { dead = 0; g.say(i ? 'two of them' : 'every needle says dry'); }, die(e) { if (e.kind === 'fibgauge') { if (dead > 1) { late = 1; S.say('late'); } else S.say('gauge first'); } else dead++; },
        tap(o) { if (o.type !== 'go' || g.phase === 'clear') return false; const p = PI4.find(z => z.state === 'painted' && hyp(o.x - z.x, o.y - z.y - 0.3) < 1.3); if (!p || p.x < g.ground.x0 || p.x > g.ground.x1) return false; T.focus = null; g._walk(p.x, 1.6, 'go'); return true; },
        hold() { if (done || g.wave < g.waves) return false; const p = PI4.filter(z => z.state === 'painted')[0]; open(g, p ? p.x : g.stage.len - 5, 1.9); return true; },
        step(dt) {
          R.goal = { kind: 'pipe17', n, max: 4 }; if (done) { WA.k = max(0, WA.k - dt * 0.6); if (done === 1 && g.t - doneAt > 2.8) { done = 2; finish(g); } return; } if (g.cut) return;
          for (const h of up(g)) h.fx.slow = max(h.fx.slow, 0.2);
          for (const p of PI4) if (p.state === 'painted') { const at = hyp(T.x - p.x, T.y - 1.7) < 1.7; p.k = at ? min(1, p.k + dt / (g.phase === 'fight' ? 3.2 : 1.5)) : max(0, p.k - dt * 0.4); if (p.k >= 1) { put(p, 'burst'); p.tap = 0; n++; PU.n = n; WA.k = 1 - n * 0.1; g._points(1); g.ev({ k: 'pipe17', how: 'bursts', n, x: p.x, y: p.y }); if (n < 4) g.say(n === 1 ? 'the paint cracks' : 'another pipe'); for (const e of living(g)) if (!e.enter && hyp(e.x - p.x, e.y - 1.6) < 3 && e.d.kind === 'normal') { knock(g, e, e.hpMax * 0.12); if (!e.dead) dizzy(g, e, 1.2); } } }
          if (n >= 4 && g.phase !== 'fight') { done = 1; doneAt = g.t; put(PU, 'runs'); stop(g); g.nextAt = null; g.ev({ k: 'pumps17', x: PU.x, y: PU.y }); g.say('the pumps run'); return; }
          if (g.phase !== 'walk') return; const nx = g.stage.groups[g.wave], F = PI4.filter(z => z.state === 'painted' && (!nx || z.x < nx.x - 9)).sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x)); if (F.length) g.nextAt = { x: F[0].x, y: 1.7, exact: true }; else if (nx) g.nextAt = { x: nx.x, y: 3.8 };
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !late ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-5 The Song Wall: the only light is Isak's lamp, and everything that shines is ore to a pick */
  '17-5': {
    teach: ['lamp17', 'wall17'],
    attach: g => mine(g, S => {
      const T = g.team, HOME = g.stage.len - 5, IS = add(g, { kind: 'isak17', x: 4.6, y: 2.4, face: 1, go: 0, line: 0, state: 'waits' }), DA = add(g, { kind: 'dark17', x: 4.6, y: 2.4, r: 3.5, k: 1, state: 'on' }), LI = [6.6, 39, 43.5, 48, 79, 85].map((x, n) => add(g, { kind: 'line17', n, x, y: 0.1, k: 0, state: 'waits' })); let hits = 0, home = 0, homeAt = 0, read = 0, safe = 0, tx = T.x; quiet(g, S, { x: 41.5, y: 5.7, what: 'candle17', gift: { health: 0.12, points: 1 } });
      const hit = e => { if (safe > g.t) return; safe = g.t + 1.6; hits++; put(IS, 'ducks'); g.ev({ k: 'isak17', how: 'hit', n: hits, x: IS.x, y: IS.y }); if (hits === 1) g.say('they peck his lamp'); else S.say('his lamp again'); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'eyes in the dark' : 'only the eyes'); }, damage(h, e, n) { e.angry17 = g.t + 6; return n; },
        walk(e, dt) { if (e.kind !== 'peckaxe' || e.angry17 > g.t || !free(e)) return false; const a = (e.id * 2.4) % (2 * PI), x = IS.x + Math.cos(a) * 1.05, y = clamp(IS.y + Math.sin(a) * 0.6, 0.8, 6.8); if (hyp(x - e.x, y - e.y) > 0.32) { g._go(e, x, y, e.d.speed * 0.72 * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, IS.x); } else { e.vx = e.vy = 0; g._look(e, IS.x); e.peck17 = (e.peck17 || 0) + dt; g._move(e, 'peck'); if (e.peck17 > 0.9) { e.peck17 = 0; e.many17 = (e.many17 || 0) + 1; if (e.many17 % 4 === 0) e.angry17 = g.t + 9; g.ev({ k: 'peck17', how: 'pecks', n: hits, x: e.x, y: e.y }); hit(e); } } return true; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the end of the wall'); return true; },
        step(dt) {
          R.goal = { kind: 'wall17', n: hits, max: 0, one: 1 }; DA.x = IS.x; DA.y = IS.y; if (g.cut) return; DA.k += ((abs(IS.x - T.x) > 8 ? 0.8 : 1) - DA.k) * min(1, dt * 2.5); const G = g.ground, F = g.phase === 'fight'; let x, y = 2.3;
          /* a line that is far behind is read in passing */
          while (!F && LI[IS.line] && IS.state !== 'reads' && LI[IS.line].x < T.x - 8.5) { LI[IS.line].k = 1; put(LI[IS.line], 'read'); IS.line++; read++; }
          /* nobody walks into the dark without the lamp */
          if (g.phase === 'walk' && LI[IS.line] && T.x > IS.x + 2.2 && T.x > tx) { T.x = max(tx, IS.x + 2.2); S.say('wait for isak'); } tx = T.x;
          if (IS.state === 'ducks') { if (IS.t < 1.1) return; put(IS, 'waits'); }
          if (IS.state === 'reads') { const q = LI[IS.line]; q.k = min(1, q.k + dt / 1.8); if (IS.t < 2.1) return; put(q, 'read'); IS.line++; read++; put(IS, 'waits'); }
          if (F) { x = clamp(g.place ? g.place.x - 2.5 : IS.x, G.x0 + 2, G.x1 - 2); y = 3.2; } else { const q = LI[IS.line], nx = g.stage.groups[g.wave], far = T.x + 1.4; x = q && (!nx || q.x < nx.x - 19) ? min(q.x, far + 1) : far; if (nx) x = min(x, nx.x - 17); if (q && abs(IS.x - q.x) < 0.3 && abs(T.x - IS.x) < 10) { put(IS, 'reads'); IS.face = 1; IS.go = 0; g.ev({ k: 'isak17', how: 'reads', n: IS.line + 1, x: IS.x, y: IS.y }); g.say('line ' + (IS.line + 1)); return; } if (abs(T.x - IS.x) > 7.5 && T.x < IS.x) x = IS.x; }
          const dx = x - IS.x, dy = y - IS.y, d = hyp(dx, dy); IS.go = d > 0.15 ? 1 : 0; if (IS.go) { const v = min(d, (F ? (d > 5 ? 7.5 : 4.2) : 3.7) * dt); IS.x += dx / d * v; IS.y += dy / d * v; if (abs(dx) > 0.25) IS.face = dx > 0 ? 1 : -1; if (IS.state !== 'walks') put(IS, 'walks'); } else if (IS.state !== 'waits') put(IS, 'waits');
          if (home) { if (home === 1 && g.t - homeAt > 2.2) { home = 2; finish(g); } return; }
          if (g.wave >= g.waves && g.phase === 'walk' && T.x > HOME - 1.8 && IS.x > HOME - 4 && IS.line >= 6) { home = 1; homeAt = g.t; stop(g); g.nextAt = null; g.ev({ k: 'isak17', how: 'there', n: hits, x: IS.x, y: IS.y }); g.say('forty-one lines'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !hits ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-6 He Holds the Roof: three jacks, three marks, and an old man of oak who says sorry */
  '17-6': {
    teach: ['jack17', 'roof17'],
    attach: g => mine(g, S => {
      const T = g.team, C = g.stage.groups[1].x, JA = [[-10.6, 1.8], [-10.2, 6], [10.4, 5.6]].map((p, n) => add(g, { kind: 'jack17', n, x: C + p[0], y: p[1], state: 'lies', tap: 0, hero: -1 })), MA = [[-2.5, 4.9], [2.5, 4.9], [0, 6.1]].map((p, n) => add(g, { kind: 'mark17', flat: 1, n, x: C + p[0], y: p[1], on: 0, tap: 0, state: 'drawn' })); let K = null, ph = 1, next = 5, act = null, tired = 0, placed = 0, ST = [], n9 = 0; quiet(g, S, { x: 28, what: 'stool17', gift: { health: 0.15, points: 1 } });
      const held = () => JA.find(q => q.state === 'held'), stone = (x, y, r, dur) => { const q = red(g, K, AT(K, 'Shift the Weight'), { shape: 'circle', x, y, r, dur }); ST.push(q); add(g, { kind: 'stones17', x, y, r, dur, state: 'falls' }); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('one two three'); return; } K = g.enemies.find(e => e.kind === 'old_stull'); K.x = C; K.y = 3.2; for (const q of JA) q.tap = 1; g.say('what time is it'); }, walk: e => e === K,
        tap(o) { if (o.type !== 'go' || !K || K.dead) return false; const H = held(), q = H ? MA.find(z => !z.on && hyp(o.x - z.x, o.y - z.y) < 1.3) : JA.find(z => z.state === 'lies' && hyp(o.x - z.x, o.y - z.y) < 1.3); if (!q) return false; T.focus = null; g._walk(q.x, clamp(q.y, 1, 6.6), 'go'); return true; },
        damage(h, e, n) { return e !== K ? n : n * (tired > 0 ? 1.75 : 0.62 + 0.16 * placed); },
        turned(e, a) { if (e === K && a.name === 'Iron Shoe') S.say('sorry who was that'); },
        step(dt) {
          R.goal = { kind: 'jack17', n: placed, max: 3 }; if (!K || K.enter || g.cut) return; const H = held(); if (K.dead) return;
          if (H) { const h = g.heroes[H.hero]; if (h.down) { put(H, 'lies'); H.tap = 1; H.x = h.x; H.y = clamp(h.y, 1, 6.6); g.ev({ k: 'jack17', how: 'drops', n: placed, x: H.x, y: H.y }); } else { H.x = h.x; H.y = h.y + 0.04; H.face = h.face; for (const z of up(g)) z.fx.slow = max(z.fx.slow, 0.12); const m = MA.find(z => !z.on && hyp(T.x - z.x, T.y - z.y) < 1.25); if (m) { put(H, 'stands'); H.x = m.x; H.y = m.y; H.mark = m.n; m.on = 1; m.tap = 0; placed++; g._points(2); g.ev({ k: 'jack17', how: 'stands', n: placed, x: H.x, y: H.y }); g.say(placed === 1 ? 'one jack' : placed === 2 ? 'two jacks' : 'three jacks'); if (placed === 3) { act = null; calm(g, K); letgo(K); tired = 5; dizzy(g, K, 5); K.pose = 'rests'; next = 7; g.ev({ k: 'stull17', how: 'both', n: placed, x: K.x, y: K.y }); } } } }
          else { const q = JA.find(z => z.state === 'lies' && hyp(T.x - z.x, T.y - z.y) < 1.2), h = q && lead(g); if (h) { put(q, 'held'); q.tap = 0; q.hero = h.i; g.ev({ k: 'jack17', how: 'taken', n: placed, x: q.x, y: q.y }); S.say('a jack'); } } for (const m of MA) m.tap = !m.on && held() ? 1 : 0; for (const q of JA) if (q.state === 'lies') q.tap = held() ? 0 : 1;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !K.star && !act) { ph = K.phase = 2; next = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('my knees'); }
          if (tired > 0) { tired -= dt; g._warnT = max(g._warnT, 0.5); if (tired <= 0 || !(K.stumble > 0)) { tired = 0; K.pose = null; letgo(K); K.rest = 0.8; } return; }
          if (K.stumble > 0) { act = null; return; }
          if (act) { act.t += dt; g._warnT = max(g._warnT, 0.6); if (act.t >= act.dur) { act = null; letgo(K); tired = placed === 3 ? 3.8 : 3.1; dizzy(g, K, tired); K.pose = 'both'; g._move(K, 'both'); K.mt = 0; g.ev({ k: 'stull17', how: 'holds', n: n9, x: K.x, y: K.y }); S.say('he needs both hands'); } return; }
          if (!free(K)) return; next -= dt; if (next > 0) return; next = ph > 1 ? 6.4 : 8.2; n9++; const dur = ph > 1 ? 1.75 : 1.95; act = { t: 0, dur }; calm(g, K); hold(K); K.pose = null; g._move(K, 'windup_shift'); K.mt = 0; ST = []; g.ev({ k: 'stull17', how: 'shifts', n: n9, x: K.x, y: K.y }); g.say('he moves his feet');
          const s = T.x < K.x ? -1 : 1, far = abs(T.x - K.x) > 4.2; if (far) stone(clamp(T.x, C - 11.5, C + 11.5), clamp(T.y, 1.4, 6.2), 1.9, dur); if (ph < 2) for (let i = 0; i < (far ? 3 : 4); i++) stone(C + s * (5.4 + ((i * 2.7 + g.rnd() * 1.5) % 6.4)), 1.7 + (i * 2.3 + g.rnd()) % 4.4, 1.7, dur); else for (const d of [5.6, 9.4]) for (const y of [1.7, 3.8, 5.9]) stone(C + s * (d + 0.5 * g.rnd()), y, 1.45, dur);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && placed >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-7 First Seam: eight lumps of blue iron. They are heavy. A tub that comes along the rail takes them to the cart */
  '17-7': {
    teach: ['lump17', 'throw17'],
    attach: g => mine(g, S => {
      const T = g.team, CX = 41, RY = 4.3, RA = rails(g, 1, g.stage.len - 1, [RY])[0], CA = add(g, { kind: 'cart17', x: CX, y: 1.1, n: 0, state: 'waits', tap: 0 }), LU = [[7, 2.1], [12, 6.2], [36, 6.1], [46.5, 1.8], [49, 6.2], [71, 2.0], [74, 6.2], [76.5, 2.2]].map(([x, y], n) => add(g, { kind: 'lump17', n, x, y, state: 'lies', tap: 1, hero: -1 })); let n = 0, tub = 0, done = 0, doneAt = 0; S.lanes = [2.2, 5.9]; quiet(g, S, { x: 33, y: 1.5, what: 'sign17', gift: { health: 0.12, ult: 10 } });
      const have = () => LU.filter(q => q.state === 'held'), lies = () => LU.filter(q => q.state === 'lies'), inside = (H, how, x, y) => { for (const q of H) { put(q, 'in'); q.gone = true; n++; if (how === 'tub') tub++; } CA.n = n; g._points(1); g.ev({ k: 'lump17', how, n, x, y }); if (how === 'tub') { if (tub === H.length) g.say('the tub takes it'); else S.say('one more by tub'); } else if (n < 8) g.say(n < 3 ? 'into the cart' : 'more iron'); };
      const LO = loose(g, S, { y: RY, rail: RA, first: 3, every: 8.5, warn: 1.9, speed: 9.5, on: () => g.phase === 'walk' && !done, dir: () => T.x < CX ? 1 : -1, pass(q) { const H = have(); if (q.state !== 'runs' || !H.length || abs(q.x - T.x) > 1.4 || abs(T.y - RY) < 0.85 || abs(T.y - RY) > 3) return; q.load += H.length; inside(H, 'tub', q.x, q.y); } });
      const R = { goal: null, wake(q, i) { for (const z of have()) { put(z, 'lies'); z.tap = 1; z.y = clamp(z.y, 1.4, 6.2); } g.say(i ? 'down here too' : 'it hums'); },
        tap(o) { if (o.type !== 'go' || g.phase === 'clear') return false; if (have().length && hyp(o.x - CX, o.y - 1.3) < 1.7) { T.focus = null; g._walk(CX, 2.3, 'go'); return true; } const q = lies().find(z => hyp(o.x - z.x, o.y - z.y) < 1.15); if (!q || q.x < g.ground.x0 || q.x > g.ground.x1) return false; T.focus = null; g._walk(q.x, clamp(q.y, 1, 6.6), 'go'); return true; },
        hold() { if (done || g.wave < g.waves) return false; const q = lies()[0]; open(g, q ? q.x : CX, q ? clamp(q.y, 1, 6.6) : 2.3); return true; },
        step(dt) {
          R.goal = { kind: 'lump17', n, max: 8 }; LO.step(dt); if (done) { if (done === 1 && g.t - doneAt > 2.4) { done = 2; finish(g); } return; } if (g.cut) return;
          let H = have(); for (const q of H) { const h = g.heroes[q.hero]; if (h.down) { put(q, 'lies'); q.tap = 1; q.x = h.x; q.y = clamp(h.y, 1.4, 6.2); continue; } q.x = h.x; q.y = h.y + 0.03; q.face = h.face; } H = have(); if (H.length) for (const h of up(g)) h.fx.slow = max(h.fx.slow, 0.15);
          if (g.phase === 'walk' && H.length < 2) { const q = lies().find(z => hyp(T.x - z.x, T.y - z.y) < 1.15), h = q && up(g).find(z => !H.some(o => o.hero === z.i)); if (h) { put(q, 'held'); q.hero = h.i; q.tap = 0; g.ev({ k: 'lump17', how: 'taken', n: n + H.length + 1, x: q.x, y: q.y }); S.say('it is heavy'); } }
          CA.tap = H.length ? 1 : 0; if (g.phase !== 'walk') return; if (H.length && hyp(T.x - CX, T.y - 2.3) < 1.5) inside(H, 'in', CX, 1.4);
          if (n >= 8) { if (g.wave < g.waves) { const nx = g.stage.groups[g.wave]; g.nextAt = { x: nx.x, y: 3.8 }; return; } done = 1; doneAt = g.t; put(CA, 'full'); stop(g); g.nextAt = null; g.say('eight lumps'); return; }
          const nx = g.stage.groups[g.wave], F = lies().filter(z => !nx || z.x < nx.x - 9).sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x)); if (H.length > 1 || H.length && !F.length) { const near = LO.L.some(q => q.state !== 'tipped') || LO.t < 3.5; g.nextAt = near && abs(T.x - CX) > 7 ? { x: T.x, y: RY > T.y ? RY - 1.8 : RY + 1.8, exact: true } : { x: CX, y: 2.3, exact: true }; } else if (F.length) g.nextAt = { x: F[0].x, y: clamp(F[0].y, 1, 6.6), exact: true }; else if (nx) g.nextAt = { x: nx.x, y: 3.8 };
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && tub >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-8 The Roof Listens: two notes, then one striped part of the roof comes down. Behind the team the gallery closes */
  '17-8': {
    teach: ['notes17', 'close17'],
    attach: g => mine(g, S => {
      const T = g.team, HOME = g.stage.len - 4.5, NO = add(g, { kind: 'notes17', x: 0, y: 0, n: 0, state: 'quiet' }), RU = add(g, { kind: 'rubble17', x: -7, y: 3.8, state: 'lies' }); let song = 5.5, hits = 0, home = 0, homeAt = 0, ST = [], n = 0, two = 0; quiet(g, S, { x: 49.5, y: 1.5, what: 'helmet17', gift: { health: 0.14, points: 1 } });
      let hitAt = -9; const struck = (h, k) => { if (g.t - hitAt > 0.6) { hits++; hitAt = g.t; } bruise(g, h, k); if (!h.down) dazed(g, h, 0.7); g.ev({ k: 'stone17', n: hits, x: h.x, y: h.y }); if (hits === 1) g.say('a stone'); else S.say('more stones'); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'the roof is low' : 'something sings'); }, hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the bird chamber'); return true; },
        step(dt) {
          R.goal = { kind: 'notes17', n: hits, max: 0, one: 1 }; if (home) { if (home === 1 && g.t - homeAt > 1.7) { home = 2; finish(g); } return; } if (g.cut) return; const G = g.ground, F = g.phase === 'fight';
          if (g.phase !== 'clear') song -= dt; if (song <= 0) { song = F ? 8.4 : 6.2; n++; two = 0.55; NO.n = n; put(NO, 'sings'); g.ev({ k: 'notes17', n, x: T.x }); S.say('two notes'); const vx = S.walk.go ? clamp(S.walk.x, -1, 1) * 1.6 : 0; for (const d of F ? [0, n % 2 ? 7.5 : -7.5] : [0]) { const x = clamp(T.x + vx + d, G.x0 + 1, G.x1 - 1); ST.push(add(g, { kind: 'stripe17', flat: 1, n, x, y: 3.8, w: 4.4, dur: 2.1, state: 'drawn' })); } } if (NO.state === 'sings' && NO.t > 1.4) put(NO, 'quiet');
          for (const q of ST) if (q.state === 'drawn' && q.t > q.dur) { put(q, 'lands'); g.ev({ k: 'stripe17', n: q.n, x: q.x, y: q.y }); for (const h of up(g)) if (abs(h.x - q.x) < q.w / 2 - 0.1) struck(h, 0.15); for (const e of living(g)) if (!e.enter && e.awake && abs(e.x - q.x) < q.w / 2) { knock(g, e, e.hpMax * 0.24); if (!e.dead) dizzy(g, e, 1.6); S.say('stones for them too'); } } for (let i = ST.length - 1; i >= 0; i--) if (ST[i].state === 'lands' && ST[i].t > 2.6) { ST[i].gone = true; ST.splice(i, 1); }
          /* the gallery closes behind the team */
          const lim = F ? G.x0 - 0.8 : T.x - 3.2, v = F ? 0.25 : 1.75; if (g.t > 6) RU.x = min(max(RU.x, T.x - 15), RU.x < lim ? RU.x + v * dt : RU.x); if (!F && g.phase === 'walk' && RU.x > T.x - 5) S.say('it closes'); if (g.phase === 'walk') for (const h of up(g)) if (h.x < RU.x + 1.6 && !(h.rub17 > g.t)) { h.rub17 = g.t + 2.5; struck(h, 0.08); }
          if (g.wave >= g.waves && g.phase === 'walk' && T.x > HOME - 1.4) { home = 1; homeAt = g.t; stop(g); g.nextAt = null; g.say('out of the gallery'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && hits < 5 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 17-9 Everybody Out: the bird does not hunt. It wants everybody in the lift. Walk in, and it stops and counts. There is no last blow */
  '17-9': {
    teach: ['cage17', 'echo17', 'under17'],
    attach: g => mine(g, S => {
      const T = g.team, C = g.stage.groups[0].x, LX = C - 10.4, SAFE = C - 8, CG = add(g, { kind: 'cage17', x: LX, y: 1.4, k: 0, ready: 1, state: 'open', tap: 1 }); add(g, { kind: 'hooks17', x: C + 2, y: 0, state: 'hangs' }); quiet(g, S, { x: 6.6, y: 1.6, what: 'tag17', gift: { health: 0.12, points: 2 } });
      const SEQ = { 1: ['notes', 'roof', 'wait', 'roof'], 2: ['roof', 'wing', 'notes', 'roof', 'wait'], 3: ['run', 'notes', 'roof', 'wing', 'run'] }; let K = null, ph = 1, act = null, next = 4.2, turn = 0, open9 = 0, more9 = 1, counts = 0, sung = 1, last = 0, lastAt = 0, TE = null, EC = null, ask = 0;
      const lifts = (sec, k, pose, how) => { act = null; calm(g, K); letgo(K); open9 = sec; more9 = k; dizzy(g, K, sec); K.pose = pose; g._move(K, pose); K.mt = 0; g.ev({ k: 'bird17', how, n: counts, x: K.x, y: K.y }); };
      const field = (x, y, r, dur) => { x = clamp(x, SAFE + r, C + 11.6); red(g, K, AT(K, 'The Roof Listens'), { shape: 'circle', x, y: clamp(y, 1.2, 6.4), r, dur }); add(g, { kind: 'stones17', x, y: clamp(y, 1.2, 6.4), r, dur, state: 'falls' }); };
      const DO = { wait() { next = 2.4; },
        notes() { act = { what: 'notes', t: 0 }; g._warn(K, AT(K, 'Two Notes'), true); S.say('two notes for you'); },
        roof() { const dur = ph > 2 ? 1.75 : 2; act = { what: 'roof', t: 0, dur }; hold(K); g._move(K, 'sing'); K.mt = 0; if (T.x > SAFE) field(T.x, T.y, 1.9, dur); const N = ph > 1 ? 5 : 4; for (let i = 0; i < N; i++) field(SAFE + 2.5 + (i * 4.1 + g.rnd() * 3 + turn * 2.3) % 16.5, 1.6 + (i * 2.7 + g.rnd() * 1.2) % 4.8, 1.55, dur); S.say('the roof hears it'); },
        wing() { const x = clamp(T.x, SAFE + 2, C + 10), y = clamp(T.y, 1.6, 6); act = { what: 'wing', t: 0, dur: 1.9, x, y, x0: K.x, y0: K.y }; hold(K); g._move(K, 'windup_wing'); K.mt = 0; red(g, K, AT(K, 'Under My Wing'), { shape: 'circle', x, y, r: 2.9, dur: 1.9 }); S.say('under its wing'); },
        run() { act = { what: 'run', t: 0, to: K.x > C + 1 ? C - 4.5 : C + 8 }; hold(K); g._move(K, 'run'); K.mt = 0; g.ev({ k: 'bird17', how: 'runs', n: counts, x: K.x, y: K.y }); S.say('it looks under every stone'); } };
      const end9 = () => { last = 1; lastAt = g.t; act = null; calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; if (EC) { EC.gone = true; EC = null; } open9 = 0; K.stumble = 0; K.awake = false; K.pose = 'stops'; g._move(K, 'stops'); K.mt = 0; stop(g); CG.tap = 0; for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } TE = g.heroes.find(h => h.id === 'teo') || lead(g); g.ev({ k: 'tag17', how: 'stops', x: K.x, y: K.y }); g.say('something on its leg'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'iron_canary'); K.x = C + 5; K.y = 3.6; K.face = -1; g.say('everybody out'); }, walk: e => e === K, hold: () => !!last && last < 4,
        tap(o) { if (last) return true; if (o.type !== 'go' || hyp(o.x - LX, (o.y - 3) * 0.6) > 2) return false; T.focus = null; g._walk(LX, 3.7, 'go'); return true; },
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open9 > 0 ? more9 : 0.82; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        hurt(h, e, n, how) { if (e === K && how === 'byStar' && K.last === 'Move Along' && !(K.blow > g.t)) { K.blow = g.t + 1; carry(g, S, -3.4, 0); S.say('it blows us to the lift'); } return n; },
        turned(e, a) { if (e === K && a.name === 'Two Notes') ask = 1; },
        step(dt) {
          R.goal = { kind: 'cage17', n: min(3, counts), max: 3 }; if (!K || K.enter) return;
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } K.pose = last < 3 ? 'stops' : 'quiet'; const s = K.x > TE.x ? -1 : 1, x = K.x + s * 2.4, y = K.y + 0.3, t = g.t - lastAt;
            if (last === 1) { const d = hyp(x - TE.x, y - TE.y); if (d > 0.15) { const k = min(1, 3 * dt / d); TE.x += (x - TE.x) * k; TE.y += (y - TE.y) * k; TE.face = x > TE.x ? 1 : -1; g._move(TE, 'walk'); } else { TE.face = -s; g._move(TE, 'idle'); } if (t > 2.2 && d < 0.3 || t > 6) { last = 2; lastAt = g.t; g.ev({ k: 'tag17', how: 'reads', x: K.x, y: K.y }); g.say('number forty-two'); } }
            else if (last === 2) { TE.face = -s; if (t > 3.6) { last = 3; lastAt = g.t; g._move(K, 'quiet'); K.mt = 0; g.ev({ k: 'tag17', how: 'out', x: K.x, y: K.y }); g.say('forty-two out'); } } else if (last === 3 && t > 3.4) { last = 4; finish(g); } return;
          }
          if (g.cut) return; const p0 = K.hp / K.hpMax, p = p0 <= 0.3 ? 3 : p0 <= 0.65 ? 2 : 1; if (p > ph && !act && !K.star && !(open9 > 0)) { ph = K.phase = p; turn = 0; next = 1.4; g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'who is late' : 'one in'); }
          /* the echo of the two notes comes from the wall behind the team */
          if (ask) { ask = 0; const s = K.x > T.x ? -1 : 1; EC = add(g, { kind: 'echo17', x: clamp(T.x + s * 5.5, C - 12, C + 12), y: 2.2, side: s, dur: ph > 2 ? 1.25 : 1.45, state: 'asks' }); g._warnT = max(g._warnT, 2.4); act = { what: 'echo', t: 0 }; g.ev({ k: 'echo17', how: 'asks', n: counts, x: EC.x, y: EC.y }); S.say('the echo'); }
          if (EC && EC.t > EC.dur) { const good = facing(g, EC.x), q = EC; EC = null; q.gone = true; act = null; g.ev({ k: 'echo17', how: good ? 'answered' : 'missed', n: counts, x: q.x, y: q.y }); if (good) { g._points(1); sung = 1; lifts(3.2, 1.6, 'listens', 'leg'); g.say('it listens'); } else { sung = 1; for (const h of up(g)) { bruise(g, h, 0.06); dazed(g, h, 0.4); } next = 1.6; } return; }
          /* the lift */
          const all = up(g).every(h => h.x < SAFE + 0.6), home = T.x < SAFE - 0.6 && all; CG.ready = sung ? 1 : 0; const st = !sung ? 'waits' : home ? 'full' : 'open'; if (CG.state !== st) { put(CG, st); if (st === 'full') { g.ev({ k: 'cage17', how: 'inside', n: counts, x: LX, y: 3 }); S.say('all inside'); } } CG.tap = sung ? 1 : 0;
          CG.k = home && sung && !(open9 > 0) ? min(1, CG.k + dt / 1.7) : max(0, CG.k - dt); if (CG.k >= 1) { CG.k = 0; sung = 0; counts++; if (EC) { EC.gone = true; EC = null; } g.reds.length = 0; g._points(2); K.x = clamp(K.x, C - 5.6, C - 3); lifts(5.4, 2, 'counts', 'leg'); g.ev({ k: 'cage17', how: 'counts', n: counts, x: K.x, y: K.y }); g.say(counts === 1 ? 'forty forty-one' : counts === 2 ? 'it counts again' : 'the third count'); return; }
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.pose = null; next = max(next, 1.5); if (!sung) { g.ev({ k: 'cage17', how: 'again', n: counts, x: K.x, y: K.y }); S.say('one is missing'); } } return; }
          if (K.stumble > 0) { act = null; return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'notes') { if (K.star || K.wind || act.t < 0.1) return; if (!ask) { act = null; sung = 1; next = 1.8; } return; }
            if (act.what === 'echo') return; if (act.what === 'roof') { if (act.t < act.dur) return; act = null; letgo(K); sung = 1; next = ph > 1 ? 1.7 : 2.3; return; }
            if (act.what === 'wing') { const k = clamp((act.t - act.dur + 0.55) / 0.55, 0, 1); if (k > 0) { K.x = act.x0 + (act.x - act.x0) * k; K.y = act.y0 + (act.y - act.y0) * k; K.z = Math.sin(k * PI) * 2.2; } if (act.t < act.dur) return; K.z = 0; K.x = act.x; K.y = act.y; act = null; lifts(3, 1.6, 'leg', 'lands'); S.say('something shines'); next = 1.8; return; }
            if (act.what === 'run') { const d = act.to - K.x, v = 7.5 * dt; K.face = d > 0 ? 1 : -1; if (abs(d) > v) { K.x += sign(d) * v; K.y += (3.7 - K.y) * min(1, dt * 2); return; } K.x = act.to; act = null; letgo(K); K.face = T.x > K.x ? 1 : -1; g._move(K, 'idle'); next = 1; return; }
          }
          if (K.star || K.wind) return; const home9 = ph === 1 ? C + 4.5 : C + 2.5, dx = clamp(home9, T.x + 2.6, C + 9) - K.x; if (abs(dx) > 0.4 && free(K)) { K.x += sign(dx) * min(abs(dx), 1.9 * dt); g._move(K, 'walk'); g._look(K, T.x); }
          next -= dt; if (next > 0) return; const Q = SEQ[ph], w = Q[turn % Q.length]; turn++; if (w === 'notes' && hyp(T.x - K.x, T.y - K.y) > 13.5) { next = 0.4; return; } next = 1.6; DO[w](); if (w !== 'wait') next = ph > 2 ? 1.5 : ph > 1 ? 1.9 : 2.4;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && counts >= 3 ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR17 = { mine, seam, loose, rails, facing };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
