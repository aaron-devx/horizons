/* Horizons: the small rules of the nine stages of chapter 14 "First Promise". No drawing, no DOM. Loaded after rules13.js, takes the helpers HZR4 to HZR13 and adds '14-1' to '14-9' to HZRULES.
 * ship() puts the enemies of this chapter together: the plate that bows before it attacks (a star blocked in time is a bow back, then it takes double damage), the old tureen that follows the weakest hero and pours soup for everybody (cold soup makes heroes slow, warm soup heals them), and those of chapters 11 to 13.
 * Things (g.things) that are new: mat14 {k,state: lies|clean}, coats14, mirror14, stove14 {n,k,state: cold|lights|burns}, soup14 {r,left,warm,state: cold|warm}, swing14 {side,state: shut|open}, full14 {h,k,state: off|full}, carpet14 {x0,x1}, door14 {n,state: shut|rattles|open}, noise14 {k}, drawer14 {n,small,state: shut|rattles|open}, spoon14 {name,two,state: lies|slides|taken}, roll14 {k,dir},
 *   pennant14 {dir,k,state: blows|turns|fog}, lamp14 {k,state: burns|low|out|done}, dome14 {k,state: speaks|quiet|done}, gust14 {side}, silas14 {state: waits|walks|sits|alone|there,go}, dining14, chair14 {n,seated,k,state: stands|shines|runs|seated}, safe14 {r}, wall14 {side}.
 * Events that are new: bow14 {n,x,y,enemy}, mat14 {x,y}, soup14 {how:'cold'|'warm'|'heals',x,y}, stove14 {how:'lights'|'burns',n,x,y}, warm14 {n,x,y}, course14 {how:'served'|'open'|'again',n,x,y}, rush14 {how:'door'|'back',x,y}, full14 {n,hero,x,y}, noise14 {how:'board'|'loud',x,y}, door14 {how:'rattles'|'opens',n,x,y}, spoon14 {how:'taken'|'two',n,name,x,y}, drawer14 {how:'opens'|'rattles',x,y}, roll14 {how:'warns'|'rolls',side},
 *   wind14 {how:'turns'|'round'|'behind',side,n,x,y}, lamp14 {how:'low'|'out'|'on',x,y}, gust14 {how:'comes'|'held'|'blows',side}, log14 {how:'part'|'again'|'done',n,x,y}, silas14 {how:'goes'|'waits'|'alone'|'there',n,x,y}, chair14 {how:'shines'|'seated'|'runs',n,q,x,y}, sixty14 {how:'open'|'again',n,x,y}, cloth14 {x,y}, ring14 {how:'grows'|'closes',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules13.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K13 = root.HZR13;
const { add, put, living, free, nobodyFell, open, bruise, dazed, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { waves, finish } = K7, { faces, carry, over } = K11, { reef } = K13, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FORCE = { small: 1, byStar: 1.1, byRed: 1.1 }, AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
const BOW = { open: 3, more: 1.9 }, POT = { first: 3.2, every: 8.5, r: 2.5, lasts: 5.5, warm: 40, near: 3.1 };

/* the plates and the soup bowls */
function pantry(g, S) {
  const T = g.team, D = { bows: 0, warmed: 0, soups: [], fires: [], tick: 0.5 };
  D.turned = e => { if (e.kind !== 'cover_for_one' || e.dead) return; e.open14 = BOW.open; D.bows++; g.ev({ k: 'bow14', n: D.bows, x: e.x, y: e.y, enemy: e.id }); S.say('good manners'); };
  D.pour = e => {
    const G = g.ground, warm = e.warm14 > 0, q = add(g, { kind: 'soup14', flat: 1, x: clamp(e.x + (e.face || 1) * 1.1, G.x0 + 1, G.x1 - 1), y: clamp(e.y + 0.3, 1, 6.6), r: POT.r, left: POT.lasts, warm: warm ? 1 : 0, state: warm ? 'warm' : 'cold' }); D.soups.push(q); g._move(e, 'pour'); e.mt = 0; e.rest = max(e.rest, 1.1);
    g.ev({ k: 'soup14', how: q.state, x: q.x, y: q.y }); S.say(warm ? 'warm soup' : 'cold soup');
  };
  D.step = dt => {
    for (const e of g.enemies) {
      if (e.dead || e.enter) continue; if (e.open14 > 0) e.open14 -= dt;
      if (e.kind !== 'old_tureen') continue; if (e.pour14 === undefined) e.pour14 = POT.first; e.warm14 = max(0, (e.warm14 || 0) - dt);
      for (const f of D.fires) if (hyp(e.x - f.x, e.y - f.y) < POT.near) { if (!e.was14) { e.was14 = 1; D.warmed++; e.pour14 = min(e.pour14, 1); g._points(1); g.ev({ k: 'warm14', n: D.warmed, x: e.x, y: e.y }); g.say(D.warmed === 1 ? 'the soup is warm' : 'warm again'); } e.warm14 = POT.warm; }
      if (g.phase === 'fight' && !g.cut) e.pour14 -= dt; if (e.pour14 <= 0 && free(e)) { e.pour14 = POT.every; D.pour(e); }
    }
    for (let i = D.soups.length - 1; i >= 0; i--) { const q = D.soups[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; D.soups.splice(i, 1); } }
    D.tick -= dt; if (D.tick > 0) return; D.tick = 0.5; if (!D.soups.length) return; let good = 0; const inside = (o, q) => hyp(o.x - q.x, (o.y - q.y) * 1.1) < q.r;
    for (const h of g.heroes) { if (h.down) continue; const L = D.soups.filter(q => inside(h, q)); if (L.some(q => q.warm)) { if (h.hp < h.hpMax) { g._heal(h, h.hpMax * 0.03, h); good++; } } else if (L.length) { h.fx.slow = max(h.fx.slow, 0.6); if (h.hp < h.hpMax) g._heal(h, h.hpMax * 0.006, h); } }
    for (const e of living(g)) if (!e.boss && !e.enter && e.hp < e.hpMax && D.soups.some(q => inside(e, q))) e.hp = min(e.hpMax, e.hp + e.hpMax * 0.012);
    if (good) { const q = D.soups.find(z => z.warm); g.ev({ k: 'soup14', how: 'heals', x: q ? q.x : T.x, y: q ? q.y : T.y }); }
  };
  /* the tureen goes to the one who looks worst */
  D.walk = (e, dt) => {
    if (e.kind !== 'old_tureen' || !free(e) || e.wind) return false; let h = null, s = 9; for (const p of g.heroes) if (!p.down) { const v = p.hp / p.hpMax; if (v < s) { s = v; h = p; } } if (!h) return false;
    const x = h.x + (e.x > h.x ? 1 : -1) * (e.r + 1.2), y = h.y + 0.2; if (hyp(e.x - x, e.y - y) < 0.9) return false; g._go(e, x, y, e.d.speed * 1.2 * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, h.x); return true;
  };
  D.damage = (h, e, n) => e.kind === 'cover_for_one' && e.open14 > 0 ? n * BOW.more : n;
  return D;
}
function ship(g, make, force) {
  return reef(g, S => {
    const D = S.P = pantry(g, S), R = make(S), q = Object.assign({}, R); R.step = dt => { D.step(dt); if (q.step && !g.result) q.step(dt); }; R.turned = (e, a) => { D.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => !!(q.walk && q.walk(e, dt, gap)) || D.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = D.damage(h, e, n, src); return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; }; return R;
  }, force || FORCE);
}
/* a person of the rule comes to a place on the ground */
const come = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.12) return true; const k = min(1, v * dt / d); q.x += dx * k; q.y += dy * k; if (abs(dx) > 0.3) q.face = dx > 0 ? 1 : -1; return false; };
/* a new enemy steps out of something on the ground, not in from the side */
const out = (g, id, x, y, q) => { const e = g._add(id, x, y, q, false); e.rest = 1; e.awake = true; return e; };
const RULES = {
  /* =================================================================== 14-1 Wipe Your Feet: the plates bow before they attack. Who turns to them bows back */
  '14-1': {
    teach: ['bow14'],
    attach: g => ship(g, S => {
      const T = g.team, MA = add(g, { kind: 'mat14', flat: 1, x: 6.6, y: 4, r: 1.5, k: 0, state: 'lies', tap: 1 }); let clean = 0; add(g, { kind: 'coats14', x: 3.4, y: 0.3, state: 'stands' }); add(g, { kind: 'mirror14', x: 31.5, y: 0.1, state: 'hangs' }); quiet(g, S, { x: 34.5, y: 1.5, what: 'napkin14', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'the committee' : 'good evening'); if (!i && clean) for (const e of g.enemies) if (!e.dead && e.kind === 'cover_for_one') { e.open14 = 6; g.ev({ k: 'bow14', n: S.P.bows, x: e.x, y: e.y, enemy: e.id }); } },
        step(dt) {
          R.goal = { kind: 'bow14', n: min(2, S.P.bows), max: 2 }; if (MA.state !== 'lies') return; const on = g.phase === 'walk' && hyp(T.x - MA.x, T.y - MA.y) < MA.r; if (T.x > MA.x + 5) MA.tap = 0;
          if (on && still(g, S)) { MA.k += dt / 0.7; if (MA.k >= 1) { put(MA, 'clean'); MA.tap = 0; clean = 1; g._points(1); g.ev({ k: 'mat14', x: MA.x, y: MA.y }); g.say('clean shoes'); } } else MA.k = max(0, MA.k - dt * 0.2);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && S.P.bows >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-2 The Soup Is Cold: stand beside a stove for a moment and it burns. A tureen that passes it has warm soup */
  '14-2': {
    teach: ['stove14', 'soup14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, ST = [-8.4, 0, 8.4].map((dx, n) => add(g, { kind: 'stove14', x: C + dx, y: 0.7, n, k: 0, state: 'cold', tap: 0 })), W = [[['old_tureen', 1], ['cover_for_one', 1]], [['old_tureen', 1], ['cover_for_one', 2]], [['old_tureen', 1], ['cover_for_one', 1]]]; let lit = 0, sent = 0, on = 0; quiet(g, S, { x: 6, what: 'apron14', gift: { points: 2 } });
      const send = () => { const q0 = g.stage.groups[0], L = W[sent++]; let k = 0; for (const [id, n] of g._cut(L)) for (let i = 0; i < n; i++, k++) g._enter(id, k % 2 ? 1 : -1, { hp: q0.hp, attack: q0.attack }, (k >> 1) * 1.2); g.ev({ k: 'more', from: 'both' }); g.say('soup ' + sent); };
      const R = { goal: null, wake() { on = 1; for (const q of ST) q.tap = 1; g.say('the galley'); }, hold: () => lit < 3 || sent < 3,
        tap(o) { if (o.type !== 'go' || g.phase !== 'fight') return false; const q = ST.find(z => z.state !== 'burns' && abs(o.x - z.x) < 1.5 && o.y < 2.6); if (!q) return false; T.focus = null; g._walk(q.x, q.y + 1.35, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'stove14', n: lit, max: 3 }; if (!on || g.cut) return; let q = null; if (g.phase === 'fight') for (const z of ST) if (z.state !== 'burns' && hyp(T.x - z.x, T.y - z.y) < 1.9 && !g._way.length) q = z;
          for (const z of ST) { if (z === q) { if (z.state === 'cold') { put(z, 'lights'); g.ev({ k: 'stove14', how: 'lights', n: z.n, x: z.x, y: z.y }); } z.k += dt / 2.2; if (z.k >= 1) { z.k = 1; put(z, 'burns'); z.tap = 0; lit++; S.P.fires.push(z); g._points(2); g.ev({ k: 'stove14', how: 'burns', n: lit, x: z.x, y: z.y }); g.say('stove ' + lit); if (sent < 3) send(); } } else if (z.state === 'lights') { z.k = max(0, z.k - dt * 0.25); if (z.k <= 0) put(z, 'cold'); } }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && S.P.warmed >= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-3 No Thank You: eleven courses, one after the other. A hero who is hit is full and slow, and a walk makes it better */
  '14-3': {
    teach: ['full14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[1].x, DO = [-1, 1].map(s => add(g, { kind: 'swing14', x: C + s * 12.3, y: 3.8, side: s, state: 'shut' })), FU = g.heroes.map(h => add(g, { kind: 'full14', x: h.x, y: h.y, h: h.i, k: 0, state: 'off' })), food = g.heroes.map(() => 0), times = g.heroes.map(() => 0); let K = null, ph = 1, served = 0, was = false, act = null, rush = 0, opens = 0, extra = 0; quiet(g, S, { x: 28, what: 'menu14', gift: { health: 0.15 } });
      const course = () => { served++; rush++; K.lids14 = served; g.ev({ k: 'course14', how: 'served', n: served, x: K.x, y: K.y }); if (served === 1) g.say('the first course'); else if (served === 6) S.say('the sixth'); if (served < 11) { K.rest = max(K.rest, ph > 1 ? 1.1 : 1.9); K.asks14 = ph > 1 ? 1 : 1.6; return; } opens++; K.asks14 = 0; K.open14 = 6.5; letgo(K); dizzy(g, K, 6.5); K.pose = 'open'; g._points(2); g.ev({ k: 'course14', how: 'open', n: opens, x: K.x, y: K.y }); g.say(opens > 1 ? 'all eleven again' : 'all eleven'); };
      const lane = (dir, x, dur) => red(g, K, AT(K, 'Coming Through'), { shape: 'line', x, y: act.y, dir: dir > 0 ? 0 : PI, len: 27, w: 2.3, dur, mine: 1 });
      const run = () => { rush = 0; calm(g, K); hold(K); const dir = T.x >= K.x ? 1 : -1; act = { t: 0, n: 0, dir, y: clamp(K.y, 1.4, 6.2), dur: 1.35 }; lane(dir, K.x, 1.35); g._move(K, 'windup_rush'); K.mt = 0; g.ev({ k: 'rush14', how: 'warns', x: K.x, y: K.y }); S.say('coming through'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'eleven_courses'); g.say('dinner'); }, walk: e => e === K && !!act,
        hurt(h, e, n) { if (e !== K || h.down) return n; food[h.i] = min(1.6, food[h.i] + 1); if (FU[h.i].state === 'off') { put(FU[h.i], 'full'); times[h.i]++; g.ev({ k: 'full14', n: times[h.i], hero: h.i, x: h.x, y: h.y }); S.say('too full'); } return n; },
        damage: (h, e, n) => e !== K ? n : K.open14 > 0 ? n * 1.85 : n * (0.5 + 0.045 * served) * (K.asks14 > 0 ? 1.3 : 1),
        star(e) { if (e !== K || ph < 2) return; extra++; if (extra % 2) return; const L = g.heroes.filter(h => !h.down); if (L.length) { const h = L[Math.floor(g.rnd() * L.length)]; red(g, K, AT(K, 'Hot Plate'), { shape: 'circle', x: h.x, y: h.y, r: 2, dur: 1.9, f: 0.8 }); } },
        step(dt) {
          for (const h of g.heroes) { const q = FU[h.i]; q.x = h.x; q.y = h.y; if (h.down) { food[h.i] = 0; if (q.state === 'full') put(q, 'off'); continue; } food[h.i] = max(0, food[h.i] - dt * 0.035 - (S.walk.d || 0) * 0.15); q.k = min(1, food[h.i]); if (q.state === 'full') { h.fx.slow = max(h.fx.slow, 0.25); if (food[h.i] <= 0) { put(q, 'off'); g.ev({ k: 'settle14', hero: h.i, x: h.x, y: h.y }); S.say('it settles'); } } }
          if (!K) return; R.goal = { kind: 'course14', n: served, max: 11 }; if (K.dead || K.enter) return;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(K.stumble > 0) && !K.star) { ph = K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('all at once'); }
          if (K.asks14 > 0) K.asks14 -= dt; if (K.open14 > 0) { K.open14 -= dt; if (K.open14 <= 0 || !(K.stumble > 0)) { K.open14 = 0; K.pose = null; served = 0; K.lids14 = 0; rush = 0; g.ev({ k: 'course14', how: 'again', n: opens, x: K.x, y: K.y }); S.say('from the first plate'); } was = false; return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.8); K.vx = K.vy = 0; const G = g.ground; if (act.n === 0) { K.face = act.dir; if (act.t < act.dur) return; act.n = 1; act.t = 0; g._move(K, 'rush'); K.mt = 0; g.ev({ k: 'rush14', how: 'goes', x: K.x, y: K.y }); return; }
            if (act.n === 1) { K.x += act.dir * 25 * dt; const D = DO[act.dir > 0 ? 1 : 0]; if ((K.x - D.x) * act.dir < 0.9) return; K.x = D.x + act.dir * 0.9; put(D, 'open'); act.n = 2; act.t = 0; act.y = clamp(T.y, 1.4, 6.2); act.dir = -act.dir; lane(act.dir, D.x, 1.15); K.gone14 = 1; g.ev({ k: 'rush14', how: 'door', x: D.x, y: D.y }); return; }
            if (act.n === 2) { K.y += (act.y - K.y) * min(1, dt * 6); K.face = act.dir; if (act.t < 1.15) return; act.n = 3; act.t = 0; K.gone14 = 0; put(DO[act.dir > 0 ? 0 : 1], 'open'); g._move(K, 'rush'); K.mt = 0; g.ev({ k: 'rush14', how: 'back', x: K.x, y: K.y }); return; }
            K.x += act.dir * 25 * dt; if ((K.x - (C + act.dir * 6.5)) * act.dir < 0) return; act = null; letgo(K); for (const D of DO) put(D, 'shut'); K.x = clamp(K.x, G.x0 + 1.4, G.x1 - 1.4); course(); was = false; return;
          }
          const w = !!K.wind; if (was && !w && !K.star) course(); was = w; if (K.open14 > 0) return; if (!w && rush >= 3 && free(K) && !g.cut && !g.reds.some(q => q.e === K) && !(K.asks14 > 0)) run();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && max(...times) <= 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-4 Sixty Doors: the carpet is silent, the boards are not. Skills are loud. When it is too loud, a door opens */
  '14-4': {
    teach: ['doors14'],
    attach: g => ship(g, S => {
      const T = g.team, HOME = g.stage.len - 4, LANE = [1.7, 3.8, 5.9], CA = [], DR = [], NO = add(g, { kind: 'noise14', x: T.x, y: T.y, k: 0, state: 'on' }), ZONES = [[1, 21.5], [42.5, 63.5], [84.5, HOME + 2]]; let noise = 0, opened = 0, wait = 0, loud = 0, home = 0, board = 0; quiet(g, S, { x: 52, y: 1.3, what: 'mint14', gift: { health: 0.12, points: 1 } });
      ZONES.forEach(([a, b], z) => { let x = a, l = 1, n = 0; while (x < b - 0.5) { const w = min(b - x, 4.6 + g.rnd() * 1.4); CA.push(add(g, { kind: 'carpet14', flat: 1, x: x + w / 2, y: LANE[l], x0: x, x1: x + w, l, n: CA.length, state: 'lies' })); x += w - 1.5; if (++n > 0) l = l === 1 ? (g.rnd() < 0.5 ? 0 : 2) : 1; if (x >= b - 2) break; } });
      for (let x = 4, n = 0; x < HOME; x += 4.1, n++) DR.push(add(g, { kind: 'door14', x, y: 0.1, n, state: 'shut' }));
      const soft = (x, y) => CA.some(c => x > c.x0 - 0.2 && x < c.x1 + 0.2 && abs(y - c.y) < 0.95), quietZone = () => ZONES.some(z => T.x > z[0] - 1 && T.x < z[1] + 1);
      const wakeOne = () => { opened++; noise = 0.2; wait = 3; const d = DR.slice().sort((a, b) => abs(a.x - T.x) + (a.state === 'open' ? 9 : 0) - abs(b.x - T.x) - (b.state === 'open' ? 9 : 0))[0], s = g.stage.groups[0], q = { hp: 1.05, attack: s.attack }; put(d, 'open'); g.ev({ k: 'door14', how: 'opens', n: opened, x: d.x, y: d.y }); if (g.phase === 'fight') out(g, 'sayagain', d.x, 1, q); else if (S.amb.start(['sayagain'], q)) { const e = g.enemies[g.enemies.length - 1]; e.enter = 0; e.x = d.x; e.y = 1; e.rest = 1; e.ang = null; } g.say(opened > 1 ? 'another door' : 'a door opens'); };
      const R = { goal: null, wake(q, i) { if (!opened) g.ev({ k: 'noise14', how: 'quiet', x: T.x, y: T.y }); g.say(i ? 'the second landing' : 'the first landing'); },
        tap(o) { if (o.type !== 'go' || g.phase !== 'walk') return false; let b = null, d = 1.5; for (const c of CA) if (o.x > c.x0 - 0.4 && o.x < c.x1 + 0.4 && abs(o.y - c.y) < d) { d = abs(o.y - c.y); b = c; } if (!b) return false; T.focus = null; g._walk(clamp(o.x, b.x0 + 0.2, b.x1 - 0.2), b.y, 'go'); return true; },
        skill() { if (g.phase === 'fight' && !S.amb.on()) { noise += 0.27; loud = 1; S.say('skills are loud'); } },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the last doors'); return true; },
        step(dt) {
          R.goal = { kind: 'door14', n: opened, max: 0, one: 1 }; NO.x = T.x; NO.y = T.y; NO.k = min(1, noise); if (home) return; wait -= dt; const walk = g.phase === 'walk' && quietZone(), hard = walk && S.walk.go && !soft(T.x, T.y); if (hard) { noise += S.walk.d * 0.15; board -= dt; S.say('the boards creak'); if (board <= 0) { board = 0.42; g.ev({ k: 'noise14', how: 'board', x: T.x, y: T.y }); } } else noise = max(0, noise - dt * (g.phase === 'fight' ? 0.1 : 0.16));
          if (noise > 0.72 && !loud) { loud = 1; const d = DR.slice().sort((a, b) => abs(a.x - T.x) - abs(b.x - T.x))[0]; if (d.state === 'shut') put(d, 'rattles'); g.ev({ k: 'door14', how: 'rattles', n: opened, x: d.x, y: d.y }); } if (noise < 0.4) { loud = 0; for (const d of DR) if (d.state === 'rattles') put(d, 'shut'); } if (noise >= 1) { if (wait > 0 || S.amb.on()) noise = 0.95; else if (g.phase !== 'fight' || living(g).length < 7) wakeOne(); }
          for (const d of DR) if (d.state === 'open' && d.t > 5) put(d, 'shut'); if (g.wave >= g.waves && g.phase === 'walk' && T.x > HOME - 1.1 && !S.amb.on()) { home = 1; finish(g); g.say(opened ? 'at the end' : 'nobody woke up'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !opened ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-5 A Spoon for Every Ship: twelve spoons on the floor and in the drawers. The ship rolls, and they slide */
  '14-5': {
    teach: ['spoon14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NAMES = ['Second Helping', 'Good Reason', 'Aunt Rosa', 'Bright Side', 'Quiet Word', 'Late Again', 'Warm Hands', 'Old Friend', 'Mind the Step', 'Nearly Home', 'Plain Sailing', 'Fair Enough'], SP = [], RO = add(g, { kind: 'roll14', x: C, y: 0, k: 0, dir: 1, state: 'calm' }); let n = 0, on = 0, next = 7, dir = 1, two = 0, done = 0, doneAt = 0, name = 0; quiet(g, S, { x: 6, what: 'polish14', gift: { points: 2 } });
      const spoon = (x, y, q) => { const s = add(g, Object.assign({ kind: 'spoon14', x: clamp(x, C - 11.6, C + 11.6), y: clamp(y, 1.2, 6.7), name: q ? 'Fair Share' : NAMES[name++ % 12], two: q ? 1 : 0, vx: 0, state: 'lies', tap: 1 })); SP.push(s); return s; };
      const DR = [-9.6, -4, 1.6, 7.2].map((dx, i) => add(g, { kind: 'drawer14', x: C + dx, y: 0.3, n: i, k: 0, small: 0, state: 'shut', tap: 0 })), LI = add(g, { kind: 'drawer14', x: C + 10.4 - Math.floor(g.rnd() * 2) * 11.7, y: 0.3, n: 4, k: 0, small: 1, state: 'shut', tap: 0 }); [[-7, 5.6], [-1.5, 2.6], [3.5, 5.9], [9, 3.4]].forEach(p => spoon(C + p[0], p[1]));
      const M = waves(g, [[['cover_for_one', 2], ['sureglass', 1]], [['old_tureen', 1], ['cover_for_one', 2]], [['keelover', 1], ['cover_for_one', 2]]], { every: 20 });
      const R = { goal: null, wake() { on = 1; for (const d of DR) d.tap = 1; g.say('the silver room'); }, hold() { if (done) return false; if (M.left()) M.send(); return true; },
        tap(o) { if (o.type !== 'go' || g.phase !== 'fight') return false; const d = DR.concat(LI).find(z => z.state !== 'open' && abs(o.x - z.x) < (z.small ? 0.9 : 1.4) && o.y < 2.2); if (!d) return false; T.focus = null; g._walk(d.x, 1.5, 'go'); return true; },
        step(dt) {
          R.goal = { kind: 'spoon14', n: min(12, n), max: 12 }; if (done) { if (done === 1 && g.t - doneAt > 1.2) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight' || g.cut) return; M.step(dt);
          for (const d of DR.concat(LI)) if (d.state !== 'open') { if (hyp(T.x - d.x, T.y - 1.4) < (d.small ? 0.85 : 1.25) && !g._way.length) { d.k += dt / 0.55; if (d.k >= 1) { put(d, 'open'); d.tap = 0; g.ev({ k: 'drawer14', how: 'opens', x: d.x, y: d.y }); if (d.small) { spoon(d.x + 0.3, 2.6, 1); S.say('two handles'); } else { spoon(d.x - 0.9, 2.5); spoon(d.x + 1.1, 3.1); } } } else d.k = max(0, d.k - dt); }
          next -= dt; if (next <= 1 && RO.state === 'calm') { put(RO, 'warns'); RO.dir = dir; g.ev({ k: 'roll14', how: 'warns', side: dir }); S.say('she rolls'); }
          if (next <= 0) { put(RO, 'rolls'); g.ev({ k: 'roll14', how: 'rolls', side: dir }); for (const s of SP) if (s.state !== 'taken') { s.vx = dir * (2.6 + g.rnd() * 1.6); put(s, 'slides'); } for (const e of living(g)) if (e.kind === 'cover_for_one' && !e.enter && !e.star) { calm(g, e); e.shove = 0.34; e.sxv = dir * 6; e.syv = 0; } if (LI.state === 'shut') { put(LI, 'rattles'); LI.tap = 1; g.ev({ k: 'drawer14', how: 'rattles', x: LI.x, y: LI.y }); S.say('a drawer rattles'); } dir = -dir; next = 8; }
          RO.k = RO.state === 'warns' ? RO.t * 0.25 : RO.state === 'rolls' ? max(0, 1 - RO.t / 1.6) : 0; if (RO.state === 'rolls' && RO.t > 1.6) put(RO, 'calm'); if (LI.state === 'rattles' && LI.t > 1.1) { put(LI, 'shut'); }
          for (const s of SP) { if (s.state === 'taken') continue; if (s.vx) { s.x += s.vx * dt; s.vx *= Math.max(0, 1 - dt * 1.5); if (s.x < C - 11.8 || s.x > C + 11.8) { s.x = clamp(s.x, C - 11.8, C + 11.8); s.vx = -s.vx * 0.5; } if (abs(s.vx) < 0.25) { s.vx = 0; put(s, 'lies'); } }
            if (hyp(T.x - s.x, T.y - s.y) < 1.15) { put(s, 'taken'); s.gone = true; s.tap = 0; if (s.two) { two = 1; g._points(2); g.ev({ k: 'spoon14', how: 'two', n, name: s.name, x: s.x, y: s.y }); g.say('the fair share'); } else { n++; if (n % 3 === 0) g._points(1); g.ev({ k: 'spoon14', how: 'taken', n, name: s.name, x: s.x, y: s.y }); if (n === 6) S.say('six spoons'); } } }
          if (n >= 12) { done = 1; doneAt = g.t; over(g); g.say(two ? 'thirteen' : 'twelve spoons'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && two ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-6 Her Face to the Wind: she looks to the side where the wind comes from. Her back is open */
  '14-6': {
    teach: ['wind14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PE = add(g, { kind: 'pennant14', x: C, y: 0.1, dir: 1, k: 1, state: 'blows' }); let K = null, ph = 1, W = 1, F = -1, next = 9, late = 0, behind = 0, act = null, rest = 2.4, turn = 0; quiet(g, S, { x: 28, what: 'lookout14', gift: { health: 0.15 } });
      const back = () => (T.x - K.x) * F < -0.3, lee = () => (T.x - K.x) * W > 0.3 && hyp(T.x - K.x, T.y - K.y) < 8, star = name => { letgo(K); calm(g, K); g._warn(K, AT(K, name), true); if (K.star && ph > 1) { K.star.dur = 1.2; K.wind.dur = 1.2; } act = { what: 'star', t: 0 }; };
      const wave = () => { act = { what: 'wave', t: 0, dur: 1.75 }; const a = AT(K, 'Bow Wave'); red(g, K, a, { shape: 'arc', x: K.x + F * 0.4, y: K.y, r: 7.2, dir: F > 0 ? 0 : PI, ang: a.ang, dur: act.dur }); g._move(K, 'windup_wave'); K.mt = 0; S.say('like water'); };
      const beams = () => { act = { what: 'beams', t: 0, dur: 2.5, i: 0, up: g.rnd() < 0.5 ? 1 : -1 }; g._move(K, 'windup_look'); K.mt = 0; S.say('two beams'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'dame_promise'); K.y = 3.8; next = 9; g.say('the lady'); }, walk: e => e === K,
        damage: (h, e, n) => e !== K ? n : (h.x - K.x) * F < 0 ? n * (late > 0 ? 1.8 : 1.45) : n * 0.32,
        turned(e, a) { if (e === K && a.name === 'Cloak') S.say('she says good'); },
        step(dt) {
          if (!K) return; R.goal = { kind: 'wind14', n: min(3, behind), max: 3 }; PE.dir = W; if (K.dead || K.enter) return; K.y += (3.8 - K.y) * min(1, dt); g._warnT = max(g._warnT, 0.5);
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(K.stumble > 0)) { ph = K.phase = 2; next = min(next, 3); g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('fog at the bow'); for (let i = 0; i < 2; i++) g._enter('headlong', i ? -1 : 1, { hp: 0.8, attack: 0.9 }, i); }
          if (!g.cut) next -= dt; if (next <= 0) { W = -W; late = ph > 1 ? 1.7 : 2.1; next = ph > 1 ? 7 : 10.5; put(PE, ph > 1 ? 'fog' : 'turns'); g.ev({ k: 'wind14', how: 'turns', side: W, n: behind, x: PE.x, y: PE.y }); S.say('the wind turns'); } if (PE.state !== 'blows' && PE.t > 1.1) put(PE, 'blows');
          if (late > 0) { late -= dt; if (late <= 0) { F = -W; const ok = lee(); if (ok) { behind++; g._points(1); g.ev({ k: 'wind14', how: 'behind', side: W, n: behind, x: K.x, y: K.y }); if (behind === 1) S.say('behind her'); if (behind === 3) S.say('five times'); } else g.ev({ k: 'wind14', how: 'round', side: W, n: behind, x: K.x, y: K.y }); } }
          if (!K.star) K.face = F; if (K.stumble > 0 || K.fx.stun > 0) { act = null; return; }
          if (act) {
            act.t += dt; if (act.what === 'star') { if (!K.wind && !K.star) { act = null; rest = ph > 1 ? 1.7 : 2.4; hold(K); } return; } K.vx = K.vy = 0;
            if (act.what === 'beams') { while (act.i < 2 && act.t > 0.2 + act.i * 0.7) { const i = act.i++; red(g, K, AT(K, 'Look Ahead'), { shape: 'line', x: K.x + F * 0.6, y: act.up > 0 ? 5.7 - i * 3.2 : 1.9 + i * 3.2, dir: F > 0 ? 0 : PI, len: 14, w: 2.5, dur: 1.5 }); } }
            if (act.t >= act.dur) { g._move(K, act.what === 'wave' ? 'wave' : 'look'); K.mt = 0; if (act.what === 'wave' && !back() && abs(T.y - 3.8) < 2.6 && hyp(T.x - K.x, T.y - K.y) < 7) carry(g, S, F * 1.6, 0); act = null; rest = ph > 1 ? 1.6 : 2.2; } return;
          }
          hold(K); if (abs(K.x - C) > 0.3) { K.x += Math.sign(C - K.x) * 0.8 * dt; g._move(K, 'walk'); } else g._move(K, 'idle'); if (g.cut) return; rest -= dt; if (rest > 0) return; turn++; if (back()) { if (hyp(T.x - K.x, T.y - K.y) < 5.5) star('Cloak'); else rest = 0.6; } else if (turn % 3 === 0) star('Forward'); else if (turn % 3 === 1) wave(); else beams();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && behind >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-7 The Log Has a Voice: a flame that rain and wind make small. It grows beside the team */
  '14-7': {
    teach: ['log14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, LA = add(g, { kind: 'lamp14', x: C - 1.6, y: 2.6, k: 1, state: 'burns' }), DO = add(g, { kind: 'dome14', x: C + 0.6, y: 1.5, k: 0, state: 'quiet' }); let time = 60, on = 0, done = 0, doneAt = 0, outs = 0, part = 0, gust = 10, gs = 1, GU = null, low = 0; quiet(g, S, { x: 6, what: 'boots14', gift: { points: 2 } });
      const M = waves(g, [[['sayagain', 2], ['old_tureen', 1]], [['mind_your_head', 1], ['dampling', 2]], [['headlong', 2], ['dampling', 1]], [['sureglass', 1], ['dampling', 2]], [['headlong', 1], ['sayagain', 2]]], { every: 15 }), PART = ['log one', 'log two', 'log three', 'log four', 'log five'], beside = () => hyp(T.x - LA.x, T.y - LA.y - 0.6) < 2.7;
      const R = { goal: null, wake() { on = 1; put(DO, 'speaks'); g.say(PART[0]); }, hold() { if (done) return false; if (M.left()) M.send(); else for (let i = 0; i < 2; i++) g._enter(g.rnd() < 0.5 ? 'dampling' : 'sayagain', i ? -1 : 1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        step(dt) {
          R.goal = { kind: 'log14', n: max(0, Math.ceil(time)), max: 60 }; if (done) { if (done === 1 && g.t - doneAt > 1.4) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight' || g.cut) return; const near = beside(); let v = near ? 0.24 : -0.032;
          for (const e of living(g)) if (e.kind === 'dampling' && !e.enter && hyp(e.x - LA.x, e.y - LA.y) < 5) v -= near ? 0.03 : 0.045; LA.near = near ? 1 : 0;
          gust -= dt; if (gust <= 1.4 && !GU) { GU = add(g, { kind: 'gust14', x: C, y: 3.8, side: gs, k: 0, state: 'comes' }); g.ev({ k: 'gust14', how: 'comes', side: gs }); S.say('the window'); } if (GU) GU.k = clamp(1 - gust / 1.4, 0, 1); if (gust <= 0) { const ok = near && (T.x - LA.x) * -gs > -0.5; if (!ok) LA.k -= near ? 0.12 : 0.36; put(GU, 'blows'); GU.gone = true; GU = null; g.ev({ k: 'gust14', how: ok ? 'held' : 'blows', side: gs }); if (ok) S.say('you stand in the wind'); gust = 10.5; gs = -gs; }
          LA.k = clamp(LA.k + v * dt, 0, 1);
          if (LA.state === 'out') { if (near) { LA.t14 = (LA.t14 || 0) + dt; if (LA.t14 > 1.3) { LA.k = 0.55; put(LA, 'burns'); put(DO, 'speaks'); g.ev({ k: 'lamp14', how: 'on', x: LA.x, y: LA.y }); g.say(PART[part]); } else LA.k = 0.06; } else { LA.t14 = 0; LA.k = 0; } M.step(dt); return; }
          if (LA.k <= 0) { outs++; put(LA, 'out'); LA.t14 = 0; put(DO, 'quiet'); time = 60 - part * 12; g.ev({ k: 'lamp14', how: 'out', x: LA.x, y: LA.y }); g.ev({ k: 'log14', how: 'again', n: outs, x: DO.x, y: DO.y }); g.say(outs > 1 ? 'dark again' : 'the lamp is out'); return; } const L = LA.k < 0.35; if (L !== !!low) { low = L ? 1 : 0; put(LA, L ? 'low' : 'burns'); if (L) { g.ev({ k: 'lamp14', how: 'low', x: LA.x, y: LA.y }); S.say('the flame is small'); } }
          time -= dt; DO.k = 1 - time / 60; const p = min(4, Math.floor((60 - time) / 12)); if (p > part) { part = p; g.ev({ k: 'log14', how: 'part', n: part, x: DO.x, y: DO.y }); g.say(PART[part]); } if (time <= 0) { done = 1; doneAt = g.t; put(DO, 'done'); put(LA, 'done'); LA.k = 1; over(g); g._points(2); g.ev({ k: 'log14', how: 'done', n: outs, x: DO.x, y: DO.y }); g.say('call it luck'); } else M.step(dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !outs ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-8 Silas Is Nearly There: he walks only while somebody walks beside him, and slower with each step */
  '14-8': {
    teach: ['silas14'],
    attach: g => ship(g, S => {
      const T = g.team, HOME = g.stage.len - 5, SI = add(g, { kind: 'silas14', x: 7, y: 3.2, face: 1, k: 0, state: 'waits', go: false, tap: 1 }), DD = add(g, { kind: 'dining14', x: HOME + 1.6, y: 0.2, state: 'shut' }); let met = 0, walkWith = 0, lone = 0, alone = 0, home = 0, homeAt = 0, said = 0, after = 0; quiet(g, S, { x: 50, y: 1.3, what: 'rail14', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { walkWith = 0; if (SI.state !== 'waits' && SI.state !== 'alone') put(SI, 'sits'); SI.sat = 1; put(SI, 'sits'); g.say(i ? 'he polishes the rail' : 'he sits down'); },
        tap(o) { if (g.phase !== 'walk' || home) return false; if (o.type === 'next' || o.type === 'go' && hyp(o.x - SI.x, o.y - SI.y) < 1.5) { if (hyp(T.x - SI.x, T.y - SI.y) > 0.5) { T.focus = null; g._walk(SI.x + 1.1, SI.y + 0.7, 'go'); } walkWith = 1; return true; } walkWith = 0; return false; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('forty steps'); return true; },
        step(dt) {
          R.goal = { kind: 'silas14', n: Math.round(clamp((SI.x - 7) / (HOME - 7), 0, 1) * 40), max: 40 }; if (home) { come(SI, HOME, 2.2, 1.2, dt); if (home === 1 && g.t - homeAt > 1.6) { home = 2; finish(g); } return; }
          if (g.phase === 'fight') { SI.go = false; after = 0; if (SI.state !== 'sits') put(SI, 'sits'); come(SI, SI.x, 1.1, 1.4, dt); return; } if (g.phase !== 'walk') return; if (SI.state === 'sits') { put(SI, 'waits'); lone = 0; after = met ? 5.5 : 0; }
          const d = hyp(T.x - SI.x, T.y - SI.y), G = g.ground, s = clamp((SI.x - 7) / (HOME - 7), 0, 1), v = 2.7 - 1.5 * s; g.nextAt = d > 3 ? { x: SI.x, y: SI.y + 0.6, exact: true } : null; if (!met && d < 2.6) { met = 1; walkWith = 1; g.say('nobody has to talk'); }
          if (d < 2.8 && met) { lone = 0; after = 0; if (SI.state !== 'walks') { put(SI, 'walks'); g.ev({ k: 'silas14', how: 'goes', n: alone, x: SI.x, y: SI.y }); } const x = min(SI.x + v * dt, min(HOME, G.x1 - 1)); SI.go = x > SI.x + 1e-4; SI.x = x; SI.y += (3.2 - SI.y) * min(1, dt * 2); SI.face = 1; SI.k = s; if (walkWith) { if (hyp(T.x - SI.x - 1.1, T.y - SI.y - 0.7) > 0.35) g._walk(SI.x + 1.1 + v * 0.25, SI.y + 0.7, 'go'); } const p = s > 0.72 ? 3 : s > 0.42 ? 2 : s > 0.14 ? 1 : 0; if (p > said) { said = p; g.say('silas ' + p); } }
          else if (met) { SI.go = false; if (SI.state === 'walks') { put(SI, 'waits'); g.ev({ k: 'silas14', how: 'waits', n: alone, x: SI.x, y: SI.y }); S.say('he stops'); } if (after > 0) after -= dt; else if (d > 4.6) { lone += dt; if (lone > 2.2 && SI.state !== 'alone') { alone++; put(SI, 'alone'); g.ev({ k: 'silas14', how: 'alone', n: alone, x: SI.x, y: SI.y }); g.say(alone > 1 ? 'alone again' : 'alone'); } } else lone = 0; }
          if (g.wave >= g.waves && SI.x > HOME - 0.4) { home = 1; homeAt = g.t; put(SI, 'there'); SI.go = true; put(DD, 'open'); g.nextAt = null; g._points(1); g.ev({ k: 'silas14', how: 'there', n: alone, x: SI.x, y: SI.y }); g.say(alone ? 'at the door' : 'at the door together'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !alone ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 14-9 The Table of Sixty: a white star on one chair after the other, clockwise. Turn to it, and ten chairs sit down */
  '14-9': {
    teach: ['chair14', 'cloth14', 'ring14'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, CH = [[-6.4, 1], [6.4, 1], [11, 3.8], [6.4, 6.8], [-6.4, 6.8], [-11, 3.8]].map((p, n) => add(g, { kind: 'chair14', x: C + p[0], y: p[1], n, k: 0, seated: 0, state: 'stands' })), WA = [-1, 1].map(s => add(g, { kind: 'wall14', x: C + s * 11.6, y: 3.8, side: s, k: 0, state: 'off' }));
      const SEQ = { 1: ['seat', 'seat', 'soup', 'seat', 'rain'], 2: ['seat', 'cloth', 'seat', 'carve', 'seat', 'soup', 'rain'], 3: ['seat', 'sit', 'seat', 'cloth', 'seat', 'carve'] }; let K = null, ph = 1, act = null, next = 3, turn = 0, at = 0, miss = 0, clean = 0, opens = 0, heal = 0, tired = 0;
      const n60 = () => CH.reduce((a, q) => a + (q.seated ? 10 : 0), 0), hit = (f, a, eff) => { for (const h of g.heroes) if (!h.down) { g._hurtHero(h, K, f, 'byStar'); if (eff && !h.down) g._onHero(h, eff, K); } };
      const seat = () => { let i = 0; while (i < 6 && CH[at % 6].seated) { at++; i++; } const q = CH[at % 6]; act = { what: 'seat', q, t: 0, dur: ph > 2 ? 1.6 : ph > 1 ? 1.8 : 2.15 }; put(q, 'shines'); q.k = 0; g._move(K, 'windup_seat'); K.mt = 0; g.ev({ k: 'chair14', how: 'shines', n: n60(), q: q.n, x: q.x, y: q.y }); S.say('please sit'); };
      const openup = () => { opens++; if (!miss) clean = 1; act = { what: 'open', t: 0, dur: ph > 2 ? 8 : 7 }; K.open14 = act.dur; heal = 0; letgo(K); dizzy(g, K, act.dur); K.pose = 'kneels'; g._points(2); g.ev({ k: 'sixty14', how: 'open', n: opens, x: K.x, y: K.y }); g.say(opens > 1 ? 'sixty again' : 'sixty'); };
      const again = () => { K.open14 = 0; K.pose = null; act = null; next = 1.8; miss = 0; hold(K); for (const q of CH) { q.seated = 0; put(q, 'stands'); } g.ev({ k: 'sixty14', how: 'again', n: opens, x: K.x, y: K.y }); S.say('nobody sits there'); };
      const DO = {
        seat, soup() { act = { what: 'soup', t: 0, dur: 1.9, i: 0 }; g._move(K, 'windup_soup'); K.mt = 0; S.say('soup is served'); },
        rain() { act = { what: 'rain', t: 0, dur: 4.2, i: 0, L: ph > 1 ? [10.2, 6.9, 3.6, 0] : [10.2, 6.9, 3.6] }; g._move(K, 'windup_rain'); K.mt = 0; S.say('forks first'); },
        cloth() { const s = T.x > C ? 1 : -1, a = AT(K, 'The Cloth'); act = { what: 'cloth', t: 0, dur: 2.1, s }; red(g, K, a, { shape: 'arc', x: C, y: 0, r: 13.5, dir: PI / 2 - s * 0.82, ang: a.ang, dur: act.dur }); g._move(K, 'windup_cloth'); K.mt = 0; S.say('the cloth'); },
        carve() { act = { what: 'carve', t: 0, dur: ph > 2 ? 1.6 : 1.8 }; g._move(K, 'windup_carve'); K.mt = 0; K.shine14 = 1; g.ev({ k: 'star', enemy: K.id }); S.say('with great respect'); },
        sit() { const x = C + (g.rnd() - 0.5) * 11, y = 2.6 + g.rnd() * 3, a = AT(K, 'Sit. Down.'); act = { what: 'sit', t: 0, dur: 2.7, x, y, th: add(g, { kind: 'safe14', flat: 1, x, y, r: 3.3, state: 'on' }) }; red(g, K, a, { shape: 'ring', x, y, r: 24, r2: 3.3, dur: act.dur }); for (const q of WA) q.k = 1; g._move(K, 'windup_sit'); K.mt = 0; g.ev({ k: 'ring14', how: 'grows', x, y }); S.say('the candles flare'); }
      };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'table_of_sixty'); K.y = 0.9; hold(K); g.say('you are the first'); }, walk: e => e === K,
        damage: (h, e, n, src) => e !== K ? n : K.open14 > 0 ? n * 1.5 : tired > 0 ? n * 1.05 : n * (skill(src) ? 0.62 : 0.45),
        step(dt) {
          if (!K) return; R.goal = { kind: 'chair14', n: n60(), max: 60 }; if (K.dead || K.enter) return; const P = K.hp <= K.hpMax * 0.3 ? 3 : K.hp <= K.hpMax * 0.65 ? 2 : 1;
          if (P > ph && !act) { ph = K.phase = P; next = 1.6; turn = 0; g.ev({ k: 'phase', enemy: K.id, n: P }); if (P === 3) { g.ground.x0 = C - 9.6; g.ground.x1 = C + 9.6; for (const q of WA) { put(q, 'on'); q.x = C + q.side * 10.4; } CH[2].x = C + 9; CH[5].x = C - 9; T.x = clamp(T.x, C - 8.5, C + 8.5); } else g._enter('cover_for_one', 1, { hp: 0.8, attack: 0.9 }, 0); g.say(P === 2 ? 'there is more' : 'right back'); return; }
          if (tired > 0) { tired -= dt; if (tired <= 0) K.pose = null; } if (!(K.stumble > 0) && !K.wind) hold(K); g._warnT = max(g._warnT, 0.5); for (const q of WA) q.k = max(0, q.k - dt * 0.4);
          if (act) {
            act.t += dt; const k = min(1, act.t / act.dur), w = act.what;
            if (w === 'open') { heal -= dt; if (heal <= 0) { heal = 0.8; for (const h of g.heroes) if (!h.down && h.hp < h.hpMax) g._heal(h, h.hpMax * 0.024, h); } if (act.t >= act.dur || !(K.stumble > 0)) again(); return; }
            if (w === 'pause') { if (k >= 1) openup(); return; }
            if (w === 'seat') {
              const q = act.q; q.k = k; if (k < 1) return; act = null; next = ph > 2 ? 1.1 : ph > 1 ? 1.4 : 1.7; at++;
              if (faces(T, q.x, q.y) && g._up() > 0) { q.seated = 1; put(q, 'seated'); g._points(1); g.ev({ k: 'chair14', how: 'seated', n: n60(), q: q.n, x: q.x, y: q.y }); g._move(K, 'hurt'); K.mt = 0; S.say('ten chairs'); if (n60() === 60) act = { what: 'pause', t: 0, dur: 0.8 }; }
              else { miss++; put(q, 'runs'); hit(AT(K, 'Pull Up a Chair').factor); carry(g, S, clamp(C - T.x, -1, 1) * 1.4, clamp(3.8 - T.y, -1, 1) * 0.8); stop(g); g.ev({ k: 'chair14', how: 'runs', n: n60(), q: q.n, x: T.x, y: T.y }); S.say('it brings you a chair'); } return;
            }
            if (w === 'soup') { while (act.i < (ph > 1 ? 3 : 2) && act.t > act.i * 0.7) { const i = act.i++, U = g.heroes.filter(h => !h.down), h = i && U.length ? U[i % U.length] : T; red(g, K, AT(K, 'Soup Is Served'), { shape: 'circle', x: clamp(h.x, g.ground.x0 + 1, g.ground.x1 - 1), y: clamp(h.y, 1, 6.6), r: 2.5, dur: 1.7 }); } if (k >= 1) { act = null; next = 1.5; g._move(K, 'soup'); K.mt = 0; } return; }
            if (w === 'rain') { const L = act.L; while (act.i < L.length && act.t > act.i * 0.85) { const i = act.i++, a = AT(K, 'Silver Rain'); for (const s of L[i] ? [-1, 1] : [1]) red(g, K, a, { shape: 'line', x: C + s * L[i], y: 0.1, dir: PI / 2, len: 7.4, w: 3.1, dur: 1.45, knife: i > 0 ? 1 : 0 }); } if (act.i >= L.length && act.t > L.length * 0.85 + 0.8) { act = null; next = 1.5; g._move(K, 'rain'); K.mt = 0; } return; }
            if (w === 'cloth') { if (k < 1) return; g._move(K, 'cloth'); K.mt = 0; g.ev({ k: 'cloth14', x: C + act.s * 5, y: 3.8 }); act = null; next = 1.7; return; }
            if (w === 'carve') { K.shine14 = k; if (k < 1) return; K.shine14 = 0; const a = AT(K, 'Carving'); g._move(K, 'carve'); K.mt = 0; if (faces(T, K.x, 0.4) && g._up() > 0) { g._points(1); g.ev({ k: 'block', hero: 0, enemy: K.id, inTime: true, x: T.x, y: T.y }); tired = 1.6; S.say('the bow holds the knife'); } else hit(a.factor, a, a.effect); act = null; next = 1.6; return; }
            if (w === 'sit') { if (k < 1) return; act.th.gone = true; put(act.th, 'off'); g._move(K, 'sit'); K.mt = 0; tired = 3; K.pose = 'tired'; g.ev({ k: 'ring14', how: 'closes', x: act.x, y: act.y }); act = null; next = 3.2; S.say('out of breath'); return; } return;
          }
          if (g.cut) return; next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && clean ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR14 = { ship, pantry };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
